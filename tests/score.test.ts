import { ScoringStrategyFactory } from "../src/scoring-factory";
import { ScoringService } from "../src/scoring-service";
import type { GameState, PlayerState } from "../src/types/types";
import { describe, expect, test } from "bun:test";

const createPlayerState = (overrides?: Partial<PlayerState>): PlayerState => {
  const defaultPlayerState: PlayerState = {
    playerId: "P1",
    militaryTokens: { age1Wins: 0, age2Wins: 0, age3Wins: 0, losses: 0 },
    coins: 0,
    wonderPoints: 0,
    civilianCards: [],
    science: { tablet: 0, compass: 0, gear: 0 },
    commercialFlatPoints: 0,
    guildsFlatPoints: 0,
  };

  return { ...defaultPlayerState, ...overrides };
};

describe("computeTotoalScore", () => {
  test("science basic cases", () => {
    const base = createPlayerState({ playerId: "P" });

    const scoringService = new ScoringService(
      ScoringStrategyFactory.createALL()
    );

    const state1: GameState = {
      currentPlayer: {
        ...base,
        science: { tablet: 0, compass: 0, gear: 0 },
      },
    };

    expect(
      scoringService
        .computeTotalScore(state1)
        .details.find((d) => d.label === "Science")!.points
    ).toBe(0);

    const state2: GameState = {
      currentPlayer: {
        ...base,
        science: { tablet: 1, compass: 1, gear: 1 },
      },
    };

    expect(
      scoringService
        .computeTotalScore(state2)
        .details.find((d) => d.label === "Science")!.points
    ).toBe(10); // 1+1+1 + 7

    const state3: GameState = {
      currentPlayer: {
        ...base,
        science: { tablet: 2, compass: 1, gear: 1 },
      },
    };

    expect(
      scoringService
        .computeTotalScore(state3)
        .details.find((d) => d.label === "Science")!.points
    ).toBe(13); // 4+1+1 + 7
  });

  test("coins rounds down by 3", () => {
    const base = createPlayerState({ playerId: "P" });

    const scoringService = new ScoringService(
      ScoringStrategyFactory.createALL()
    );

    const s0: GameState = { currentPlayer: { ...base, coins: 0 } };
    const s2: GameState = { currentPlayer: { ...base, coins: 2 } };
    const s3: GameState = { currentPlayer: { ...base, coins: 3 } };
    const s5: GameState = { currentPlayer: { ...base, coins: 5 } };

    const p0 = scoringService
      .computeTotalScore(s0)
      .details.find((d) => d.label === "Coins")!.points;
    const p2 = scoringService
      .computeTotalScore(s2)
      .details.find((d) => d.label === "Coins")!.points;
    const p3 = scoringService
      .computeTotalScore(s3)
      .details.find((d) => d.label === "Coins")!.points;
    const p5 = scoringService
      .computeTotalScore(s5)
      .details.find((d) => d.label === "Coins")!.points;

    expect([p0, p2, p3, p5]).toEqual([0, 0, 1, 1]);
  });

  test("military wins/losses combined", () => {
    const base = createPlayerState({
      playerId: "P",
      militaryTokens: { age1Wins: 1, age2Wins: 1, age3Wins: 1, losses: 2 },
    });

    const st: GameState = {
      currentPlayer: base,
    };

    const scoringService = new ScoringService(
      ScoringStrategyFactory.createALL()
    );

    const points = scoringService
      .computeTotalScore(st)
      .details.find((d) => d.label === "Military")!.points;
    // 1*1 + 1*3 + 1*5 - 2*1 = 7
    expect(points).toBe(7);
  });

  test("aggregate total equals sum of details", () => {
    const playerState: PlayerState = {
      playerId: "P1",
      coins: 7, // 2
      militaryTokens: { age1Wins: 2, age2Wins: 1, age3Wins: 0, losses: 1 }, // 4
      wonderPoints: 6, // 6
      civilianCards: [3, 5], // 8
      science: { tablet: 2, compass: 1, gear: 1 }, // 13
      commercialFlatPoints: 2, // 2
      guildsFlatPoints: 3, // 3
    };

    const st: GameState = { currentPlayer: playerState };

    const scoringService = new ScoringService(
      ScoringStrategyFactory.createALL()
    );

    const res = scoringService.computeTotalScore(st);
    const sum = res.details.reduce((s, d) => s + d.points, 0);
    expect(res.total).toBe(sum);
    expect(res.total).toBe(38);
  });
});
