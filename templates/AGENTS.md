# Jogo feito a partir de um template do EmpireHub

Guia rápido para agentes de IA. Vale para o template Godot e para o web.

## Arquitetura

- `game.ini`: manifesto do jogo, conferido pelo validador do EmpireHubGames.
- `rules/`: regras em TypeScript puro, sem dependências, rodam no servidor.
- `godot/` ou `web/`: a mesa. Só desenha `view`, `events` e `secret` e envia `intent` e `animated` pela ponte `window.EmpireBridge` (`v: 1`).
- `dev/`: página que faz o papel do hub usando `rules/src/index.ts`. Ligue com `node dev/server.mjs`.
- Não altere `godot/bridge/`; nenhum outro arquivo cita `JavaScriptBridge`.
- Um jogo web é `web/index.js` (módulo), `web/style.css` e mídia. Sem arquivos `.html`: o hub dá a página, com `<div id="root">`, e o `window.EmpireBridge`.
- Na web, sem `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval` nem `new Function`: no hub eles falham.
- O jogo não guarda nada: nada de `user://`, `localStorage`, cookies ou IndexedDB.

## Regras invioláveis

- Regras puras: sem I/O, sem `Date`, sem `Math.random` (use só `ctx.randomInt`).
- `State` em JSON puro; nunca mute o estado recebido.
- Nunca lance exceção em `apply`; valide tudo e retorne `bad_intent` para entrada ruim.
- Nada oculto em `publicView` ou `events`; segredo de uma cadeira sai apenas por `seatView`.
- Nomes de jogador como texto puro (nunca BBCode nem `innerHTML`).
- `animate: false` sem efeitos nem sons; respeite `reducedMotion`.
- Mesa legível em `390×844` e `844×390`, com toque e teclado.

## Verificação

```bash
node --test rules/src/rules.test.ts
godot --headless --path godot --import                                   # só no template Godot
godot --headless --path godot --script res://tests/run_tests.gd          # só no template Godot
gitleaks git --pre-commit --staged --redact
```

O Godot pode sair com código `0` mesmo em erro: o log não pode ter `ERROR:` e precisa terminar em `OK`.
