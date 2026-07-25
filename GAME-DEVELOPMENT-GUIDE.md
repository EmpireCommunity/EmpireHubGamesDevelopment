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

O `GameLoader` do EmpireCore (`apps/core-client/src/game-loader/GameLoader.tsx`) importa dinamicamente o `clientEntryUrl` do `GameManifest` e renderiza o `default export` passando estas props (`GameModuleProps`, hoje publicado em `@empire/shared-types`, `packages/shared-types/src/gameModule.ts`):

```typescript
interface GameModuleProps {
  hubContext: HubContext;   // user, hubSessionJwt, walletBalance, equippedCosmetics
  coreSdk: CoreSdk;         // getProfile(), getInventory() — ver docs/CORE-API-FOR-GAMES.md
  roomState: GameTableStateSchema; // gameId, tableId, phase, slots[], spectators[], gameStateJson
  sendGameAction: (action: unknown) => void; // envia { type: "GAME_ACTION", action } para o GameTableRoom via Colyseus
}
```

```typescript
// src/main.tsx (exemplo real de shape, não pseudocódigo)
export default function MyGame({ hubContext, coreSdk, roomState, sendGameAction }: GameModuleProps) {
  // ...
}
```

`roomState.gameStateJson` é uma string JSON opaca — o `GameTableRoom` nunca inspeciona o conteúdo, apenas sincroniza. Seu jogo faz `JSON.parse` (com try/catch, retornando `null` em string vazia ou parse inválido) para obter o estado tipado do seu próprio `server/GameLogic.ts`. Para enviar uma ação, chame `sendGameAction({ type: "SUA_ACAO", ... })` diretamente — a prop já embrulha isso em `{ type: "GAME_ACTION", action }` internamente; nunca faça esse wrap você mesmo.

### Se `requires_engine = true`: como o jogo obtém o `GameEngine`

`GameModuleProps` **não** inclui uma instância de `GameEngine` — o EmpireCore não tem dependência essencial da Engine (ver `CLAUDE.md` "Regra de dependência"). Um jogo com `requires_engine = true` instancia sua **própria** `PhaserGameEngine` (`@empire/engine-phaser-adapter`) dentro do seu próprio bundle, tipicamente via um hook (`useEngineLifecycle`, ver seção 7). Isso mantém a regra de dependência intacta: o Core nunca importa nada da Engine para funções essenciais, e cada jogo decide sozinho se e quando carrega a Engine.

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

A EmpireEngine é estritamente 2D/Phaser (sprites via `assetId`, sem PBR/3D). Convenções de nomenclatura, categorias (`sprite`/`spritesheet`/`audio`/`particle-effect`/`font`/`tilemap`) e temas (`classic`/`modern_minimal`/`cyber_neon`) estão documentadas em `EmpireEngine/example-assets.md`. O pipeline de produção (geração procedural, rasterização, seed no `asset-service`) está em `EmpireEngine/docs/ASSET-DEVELOPMENT-PLAN.md`.

## 7. Padrão Real de Integração com a Engine (validado no Tic Tac Toe)

O template (`template/my-game/src/scenes/GameScene.ts`) oferece o contrato `Scene`/`SceneManager` (`init`/`update(deltaMs)`/`destroy`) para jogos que precisam de um loop de atualização por frame (ex.: física, animação contínua). **Isso é opcional.** O primeiro jogo real (`EmpireGames/game-tabletop-tic_tac_toe-2-2/`), sendo turn-based e orientado a eventos, não usou `Scene`/`SceneManager` — usou este padrão mais simples, que deve ser o ponto de partida para a maioria dos jogos de tabuleiro/cartas:

| Peça | Arquivo (exemplo real) | Responsabilidade |
|---|---|---|
| `useEngineLifecycle` | `src/hooks/useEngineLifecycle.ts` | Hook React: cria a `PhaserGameEngine` dentro de `useEffect`, aguarda `onSceneReady`, carrega assets iniciais, expõe `{ containerRef, status, engineServiceRef, boardRendererRef }`. Chama `engineService.destroy()` no cleanup do efeito (obrigatório — ver seção "Lacunas Conhecidas", antigo item 6). |
| `EngineService` | `src/services/EngineService.ts` | Fachada fina 1:1 sobre `GameEngine`, com dedupe de `loadAsset` (mesmo padrão do template). Espelha **todos** os métodos de `GameEngine`, incluindo `onObjectClick`/`destroy`. |
| `BoardRenderer` (ou equivalente) | `src/board/BoardRenderer.ts` | Classe pura que faz diff célula-a-célula do estado do jogo e chama `render()`/`destroyObject()` só nas mudanças — evita re-renderizar tudo a cada atualização de `roomState`. |
| `sfxSelection` (ou equivalente) | `src/board/sfxSelection.ts` | Função pura `(previousState, currentState, ...) => assetId | null` — decide qual som tocar a partir de um diff de estado. Fácil de testar isoladamente, sem mocks de Engine. |

### Clique/input: `onObjectClick` vs overlay DOM

`GameEngine.onObjectClick(objectId, listener)` torna um objeto renderizado interativo e escuta `pointerdown`. Ele só funciona para objetos que **já têm um sprite renderizado** — não serve para áreas vazias do tabuleiro (ex.: uma célula do Jogo da Velha antes de receber uma marca, que não tem nenhum objeto Phaser naquela posição). Para esses casos, o padrão validado é um overlay de botões DOM transparentes posicionados por porcentagem sobre o canvas (`cellOverlayRect()` em `boardLayout.ts` do Tic Tac Toe) — cada botão despacha o clique e chama `sendGameAction(...)` diretamente, sem passar pela Engine. Use `onObjectClick` quando o alvo do clique é sempre um objeto já renderizado (uma peça, uma carta virada); use o overlay DOM quando o alvo pode ser uma posição vazia.

