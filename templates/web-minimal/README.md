# Template Web mínimo (`velha`)

> **Vem mudança por aí.** A integração web fica para depois da engine em Godot. Use este template para aprender e fazer protótipos. Leia [O que vai mudar](https://github.com/EmpireCommunity/EmpireHubGamesDevelopment/blob/main/docs/o-que-vai-mudar.md).

> **Status:** o runtime web no EmpireHub **Ainda não existe**. Use este template para prototipar em HTML/CSS/JS (ou adaptar para React/Phaser) e testar localmente com a página de desenvolvimento.

## O que tem aqui

- `game.ini`: manifesto do módulo, conferido pelo [validador](../../docs/02-o-modulo/validador.md).
- `cover.webp`: capa de exemplo (WebP < 100 KiB).
- `rules/`: regras em TypeScript puro + testes (`node --test`).
- `web/`: o que o jogo envia: `index.js` (a tela) e `style.css`. Sem arquivos `.html`: a página e o `window.EmpireBridge` vêm do hub.
- **Bibliotecas e outros scripts:** todo `.js` e `.mjs` é carregado como módulo. Traga com `import`; um script clássico não roda, então uma biblioteca precisa vir como módulo ES.
- `dev/`: a página de desenvolvimento e o seu servidor (`server.mjs`). Ela monta em volta do seu jogo a mesma página do hub (`frame.html`, `base.css`, `shim.js`) e usa o seu `rules/src/index.ts`: você joga como Ana e a outra cadeira joga com o `timeout` das regras. Não precisa mudar nada nela.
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
