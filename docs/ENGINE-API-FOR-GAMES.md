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
}
```

A implementação concreta (`@empire/engine-phaser-adapter`) fica dentro do app host — um jogo nunca importa Phaser diretamente nem manipula `Phaser.Scene`.

## Tipos de `@empire/engine-types`

```typescript
type AssetCategory = "sprite" | "spritesheet" | "audio" | "particle-effect" | "font" | "tilemap";

interface AssetDescriptor {
  assetId: string;
  category: AssetCategory;
  url: string;
  width?: number;
  height?: number;
  frameWidth?: number;
  frameHeight?: number;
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
