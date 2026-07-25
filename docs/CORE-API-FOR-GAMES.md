# EmpireCore API — Referência Rápida para Jogos

## `HubContext`

Fornecido como prop pelo `GameLoader`. Definido em `@empire/shared-types` (`packages/shared-types/src/hubContext.ts`):

```typescript
interface HubContext {
  user: HubSessionPayload;        // { userId, username, ... }
  hubSessionJwt: string;          // já usado internamente pelo CoreSdk — não repasse manualmente
  walletBalance: number;
  equippedCosmetics: InventoryItem[];
}
```

## `CoreSdk`

O **contrato** vive em `@empire/shared-types` (`packages/shared-types/src/coreSdk.ts`); a **implementação** (`createCoreSdk`) vive em `@empire/core-sdk` (`packages/core-sdk/src/coreSdk.ts`) — separados para evitar dependência circular entre os dois pacotes, já que `GameModuleProps` (também em `shared-types`) referencia `CoreSdk`.

```typescript
interface CoreSdk {
  getProfile(): Promise<UserProfile>;
  getInventory(): Promise<InventoryItem[]>;
  reportMatchResult(result: MatchResult): Promise<void>;
  getLeaderboard(gameId: string): Promise<LeaderboardEntry[]>;
}
```

`createCoreSdk(hubSessionJwt)` já resolve autenticação — todo request inclui `Authorization: Bearer <hubSessionJwt>` automaticamente. Seu jogo nunca monta esse header manualmente.

### Aviso: `reportMatchResult`/`getLeaderboard` ainda não têm servidor

Os métodos existem no `CoreSdk` (cliente) e chamam `POST /matches/result` e `GET /games/:gameId/leaderboard` respectivamente, mas **esses endpoints ainda não existem** em `apps/core-server` — chamá-los contra um servidor real hoje resulta em 404. Implementar essa persistência (histórico de partidas, ranking) é trabalho pendente em EmpireCore, fora do escopo do primeiro jogo. `grantCoins` continua não existindo em lugar nenhum — concessão de coins passa pelo `EconomyGateway` existente do EmpireCore, não pelo `CoreSdk` do jogo.

## `GameTableStateSchema` (via prop `roomState`)

Definido em `@empire/shared-types` (`packages/shared-types/src/roomSchema.ts`), sincronizado em tempo real pelo Colyseus a partir de `GameTableRoom`:

```typescript
class GameTableStateSchema {
  gameId: string;
  tableId: string;
  phase: string;                       // "waiting" | "playing" | "ended"
  slots: PlayerSlotSchema[];           // { slotId, userId, username, isOccupied }
  spectators: SpectatorSchema[];       // { sessionId, userId, username }
  gameStateJson: string;               // JSON opaco do seu jogo — o Core nunca inspeciona o conteúdo
}
```

Todo mundo que entra na sala começa como `spectator`. Só vira `slot` ao ocupar uma cadeira explicitamente — o jogo nunca decide isso, apenas reage ao estado. Para enviar uma ação de jogo, use a prop `sendGameAction` de `GameModuleProps` (ver `GAME-DEVELOPMENT-GUIDE.md` seção 4) — nunca escreva em `gameStateJson` diretamente do cliente.

## `GameManifest` / registro de jogos (games-registry)

Definido em `@empire/shared-types` (`packages/shared-types/src/gameManifest.ts`). `apps/core-server/src/games-registry/` **varre** `EmpireGames/*/game.ini` no boot (`scanGamesDirectory`) em vez de exigir registro manual — um jogo com `.ini` ausente/inválido é apenas ignorado (log de aviso), nunca derruba o servidor nem esconde os demais jogos. Só jogos com `active = true` no `.ini` entram no catálogo:

```typescript
interface GameManifest {
  id: string;
  displayName: string;
  description: string;
  thumbnailUrl: string;
  minPlayers: number;
  maxPlayers: number;
  requiresEngine: boolean;
  clientEntryUrl: string; // URL que o GameLoader importa dinamicamente
  serverEntryUrl: string; // resolvido só no servidor (gameLogicRegistry) — nunca vai ao cliente
}

// GET /games (games-registry/router.ts) devolve PublicGameManifest[] —
// GameManifest sem serverEntryUrl, para não vazar esse caminho ao navegador.
type PublicGameManifest = Omit<GameManifest, "serverEntryUrl">;
```

## Fluxo de Autenticação (para contexto, não para reimplementar)

O `hubSessionJwt` já vem pronto em `HubContext.hubSessionJwt` e embutido no `CoreSdk`. Um jogo nunca implementa OAuth2/split-flow — isso é responsabilidade exclusiva do EmpireCore.
