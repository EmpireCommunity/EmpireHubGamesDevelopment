# Visão e segredos

Em jogos como dominó, truco, capote ou jogos de descarte, existe informação que **só um jogador** pode ver (a própria mão, o próprio palpite secreto, a carta que acabou de comprar).

O contrato separa isso em três saídas distintas:

| Função | Quem recebe | O que pode conter |
|---|---|---|
| `publicView(state)` | **Todos** (jogadores e observadores) | Tabuleiro, monte (só a quantidade), cartas abertas na mesa, placar, número de cartas na mão de cada um |
| `events` | **Todos** (jogadores e observadores) | O que aconteceu nesta jogada, **sem nunca revelar informação secreta** |
| `seatView(state, seat)` + `legalIntents(state, seat)` | **Apenas o dono da cadeira `seat`** | A mão privada, a carta comprada, as jogadas legais daquele jogador |

## A regra que não tem exceção

**Uma carta escondida nunca sai do servidor para outro cliente.**

Se um jogador compra uma carta do monte:

- Certo: o evento público é `{ type: "draw", seat: 1, count: 1 }`. Só o `seatView(state, 1)` inclui a nova carta na mão do jogador 1.
- Errado: `{ type: "draw", seat: 1, card: "7h" }`. Mesmo que a mesa "esconda" a carta visualmente, qualquer pessoa olhando a rede ou a página veria a carta.

O mesmo vale para:

- **Truco na mão de ferro:** `seatView.hand` devolve `[null, null, null]`: nem o próprio dono recebe as cartas, porque a regra proíbe vê-las.
- **Capote com palpites simultâneos (`together`):** enquanto nem todos palpitaram, o evento público de palpite não leva o número (`{ type: "bid", seat: 2 }`) e `publicView` mostra apenas `bidIn: true, bid: null`. Só quando todos entregam o palpite sai o evento `{ type: "bids", bids: [...] }`.
- **Carta jogada coberta (face para baixo):** `card: null` na `publicView` e no evento `play`.

## Quando não há segredo

Em jogos de informação completa (damas, xadrez, ludo, sinuca), `seatView` simplesmente retorna `null`.

## Como o `secret` chega à mesa

Na mensagem `update` da ponte:

- Para quem está sentado: `secret` traz `{ seq, view, legal }` (a saída de `seatView` e `legalIntents` para a sua cadeira).
- Para observadores: `secret` é `null`.

As duas informações (`view` pública e `secret` do dono) são produzidas no mesmo passo síncrono no servidor, então chegam sempre no mesmo `seq`.

---

**Próximo passo:** conheça todas as mensagens da ponte em [A ponte (`window.EmpireBridge`)](ponte.md).
