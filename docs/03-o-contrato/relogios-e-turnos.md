# Relógios e turnos

O relógio da partida é controlado pelo **servidor**, nunca pela mesa. A mesa recebe `turnSeats` e `turnMsLeft` (ou `bankMs` por jogador) na mensagem `table` apenas para exibir e pulsar nos segundos finais.

## Tipos de relógio (`ClockSpec`)

| `kind` | Como funciona | Exemplo |
|---|---|---|
| `"none"` | Sem limite de tempo | Jogos livres ou testes |
| `"turn"` | Cada vez que um turno começa, a cadeira ganha `turnMs` milissegundos | Dominó (60 s), damas brasileira (90 s), truco (45 s), ludo (30 s) |
| `"bank"` | Cada cadeira tem um banco total `bankMs`; o tempo corre enquanto está em `toAct` e ganha `incrementMs` ao encerrar a jogada | Damas relâmpago (3 min + 2 s), xadrez (10 min + 0 s ou 3 min + 2 s) |

## Quando o relógio de turno reinicia

O cronômetro de turno só reinicia quando:

1. a lista `toAct(state)` muda, **ou**
2. a transição devolve `newTurn: { delayMs }`.

Isso impede que alguém trave o relógio repetindo uma ação que mantém a vez (por exemplo, reposicionar a bola branca várias vezes antes de tacar na sinuca).

## Para que serve `newTurn.delayMs`

Quando uma jogada gera uma animação longa antes da próxima pessoa poder agir (bolas rolando na sinuca, peão andando várias casas no ludo, fim de mão no truco), `apply` informa `newTurn: { delayMs }` (entre `0` e `30_000` ms).

Com isso, o servidor calcula o prazo como `agora + delayMs + turnMs`. O próximo jogador recebe o turno **inteiro**, contado só depois que a animação termina. Em relógios do tipo `bank`, `newTurn` é ignorado.

## Turno compartilhado (vários jogadores ao mesmo tempo)

Alguns jogos pedem resposta de mais de uma cadeira ao mesmo tempo, por exemplo palpites simultâneos ou responder a um pedido de truco em duplas.

Quando `toAct(state)` tem mais de uma cadeira:

- enquanto `toAct` só **perde** cadeiras e não há `newTurn`, continua sendo o **mesmo turno**;
- o relógio continua correndo sem reiniciar;
- quem ainda está em `toAct` pode enviar sua jogada usando qualquer `seq` visto desde o início daquele turno, sem receber erro `stale`.

Assim, dois jogadores respondendo no mesmo instante não colidem.

## O que acontece quando o tempo acaba (`timeout`)

1. O servidor chama `rules.timeout(state, seat, ctx)`.
2. Em um turno compartilhado, cada cadeira que ainda devia resposta recebe `timeout`.
3. Se `result` ainda for `null` e `toAct` não mudar (por exemplo, no dominó alguém compra uma peça e continua na vez), o servidor chama `timeout` de novo no mesmo passo síncrono, até o limite de **64 chamadas**. Todos os eventos saem em ordem em um único `update`.
4. No relógio `bank`, acabar o tempo encerra a partida para aquele jogador (ou empate, se o oponente não tiver material para vencer no xadrez).

---

**Próximo passo:** veja como o jogo lida com cadeiras, desconexão e bots em [Lugares, bots e reconexão](lugares-bots-reconexao.md).
