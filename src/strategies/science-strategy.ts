import type { PlayerState, ScoreDetail } from "../types/types";
import type { ScoringStrategy } from "./scoring-strategy";

export class ScienceScoringStrategy implements ScoringStrategy {
  private static SET_BONUS = 7;

  compute(state: PlayerState): ScoreDetail {
    const { tablet, compass, gear } = state.science;

    const sets = Math.min(tablet, compass, gear);
    const points =
      tablet * tablet +
      compass * compass +
      gear * gear +
      sets * ScienceScoringStrategy.SET_BONUS;

    return { label: "Science", points };
  }
}
