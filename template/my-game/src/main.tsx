import { CoreService } from "./services/CoreService";
import type { GameModuleProps } from "./types";

// Ponto de entrada exportado como `default` -- e o que o GameLoader do EmpireCore
// importa dinamicamente via GameManifest.clientEntryUrl (ver @empire/shared-types
// para o GameModuleProps real hoje).
//
// GameModuleProps NAO inclui uma instância de GameEngine -- decisão deliberada (o Core
// não tem dependência essencial da Engine). Para requiresEngine: true, instancie sua
// própria PhaserGameEngine dentro de um hook (useEngineLifecycle) e injete o
// EngineService resultante em GameScene -- ver o exemplo real completo em
// EmpireGames/game-tabletop-tic_tac_toe-2-2/src/hooks/useEngineLifecycle.ts e
// GAME-DEVELOPMENT-GUIDE.md seção 7. Para um jogo requiresEngine: false (React puro),
// ignore EngineService/GameScene por completo.
export default function MyGame({ hubContext, coreSdk, roomState, sendGameAction }: GameModuleProps) {
  const coreService = new CoreService(coreSdk);

  void coreService; // TODO: use coreService (e engineService/GameScene, se requiresEngine: true) na sua lógica de jogo
  void sendGameAction; // TODO: chame sendGameAction({ type: "SUA_ACAO", ... }) a partir dos handlers de interação do seu jogo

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
