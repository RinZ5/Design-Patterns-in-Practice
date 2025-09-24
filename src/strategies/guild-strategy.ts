import type { PlayerState, ScoreDetail } from "../types/types";
import type { ScoringStrategy } from "./scoring-strategy";

export class GuideScoringStrategy implements ScoringStrategy {
  compute(state: PlayerState): ScoreDetail {
    return { label: "Guilds", points: state.guildsFlatPoints };
  }
}
