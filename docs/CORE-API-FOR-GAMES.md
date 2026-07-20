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

Definido em `@empire/core-sdk` (`packages/core-sdk/src/coreSdk.ts`). **Estado real hoje:**

```typescript
interface CoreSdk {
  getProfile(): Promise<UserProfile>;
  getInventory(): Promise<InventoryItem[]>;
}
```

`createCoreSdk(hubSessionJwt)` já resolve autenticação — todo request inclui `Authorization: Bearer <hubSessionJwt>` automaticamente. Seu jogo nunca monta esse header manualmente.

### Contrato alvo (ainda não implementado)

O guia e o template deste repositório assumem estes métodos adicionais, que **ainda não existem** em `@empire/core-sdk`:

```typescript
reportMatchResult(result: MatchResult): Promise<void>;
grantCoins(userId: string, amount: number, reason: string): Promise<void>; // via backend do jogo, nunca do cliente
getLeaderboard(gameId: string): Promise<LeaderboardEntry[]>;
```

Antes de integrar um jogo real, esses métodos precisam ser adicionados a `@empire/core-sdk` (e aos endpoints correspondentes em `apps/core-server`). Ver `GAME-DEVELOPMENT-GUIDE.md#lacunas-conhecidas`.

## `GameTableStateSchema` (via prop `roomState`)

Definido em `@empire/shared-types` (`packages/shared-types/src/roomSchema.ts`), sincronizado em tempo real pelo Colyseus a partir de `GameTableRoom`:

```typescript
class GameTableStateSchema {
  gameId: string;
  tableId: string;
  phase: string;                       // hoje só "waiting" é atribuído pelo core
  slots: PlayerSlotSchema[];           // { slotId, userId, username, isOccupied }
  spectators: SpectatorSchema[];       // { sessionId, userId, username }
}
```

Todo mundo que entra na sala começa como `spectator`. Só vira `slot` ao ocupar uma cadeira explicitamente — o jogo nunca decide isso, apenas reage ao estado.

## `GameManifest`

Definido em `@empire/shared-types` (`packages/shared-types/src/gameManifest.ts`) — é o registro que o EmpireCore usa para descobrir e carregar seu jogo:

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
}
```

## Fluxo de Autenticação (para contexto, não para reimplementar)

O `hubSessionJwt` já vem pronto em `HubContext.hubSessionJwt` e embutido no `CoreSdk`. Um jogo nunca implementa OAuth2/split-flow — isso é responsabilidade exclusiva do EmpireCore.
