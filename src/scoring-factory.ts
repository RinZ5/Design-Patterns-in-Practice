import type { ScoringStrategy } from "./strategies/scoring-strategy";
import { MilitaryScoringStrategy } from "./strategies/military-strategy";
import { CoinScoringStrategy } from "./strategies/coin-strategy";
import { WonderScoringStrategy } from "./strategies/wonder-strategy";
import { CivilianScoringStrategy } from "./strategies/civilian-strategy";
import { ScienceScoringStrategy } from "./strategies/science-strategy";
import { CommercialScoringStrategy } from "./strategies/commercial-strategy";
import { GuideScoringStrategy } from "./strategies/guild-strategy";

export class ScoringStrategyFactory {
  static createALL(): ScoringStrategy[] {
    return [
      new MilitaryScoringStrategy(),
      new CoinScoringStrategy(),
      new WonderScoringStrategy(),
      new CivilianScoringStrategy(),
      new ScienceScoringStrategy(),
      new CommercialScoringStrategy(),
      new GuideScoringStrategy(),
    ];
  }
}
