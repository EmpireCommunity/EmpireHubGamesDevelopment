# Instalar as ferramentas no Linux

Você precisa de: **Godot 4.8-stable** (com os templates de exportação web), **Node.js 26**, **pnpm**, **Git**, **Python 3** (para servir arquivos localmente) e **gitleaks** (para conferir segredos antes de cada commit).

## 1. Pacotes básicos

Em distribuições baseadas em Debian/Ubuntu:

```bash
sudo apt-get update
sudo apt-get install -y git curl unzip python3
```

## 2. Node.js 26 e pnpm

Recomendamos usar a versão 26 do Node.js (em desenvolvimento neste guia: `v26.12.1`) e habilitar o `pnpm`:

```bash
node --version
pnpm --version
```

Se ainda não tiver o Node.js 26, instale pelos pacotes oficiais em [nodejs.org](https://nodejs.org/) ou por um gerenciador de versões como `nvm`/`fnm`. Depois, instale o `pnpm` conforme o site oficial em [pnpm.io/installation](https://pnpm.io/installation).

## 3. Godot 4.8-stable e templates web

Baixe os dois arquivos oficiais da release **`4.8-stable`** em [github.com/godotengine/godot-builds/releases](https://github.com/godotengine/godot-builds/releases/tag/4.8-stable):

- Editor: `Godot_v4.8-stable_linux.x86_64.zip`
- Templates: `Godot_v4.8-stable_export_templates.tpz`

Extraia o editor e coloque-o no seu `PATH` como `godot` (por exemplo em `~/.local/bin/godot`). Depois instale apenas os templates web sem threads, exatamente como o CI faz:

```bash
dest="$HOME/.local/share/godot/export_templates/4.8.stable"
mkdir -p "$dest"
unzip -q -j Godot_v4.8-stable_export_templates.tpz 'templates/web_nothreads_*' templates/version.txt -d "$dest"
```

Confira que o comando `godot` responde com a versão certa:

```bash
godot --version
# saída esperada (exemplo): 4.8.stable.official.6b1d9928d
```

> **Dica:** o arquivo `SHA512-SUMS.txt` da release oficial permite conferir a integridade do download com `sha512sum -c`.

## 4. gitleaks

Baixe o binário oficial para Linux em [github.com/gitleaks/gitleaks/releases](https://github.com/gitleaks/gitleaks/releases) (testado aqui na versão `8.30.1`) e coloque no seu `PATH`. Confira:

```bash
gitleaks version
# saída esperada: 8.30.1
```

## Conferência rápida

Rode tudo de uma vez para confirmar que o ambiente está pronto:

```bash
godot --version && node --version && pnpm --version && python3 --version && gitleaks version && git --version
```

---

**Próximo passo:** vá para [Primeira execução](primeira-execucao.md).
