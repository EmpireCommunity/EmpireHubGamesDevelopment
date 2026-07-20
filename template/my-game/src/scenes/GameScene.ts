import type { EngineService } from "../services/EngineService";

// Cena do jogo -- implementa o contrato Scene do @empire/engine-core (id/init/update/destroy).
// NAO acesse Phaser diretamente -- e esse desacoplamento que permite trocar o motor de
// renderizacao sem reescrever a logica do jogo. So relevante para jogos requiresEngine: true.
export class GameScene {
  readonly id = "main";

  constructor(private readonly engineService: EngineService) {}

  init(): void {
    // TODO: carregar assets do equippedCosmetics via this.engineService.loadAsset(...)
    // TODO: renderizar o estado inicial via this.engineService.render(...)
  }

  update(_deltaMs: number): void {
    // TODO: reagir a mudancas de estado vindas do servidor (roomState)
  }

  destroy(): void {
    // TODO: this.engineService.destroyObject(...) para cada objeto renderizado por esta cena
  }
}
