# Kit `hibi/godot-claude-kit`

No Godot 4, o código de saída `0` **não prova** que tudo compilou ou que os testes passaram: o motor pode sair com `0` mesmo quando um script tem erro de sintaxe ou um shader não compila.

O [`hibi/godot-claude-kit`](https://github.com/hibi/godot-claude-kit) (MIT) resolve exatamente isso: ele ensina a IA (e você) a rodar cenas Godot julgando o **log real** e a produzir um veredito confiável (`PASS`, `FAIL` ou `UNVERIFIED`). Ele não usa servidor MCP.

Requer **Godot 4.4+** (no EmpireHub usamos `4.8-stable`), **bash** (no Windows, Git Bash) e `godot` no `PATH` ou na variável `GODOT_BIN` (no Windows, o executável `*_console.exe`).

## Instalação no Claude Code

Comandos exatos do README oficial:

```text
/plugin marketplace add hibi/godot-claude-kit
/plugin install godot-kit@godot-claude-kit
```

As skills ficam disponíveis como:

- `/godot-kit:godot-run`
- `/godot-kit:godot-headless-harness`
- `/godot-kit:godot-multiplayer-harness`
- `/godot-kit:godot-unit-tests`
- `/godot-kit:godot-screenshot`
- `/godot-kit:godot-ci`

Além do agente somente leitura `gdscript-reviewer`, que aponta avisos e armadilhas silenciosas do GDScript com `arquivo:linha`.

## Uso direto pelo terminal (sem Claude)

A partir de um clone do repositório `hibi/godot-claude-kit`, os comandos oficiais do README são:

```bash
KIT=~/godot-claude-kit    # onde você clonou
bash "$KIT/godot-kit/skills/godot-headless-harness/scaffold.sh" --path . gate
bash "$KIT/godot-kit/skills/godot-run/godot_run.sh" --path . --banner '^PARSE-GATE: PASS' res://tools/ci/parse_gate.tscn
bash "$KIT/godot-kit/skills/godot-ci/ci.sh" --path .
```

## O que o `EmpireHubGames` já usa

No repositório público `EmpireHubGames`, apenas **três** skills foram copiadas (versão `0.3.9`, commit `121589b71fa52ae31aa86de3e56da6268cc9518b`, em `.claude/skills/`):

| Skill | Para que serve no projeto |
|---|---|
| `godot-run` | Roda uma cena sem tela e julga pelo log, não pelo código de saída |
| `godot-headless-harness` | Confere se todo script e shader compila e lista avisos do GDScript |
| `godot-screenshot` | Captura uma cena em PNG e compara com uma imagem de referência (no Linux usa `xvfb-run`) |

As demais ficaram de fora de propósito: `godot-ci` (o workflow modelo baixa o Godot sem conferir a soma SHA-512; o nosso CI confere), `godot-multiplayer-harness` e `godot-unit-tests` (porque os jogos do EmpireHub não usam RPC do Godot, GUT nem gdUnit4).

---

**Próximo passo:** veja exemplos práticos de pedidos em [Prompts de exemplo](prompts-de-exemplo.md).
