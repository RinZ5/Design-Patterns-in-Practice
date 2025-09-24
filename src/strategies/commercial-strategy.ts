import type { PlayerState, ScoreDetail } from "../types/types";
import type { ScoringStrategy } from "./scoring-strategy";

export class CommercialScoringStrategy implements ScoringStrategy {
  compute(state: PlayerState): ScoreDetail {
    return { label: "Commercial", points: state.commercialFlatPoints };
  }
}
