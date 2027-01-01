import { GAME_LEVELS } from "../constants/gameConfig";

import type { GameProgress } from "../types/game";

export function getConstructionProgress(
  levelId: number,
  gameProgress: GameProgress,
): number {
  const level = GAME_LEVELS.find((item) => item.id === levelId);

  if (!level) {
    return 0;
  }

  // Completed construction
  if (gameProgress.level > levelId) {
    return 1;
  }

  // Locked construction
  if (gameProgress.level < levelId) {
    return 0;
  }

  const previousLevel = GAME_LEVELS.find((item) => item.id === levelId - 1);

  const previousCubes = previousLevel?.requiredIceCubes ?? 0;

  const previousXP = previousLevel?.requiredXP ?? 0;

  const requiredCubes = level.requiredIceCubes - previousCubes;

  const requiredXP = level.requiredXP - previousXP;

  const earnedCubes = gameProgress.totalIceCubesEarned - previousCubes;

  const earnedXP = gameProgress.xp - previousXP;

  const cubeProgress = requiredCubes > 0 ? earnedCubes / requiredCubes : 1;

  const xpProgress = requiredXP > 0 ? earnedXP / requiredXP : 1;

  return Math.max(0, Math.min(1, cubeProgress, xpProgress));
}
