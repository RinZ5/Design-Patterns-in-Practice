import type { PlayerState, ScoreDetail } from "../types/types";
import type { ScoringStrategy } from "./scoring-strategy";

export class CoinScoringStrategy implements ScoringStrategy {
  private static COINS_PER_POINT = 3;

  compute(state: PlayerState): ScoreDetail {
    const points = Math.floor(
      state.coins / CoinScoringStrategy.COINS_PER_POINT
    );

    return { label: "Coins", points };
  }
}
