# Regras no servidor (`GameRules`)

Nas mesas de hoje, as regras ficam num pacote TypeScript puro (`@empirehub/rules-<jogo>`) que exporta `rules` a partir de `src/index.ts`. O pacote não tem etapa de build: imports relativos terminam em `.ts`.

## A interface completa

O pacote de tipos do hub (`@empirehub/shared-types`) não é público. Copie a interface abaixo para dentro das suas regras, como fazem os [templates](../../templates/README.md).

```ts
export type Seat = number; // começa em 0, na ordem da mesa; em times, o time é seat % 2

export interface RulesContext {
  randomInt(maxExclusive: number): number; // no servidor usa gerador criptográfico
}

export type ClockSpec =
  | { kind: "none" }
  | { kind: "turn"; turnMs: number }
  | { kind: "bank"; bankMs: number; incrementMs: number };

export interface ModeSpec {
  id: string;        // único entre todos os jogos
  minSeats: number;
  maxSeats: number;
  teams: boolean;
  clock: ClockSpec;
}

export interface SeatResult {
  seat: Seat;
  outcome: "win" | "loss" | "draw";
  score: number | null;
}

export interface MatchResult {
  reason: "normal" | "blocked" | "forfeit" | "timeout" | "draw";
  seats: SeatResult[];
}

export interface Transition<S, E> {
  state: S;
  events: E[];
  newTurn?: { delayMs: number }; // 0 a 30_000 ms
}

export type Applied<S, E> =
  | ({ ok: true } & Transition<S, E>)
  | { ok: false; error: "not_your_turn" | "illegal_move" | "bad_intent" };

export interface GameRules<State, PublicView, SeatView, Event, Legal> {
  readonly id: string;
  readonly modes: readonly ModeSpec[];
  init(
    setup: { mode: string; seats: readonly Seat[]; first?: Seat },
    ctx: RulesContext,
  ): Transition<State, Event>;
  apply(state: State, seat: Seat, intent: unknown, ctx: RulesContext): Applied<State, Event>;
  legalIntents(state: State, seat: Seat): Legal | null;
  publicView(state: State): PublicView;
  seatView(state: State, seat: Seat): SeatView;
  toAct(state: State): Seat[];
  timeout(state: State, seat: Seat, ctx: RulesContext): Transition<State, Event>;
  preview?(state: State, seat: Seat, raw: unknown): unknown;
  forfeit(state: State, seat: Seat, ctx: RulesContext): Transition<State, Event>;
  result(state: State): MatchResult | null;
}
```

## O que cada método precisa garantir

1. **Pureza total:** nada de I/O, rede, arquivos, `Date`, `performance.now()` ou `Math.random()`.
2. **Sorteio só por `ctx.randomInt`:** assim os testes conseguem repetir exatamente a mesma partida passando um gerador fixo. Nunca use um PRNG semeado dentro do estado (um jogador poderia adivinhar o resto do baralho pela própria mão).
3. **`State` em JSON puro:** sem `Map`, `Set`, `Date`, funções ou referências circulares.
4. **Imutabilidade:** nunca altere o `state` recebido. Se uma jogada for recusada, o estado continua intacto.
5. **Nunca lance exceção em `apply`:** `intent` vem cru do cliente. Valide tudo (campos desconhecidos, `NaN`, `Infinity`, floats onde se espera inteiro, strings grandes demais). Algo malformado retorna `{ ok: false, error: "bad_intent" }`.
6. **Partida encerrada:** quando `result(state)` não é `null`, toda tentativa em `apply` deve ser recusada e `legalIntents` deve retornar `null`.
7. **`init` com `first`:** em uma série (melhor de 3/5), o servidor informa qual cadeira abre a partida. Se `first` vier preenchido e não estiver em `seats`, trate como erro de configuração. Se vier ausente, a própria regra escolhe.
8. **`modes`:** cada `id` de modo é único em todo o EmpireHub, porque o hub identifica nome e descrição do modo pelo `id`. Comece o `id` pelo do seu jogo (`palitos-classico`). Já em uso: `bola-8`, `bola-9`, `brasileira`, `block`, `capote`, `descarte`, `draw`, `duplas`, `ludo`, `ludo-rapido`, `paulista`, `paulista-duplas`, `perde-ganha`, `regra-brasileira`, `relampago`, `xadrez`, `xadrez-relampago`.
9. **Tamanho:** mantenha `State`, `publicView`, `events`, `seatView`, `legalIntents` e a prévia abaixo de 64 KiB cada um, contados como JSON.

O hub só conhece os `id` dos jogos que a equipe instalou nele, a partir do [`game.ini`](../02-o-modulo/game-ini.md) de cada um.

---

Meça os tempos das regras e o tamanho de cada saída. Veja os [limites e metas de Mesa](../05-qualidade/peso-e-desempenho.md#limites-e-metas-de-mesa). Na proposta, uma jogada de Médio no servidor compartilhado mantém a meta de 10 ms e o limite de 50 ms. Grande rodaria em um processo próprio e teria tempos definidos depois de medir um protótipo.

**Próximo passo:** veja como proteger informações ocultas em [Visão e segredos](visao-e-segredos.md).
