import type { PlayerState, ScoreDetail } from "../types/types";
import type { ScoringStrategy } from "./scoring-strategy";

export class CivilianScoringStrategy implements ScoringStrategy {
  compute(state: PlayerState): ScoreDetail {
    const points = state.civilianCards.reduce(
      (sum, v) => sum + (Number.isFinite(v) ? v : 0),
      0
    );

    return { label: "Civilian", points };
  }
}
