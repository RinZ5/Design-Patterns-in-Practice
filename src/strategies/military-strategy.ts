import type { PlayerState, ScoreDetail, ScoreCategory } from "../types/types";
import type { ScoringStrategy } from "./scoring-strategy";

export class MilitaryScoringStrategy implements ScoringStrategy {
  private static AGE1_MILTIPLIER = 1;
  private static AGE2_MILTIPLIER = 3;
  private static AGE3_MILTIPLIER = 5;
  private static LOSS_MILTIPLIER = 1;

  compute(state: PlayerState): ScoreDetail {
    const { age1Wins, age2Wins, age3Wins, losses } = state.militaryTokens;

    const points =
      age1Wins * MilitaryScoringStrategy.AGE1_MILTIPLIER +
      age2Wins * MilitaryScoringStrategy.AGE2_MILTIPLIER +
      age3Wins * MilitaryScoringStrategy.AGE3_MILTIPLIER -
      losses * MilitaryScoringStrategy.LOSS_MILTIPLIER;

    return { label: "Military", points };
  }
}
