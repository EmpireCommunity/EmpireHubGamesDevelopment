// Mirror local dos contratos publicados por EmpireCore (@empire/shared-types, @empire/core-sdk)
// e EmpireEngine (@empire/engine-core, @empire/engine-types). Esses pacotes são privados
// (private: true) e não publicados no momento — sincronize manualmente com o código-fonte
// real se ele mudar (ver README.md deste template e GAME-DEVELOPMENT-GUIDE.md#lacunas-conhecidas).

// --- EmpireCore (@empire/shared-types, @empire/core-sdk) ---

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
}

export interface HubSessionPayload {
  userId: string;
  username: string;
}

export interface HubContext {
  user: HubSessionPayload;
  hubSessionJwt: string;
  walletBalance: number;
  equippedCosmetics: InventoryItem[];
}

export interface PlayerSlot {
  slotId: string;
  userId: string;
  username: string;
  isOccupied: boolean;
}

export interface Spectator {
  sessionId: string;
  userId: string;
  username: string;
}

export interface GameTableState {
  gameId: string;
  tableId: string;
  phase: string;
  slots: PlayerSlot[];
  spectators: Spectator[];
  gameStateJson: string;
}

export interface UserProfile {
  userId: string;
  username: string;
}

export interface MatchResult {
  gameId: string;
  tableId: string;
  winnerUserIds: string[];
  loserUserIds: string[];
}

export interface LeaderboardEntry {
  userId: string;
  username: string;
  score: number;
}

// CoreSdk real hoje só expõe getProfile/getInventory. reportMatchResult/getLeaderboard
// são o contrato ALVO que este template assume — ainda não existem em @empire/core-sdk
// (ver GAME-DEVELOPMENT-GUIDE.md#lacunas-conhecidas, item 1).
export interface CoreSdk {
  getProfile(): Promise<UserProfile>;
  getInventory(): Promise<InventoryItem[]>;
  reportMatchResult(result: MatchResult): Promise<void>;
  getLeaderboard(gameId: string): Promise<LeaderboardEntry[]>;
}

// GameModuleProps real hoje vive em @empire/shared-types (packages/shared-types/src/
// gameModule.ts), já publicável entre repositórios. Continua sem GameEngine — um jogo
// requires_engine: true instancia sua própria PhaserGameEngine (ver
// GAME-DEVELOPMENT-GUIDE.md seção 7), o Core nunca injeta isso via props.
export interface GameModuleProps {
  hubContext: HubContext;
  coreSdk: CoreSdk;
  roomState: GameTableState;
  sendGameAction: (action: unknown) => void;
}

// --- EmpireEngine (@empire/engine-core, @empire/engine-types) ---

export type AssetCategory = "sprite" | "spritesheet" | "atlas" | "audio" | "particle-effect" | "font" | "tilemap";

export interface AssetDescriptor {
  assetId: string;
  category: AssetCategory;
  url: string;
  width?: number;
  height?: number;
  frameWidth?: number;
  frameHeight?: number;
  atlasDataUrl?: string;
}

export interface RenderParams {
  objectId: string;
  assetId: string;
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  depth?: number;
  frame?: string | number;
}

export interface PlaySoundOptions {
  assetId: string;
  volume?: number;
  loop?: boolean;
}

export interface AnimateParams {
  objectId: string;
  toX?: number;
  toY?: number;
  toScale?: number;
  toRotation?: number;
  toAlpha?: number;
  durationMs: number;
  easing?: string;
}

export interface GameEngine {
  loadAsset(descriptor: AssetDescriptor): Promise<void>;
  render(params: RenderParams): void;
  play(options: PlaySoundOptions): void;
  animate(params: AnimateParams): void;
  destroyObject(objectId: string): void;
  onSceneReady(listener: () => void): () => void;
  onObjectClick(objectId: string, listener: () => void): () => void;
  destroy(): void;
}
