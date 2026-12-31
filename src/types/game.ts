// Player progress
export interface GameProgress {
  level: number;
  xp: number;
  iceCubes: number;
  totalIceCubesEarned: number;
}

// Level configuration
export interface GameLevel {
  id: number;
  name: string;
  description: string;
  requiredIceCubes: number;
  requiredXP: number;
  construction: string;
}

// Available reward types
export type RewardType =
  | "task"
  | "complex_task"
  | "reading"
  | "study"
  | "sport"
  | "daily_bonus";

// Reward configuration
export interface GameReward {
  iceCubes: number;
  xp: number;
}

// Reward history
export interface RewardRecord {
  id: string;
  sourceId: string;
  type: RewardType;
  iceCubes: number;
  xp: number;
  earnedAt: string;
}
