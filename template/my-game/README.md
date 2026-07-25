# my-game (template)

Copie esta pasta como ponto de partida para um novo jogo:

```bash
cp -r EmpireGamesDevelopment/template/my-game ../meu-jogo
cd ../meu-jogo
npm install
npm run dev
```

## O que editar

- `game.ini` — metadados do jogo (**obrigatório**; substitua todos os valores placeholder pelos reais — ver aviso abaixo)
- `src/main.tsx` — componente principal (`default export`), recebe `GameModuleProps`
- `src/scenes/GameScene.ts` — cena de jogo (só relevante se `requiresEngine: true`)
- `server/GameLogic.ts` — regras de jogo autoritativas (contrato **conceitual** — ver aviso abaixo)

## O que não precisa reescrever

- `src/services/CoreService.ts` — facade fina sobre o `CoreSdk` injetado pelo host
- `src/services/EngineService.ts` — facade fina sobre o `GameEngine` que o próprio jogo instancia (ver `GAME-DEVELOPMENT-GUIDE.md` seção 7), com dedupe de assets
- `config/gameConfig.ts` / `config/loadGameConfig.ts` — schema e parser do `game.ini` (reutilizável entre jogos; só sincronize se o modelo do `.ini` mudar)

## `game.ini` (obrigatório)

Todo jogo precisa deste arquivo na raiz. Modelo canônico: `docs/project-instructions/model---possible-ini-games.ini` no repositório raiz `empirehub`. Rode `npm run test` — `config/loadGameConfig.test.ts` já valida que o `game.ini` do template parseia corretamente.

## Aviso importante: pacotes `@empire/*` não estão instaláveis ainda

Os pacotes reais (`@empire/core-sdk`, `@empire/shared-types`, `@empire/engine-core`, `@empire/engine-types`) são `"private": true` nos monorepos de EmpireCore e EmpireEngine — **não são publicados no npm**. Por isso `src/types.ts` deste template mantém uma cópia local dos shapes reais (mirror), para que o template continue type-checkando de forma independente.

Antes de integrar de verdade contra os serviços:
1. Sincronize manualmente `src/types.ts` com os pacotes reais se eles mudarem (fonte da verdade: `packages/shared-types`, `packages/core-sdk` em EmpireCore; `packages/core`, `packages/types` em EmpireEngine).
2. Use o protocolo `file:` do npm (`"@empire/engine-phaser-adapter": "file:../../EmpireEngine/packages/phaser-adapter"` no `package.json` do seu jogo) para repositórios-irmãos no mesmo checkout local — validado pelo Tic Tac Toe (`EmpireGames/game-tabletop-tic_tac_toe-2-2/`), mais simples que `npm link`/`pnpm link` para esse cenário.

Veja `../../GAME-DEVELOPMENT-GUIDE.md#lacunas-conhecidas` para a lista completa de lacunas (a maioria já resolvida — só a publicação no npm segue em aberto).
