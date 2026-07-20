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
- `src/main.tsx` — componente principal exportado como `default` (o que o `GameLoader` do EmpireCore importa dinamicamente)
- `src/scenes/GameScene.ts` (se `requiresEngine: true`)
- `server/GameLogic.ts` — validação de regras (contrato conceitual — ver [Lacunas Conhecidas](#lacunas-conhecidas))

**Evite reescrever** (o template já traz prontos):
- `src/services/CoreService.ts` — facade sobre o `CoreSdk` injetado
- `src/services/EngineService.ts` — facade sobre o `GameEngine` injetado, com dedupe de assets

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

O template e este guia descrevem o contrato **alvo**. Hoje, ao construir um jogo real, você vai esbarrar nestas lacunas — cada uma é um pré-requisito a resolver em EmpireCore/EmpireEngine antes (ou durante) do primeiro jogo real:

1. **`CoreSdk` incompleto** — hoje só expõe `getProfile()` e `getInventory()`. Faltam `reportMatchResult()`, `grantCoins()` e `getLeaderboard()`, que este guia e o template pressupõem.
2. **`GameModuleProps`/`GameModule` não são publicáveis** — vivem em `apps/core-client/src/game-loader/gameModule.ts`, um arquivo interno do app host, não em `@empire/shared-types`. Um jogo em outro repositório não consegue importar esse tipo hoje sem depender do app inteiro.
3. **`GameModuleProps` não inclui uma instância de `GameEngine`** — só passa `hubContext`, `coreSdk`, `roomState`. Jogos `requiresEngine: true` ainda não têm como receber o motor de renderização do host.
4. **`GameTableRoom` não tem hook de lógica de jogo** — hoje só trata as mensagens `SIT_DOWN`/`STAND_UP` (ver `apps/core-server/src/rooms/GameTableRoom.ts`). Não existe um `onMessage("GAME_ACTION", ...)` que delegue para um `GameLogic` por jogo. O `server/GameLogic.ts` do template é, por enquanto, um contrato conceitual.
5. **Nenhum pacote é publicado no npm** — todos os pacotes citados acima são `"private": true` e resolvidos só via `workspace:*` dentro do seu próprio monorepo. Um jogo em `EmpireGames/` (repositório separado) não consegue rodar `npm install @empire/core-sdk` hoje. Alternativas até haver publicação: `npm link`/`pnpm link` local, ou desenvolver temporariamente dentro do monorepo do Core/Engine.

Resolver os itens 1–4 é trabalho em EmpireCore (e o item 5 depende também da Fase 7 "Publicação" da EmpireEngine). Nenhum desses itens é bloqueante para *desenhar* o primeiro jogo (Tic Tac Toe) — mas será bloqueante para rodá-lo de ponta a ponta contra os serviços reais.

## Próximos Passos

1. ✅ Base deste repositório (este guia, template, docs, backlog)
2. Portar/criar o primeiro exemplo real — recomendado: Tic Tac Toe, por ser o mais simples (`requiresEngine: false` ou `true`, 2 jogadores)
3. Resolver as lacunas 1–4 em EmpireCore conforme o primeiro jogo exigir
4. Manter `ideas/backlog.md` como documento vivo
