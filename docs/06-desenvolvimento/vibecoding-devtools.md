# Kit `vibecoding-devtools`

O [`vibecoding-devtools`](https://www.npmjs.com/package/vibecoding-devtools) (MIT) é um kit de regras, skills, hooks e modelos para desenvolvimento com IA em **Claude Code**, **Codex** e **Antigravity**.

Requer **Node.js 22+** e **git**.

## Instalação

Comandos exatos do README oficial da versão `2.4.0`:

```bash
npx vibecoding-devtools@2.4.0 install    # instala pelo painel
npx vibecoding-devtools@2.4.0 update     # reutiliza as escolhas salvas
npx vibecoding-devtools@2.4.0 uninstall  # remove só o que o kit instalou
```

Use `--dry-run` se quiser apenas conferir o plano antes de gravar qualquer arquivo. O instalador detecta automaticamente Claude Code, Codex e Antigravity, mostra o plano e só grava depois da sua confirmação.

## O que o kit instala e por que ajuda

O princípio é simples: o esforço acompanha o risco do que você está mudando.

| Tipo de trabalho | Skills que o kit instala e exige |
|---|---|
| Interface e design | `Impeccable` e `Hallmark` |
| Código | `Ponytail` |
| Risco alto e revisão de segurança | `security-audit` |

Ele também traz:

- **Regras (`rules/`):** risco, testes, modelos e uso enxuto de contexto.
- **Modelos (`templates/`):** `AGENTS.md`, `CLAUDE.md` e `.coderabbit.yaml`.
- **Hooks:** incluindo `secret-scan`, que roda o **`gitleaks`** antes de commits para impedir vazamento de segredos.

> **Em repositório de equipe:** quando instalado no escopo do projeto, os hooks ficam em `.vibecoding-devtools/hooks/` e são registrados nos arquivos de projeto de cada CLI. No Codex, cada pessoa aprova os hooks uma vez em `/hooks`.

---

**Próximo passo:** conheça o plugin do Discord em [Plugin `discord-dev`](discord-dev.md).
