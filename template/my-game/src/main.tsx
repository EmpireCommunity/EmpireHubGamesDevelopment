import { CoreService } from "./services/CoreService";
import type { GameModuleProps } from "./types";

// Ponto de entrada exportado como `default` -- e o que o GameLoader do EmpireCore
// importa dinamicamente via GameManifest.clientEntryUrl (ver apps/core-client/src/
// game-loader/gameModule.ts para o GameModuleProps real hoje).
//
// GameModuleProps hoje NAO inclui uma instância de GameEngine (item 3 das Lacunas
// Conhecidas) -- por isso EngineService/GameScene ainda não são instanciados aqui.
// Para um jogo requiresEngine: false (React puro), ignore EngineService/GameScene.
export default function MyGame({ hubContext, coreSdk, roomState }: GameModuleProps) {
  const coreService = new CoreService(coreSdk);

  void coreService; // TODO: use coreService (e engineService/GameScene, se requiresEngine: true) na sua lógica de jogo

  return (
    <div>
      <p>
        Mesa {roomState.tableId} — fase: {roomState.phase}
      </p>
      <p>Jogador: {hubContext.user.username}</p>
      {/* TODO: renderizar a UI/tabuleiro do seu jogo aqui */}
    </div>
  );
}
