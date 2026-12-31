import type {
    GameLevel,
    GameProgress,
    GameReward,
    RewardType,
} from "../types/game";

// Rewards for each activity
export const GAME_REWARDS: Record<RewardType, GameReward> = {
  task: {
    iceCubes: 5,
    xp: 10,
  },

  complex_task: {
    iceCubes: 15,
    xp: 30,
  },

  reading: {
    iceCubes: 15,
    xp: 30,
  },

  study: {
    iceCubes: 30,
    xp: 60,
  },

  sport: {
    iceCubes: 60,
    xp: 120,
  },

  daily_bonus: {
    iceCubes: 25,
    xp: 50,
  },
};

// Game levels
export const GAME_LEVELS: GameLevel[] = [
  {
    id: 1,
    name: "My First Igloo",
    description: "Build your first home in the Arctic.",
    requiredIceCubes: 20,
    requiredXP: 40,
    construction: "igloo",
  },
];

// Initial player progress
export const INITIAL_GAME_PROGRESS: GameProgress = {
  level: 1,
  xp: 0,
  iceCubes: 0,
  totalIceCubesEarned: 0,
};
