export type ScienceSymbol = "TABLET" | "COMPASS" | "GEAR";
export type ScoreCategory =
  | "Military"
  | "Coins"
  | "Wonder"
  | "Civilian"
  | "Science"
  | "Commercial"
  | "Guilds";

export interface MilitaryTokens {
  age1Wins: number;
  age2Wins: number;
  age3Wins: number;
  losses: number;
}

export interface ScienceState {
  tablet: number;
  compass: number;
  gear: number;
}

export interface PlayerState {
  playerId: string;
  militaryTokens: MilitaryTokens;
  coins: number;
  wonderPoints: number;
  civilianCards: number[]; // e.g., [3, 5, 6, ...]
  science: ScienceState;
  commercialFlatPoints: number;
  guildsFlatPoints: number;
}

export interface GameState {
  currentPlayer: PlayerState;
  leftNeighbor?: PlayerState;
  rightNeighbor?: PlayerState;
}

export interface ScoreBreakdown {
  total: number;
  details: ScoreDetail[];
}

export type ScoreDetail = {
  label: ScoreCategory;
  points: number;
};
