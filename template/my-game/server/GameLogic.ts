import type { GameTableState, MatchResult } from "../src/types";

// Contrato CONCEITUAL de lógica de jogo autoritativa (roda no servidor).
// GameTableRoom (apps/core-server/src/rooms/GameTableRoom.ts) HOJE só trata
// SIT_DOWN/STAND_UP -- não existe ainda um hook GAME_ACTION que invoque isto
// (item 4 das Lacunas Conhecidas em GAME-DEVELOPMENT-GUIDE.md). Implemente esta
// interface antecipando essa integração futura, mas não espere que ela rode
// contra o GameTableRoom real sem esse trabalho adicional em EmpireCore.
export interface GameLogic {
  onPlayerAction(userId: string, action: unknown, tableState: GameTableState): GameTableState;
  checkMatchEnd(tableState: GameTableState): MatchResult | null;
}
