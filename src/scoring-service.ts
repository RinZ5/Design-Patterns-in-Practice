import type { ScoringStrategy } from "./strategies/scoring-strategy";
import type { GameState, ScoreBreakdown } from "./types/types";

export class ScoringService {
  private strategies: ScoringStrategy[];

  constructor(strategies: ScoringStrategy[]) {
    this.strategies = strategies;
  }

  computeTotalScore(state: GameState): ScoreBreakdown {
    const details = this.strategies.map((strategy) =>
      strategy.compute(state.currentPlayer)
    );

    const total = details.reduce((sum, d) => sum + d.points, 0);
    return { total, details };
  }
}