## Lacunas Conhecidas

O template e este guia descrevem o contrato **alvo**. Ao construir o primeiro jogo real (Tic Tac Toe) e integrá-lo à Engine, a maioria destas lacunas foi resolvida (em EmpireCore e EmpireEngine); apenas o item 5 segue em aberto:

1. ~~**`CoreSdk` incompleto**~~ — **RESOLVIDO.** `reportMatchResult()` e `getLeaderboard()` foram adicionados a `@empire/core-sdk` (`packages/core-sdk/src/coreSdk.ts`), com o contrato `CoreSdk` agora definido em `@empire/shared-types` (ver item 2). **Atenção:** os endpoints correspondentes (`POST /matches/result`, `GET /games/:gameId/leaderboard`) ainda **não existem** em `apps/core-server` — o método existe no cliente, mas ainda falha em runtime contra um servidor real até esse trabalho (persistência de partidas/leaderboard) ser feito.
2. ~~**`GameModuleProps`/`GameModule` não são publicáveis**~~ — **RESOLVIDO.** `GameModuleProps` (e o contrato `CoreSdk`) agora vivem em `@empire/shared-types` (`packages/shared-types/src/gameModule.ts` e `coreSdk.ts`). `apps/core-client/src/game-loader/gameModule.ts` mantém só `GameModule` (o wrapper `ComponentType`, que precisa de `react` e por isso não pode viver em `shared-types` sem criar uma dependência indevida). Um jogo em outro repositório já consegue importar `GameModuleProps` de `@empire/shared-types` hoje (assim que os pacotes forem publicados/linkados — ver item 5).
3. ~~**`GameModuleProps` não inclui uma instância de `GameEngine`**~~ — **RESOLVIDO, mas não como previsto.** A hipótese original era o Core injetar um `GameEngine` pronto via props; o que foi validado no Tic Tac Toe é diferente e melhor alinhado à regra de dependência: `GameModuleProps` continua **sem** `GameEngine`, e cada jogo `requires_engine = true` instancia sua própria `PhaserGameEngine` diretamente no seu bundle (ver seção 7, "Padrão Real de Integração com a Engine").
4. ~~**`GameTableRoom` não tem hook de lógica de jogo**~~ — **RESOLVIDO.** `GameTableRoom` trata `onMessage("GAME_ACTION", ...)`, delegando para uma `ServerGameLogic` carregada dinamicamente (`apps/core-server/src/games/{gameLogicRegistry,loadServerGameLogic}.ts`) — decisão: carregamento dinâmico em vez de registro estático, porque o Core não pode depender de jogos específicos. O `serverEntryUrl` só é resolvido de uma allowlist administrativa no servidor, nunca de dados do cliente. `GameTableStateSchema` ganhou `gameStateJson` (JSON opaco por jogo). O canal de envio do cliente também foi resolvido: `GameModuleProps.sendGameAction` (ver seção 4) despacha `{ type: "GAME_ACTION", action }` para o `GameTableRoom`. Nenhum sandboxing de código carregado dinamicamente foi implementado (risco aceito conscientemente, documentado em `loadServerGameLogic.ts`).
5. **Nenhum pacote é publicado no npm** — ainda em aberto. Todos os pacotes citados acima são `"private": true` e resolvidos via `workspace:*` dentro do monorepo de origem. Para consumo **entre** os três repositórios (ex.: um jogo em `EmpireGames/` consumindo `@empire/engine-phaser-adapter` de `EmpireEngine/`), o mecanismo validado no Tic Tac Toe é `"@empire/engine-phaser-adapter": "file:../../EmpireEngine/packages/phaser-adapter"` no `package.json` do jogo (protocolo `file:` do npm, resolvido em `node_modules` como um link real) — mais simples que `npm link`/`pnpm link` para este cenário de repositórios-irmãos no mesmo checkout local.
6. ~~**`GameEngine` sem `destroy()`/`onObjectClick()`**~~ — **RESOLVIDO.** Ao integrar o Tic Tac Toe, ficou evidente que `GameEngine` não tinha como (a) destruir a instância `Phaser.Game` ao desmontar um jogo (vazamento de WebGL) nem (b) capturar clique/input em objetos renderizados. Ambos foram adicionados como extensão de API versionada (`@empire/engine-core` e `@empire/engine-phaser-adapter` `0.1.0 → 0.2.0`, minor bump aditivo): `onObjectClick(objectId, listener): () => void` e `destroy(): void`. Ver seção 7 para quando usar `onObjectClick` vs. o overlay DOM.

## Próximos Passos

1. ✅ Base deste repositório (este guia, template, docs, backlog)
2. ✅ Primeiro exemplo real — Tic Tac Toe (`EmpireGames/game-tabletop-tic_tac_toe-2-2/`), com `game.ini`, lógica de regras testada, multiplayer autoritativo via Colyseus, e renderização real via `PhaserGameEngine` (build/typecheck/testes unitários validados; validação visual ao vivo no Discord ainda pendente — ver item T3 abaixo)
3. ✅ Hook `GAME_ACTION` em `GameTableRoom` e canal `sendGameAction` no cliente (item 4)
4. ✅ Extensão da API da Engine com `destroy()`/`onObjectClick()` (item 6)
5. Implementar os endpoints de servidor para `reportMatchResult`/`getLeaderboard` (item 1, parte servidor)
6. T1-T3: testes do novo padrão de integração com a Engine (`useEngineLifecycle`, `BoardRenderer`, `sfxSelection`, mock de `PhaserGameEngine` para jsdom) e validação manual ponta a ponta dentro do Discord real
7. Manter `ideas/backlog.md` como documento vivo
