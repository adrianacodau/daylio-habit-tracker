import type { SQLiteDatabase } from "expo-sqlite";

import { GAME_LEVELS, GAME_REWARDS } from "../constants/gameConfig";

import type { GameProgress, RewardType } from "../types/game";

import { getDatabase } from "./database";

interface GameProgressRow {
  level: number;
  xp: number;
  ice_cubes: number;
  total_ice_cubes_earned: number;
}

// Load player progress
export async function getGameProgress(): Promise<GameProgress> {
  const db = await getDatabase();

  const row = await db.getFirstAsync<GameProgressRow>(
    "SELECT * FROM game_progress WHERE id = 1",
  );

  if (!row) {
    throw new Error("Game progress not found.");
  }

  return {
    level: row.level,
    xp: row.xp,
    iceCubes: row.ice_cubes,
    totalIceCubesEarned: row.total_ice_cubes_earned,
  };
}

// Award a reward inside an existing transaction
export async function awardRewardInTransaction(
  txn: SQLiteDatabase,
  sourceId: string,
  type: RewardType,
): Promise<boolean> {
  const reward = GAME_REWARDS[type];

  // Check whether this source has already been rewarded
  const existingReward = await txn.getFirstAsync<{ id: string }>(
    "SELECT id FROM reward_history WHERE source_id = ?",
    sourceId,
  );

  if (existingReward) {
    return false;
  }

  // Save reward history
  const result = await txn.runAsync(
    `INSERT OR IGNORE INTO reward_history
     (id, source_id, type, ice_cubes, xp, earned_at)
     VALUES (?, ?, ?, ?, ?, ?)`,
    `${type}-${sourceId}`,
    sourceId,
    type,
    reward.iceCubes,
    reward.xp,
    new Date().toISOString(),
  );

  if (result.changes === 0) {
    return false;
  }

  // Update player progress
  await txn.runAsync(
    `UPDATE game_progress
     SET xp = xp + ?,
         ice_cubes = ice_cubes + ?,
         total_ice_cubes_earned = total_ice_cubes_earned + ?
     WHERE id = 1`,
    reward.xp,
    reward.iceCubes,
    reward.iceCubes,
  );

  const progress = await txn.getFirstAsync<GameProgressRow>(
    "SELECT * FROM game_progress WHERE id = 1",
  );

  if (!progress) {
    throw new Error("Game progress not found.");
  }

  let currentLevel = progress.level;

  // Check level completion
  while (true) {
    const levelConfig = GAME_LEVELS.find((level) => level.id === currentLevel);

    if (!levelConfig) {
      break;
    }

    const hasEnoughCubes =
      progress.total_ice_cubes_earned >= levelConfig.requiredIceCubes;

    const hasEnoughXP = progress.xp >= levelConfig.requiredXP;

    if (!hasEnoughCubes || !hasEnoughXP) {
      break;
    }

    currentLevel++;
  }

  // Save the new level
  if (currentLevel !== progress.level) {
    await txn.runAsync(
      "UPDATE game_progress SET level = ? WHERE id = 1",
      currentLevel,
    );
  }

  return true;
}

// Award a reward using an independent transaction
export async function awardReward(
  sourceId: string,
  type: RewardType,
): Promise<boolean> {
  const db = await getDatabase();

  let rewardGranted = false;

  await db.withExclusiveTransactionAsync(async (txn) => {
    rewardGranted = await awardRewardInTransaction(txn, sourceId, type);
  });

  return rewardGranted;
}
