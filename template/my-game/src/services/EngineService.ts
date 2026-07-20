import type { AnimateParams, AssetDescriptor, GameEngine, PlaySoundOptions, RenderParams } from "../types";

// Facade fina sobre o GameEngine fornecido pelo host (via @empire/engine-phaser-adapter).
// Deduplicação de carregamento de assets deve usar @empire/asset-loader quando os pacotes
// da EmpireEngine estiverem linkados; aqui usamos um cache local equivalente para o
// template funcionar de forma standalone (ver README.md deste template).
export class EngineService {
  private readonly loadedAssetIds = new Set<string>();
  private readonly pendingLoads = new Map<string, Promise<void>>();

  constructor(private readonly engine: GameEngine) {}

  async loadAsset(descriptor: AssetDescriptor): Promise<void> {
    if (this.loadedAssetIds.has(descriptor.assetId)) return;

    const pending = this.pendingLoads.get(descriptor.assetId);
    if (pending) return pending;

    const loadPromise = this.engine.loadAsset(descriptor).then(() => {
      this.loadedAssetIds.add(descriptor.assetId);
    });

    this.pendingLoads.set(descriptor.assetId, loadPromise);
    return loadPromise;
  }

  render(params: RenderParams): void {
    this.engine.render(params);
  }

  play(options: PlaySoundOptions): void {
    this.engine.play(options);
  }

  animate(params: AnimateParams): void {
    this.engine.animate(params);
  }

  destroyObject(objectId: string): void {
    this.engine.destroyObject(objectId);
  }
}
