# Guia de Desenvolvimento de Jogos — EmpireHub

Este guia descreve o contrato **alvo** entre um jogo e os dois sistemas dos quais ele depende: **EmpireCore** (plataforma) e **EmpireEngine** (motor visual + assets). Os nomes de tipos e pacotes citados aqui são os **nomes reais** do código hoje — não os nomes ilustrativos de versões anteriores deste guia. Onde o contrato ainda não existe de ponta a ponta, isso está marcado explicitamente na seção [Lacunas Conhecidas](#lacunas-conhecidas).

---

## 1. Antes de Começar

Todo jogo no ecossistema Empire depende de dois sistemas:

- **EmpireCore** — autenticação, economia, sistema de cadeiras/observadores, e o contexto do usuário (`HubContext`)
- **EmpireEngine** — renderização visual e assets (obrigatória se o jogo tiver qualquer elemento visual além de HTML/CSS simples)

Um jogo **nunca** implementa sua própria autenticação, sua própria economia, ou seu próprio sistema de assets.

**Pacotes reais envolvidos** (todos `private: true` hoje — ver [Lacunas Conhecidas](#lacunas-conhecidas)):

| Pacote | Repositório | Conteúdo |
|---|---|---|
| `@empire/shared-types` | EmpireCore | `GameManifest`, `HubContext`, `GameTableStateSchema`, tipos de auth/inventário/perfil |
| `@empire/core-sdk` | EmpireCore | `CoreSdk` — cliente HTTP autenticado consumido pelo jogo |
| `@empire/engine-core` | EmpireEngine | `GameEngine`, `Scene`, `SceneManager`, `EventBus` |
| `@empire/engine-types` | EmpireEngine | `AssetDescriptor`, `AssetCategory`, `RenderParams`, `PlaySoundOptions`, `AnimateParams` |
| `@empire/engine-phaser-adapter` | EmpireEngine | Implementação concreta de `GameEngine` sobre Phaser |
| `@empire/asset-loader` | EmpireEngine | Deduplicação de carregamento de assets em frente ao `GameEngine.loadAsset()` |

## 2. Decidindo o Tipo de Jogo

| Pergunta | Se SIM | Se NÃO |
|---|---|---|
| O jogo precisa de animações, física simples, ou múltiplos elementos visuais dinâmicos? | `requiresEngine: true` (usa Phaser via EmpireEngine) | `requiresEngine: false` (React puro) |

**Exemplos de `requiresEngine: false`:** Trivia, Quiz, Pedra-Papel-Tesoura, enquetes, Sudoku.
**Exemplos de `requiresEngine: true`:** Poker, Truco, Dama, Dominó, qualquer jogo com tabuleiro/cartas/peças visuais.

## 3. Passo a Passo

```bash
# 1. Copie o template
cp -r EmpireGamesDevelopment/template/my-game ./meu-jogo
cd meu-jogo

# 2. Instale dependências
npm install

# 3. Rode em desenvolvimento
npm run dev
```

**Edite:**
- `game.ini` — metadados do jogo (**obrigatório**, ver seção 3.1 abaixo)
- `src/main.tsx` — componente principal exportado como `default` (o que o `GameLoader` do EmpireCore importa dinamicamente)
- `src/scenes/GameScene.ts` (se `requiresEngine: true`)
- `server/GameLogic.ts` — validação de regras autoritativa

**Evite reescrever** (o template já traz prontos):
- `src/services/CoreService.ts` — facade sobre o `CoreSdk` injetado
- `src/services/EngineService.ts` — facade sobre o `GameEngine` injetado, com dedupe de assets
- `config/gameConfig.ts` / `config/loadGameConfig.ts` — schema e parser do `game.ini`

## 3.1. `game.ini` (Obrigatório)

Todo jogo **precisa** de um arquivo `game.ini` na raiz do seu repositório. É a fonte única de metadados do jogo — nome, limites de jogadores, dependências, regras de UI, motor de estado. Nenhum jogo é aceito no ecossistema Empire sem esse arquivo.

- **Modelo canônico**: [`docs/project-instructions/model---possible-ini-games.ini`](../../docs/project-instructions/model---possible-ini-games.ini) no repositório raiz `empirehub`. É um modelo, não um contrato imutável — adapte campos conforme o jogo exigir, mas **preserve os nomes de campo já usados por outros jogos** para manter o parser (`config/loadGameConfig.ts`) e o schema (`config/gameConfig.ts`) reutilizáveis entre jogos.
- **Cabeçalho de seção**: `[game-<plataforma>-<nome>-<minPlayers>-<maxPlayers>]`, igual à convenção de `../gameslist.txt`. O parser valida que o campo `id` bate exatamente com o nome da seção.
- **Campos de integração** (adicionados ao modelo original para conectar com `GameManifest`): `requires_engine`, `client_entry_url`, `thumbnail_url`. Sem eles, o jogo não pode ser registrado no `GameLoader` do EmpireCore.
- **Parsing**: use `config/loadGameConfig.ts` do template (parser `ini` + validação `zod`) — não escreva um parser de `.ini` do zero por jogo.

Exemplo real completo: `EmpireGames/game-tabletop-tic_tac_toe-2-2/game.ini` (primeiro jogo implementado).

## 4. Contrato Mínimo de um Jogo

O `GameLoader` do EmpireCore (`apps/core-client/src/game-loader/GameLoader.tsx`) importa dinamicamente o `clientEntryUrl` do `GameManifest` e renderiza o `default export` passando estas props (`GameModuleProps`, hoje definido em `apps/core-client/src/game-loader/gameModule.ts`):

```typescript
interface GameModuleProps {
  hubContext: HubContext;   // user, hubSessionJwt, walletBalance, equippedCosmetics
  coreSdk: CoreSdk;         // getProfile(), getInventory() — ver docs/CORE-API-FOR-GAMES.md
  roomState: GameTableStateSchema; // gameId, tableId, phase, slots[], spectators[]
}
```

```typescript
// src/main.tsx (exemplo real de shape, não pseudocódigo)
export default function MyGame({ hubContext, coreSdk, roomState }: GameModuleProps) {
  // ...
}
```

## 5. Integração com Cadeiras/Observadores

O EmpireCore entrega o estado de `slots` e `spectators` da mesa via `roomState` (schema Colyseus, sincronizado em tempo real). Seu jogo **não reimplementa** esse sistema — ele apenas lê:

```typescript
roomState.slots       // PlayerSlotSchema[]: slotId, userId, username, isOccupied
roomState.spectators  // SpectatorSchema[]: sessionId, userId, username
roomState.phase       // string — hoje só "waiting" é definido pelo core
```

## 6. Assets: Como Pedir Novos Cosméticos

1. Cadastrar o asset na EmpireEngine via `POST /assets` (endpoint admin do `asset-service`, protegido por header `x-admin-api-key`)
2. Cadastrar o metadado correspondente no EmpireCore (`CosmeticAsset`/`InventoryItem`, com preço/raridade)
3. Seu jogo apenas referencia o `assetId` — nunca embute a imagem/som localmente

## Lacunas Conhecidas

O template e este guia descrevem o contrato **alvo**. Ao construir o primeiro jogo real (Tic Tac Toe), duas destas lacunas foram resolvidas em EmpireCore; as demais seguem documentadas:

1. ~~**`CoreSdk` incompleto**~~ — **RESOLVIDO.** `reportMatchResult()` e `getLeaderboard()` foram adicionados a `@empire/core-sdk` (`packages/core-sdk/src/coreSdk.ts`), com o contrato `CoreSdk` agora definido em `@empire/shared-types` (ver item 2). **Atenção:** os endpoints correspondentes (`POST /matches/result`, `GET /games/:gameId/leaderboard`) ainda **não existem** em `apps/core-server` — o método existe no cliente, mas ainda falha em runtime contra um servidor real até esse trabalho (persistência de partidas/leaderboard) ser feito.
2. ~~**`GameModuleProps`/`GameModule` não são publicáveis**~~ — **RESOLVIDO.** `GameModuleProps` (e o contrato `CoreSdk`) agora vivem em `@empire/shared-types` (`packages/shared-types/src/gameModule.ts` e `coreSdk.ts`). `apps/core-client/src/game-loader/gameModule.ts` mantém só `GameModule` (o wrapper `ComponentType`, que precisa de `react` e por isso não pode viver em `shared-types` sem criar uma dependência indevida). Um jogo em outro repositório já consegue importar `GameModuleProps` de `@empire/shared-types` hoje (assim que os pacotes forem publicados/linkados — ver item 5).
3. **`GameModuleProps` não inclui uma instância de `GameEngine`** — ainda em aberto. Só passa `hubContext`, `coreSdk`, `roomState`. Jogos `requiresEngine: true` ainda não têm como receber o motor de renderização do host.
4. ~~**`GameTableRoom` não tem hook de lógica de jogo**~~ — **RESOLVIDO (lado servidor)**. `GameTableRoom` agora trata `onMessage("GAME_ACTION", ...)`, delegando para uma `ServerGameLogic` carregada dinamicamente (`apps/core-server/src/games/{gameLogicRegistry,loadServerGameLogic}.ts`) — decisão: carregamento dinâmico em vez de registro estático, porque o Core não pode depender de jogos específicos. O `serverEntryUrl` só é resolvido de uma allowlist administrativa no servidor (`registerGames.ts`), nunca de dados do cliente. `GameTableStateSchema` ganhou `gameStateJson` (JSON opaco por jogo). **Falta ainda**: o cliente de cada jogo precisa de uma forma de enviar `GAME_ACTION` para a sala (hoje `GameModuleProps` só expõe o snapshot `roomState`, não um canal de envio) — ver `EmpireGames/game-tabletop-tic_tac_toe-2-2/README.md`. Nenhum sandboxing de código carregado dinamicamente foi implementado (risco aceito conscientemente, documentado em `loadServerGameLogic.ts`).
5. **Nenhum pacote é publicado no npm** — ainda em aberto. Todos os pacotes citados acima são `"private": true` e resolvidos só via `workspace:*` dentro do seu próprio monorepo. Alternativas até haver publicação: `npm link`/`pnpm link` local, ou desenvolver temporariamente dentro do monorepo do Core/Engine.

## Próximos Passos

1. ✅ Base deste repositório (este guia, template, docs, backlog)
2. ✅ Primeiro exemplo real — Tic Tac Toe (`EmpireGames/game-tabletop-tic_tac_toe-2-2/`), com `game.ini`, lógica de regras testada e UI local (hot-seat)
3. Decidir e implementar o hook `GAME_ACTION` em `GameTableRoom` (item 4) para tornar o Tic Tac Toe (e futuros jogos) multiplayer autoritativo de ponta a ponta
4. Implementar os endpoints de servidor para `reportMatchResult`/`getLeaderboard` (item 1, parte servidor)
5. Manter `ideas/backlog.md` como documento vivo
