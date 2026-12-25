# Plugin `discord-dev`

O [`discord-development-plugin-cc`](https://github.com/EmpireCommunity/discord-development-plugin-cc) (Apache 2.0, v0.4.2) é um plugin para **Claude Code** com skills, comandos e acesso à documentação oficial do Discord.

Requer **Node.js 18+** no `PATH` (recomendado Node 24 ou 26 LTS).

## Instalação

Comandos exatos do README oficial:

```text
claude plugin marketplace add EmpireCommunity/discord-development-plugin-cc
claude plugin install discord-dev@discord-development-plugin-cc
```

Depois abra uma nova sessão do Claude Code. Para testar a partir de um clone local sem instalar:

```bash
claude --plugin-dir plugins/discord-dev
```

## Quando ele é útil para quem cria jogos

Para criar um jogo do EmpireHub, **você não precisa criar uma aplicação no Developer Portal nem configurar token de bot**: o próprio hub cuida da autenticação, da Activity e do proxy com o Discord.

O plugin é útil principalmente para consulta e conferência:

| Recurso | Como ajuda |
|---|---|
| Skill `discord-activities` | Entender as restrições reais de uma Activity dentro de um `iframe` |
| Skill `discord-security-compliance` | Revisar segurança e políticas do Discord (nunca expor tokens ou URLs inseguras) |
| Servidor MCP `discord` (Docs) | Buscar e ler a documentação oficial sempre atualizada do Discord |
| `/discord-dev:doctor` | Conferir se o seu computador tem os runtimes necessários |
| `/discord-dev:docs` / `/discord-dev:changelog` | Ver mudanças recentes da API do Discord que podem afetar Activities |
| `/discord-dev:review` | Revisar código que interaja com SDK/API do Discord |

> **Atenção:** ignore as opções de `bot_token` e `test_guild_id` se você estiver apenas desenvolvendo um jogo para o EmpireHub. Nunca cole tokens no chat.

---

**Próximo passo:** instale as skills de verificação do Godot em [Kit `hibi/godot-claude-kit`](godot-claude-kit.md).
