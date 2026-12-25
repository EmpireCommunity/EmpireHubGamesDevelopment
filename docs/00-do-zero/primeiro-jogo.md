# Seu primeiro jogo, sem IA: Par ou Ímpar

Você vai criar um jogo de duas pessoas: cada uma escolhe um número de 0 a 5 em segredo; se a soma for par, vence o PAR. São seis passos; quase todos terminam com algo que você vê.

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

const numbers = [0, 1, 2, 3, 4, 5];

// Guarda a escolha. Quando as duas chegam, decide quem venceu.
function choose(state: State, seat: Seat, number: number) {
  const picks = [...state.picks];
  picks[seat] = number;
  const [even, odd] = picks;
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

export const rules = {
  id: "par-impar",
  modes: [{ id: "par-impar-classico", minSeats: 2, maxSeats: 2, teams: false, clock: { kind: "turn", turnMs: 30_000 } }],

  init(_setup: { mode: string; seats: readonly Seat[]; first?: Seat }, _ctx: Context) {
    const state: State = { picks: [null, null], winner: null, quit: false };
    return { state, events: [] };
  },

  // A jogada chega do computador de quem joga: confira tudo antes de usar.
  apply(state: State, seat: Seat, intent: unknown, _ctx: Context) {
    if (state.winner !== null) return { ok: false as const, error: "illegal_move" as const };
    if (!toAct(state).includes(seat)) return { ok: false as const, error: "not_your_turn" as const };
    const { type, number, ...rest } = (intent ?? {}) as { type?: unknown; number?: unknown };
    if (type !== "choose" || typeof number !== "number" || !numbers.includes(number) || Object.keys(rest).length > 0) {
      return { ok: false as const, error: "bad_intent" as const };
    }
    return { ok: true as const, ...choose(state, seat, number) };
  },

  legalIntents(state: State, seat: Seat) {
    return toAct(state).includes(seat) ? numbers : null;
  },

  // O que todos veem: os números só aparecem quando a partida acaba.
  publicView(state: State) {
    return {
      chosen: state.picks.map((pick) => pick !== null),
      picks: state.winner === null ? null : state.picks,
    };
  },

  // O que só o dono da cadeira vê.
  seatView(state: State, seat: Seat) {
    return { pick: state.picks[seat] ?? null };
  },

  toAct,

  // O tempo acabou: joga um número sorteado.
  timeout(state: State, seat: Seat, ctx: Context) {
    if (!toAct(state).includes(seat)) return { state, events: [] };
    return choose(state, seat, ctx.randomInt(numbers.length));
  },

  forfeit(state: State, seat: Seat, _ctx: Context) {
    if (state.winner !== null) return { state, events: [] };
    return { state: { ...state, winner: 1 - seat, quit: true }, events: [] };
  },

  result(state: State) {
    if (state.winner === null) return null;
    return {
      reason: state.quit ? ("forfeit" as const) : ("normal" as const),
      seats: [0, 1].map((seat) => ({ seat, outcome: seat === state.winner ? ("win" as const) : ("loss" as const), score: null })),
    };
  },
};
```

Agora os testes, que jogam sozinhos para conferir o juiz. Abra `rules/src/rules.test.ts`, apague tudo, cole e salve:

```ts
import assert from "node:assert/strict";
// O CI usa o Vitest; no seu computador, o Node basta.
const { test } = await import(process.env.VITEST ? "vitest" : "node:test");
import { rules } from "./index.ts";

const ctx = { randomInt: () => 0 };
const start = () => rules.init({ mode: "par-impar-classico", seats: [0, 1] }, ctx).state;
const play = (state, seat, number) => rules.apply(state, seat, { type: "choose", number }, ctx);

test("soma par dá a vitória à cadeira 0", () => {
  const first = play(start(), 0, 2);
  const second = play(first.state, 1, 4);
  assert.equal(rules.result(second.state).seats[0].outcome, "win");
});

test("o número fica escondido até os dois escolherem", () => {
  const first = play(start(), 0, 3);
  assert.equal(rules.publicView(first.state).picks, null);
  assert.deepEqual(first.events, [{ type: "chose", seat: 0 }]);
});

test("jogada errada é recusada", () => {
  assert.equal(play(start(), 0, 99).error, "bad_intent");
  assert.equal(play(start(), 0, "1").error, "bad_intent");
  assert.equal(play(play(start(), 0, 1).state, 0, 2).error, "not_your_turn");
});
```

```bash
node --test rules/src/rules.test.ts
```

**O que aparece:** três linhas com `✔` e, no fim, `pass 3` e `fail 0`. Se aparecer `✖`, compare o seu arquivo com o texto acima.

Se recarregar a página agora, o tabuleiro da velha aparece vazio, diz "Vez do oponente" e não reage. É esperado: as regras mudaram e a mesa ainda não.

## 3. Escreva a tela

Abra `web/index.html`, apague tudo, cole e salve:

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Par ou Ímpar</title>
  <meta name="description" content="Escolha um número de 0 a 5 e veja se a soma é par ou ímpar.">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="table">
    <p id="status" class="status" role="status">Aguardando partida</p>
    <div id="choices" class="choices"></div>
    <p id="reveal" class="reveal" role="status"></p>
  </main>
  <script src="bridge.js"></script>
  <script src="game.js"></script>
</body>
</html>
```

**O que aparece** ao recarregar a página (`F5`): a tela do jogo da velha some e fica só "Aguardando partida".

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

**O que aparece** ao recarregar: a tela continua quase igual, com "Aguardando partida". O estilo dos botões só aparece no passo 5, quando eles passam a existir.

## 5. Ligue os botões

Abra `web/game.js`, apague tudo, cole e salve:

```js
// A mesa só desenha o que chega e avisa o número tocado. Quem decide são as regras.
const status = document.getElementById("status");
const reveal = document.getElementById("reveal");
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
  document.getElementById("choices").append(button);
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

**O que aparece** ao recarregar: seis botões e "Você é o PAR". Toque num número: o computador joga pela outra pessoa, a soma aparece e a tela diz se você venceu. O botão **Nova partida** recomeça.

Não mude `web/bridge.js` nem a pasta `dev/`: a página de desenvolvimento usa o seu `rules/src/index.ts`, então o que você mudar nas regras vale na tela.

## 6. Diga que jogo é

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
entry = index.html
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

- Números de 0 a 10: em `rules/src/index.ts` **e** em `web/game.js`, troque `[0, 1, 2, 3, 4, 5]` por `[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]`.
- Cor dos botões escolhidos: `--chosen` em `web/style.css`.

Depois de cada mudança, salve, recarregue a página e rode os testes.

## Enviar

Hoje o hub ainda não recebe jogos novos por este caminho. O que você pode enviar já é a [ideia](../07-enviar-um-jogo/ideias.md). Quando o caminho abrir, siga [Enviar um jogo](../07-enviar-um-jogo/branch-fork-pr.md).

---

**Próximo passo:** entenda o que você copiou em [3. O contrato](../03-o-contrato/README.md).
