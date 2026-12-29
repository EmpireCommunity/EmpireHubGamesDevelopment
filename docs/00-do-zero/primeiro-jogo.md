# Seu primeiro jogo, sem IA: Par ou Ímpar

> **Vem mudança por aí.** As regras que você escreve aqui continuam valendo; o código da mesa vai mudar no futuro. Leia [O que vai mudar](../o-que-vai-mudar.md).

Você vai criar um jogo de duas pessoas: cada uma escolhe um número de 0 a 5 em segredo; se a soma for par, vence o PAR. São cinco passos; nos quatro primeiros você vê o resultado.

Antes, faça o [capítulo 0](README.md): ele instala o Node e o editor. Não precisa entender cada linha de código: copie, veja funcionar e depois mude uma coisa de cada vez.

## 1. Copie o modelo

No explorador de arquivos, entre em `templates`, copie a pasta `web-minimal`, cole onde quiser e dê à cópia o nome `par-impar`.

No VS Code, use **File > Open Folder** (Arquivo > Abrir Pasta) e escolha `par-impar`. Depois **Terminal > New Terminal**: o terminal já abre na pasta certa. Se o servidor do capítulo 0 ainda estiver ligado em outra janela, desligue com `Ctrl+C`.

```bash
node dev/server.mjs
```

**O que aparece:** `Abra http://127.0.0.1:8000/dev/`. Abra esse endereço: é o jogo da velha. Deixe o servidor ligado e abra um segundo terminal para os próximos comandos.

## 2. Escreva as regras

As regras são o juiz: dizem o que vale e quem venceu. Abra `rules/src/index.ts`, apague tudo, cole isto e salve:

```ts
// Par ou Ímpar: cada pessoa escolhe um número de 0 a 5 em segredo. Soma par: vence a cadeira 0.
export type Seat = number;
type Context = { randomInt(maxExclusive: number): number };
type State = { picks: (number | null)[]; winner: Seat | null; quit: boolean };
type Step = { state: State; events: object[] };
type Refusal = { ok: false; error: "not_your_turn" | "illegal_move" | "bad_intent" };
type Result = { reason: "normal" | "forfeit"; seats: { seat: Seat; outcome: "win" | "loss"; score: null }[] };

// O que o hub chama. Cada função pode ignorar o que não usa.
type Rules = {
  id: string;
  modes: { id: string; minSeats: number; maxSeats: number; teams: boolean; clock: { kind: "turn"; turnMs: number } }[];
  init(setup: { mode: string; seats: readonly Seat[]; first?: Seat }, ctx: Context): Step;
  apply(state: State, seat: Seat, intent: unknown, ctx: Context): ({ ok: true } & Step) | Refusal;
  legalIntents(state: State, seat: Seat): number[] | null;
  publicView(state: State): { chosen: boolean[]; picks: (number | null)[] | null };
  seatView(state: State, seat: Seat): { pick: number | null };
  toAct(state: State): Seat[];
  timeout(state: State, seat: Seat, ctx: Context): Step;
  forfeit(state: State, seat: Seat, ctx: Context): Step;
  result(state: State): Result | null;
};

const numbers = [0, 1, 2, 3, 4, 5];

// Guarda a escolha. Quando as duas chegam, decide quem venceu.
function choose(state: State, seat: Seat, number: number): Step {
  const picks = [...state.picks];
  picks[seat] = number;
  const even = picks[0] ?? null;
  const odd = picks[1] ?? null;
  if (even === null || odd === null) {
    // O evento é público: diz quem escolheu, nunca o número.
    return { state: { ...state, picks }, events: [{ type: "chose", seat }] };
  }
  const winner = (even + odd) % 2 === 0 ? 0 : 1;
  return { state: { ...state, picks, winner }, events: [{ type: "reveal", picks, winner }] };
}

// Quem ainda precisa jogar.
function toAct(state: State): Seat[] {
  return state.winner === null ? [0, 1].filter((seat) => state.picks[seat] === null) : [];
}

export const rules: Rules = {
  id: "par-impar",
  modes: [{ id: "par-impar-classico", minSeats: 2, maxSeats: 2, teams: false, clock: { kind: "turn", turnMs: 30_000 } }],

  init() {
    return { state: { picks: [null, null], winner: null, quit: false }, events: [] };
  },

  // A jogada chega do computador de quem joga: confira tudo antes de usar.
  apply(state, seat, intent) {
    if (state.winner !== null) return { ok: false, error: "illegal_move" };
    if (!toAct(state).includes(seat)) return { ok: false, error: "not_your_turn" };
    const { type, number, ...rest } = (intent ?? {}) as { type?: unknown; number?: unknown };
    if (type !== "choose" || typeof number !== "number" || !numbers.includes(number) || Object.keys(rest).length > 0) {
      return { ok: false, error: "bad_intent" };
    }
    return { ok: true, ...choose(state, seat, number) };
  },

  legalIntents(state, seat) {
    return toAct(state).includes(seat) ? numbers : null;
  },

  // O que todos veem: os números só aparecem quando a partida acaba.
  publicView(state) {
    return {
      chosen: state.picks.map((pick) => pick !== null),
      picks: state.winner === null ? null : state.picks,
    };
  },

  // O que só o dono da cadeira vê.
  seatView(state, seat) {
    return { pick: state.picks[seat] ?? null };
  },

  toAct,

  // O tempo acabou: joga um número sorteado.
  timeout(state, seat, ctx) {
    if (!toAct(state).includes(seat)) return { state, events: [] };
    return choose(state, seat, ctx.randomInt(numbers.length));
  },

  forfeit(state, seat) {
    if (state.winner !== null) return { state, events: [] };
    return { state: { ...state, winner: 1 - seat, quit: true }, events: [] };
  },

  result(state) {
    if (state.winner === null) return null;
    return {
      reason: state.quit ? "forfeit" : "normal",
      seats: [0, 1].map((seat) => ({ seat, outcome: seat === state.winner ? "win" : "loss", score: null })),
    };
  },
};
```

