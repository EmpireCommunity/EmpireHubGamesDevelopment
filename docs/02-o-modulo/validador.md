# Validador e idiomas

> O validador está em [`tools/manifest/`](https://github.com/EmpireCommunity/EmpireHubGames/tree/main/tools/manifest) do EmpireHubGames. O CI o roda em todo pull request.

Ele lê a pasta do seu jogo e diz, linha por linha, o que corrigir. No modo padrão só lê arquivos: não roda nada do jogo.

## Como rodar

Precisa de Node 26 e [pnpm](https://pnpm.io/installation). Na primeira vez, na raiz do EmpireHubGames:

```bash
git clone https://github.com/EmpireCommunity/EmpireHubGames.git
cd EmpireHubGames
pnpm --dir tools/manifest install --frozen-lockfile --ignore-scripts
```

Depois, copie a pasta do seu jogo (ou de um [template](../../templates/README.md)) para `games/<id>/` e rode, na raiz do repositório:

```bash
node tools/manifest/validate.ts games/velha   # um jogo
node tools/manifest/validate.ts               # todos
```

Um jogo certo responde `ok velha`. Cada problema sai com arquivo, linha, campo e como corrigir:

```text
games/velha/game.ini:5: [game.version] Valor inválido. Use três números, como 1.0.0.
```

O código de saída é `0` quando tudo passa e `1` quando há erro.

### Conferir os modos contra as regras

```bash
node tools/manifest/validate.ts --with-rules games/velha
```

Compara cada `[mode.*]` com `rules.modes` (mesma ordem, lugares, times e relógio). **Este modo executa o código das regras:** use só com código seu ou num contêiner isolado, nunca para examinar o jogo de outra pessoa na sua máquina.

## O que é conferido

Estes são os limites do módulo de [Mesa](../05-qualidade/peso-e-desempenho.md), a classe aceita hoje.

- A gramática e os campos do [`game.ini`](game-ini.md), e `id` igual ao nome da pasta.
- `cover.webp`: WebP de verdade, até 100 KiB e 1280×720. Capturas em `shots/`: até 150 KiB e 1920×1080.
- `rules/src/index.ts` existe e `rules/package.json` segue o modelo: `name` `@empirehub/rules-<id>`, `private` `true`, `type` `module`, `exports` `./src/index.ts`, `version` com três números. Só o script `typecheck` é aceito, e as dependências vêm de uma lista curta; se precisar de outra biblioteca, peça antes.
- Com `runtime = web`: existe o script de `entry` em `web/` (`index.js`) e não há `.html`; a pasta `web/` tem até 50 arquivos e 2 MiB (1 MiB compactada).
- Com `runtime = godot`: a cena de `entry` existe em `games/<id>/godot/` (ou em `godot/<id>/`, nos oito jogos atuais).
- Nada de atalhos (symlinks), `node_modules` no git, nem `.npmrc`, `.pnpmfile.cjs` ou `binding.gyp` em `rules/`.

## Segundo idioma (`i18n/<lang>.ini`)

**Ainda não existe:** o validador não lê esses arquivos. O formato previsto é `games/<id>/i18n/en.ini` ou `es.ini`, só com as chaves de texto (`name`, `description`, `step_N`, `help` e os `_alt`); o que faltar usa o texto em português.

---

**Próximo passo:** conheça o contrato de regras, segredos e ponte em [3. O contrato](../03-o-contrato/README.md).
