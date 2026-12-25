# Instalar as ferramentas no macOS

Você precisa de: **Godot 4.8-stable** (com os templates de exportação web), **Node.js 26**, **pnpm**, **Git**, **Python 3** e **gitleaks**.

## 1. Git, Python 3, Node.js e gitleaks

Com [Homebrew](https://brew.sh/):

```bash
brew install git python node pnpm gitleaks
```

Confira que o Node está na versão 26 (se o Homebrew trouxer outra versão, use `nvm`/`fnm` ou o instalador oficial de [nodejs.org](https://nodejs.org/)).

## 2. Godot 4.8-stable e templates web

Baixe a release **`4.8-stable`** em [github.com/godotengine/godot-builds/releases](https://github.com/godotengine/godot-builds/releases/tag/4.8-stable):

- Editor: `Godot_v4.8-stable_macos.universal.zip`
- Templates: `Godot_v4.8-stable_export_templates.tpz`

Mova `Godot.app` para `/Applications/`. Para ter o comando `godot` no terminal, crie um link simbólico:

```bash
sudo ln -s /Applications/Godot.app/Contents/MacOS/Godot /usr/local/bin/godot
```

Extraia apenas os templates web sem threads para a pasta padrão do Godot no macOS:

```bash
dest="$HOME/Library/Application Support/Godot/export_templates/4.8.stable"
mkdir -p "$dest"
unzip -q -j Godot_v4.8-stable_export_templates.tpz 'templates/web_nothreads_*' templates/version.txt -d "$dest"
```

## 3. Conferência rápida

```bash
godot --version && node --version && pnpm --version && python3 --version && gitleaks version && git --version
```

A linha do Godot deve começar com `4.8.stable`.

> **Nota:** os comandos acima para macOS seguem a documentação oficial do Godot e não foram executados em uma máquina macOS nesta revisão. Se algum passo diferir na sua versão do macOS, abra um PR corrigindo esta página.

---

**Próximo passo:** vá para [Primeira execução](primeira-execucao.md).
