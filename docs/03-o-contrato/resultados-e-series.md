# Resultados e séries

Quando a partida termina, `rules.result(state)` deixa de retornar `null` e passa a devolver um `MatchResult`.

```ts
export interface SeatResult {
  seat: Seat;
  outcome: "win" | "loss" | "draw";
  score: number | null;
}

export interface MatchResult {
  reason: "normal" | "blocked" | "forfeit" | "timeout" | "draw";
  seats: SeatResult[];
}
```

## O que preencher em `MatchResult`

- **`reason`:**
  - `"normal"`: vitória pelas regras comuns do jogo;
  - `"blocked"`: partida trancada (ex.: dominó bloqueado);
  - `"forfeit"`: encerrada por desistência ou ausência;
  - `"timeout"`: encerrada por estouro do relógio;
  - `"draw"`: empate pelas regras (ex.: afogamento ou repetição no xadrez).
- **`seats`:** uma entrada por cadeira que **começou** a partida, com `outcome` (`"win"`, `"loss"` ou `"draw"`) e `score` (ou `null` quando não há pontuação).

## Direção do placar (`lowScoreWins`)

Por padrão, quanto **maior** o `score`, melhor colocado o jogador (ex.: pontos do truco, peões no centro no ludo).

Se no seu jogo **menor é melhor** (como cartas restantes na mão no jogo de descarte ou erros no capote), marque `low_score_wins = true` no [`game.ini`](../02-o-modulo/game-ini.md). A leitura desse campo pelo hub **ainda não existe**; nos jogos atuais a marca fica no registro do servidor (`lowScoreWins`).

## Como a mesa mostra o fim e envia `animated`

1. Quando chega o `update` final, a mesa anima a última jogada e, ao terminar, exibe o efeito de fim (vitória, derrota ou empate) conforme o `outcome` da cadeira do jogador, ou de vitória/empate para observadores.
2. **Desistência e tempo esgotado** nem sempre trazem um evento de jogada próprio: quem dispara o efeito de fim na mesa é sempre a mensagem `result`, nunca um chute baseado só na `view`.
3. Só depois que a animação do último `seq` termina é que a mesa envia `animated { seq }` pela ponte. É nesse momento que o hub pode abrir a janela de resultado por cima da mesa.
4. Em um retrato inicial (`animate: false`), mostre o estado final parado, sem efeito nem som.

## Séries (melhor de 3 e melhor de 5)

O servidor também suporta séries sem precisar de código extra na sua mesa:

- O primeiro a vencer 2 jogos (melhor de 3) ou 3 jogos (melhor de 5) leva a série. Em times, o jogador recebe as vitórias do time.
- Empate em um jogo não pontua e ele é jogado de novo (até um limite de empates da série).
- Em cada jogo da série, o servidor passa `first` em `rules.init({ mode, seats, first }, ctx)` para alternar quem abre a partida. Sua regra deve respeitar `first` quando ele estiver presente e em `seats`.
- Quem identifica quem jogou é o próprio servidor (pelo usuário, não pelo número da cadeira). A mesa apenas desenha o jogo atual.

---

**Próximo passo:** veja como funciona a prévia de jogada em [Prévia de jogada (`preview`)](preview.md).
