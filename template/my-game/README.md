# my-game (template)

Copie esta pasta como ponto de partida para um novo jogo:

```bash
cp -r EmpireGamesDevelopment/template/my-game ../meu-jogo
cd ../meu-jogo
npm install
npm run dev
```

## O que editar

- `src/main.tsx` — componente principal (`default export`), recebe `GameModuleProps`
- `src/scenes/GameScene.ts` — cena de jogo (só relevante se `requiresEngine: true`)
- `server/GameLogic.ts` — regras de jogo autoritativas (contrato **conceitual** — ver aviso abaixo)

## O que não precisa reescrever

- `src/services/CoreService.ts` — facade fina sobre o `CoreSdk` injetado pelo host
- `src/services/EngineService.ts` — facade fina sobre o `GameEngine` injetado pelo host, com dedupe de assets

## Aviso importante: pacotes `@empire/*` não estão instaláveis ainda

Os pacotes reais (`@empire/core-sdk`, `@empire/shared-types`, `@empire/engine-core`, `@empire/engine-types`) são `"private": true` nos monorepos de EmpireCore e EmpireEngine — **não são publicados no npm**. Por isso `src/types.ts` deste template mantém uma cópia local dos shapes reais (mirror), para que o template continue type-checkando de forma independente.

Antes de integrar de verdade contra os serviços:
1. Sincronize manualmente `src/types.ts` com os pacotes reais se eles mudarem (fonte da verdade: `packages/shared-types`, `packages/core-sdk` em EmpireCore; `packages/core`, `packages/types` em EmpireEngine).
2. Use `npm link`/`pnpm link` local, ou desenvolva temporariamente dentro do monorepo correspondente, até que exista um mecanismo real de publicação.

Veja `../../GAME-DEVELOPMENT-GUIDE.md#lacunas-conhecidas` para a lista completa de lacunas (incluindo métodos do `CoreSdk` que ainda não existem, e a ausência de um hook de lógica de jogo em `GameTableRoom`).
