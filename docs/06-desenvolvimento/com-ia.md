# Desenvolver com IA: visão geral

Ferramentas de IA (como Claude Code, Codex ou Antigravity) aceleram bastante a escrita das regras, da cena Godot e dos testes, **desde que você dê um contrato claro e exija prova real de cada execução**.

## Os três complementos recomendados

| Ferramenta | Para que serve |
|---|---|
| [`vibecoding-devtools`](vibecoding-devtools.md) | Regras de risco, testes, varredura de segredos (`gitleaks`), qualidade de código e design |
| [`discord-dev`](discord-dev.md) | Consulta à documentação oficial do Discord e regras de Activities |
| [`hibi/godot-claude-kit`](godot-claude-kit.md) | Rodar cenas Godot sem tela julgando o **log**, não o código de saída |

Nenhum deles é obrigatório para jogar no EmpireHub nem entra no export final do jogo.

## `AGENTS.md` e `CLAUDE.md`

Quando você cria um projeto a partir de um template ([4. Templates executáveis](../../templates/README.md)), a pasta `templates/` traz `AGENTS.md` e `CLAUDE.md` prontos (copie-os junto, se trabalhar fora do EmpireHubGames) para orientar a IA sobre:

- a separação entre regras em TypeScript puro e mesa visual;
- os comandos de teste e export do projeto;
- a regra de nunca expor informações ocultas em `publicView`/`events`;
- o checklist de qualidade antes do PR.

- **`AGENTS.md`**: instruções lidas automaticamente por agentes como Codex e Antigravity (e fáceis de consultar manualmente).
- **`CLAUDE.md`**: instruções lidas pelo Claude Code (em muitos projetos, apenas aponta para o `AGENTS.md` para não duplicar regras).

## Boas práticas com IA

1. **Uma tarefa pequena por vez:** peça primeiro as regras + testes; só depois a mesa; depois os cenários da página de dev.
2. **Aponte para o contrato:** peça para a IA ler as páginas de `docs/03-o-contrato/` em vez de tentar adivinhar o formato das mensagens.
3. **Nunca confie só em "código de saída 0":** no Godot, exija o log completo terminando em `OK` e sem linhas `ERROR:` / `SCRIPT ERROR:`.
4. **Revise o diff você mesmo:** especialmente `publicView`, `events`, validação de `intent` e licenças de assets adicionados.
5. **Segredos nunca entram no chat:** nunca cole tokens, senhas ou arquivos `.env` em um prompt.

---

**Próximo passo:** instale o kit base em [Kit `vibecoding-devtools`](vibecoding-devtools.md).
