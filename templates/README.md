# Templates executáveis

> **Vem mudança por aí.** Está planejada uma engine pública, primeiro para Godot. Os templates de hoje servem para aprender e fazer protótipos. Leia [O que vai mudar](../docs/o-que-vai-mudar.md).

Dois pontos de partida completos e pequenos (Jogo da Velha, `velha`) para você copiar e começar o seu próprio jogo sem precisar do repositório privado da plataforma.

| Pasta | Runtime | Status no hub |
|---|---|---|
| [`godot-minimal/`](godot-minimal/README.md) | Godot 4.8 (recomendado) | Passa no validador; um jogo novo entra no hub quando a equipe o instala |
| [`web-minimal/`](web-minimal/README.md) | HTML/CSS/JS puro (adaptável para React ou Phaser) | Runtime web no hub **Ainda não existe** |

Cada template traz:

- `game.ini` válido segundo o [capítulo 2](../docs/02-o-modulo/README.md);
- `cover.webp` de exemplo (< 100 KiB);
- `rules/` com regras puras em TypeScript + testes (`node --test`);
- `godot/` ou `web/` com a mesa que fala pela ponte `window.EmpireBridge` (`v: 1`);
- `dev/` com uma página de desenvolvimento que faz o papel do hub localmente;
- um `README.md` com os comandos.

Nesta pasta, ao lado dos templates, ficam `AGENTS.md`, `CLAUDE.md` (para quem desenvolve com IA) e `.gitignore`. Se a sua pasta de trabalho é sua, fora do EmpireHubGames, copie os três junto. **Não os leve para `games/<id>/`:** o validador recusa arquivos a mais na pasta do jogo.

## Como começar um jogo novo

1. Escolha o `id` do jogo: letras minúsculas, números e `-` (ex.: `palitos`). Veja os [nomes reservados](../docs/02-o-modulo/game-ini.md).
2. No explorador de arquivos, copie a pasta do template (`web-minimal` ou `godot-minimal`), cole onde quiser e dê à cópia o nome do `id`. Para programar e testar, ela pode ficar em qualquer lugar; para [enviar](../docs/07-enviar-um-jogo/README.md), vai para `games/<id>/` no EmpireHubGames. Se for trabalhar fora do EmpireHubGames, copie junto `AGENTS.md`, `CLAUDE.md` e `.gitignore`.
3. Abra a cópia no editor e procure por `velha` em todos os arquivos (no VS Code: `Ctrl+Shift+F`; no macOS, `Cmd+Shift+F`).

4. Troque o que a busca mostrar:

| Onde | O que trocar |
|---|---|
| `game.ini` | `id`, `name`, `description`, `entry` (Godot), passos e modos |
| `rules/package.json` | `name`: `@empirehub/rules-<id>` |
| `rules/src/` | o jogo em si, o `id`, os modos (comece cada `id` de modo pelo do jogo) e os testes |
| Godot: `godot/velha.tscn` e `velha.gd` | renomeie os arquivos e ajuste o caminho do script dentro do `.tscn`, `run/main_scene` e `config/name` no `project.godot` |
| Godot: `godot/model.gd` e `godot/tests/` | o que a mesa lê e os testes |
| Web: `web/` | a tela (`index.js`) e a aparência (`style.css`) |
| `dev/index.html` | só o título |
| `README.md` | o nome e a descrição do jogo |

Não altere `godot/bridge/`.

5. Rode os testes e abra a página `dev/` como diz o `README.md` do template.

A página `dev/` usa o seu `rules/src/index.ts`: o que mudar nas regras vale na tela ao recarregar. Passo a passo com um jogo inteiro: [Par ou Ímpar](../docs/00-do-zero/primeiro-jogo.md).

---

**Próximo passo:** escolha [`godot-minimal/`](godot-minimal/README.md) ou [`web-minimal/`](web-minimal/README.md) e siga para [5. Qualidade](../docs/05-qualidade/README.md).