Agora os testes, que jogam sozinhos para conferir o juiz. Abra `rules/src/rules.test.ts`, apague tudo, cole e salve:

```ts
// O CI usa o Vitest; no seu computador, o Node basta. Os nomes vêm de variáveis para o tsc não pedir os tipos do Node.
declare const process: { env: Record<string, string | undefined> };
const runner: string = process.env.VITEST ? "vitest" : "node:test";
const checks: string = "node:assert/strict";
const { test } = await import(runner);
const { default: assert } = await import(checks);
import { rules } from "./index.ts";

const ctx = { randomInt: () => 0 };
const start = () => rules.init({ mode: "par-impar-classico", seats: [0, 1] }, ctx).state;
type State = ReturnType<typeof start>;
const play = (state: State, seat: number, number: unknown) => rules.apply(state, seat, { type: "choose", number }, ctx);

// Faz uma jogada que tem de ser aceita e devolve o novo estado.
function accepted(state: State, seat: number, number: number): State {
  const applied = play(state, seat, number);
  if (!applied.ok) throw new Error(applied.error);
  return applied.state;
}

test("soma par dá a vitória à cadeira 0", () => {
  const end = accepted(accepted(start(), 0, 2), 1, 4);
  assert.equal(rules.result(end)?.seats[0]?.outcome, "win");
});

test("o número fica escondido até os dois escolherem", () => {
  const first = play(start(), 0, 3);
  if (!first.ok) throw new Error(first.error);
  assert.equal(rules.publicView(first.state).picks, null);
  assert.deepEqual(first.events, [{ type: "chose", seat: 0 }]);
});

test("jogada errada é recusada", () => {
  assert.deepEqual(play(start(), 0, 99), { ok: false, error: "bad_intent" });
  assert.deepEqual(play(start(), 0, "1"), { ok: false, error: "bad_intent" });
  assert.deepEqual(play(accepted(start(), 0, 1), 0, 2), { ok: false, error: "not_your_turn" });
});
```

```bash
node --test rules/src/rules.test.ts
```

**O que aparece:** três linhas com `✔` e, no fim, `pass 3` e `fail 0`. Se aparecer `✖`, compare o seu arquivo com o texto acima.

Se recarregar a página agora, o tabuleiro da velha aparece vazio, diz "Vez do oponente" e não reage. É esperado: as regras mudaram e a tela ainda não.

## 3. Escreva a tela

Abra `web/index.js`, apague tudo, cole e salve:

```js
// A mesa só desenha o que chega e avisa o número tocado. Quem decide são as regras.
// A página vem do hub e só tem <div id="root">: a tela é montada aqui, sem innerHTML.
function element(tag, id, className) {
  const node = document.createElement(tag);
  node.id = id;
  node.className = className;
  return node;
}
const status = element("p", "status", "status");
const choices = element("div", "choices", "choices");
const reveal = element("p", "reveal", "reveal");
status.setAttribute("role", "status");
reveal.setAttribute("role", "status");
status.textContent = "Aguardando partida";
const table = element("main", "table", "table");
table.append(status, choices, reveal);
document.getElementById("root").append(table);
let seq = 0;
let me = null;

function send(type, fields = {}) {
  window.EmpireBridge.send(JSON.stringify({ v: 1, type, ...fields }));
}

// Um botão para cada número.
const buttons = [0, 1, 2, 3, 4, 5].map((number) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = number;
  button.disabled = true;
  button.addEventListener("click", () => {
    buttons.forEach((other) => { other.disabled = true; });
    send("intent", { seq, intent: { type: "choose", number } });
  });
  choices.append(button);
  return button;
});

function draw(message) {
  const { view, secret } = message;
  const mine = secret ? secret.view.pick : null;
  const legal = secret?.legal ?? [];
  buttons.forEach((button, number) => {
    button.disabled = !legal.includes(number);
    button.classList.toggle("is-chosen", number === mine);
  });
  if (me === null) status.textContent = "Observando";
  else status.textContent = me === 0 ? "Você é o PAR" : "Você é o ÍMPAR";
  if (view.picks) {
    const sum = view.picks[0] + view.picks[1];
    reveal.textContent = `${view.picks[0]} + ${view.picks[1]} = ${sum}: ${sum % 2 === 0 ? "par" : "ímpar"}`;
  } else {
    reveal.textContent = mine === null ? "Escolha um número" : "Esperando a outra pessoa";
  }
}

window.EmpireBridge.subscribe((json) => {
  const message = JSON.parse(json);
  if (message.type === "table") me = message.yourSeat;
  if (message.type === "update") {
    seq = message.seq;
    draw(message);
    send("animated", { seq });
  }
  if (message.type === "rejected") status.textContent = "Jogada recusada";
  if (message.type === "result" && me !== null) {
    const won = message.result.seats.find((seat) => seat.seat === me).outcome === "win";
    status.textContent = won ? "Você venceu!" : "Você perdeu";
  }
});
send("ready");
```

