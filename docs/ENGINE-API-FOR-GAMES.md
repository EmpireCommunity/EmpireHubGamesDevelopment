# EmpireEngine API — Referência Rápida para Jogos

## `GameEngine` (interface pública)

Definido em `@empire/engine-core` (`packages/core/src/GameEngine.ts`). É a interface que desacopla a lógica do jogo de detalhes internos do Phaser:

```typescript
interface GameEngine {
  loadAsset(descriptor: AssetDescriptor): Promise<void>;
  render(params: RenderParams): void;
  play(options: PlaySoundOptions): void;
  animate(params: AnimateParams): void;
  destroyObject(objectId: string): void;
  onSceneReady(listener: () => void): () => void; // retorna unsubscribe
  onObjectClick(objectId: string, listener: () => void): () => void; // retorna unsubscribe
  destroy(): void;
}
```

A implementação concreta (`@empire/engine-phaser-adapter`) fica dentro do próprio bundle do jogo — um jogo com `requires_engine = true` instancia sua própria `PhaserGameEngine` (ver `GAME-DEVELOPMENT-GUIDE.md` seção 7), mas nunca importa Phaser diretamente nem manipula `Phaser.Scene`.

**`destroy()`** destrói a instância `Phaser.Game` subjacente — chame sempre no cleanup do efeito/hook que criou o engine (deixar de chamar vaza a instância WebGL).

**`onObjectClick(objectId, listener)`** torna um objeto **já renderizado** interativo (`setInteractive()`) e escuta `pointerdown`. Só funciona para objetos que já têm um sprite na cena — para áreas do jogo que podem estar vazias (uma célula de tabuleiro sem peça, por exemplo), use um overlay DOM sobre o canvas em vez desta API (ver `GAME-DEVELOPMENT-GUIDE.md` seção 7 para os dois exemplos lado a lado).

## Tipos de `@empire/engine-types`

```typescript
type AssetCategory = "sprite" | "spritesheet" | "atlas" | "audio" | "particle-effect" | "font" | "tilemap";

interface AssetDescriptor {
  assetId: string;
  category: AssetCategory;
  url: string;
  width?: number;
  height?: number;
  frameWidth?: number;  // "spritesheet": grade uniforme (Phaser load.spritesheet)
  frameHeight?: number;
  atlasDataUrl?: string; // "atlas": obrigatório — URL do .xml (Sparrow/Starling) ou .json (TexturePacker), empacotamento livre (Phaser load.atlasXML/load.atlas)
}

interface RenderParams {
  objectId: string;
  assetId: string;
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  depth?: number;
  frame?: string | number;
}

interface PlaySoundOptions {
  assetId: string;
  volume?: number;
  loop?: boolean;
}

interface AnimateParams {
  objectId: string;
  toX?: number;
  toY?: number;
  toScale?: number;
  toRotation?: number;
  toAlpha?: number;
  durationMs: number;
  easing?: string;
}
```

**`"spritesheet"` vs `"atlas"`**: use `"spritesheet"` só quando os frames formam uma grade uniforme (mesmo `frameWidth`/`frameHeight` para todos). Use `"atlas"` para empacotamento livre — o caso comum de pacotes de asset de terceiros (ex.: baralho + fichas + dados do opengameart.org/Kenney), onde dezenas de imagens de tamanhos variados vêm compactadas numa única folha com um `.xml`/`.json` descrevendo a posição de cada uma. `render({ frame: "Diamond_10.png", ... })` já funciona para os dois casos — `frame` aceita o nome do sub-recorte.

## `Scene` (contrato de cena, `@empire/engine-core`)

```typescript
interface Scene {
  readonly id: string;
  init?(): void;
  update?(deltaMs: number): void;
  destroy?(): void;
}
```

Sua cena de jogo implementa este contrato — **não** estende `Phaser.Scene` diretamente. É esse desacoplamento que permite trocar o motor de renderização sem reescrever a lógica do jogo.

## `AssetLoader` (`@empire/asset-loader`)

Envolve `GameEngine.loadAsset()` com deduplicação — chamadas concorrentes ou repetidas para o mesmo `assetId` compartilham a mesma promise em vez de disparar múltiplos carregamentos:

```typescript
class AssetLoader {
  constructor(engine: GameEngine, cache?: AssetCache);
  load(descriptor: AssetDescriptor): Promise<void>;
}
```

O template usa um cache local equivalente em `EngineService` até que `@empire/asset-loader` possa ser instalado como dependência real (ver `GAME-DEVELOPMENT-GUIDE.md#lacunas-conhecidas`, item 5).

## Asset Service — Endpoints HTTP (`services/asset-service`)

| Método | Rota | Autenticação | Uso |
|---|---|---|---|
| `GET` | `/assets?category=` | Nenhuma | Listar metadados de assets |
| `GET` | `/assets/:id` | Nenhuma | Baixar o arquivo bruto do asset |
| `GET` | `/assets/:id/preview` | Nenhuma | Baixar preview `.webp` (só para imagens) |
| `POST` | `/assets` | Header `x-admin-api-key` | Cadastrar um novo asset (multipart, campo `file`) |

Respostas de sucesso em `GET` incluem `Cache-Control: public, max-age=31536000, immutable`. Um jogo nunca chama `POST /assets` diretamente do cliente — cadastro de asset é um passo de administração, feito uma vez, fora do runtime do jogo.

Convenções de nomenclatura/tema dos assets: `EmpireEngine/example-assets.md`. Pipeline de produção (geração → rasterização → seed no `asset-service`): `EmpireEngine/docs/ASSET-DEVELOPMENT-PLAN.md`.
