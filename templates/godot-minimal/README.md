# Template Godot mínimo (`velha`)

> **Vem mudança por aí.** Este template será refeito. Use-o para aprender e fazer protótipos. Leia [O que vai mudar](https://github.com/EmpireCommunity/EmpireHubGamesDevelopment/blob/main/docs/o-que-vai-mudar.md).

Um Jogo da Velha completo e enxuto em **Godot 4.8** para servir de ponto de partida. Não depende do repositório privado do EmpireHub.

## O que tem aqui

- `game.ini`: manifesto do módulo, conferido pelo [validador](../../docs/02-o-modulo/validador.md).
- `cover.webp`: capa de exemplo (WebP < 100 KiB).
- `rules/`: regras em TypeScript puro + testes (`node --test`).
- `godot/`: projeto Godot 4.8 (`velha.tscn`, `velha.gd`, `model.gd`, `tests/run_tests.gd`) e a ponte em `godot/bridge/`, que é cópia do EmpireHubGames: **não altere**.
- `dev/`: a página de desenvolvimento e o seu servidor (`server.mjs`). Ela faz o papel do hub usando o seu `rules/src/index.ts`: você joga como Ana e a outra cadeira joga com o `timeout` das regras. Não precisa mudar nada nela para um jogo novo.
- Instruções para agentes de IA: [`../AGENTS.md`](../AGENTS.md).

## Como rodar

Você precisa do Node 26, do Godot 4.8 e dos modelos de exportação (no editor do Godot: Editor > Manage Export Templates > Download and Install).

```bash
# 1. Testes das regras (Node 26)
node --test rules/src/rules.test.ts

# 2. Testes headless do Godot
godot --headless --path godot --import
godot --headless --path godot --script res://tests/run_tests.gd

# 3. Export web
node -e "require('fs').mkdirSync('build/web', { recursive: true })"
godot --headless --path godot --export-release Web ../build/web/index.html

# 4. Servir e abrir a página de desenvolvimento
node dev/server.mjs
# abra o endereço que ele mostrar: http://127.0.0.1:8000/dev/
```

---

**Próximo passo:** adapte `game.ini`, `rules/` e `godot/` para o seu jogo e siga o [Checklist final](../../docs/05-qualidade/checklist.md).
