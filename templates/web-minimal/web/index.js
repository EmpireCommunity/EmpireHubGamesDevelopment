(() => {
  "use strict";

  const VERSION = 1;
  // A página vem do hub e só tem <div id="root">: monte a tela aqui, sem innerHTML.
  const table = document.createElement("main");
  table.className = "table";
  const statusEl = document.createElement("p");
  statusEl.id = "status";
  statusEl.className = "status";
  statusEl.setAttribute("role", "status");
  statusEl.textContent = "Aguardando partida";
  const boardEl = document.createElement("div");
  boardEl.id = "board";
  boardEl.className = "board";
  boardEl.setAttribute("role", "grid");
  boardEl.setAttribute("aria-label", "Tabuleiro 3 por 3");
  table.append(statusEl, boardEl);
  document.getElementById("root").append(table);

  const state = {
    seq: 0,
    yourSeat: null,
    seats: [],
    board: Array(9).fill(null),
    marks: {},
    lastMove: null,
    winLine: [],
    legal: [],
    pending: false,
    reducedMotion: false,
    result: null,
  };

  const cells = [];
  for (let i = 0; i < 9; i += 1) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cell";
    btn.setAttribute("role", "gridcell");
    btn.setAttribute("aria-label", `Casa ${i + 1}`);
    btn.addEventListener("click", () => tryPlay(i));
    btn.addEventListener("keydown", (event) => handleKey(event, i));
    cells.push(btn);
    boardEl.appendChild(btn);
  }

  function svgMark(mark) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 64 64");
    svg.setAttribute("aria-hidden", "true");
    if (mark === "X") {
      const l1 = document.createElementNS(ns, "line");
      l1.setAttribute("x1", "12"); l1.setAttribute("y1", "12");
      l1.setAttribute("x2", "52"); l1.setAttribute("y2", "52");
      l1.setAttribute("stroke-width", "9"); l1.setAttribute("stroke-linecap", "round");
      l1.setAttribute("class", "mark-x");
      const l2 = document.createElementNS(ns, "line");
      l2.setAttribute("x1", "52"); l2.setAttribute("y1", "12");
      l2.setAttribute("x2", "12"); l2.setAttribute("y2", "52");
      l2.setAttribute("stroke-width", "9"); l2.setAttribute("stroke-linecap", "round");
      l2.setAttribute("class", "mark-x");
      svg.append(l1, l2);
    } else {
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", "32"); c.setAttribute("cy", "32"); c.setAttribute("r", "20");
      c.setAttribute("fill", "none"); c.setAttribute("stroke-width", "9");
      c.setAttribute("class", "mark-o");
      svg.append(c);
    }
    return svg;
  }

  function send(type, fields = {}) {
    window.EmpireBridge.send(JSON.stringify({ v: VERSION, type, ...fields }));
  }

  function canAct() {
    return state.result === null && !state.pending && state.yourSeat !== null && state.legal.length > 0;
  }

  function seatName(seat) {
    const entry = state.seats.find((s) => s.seat === seat);
    return entry ? String(entry.name).slice(0, 20) : "Jogador";
  }

  function statusText() {
    if (state.result) {
      if (state.result.reason === "draw") return "Empate";
      const winner = state.result.seats.find((s) => s.outcome === "win");
      if (!winner) return "Partida encerrada";
      if (state.yourSeat !== null && winner.seat === state.yourSeat) return "Você venceu!";
      return `${seatName(winner.seat)} venceu`;
    }
    if (state.yourSeat === null) return "Observando";
    if (state.pending) return "Enviando...";
    return state.legal.length > 0 ? "Sua vez" : "Vez do oponente";
  }

  function render() {
    document.body.classList.toggle("reduced-motion", state.reducedMotion);
    // textContent evita XSS vindo de nomes de jogadores.
    statusEl.textContent = statusText();
    for (let i = 0; i < 9; i += 1) {
      const btn = cells[i];
      const owner = state.board[i];
      const playable = canAct() && state.legal.includes(i);
      btn.disabled = !playable;
      btn.classList.toggle("is-win", state.winLine.includes(i));
      btn.classList.toggle("is-last", state.lastMove === i && state.winLine.length === 0);
      btn.replaceChildren();
      if (owner !== null) {
        const mark = state.marks[owner] ?? (owner === 0 ? "X" : "O");
        btn.appendChild(svgMark(mark));
        btn.setAttribute("aria-label", `Casa ${i + 1}: ${mark}`);
      } else {
        btn.setAttribute("aria-label", playable ? `Casa ${i + 1}: vazia, jogar aqui` : `Casa ${i + 1}: vazia`);
      }
    }
  }

  function tryPlay(cell) {
    if (!canAct() || !state.legal.includes(cell)) return;
    state.pending = true;
    render();
    send("intent", { seq: state.seq, intent: { type: "play", cell } });
  }

  function handleKey(event, index) {
    const move = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 3, ArrowUp: -3 }[event.key];
    if (move !== undefined) {
      event.preventDefault();
      let next = index;
      for (let step = 0; step < 9; step += 1) {
        next = (next + move + 9) % 9;
        if (!cells[next].disabled) {
          cells[next].focus();
          return;
        }
      }
    } else if (event.key === "Escape") {
      cells[index].blur();
    }
  }

  function parseMessage(raw) {
    if (typeof raw !== "string") return null;
    try {
      const msg = JSON.parse(raw);
      if (!msg || typeof msg !== "object" || msg.v !== VERSION || typeof msg.type !== "string") return null;
      return msg;
    } catch {
      return null;
    }
  }

  function onMessage(raw) {
    const msg = parseMessage(raw);
    if (!msg) return;

    if (msg.type === "table" && Array.isArray(msg.seats)) {
      state.yourSeat = Number.isInteger(msg.yourSeat) ? msg.yourSeat : null;
      state.seats = msg.seats.filter((s) => s && Number.isInteger(s.seat) && typeof s.name === "string");
      render();
    } else if (msg.type === "update" && Number.isInteger(msg.seq) && msg.view && Array.isArray(msg.view.board) && msg.view.board.length === 9) {
      state.seq = msg.seq;
      state.board = msg.view.board.map((v) => (Number.isInteger(v) ? v : null));
      state.marks = {};
      if (Array.isArray(msg.view.marks)) {
        for (const entry of msg.view.marks) {
          if (entry && Number.isInteger(entry.seat) && (entry.mark === "X" || entry.mark === "O")) {
            state.marks[entry.seat] = entry.mark;
          }
        }
      }
      state.lastMove = Number.isInteger(msg.view.lastMove) ? msg.view.lastMove : null;
      state.winLine = Array.isArray(msg.view.winLine) ? msg.view.winLine.filter((n) => Number.isInteger(n) && n >= 0 && n < 9) : [];
      state.legal = msg.secret && Array.isArray(msg.secret.legal) ? msg.secret.legal.filter((n) => Number.isInteger(n) && n >= 0 && n < 9) : [];
      state.pending = false;
      state.result = null;
      render();
      const delay = msg.animate && !state.reducedMotion ? 160 : 0;
      setTimeout(() => send("animated", { seq: state.seq }), delay);
    } else if (msg.type === "rejected" && msg.seq === state.seq) {
      state.pending = false;
      render();
      statusEl.textContent = "Jogada recusada";
      if (!state.reducedMotion) {
        boardEl.classList.remove("is-shaking");
        void boardEl.offsetWidth;
        boardEl.classList.add("is-shaking");
      }
    } else if (msg.type === "result" && msg.result && Array.isArray(msg.result.seats)) {
      state.result = msg.result;
      state.legal = [];
      state.pending = false;
      render();
    } else if (msg.type === "settings" && typeof msg.reducedMotion === "boolean") {
      state.reducedMotion = msg.reducedMotion;
      render();
    }
  }

  render();
  window.EmpireBridge.subscribe(onMessage);
  send("ready");
})();