**O que aparece** ao recarregar a página (`F5`): "Você é o PAR" e seis botões pequenos. Toque num número: o computador joga pela outra pessoa, a soma aparece e a tela diz se você venceu. O botão **Nova partida** recomeça. O jogo já funciona.

## 4. Dê a aparência

Abra `web/style.css`, apague tudo, cole e salve:

```css
/* Hallmark · v2.0.0 · custom · playful · app · six number buttons */
/* critique: status on top, six large buttons, the sum below */
:root {
  --bg: #e8ecf1;
  --button: #f8f9fc;
  --line: #2a3142;
  --ink: #1b2230;
  --chosen: #e2dcf8;
  --font-body: system-ui, sans-serif;
}

* { box-sizing: border-box; }

html,
body {
  margin: 0;
  overflow-x: clip;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-body);
}

.table {
  min-height: 100dvh;
  display: grid;
  place-content: center;
  gap: 16px;
  padding: 16px;
  text-align: center;
}

.status,
.reveal {
  margin: 0;
  min-height: 28px;
  font-size: 20px;
  font-weight: 700;
}

.choices {
  display: grid;
  grid-template-columns: repeat(3, 72px);
  gap: 8px;
  justify-content: center;
}

.choices button {
  height: 64px;
  border: 2px solid var(--line);
  border-radius: 8px;
  background: var(--button);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 24px;
  cursor: pointer;
}

.choices button:hover:not(:disabled),
.choices button.is-chosen { background: var(--chosen); }
.choices button:active:not(:disabled) { transform: translateY(1px); }
.choices button:focus-visible { outline: 4px solid var(--line); outline-offset: 2px; }
.choices button:disabled { cursor: default; opacity: 0.6; }
.choices button.is-chosen:disabled { opacity: 1; }
```

**O que aparece** ao recarregar: os seis botões ficam grandes, em duas fileiras, e o número escolhido fica roxo claro.

Não mude a pasta `dev/`: a página de desenvolvimento usa o seu `rules/src/index.ts`, então o que você mudar nas regras vale na tela.

## 5. Diga que jogo é

Este passo não muda a tela: ele prepara o jogo para ser enviado um dia.

Em `rules/package.json`, troque `@empirehub/rules-velha` por `@empirehub/rules-par-impar`.

Abra `game.ini`, apague tudo, cole e salve:

```ini
[game]
schema = 1
id = par-impar
name = Par ou Ímpar
version = 1.0.0
active = true
runtime = web
entry = index.js
categories = bar
description = Escolha um número em segredo e veja se a soma é par ou ímpar.
cover = cover.webp
author = Seu nome
licence = MIT

[how_to_play]
step_1 = Cada pessoa escolhe um número de 0 a 5 em segredo.
step_2 = Se a soma for par, vence o PAR; se for ímpar, vence o ÍMPAR.

[mode.par-impar-classico]
name = Clássico
help = Uma rodada entre duas pessoas: par contra ímpar.
min_players = 2
max_players = 2
teams = false
clock = turn
turn_ms = 30000
```

Em `README.md`, apague o texto e escreva com as suas palavras como se joga. A capa (`cover.webp`) continua a do jogo da velha: troque depois por uma imagem WebP sua, de até 100 KiB.

## Mude uma coisa

- Números de 0 a 10: em `rules/src/index.ts` **e** em `web/index.js`, troque `[0, 1, 2, 3, 4, 5]` por `[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]`.
- Cor dos botões escolhidos: `--chosen` em `web/style.css`.

Depois de cada mudança, salve, recarregue a página e rode os testes.

## Enviar

Hoje o hub ainda não recebe jogos novos por este caminho. O que você pode enviar já é a [ideia](../07-enviar-um-jogo/ideias.md). Quando o caminho abrir, siga [Enviar um jogo](../07-enviar-um-jogo/branch-fork-pr.md).

---

Antes de aumentar o seu jogo, veja [quanto ele pode pesar e como medir](../05-qualidade/peso-e-desempenho.md).

**Próximo passo:** entenda o que você copiou em [3. O contrato](../03-o-contrato/README.md).
