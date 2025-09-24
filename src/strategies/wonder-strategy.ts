import type { PlayerState, ScoreDetail } from "../types/types";
import type { ScoringStrategy } from "./scoring-strategy";

export class WonderScoringStrategy implements ScoringStrategy {
  compute(state: PlayerState): ScoreDetail {
    return { label: "Wonder", points: state.wonderPoints };
  }
}
