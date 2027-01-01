import { useCallback, useState } from "react";
import { Alert } from "react-native";

import { useFocusEffect } from "expo-router";

import { awardReward, getGameProgress } from "../database/gameRepository";

import type { GameProgress, RewardType } from "../types/game";

export default function useGame() {
  const [gameProgress, setGameProgress] = useState<GameProgress | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  // Load player progress from SQLite
  const refreshGameProgress = useCallback(async () => {
    const savedProgress = await getGameProgress();

    setGameProgress(savedProgress);

    return savedProgress;
  }, []);

  // Refresh progress whenever the screen becomes active
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadProgress = async () => {
        try {
          const savedProgress = await getGameProgress();

          if (isActive) {
            setGameProgress(savedProgress);
          }
        } catch (error) {
          console.error("Error loading game progress:", error);

          if (isActive) {
            Alert.alert("Error", "Could not load your game progress.");
          }
        } finally {
          if (isActive) {
            setIsLoading(false);
          }
        }
      };

      loadProgress();

      return () => {
        isActive = false;
      };
    }, []),
  );

  // Grant rewards and refresh player progress
  const earnReward = async (
    sourceId: string,
    type: RewardType,
  ): Promise<boolean> => {
    try {
      const rewardGranted = await awardReward(sourceId, type);

      await refreshGameProgress();

      return rewardGranted;
    } catch (error) {
      console.error("Error awarding reward:", error);

      Alert.alert("Error", "Could not save your reward.");

      return false;
    }
  };

  return {
    gameProgress,
    isLoading,
    earnReward,
    refreshGameProgress,
  };
}
