# Lugares, bots e reconexão

A sala do hub gerencia cadeiras, observadores, fila, desconexão e retorno para **todos** os jogos. A sua mesa e as suas regras só precisam respeitar alguns princípios.

## Cadeiras e times

- Cadeiras (`Seat`) são inteiros começando em `0`, na ordem da mesa.
- Quando `mode.teams` é `true`, o time de cada jogador é `seat % 2` (pares contra ímpares). A mesa pode girar o ângulo da tela para deixar a sua cadeira embaixo e o seu parceiro na frente.
- As regras devem funcionar para qualquer quantidade válida de lugares entre `minSeats` e `maxSeats`.

## Observadores

Qualquer pessoa pode entrar na sala como observador (`yourSeat: null` na mensagem `table`).

- Observadores recebem `publicView`, `events` e `preview` dos outros.
- Eles **sempre** recebem `secret: null` no `update`.
- A mesa precisa desenhar um estado legível mesmo sem `yourSeat` (por exemplo, sem mostrar botões de jogada).

## Desconexão e retorno

Se a conexão de um jogador cair no meio da partida, a sala **segura a cadeira** por um período curto (60 s para quem está jogando; 30 s para os demais) enquanto o relógio continua correndo.

Quando o jogador volta (ou abre a página de novo em outro aparelho):

- o hub envia `table` atualizado e um `update` com **`animate: false`**;
- a mesa deve desenhar aquele retrato imediatamente, **sem** replay de animação nem efeitos/sons de vitória ou captura.

## Ausências seguidas e desistência (`forfeit`)

- Cada vez que o tempo de um turno acaba para uma cadeira, isso conta como **uma ausência**. Agir limpa o contador.
- Na **terceira ausência seguida**, a sala libera a cadeira automaticamente, o que conta como desistência (`forfeit`).
- Sair da cadeira ou da sala no meio da partida também chama `rules.forfeit(state, seat, ctx)`.
- Em jogos de **2 jogadores**, `forfeit` costuma encerrar a partida com derrota de quem saiu.
- Em jogos de **3 ou mais jogadores** sem times, o jogador que saiu pode ser eliminado (devolvendo cartas ao monte, se fizer sentido) enquanto o resto continua jogando. A regra precisa definir esse comportamento com clareza.

## Fila após a partida

Quem espera na fila recebe as cadeiras livres. Quando uma partida (ou uma série inteira) termina e alguém perdeu, quem está na fila também ocupa a cadeira de quem perdeu; a de quem venceu ou empatou não muda. A mesa não gerencia a fila: ela apenas reage às mensagens `table` e `load`.

## Bots

**Ainda não existe** suporte a bots controlados pela plataforma para preencher cadeiras vazias ou jogar por quem saiu. Hoje, quando um jogador perde o turno por tempo, é a própria função `rules.timeout(state, seat, ctx)` que executa uma jogada automática segura.

Por isso, escreva um `timeout` limpo e determinístico, sem trapaça e sem revelar informação oculta (por exemplo, na mão de ferro do truco, o `timeout` joga a primeira carta sem olhar o valor).

---

**Próximo passo:** veja como encerrar partidas e suportar séries em [Resultados e séries](resultados-e-series.md).
