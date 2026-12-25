# Template Web mínimo (`velha`)

> **Status:** o runtime web no EmpireHub **Ainda não existe**. Use este template para prototipar em HTML/CSS/JS (ou adaptar para React/Phaser) e testar localmente com a página de desenvolvimento.

## O que tem aqui

- `game.ini`: manifesto do módulo ([validador](../../docs/02-o-modulo/validador.md) disponível na próxima atualização; o hub **ainda não lê** o arquivo).
- `cover.webp`: capa de exemplo (WebP < 100 KiB).
- `rules/`: regras em TypeScript puro + testes (`node --test`).
- `web/`: mesa estática (`index.html`, `style.css`, `game.js` e `bridge.js`, que você **não altera**) falando por `window.EmpireBridge` (`v: 1`).
- `dev/`: a página de desenvolvimento e o seu servidor (`server.mjs`). Ela faz o papel do hub usando o seu `rules/src/index.ts`: você joga como Ana e a outra cadeira joga com o `timeout` das regras. Não precisa mudar nada nela para um jogo novo.
- Instruções para agentes de IA: [`../AGENTS.md`](../AGENTS.md).

## Como rodar

```bash
# 1. Testes das regras (Node 26)
node --test rules/src/rules.test.ts

# 2. Servir e abrir a página de desenvolvimento
node dev/server.mjs
# abra o endereço que ele mostrar: http://127.0.0.1:8000/dev/
```

---

**Próximo passo:** adapte `game.ini`, `rules/` e `web/` para o seu jogo e siga o [Checklist final](../../docs/05-qualidade/checklist.md).
