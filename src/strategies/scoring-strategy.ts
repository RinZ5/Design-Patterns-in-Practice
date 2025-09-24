import type { PlayerState, ScoreDetail } from "../types/types";

export interface ScoringStrategy {
  compute(state: PlayerState): ScoreDetail;
}
