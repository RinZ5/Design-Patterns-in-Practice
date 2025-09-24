import { ScoringStrategyFactory } from "./src/scoring-factory";
import { ScoringService } from "./src/scoring-service";
import type { GameState, PlayerState } from "./src/types/types";

const scoringService = new ScoringService(ScoringStrategyFactory.createALL());

if (require.main === module) {
  const player: PlayerState = {
    playerId: "P1",
    coins: 7, // → 2 points
    militaryTokens: { age1Wins: 2, age2Wins: 1, age3Wins: 0, losses: 1 }, // 2*1 + 1*3 - 1 = 4
    wonderPoints: 6,
    civilianCards: [3, 5], // 8
    science: { tablet: 2, compass: 1, gear: 1 }, // 4+1+1 + 7*1 = 13
    commercialFlatPoints: 2,
    guildsFlatPoints: 3,
  };

  const gameState: GameState = {
    currentPlayer: player,
  };

  const result = scoringService.computeTotalScore(gameState);
  console.log(result);
}
