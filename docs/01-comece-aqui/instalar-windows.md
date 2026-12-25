# Instalar as ferramentas no Windows

Você precisa de: **Godot 4.8-stable** (com os templates de exportação web), **Node.js 26**, **pnpm**, **Git for Windows** (que inclui o Git Bash), **Python 3** e **gitleaks**.

> **Use o Git Bash para rodar os scripts:** tanto o `godot-claude-kit` quanto os comandos deste guia usam sintaxe bash. O Git Bash já vem com o Git for Windows.

## 1. Git, Node.js 26, pnpm, Python 3 e gitleaks

Você pode instalar pelo `winget` no PowerShell (ou baixar os instaladores oficiais de cada site):

- **Git for Windows:** [git-scm.com/download/win](https://git-scm.com/download/win)
- **Node.js 26:** [nodejs.org](https://nodejs.org/)
- **pnpm:** [pnpm.io/installation](https://pnpm.io/installation)
- **Python 3:** [python.org/downloads/windows](https://www.python.org/downloads/windows/)
- **gitleaks:** [github.com/gitleaks/gitleaks/releases](https://github.com/gitleaks/gitleaks/releases)

## 2. Godot 4.8-stable e templates web

Baixe os dois arquivos oficiais em [github.com/godotengine/godot-builds/releases](https://github.com/godotengine/godot-builds/releases/tag/4.8-stable):

- Editor: `Godot_v4.8-stable_win64.exe.zip`
- Templates: `Godot_v4.8-stable_export_templates.tpz`

O zip traz dois executáveis:

- `Godot_v4.8-stable_win64.exe`: para abrir a janela do editor.
- `Godot_v4.8-stable_win64_console.exe`: **use este no terminal**, no Git Bash e em automações. A versão sem `_console` devolve o prompt imediatamente sem mostrar logs nem erros.

Se quiser usar scripts que leem `GODOT_BIN`, aponte a variável para o executável de console no Git Bash:

```bash
export GODOT_BIN="/c/caminho/para/Godot_v4.8-stable_win64_console.exe"
```

Extraia apenas os templates web sem threads para `%APPDATA%\Godot\export_templates\4.8.stable`:

```bash
dest="$APPDATA/Godot/export_templates/4.8.stable"
mkdir -p "$dest"
unzip -q -j Godot_v4.8-stable_export_templates.tpz 'templates/web_nothreads_*' templates/version.txt -d "$dest"
```

## 3. Conferência rápida

No Git Bash:

```bash
"$GODOT_BIN" --version && node --version && pnpm --version && python --version && gitleaks version && git --version
```

> **Python no Windows:** o comando é `python`. Onde este guia escreve `python3`, use `python`.

> **Dica de fim de linha:** deixe o Git configurado para não converter arquivos `.gd`, `.tscn` e `.sh` para CRLF (`git config --global core.autocrlf input`).

> **Nota:** os comandos específicos de Windows acima seguem os READMEs oficiais e não foram executados em uma máquina Windows nesta revisão. Se algum caminho mudar na sua instalação, abra um PR corrigindo esta página.

---

**Próximo passo:** vá para [Primeira execução](primeira-execucao.md).
