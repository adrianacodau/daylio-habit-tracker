import { Pressable, StyleSheet, Text, View } from "react-native";

import { GAME_LEVELS } from "../constants/gameConfig";

import { dayColors, radius, spacing } from "../constants/daylioTheme";

import { useTheme } from "../context/ThemeContext";

import type { GameProgress } from "../types/game";

interface AdventureDemoPanelProps {
  demoProgress: GameProgress | null;
  onChange: (progress: GameProgress | null) => void;
}

// Generate simulated progress for a construction
function createDemoProgress(
  levelId: number,
  progress: number = 0,
): GameProgress {
  const level = GAME_LEVELS.find((item) => item.id === levelId);

  const previousLevel = GAME_LEVELS.find((item) => item.id === levelId - 1);

  const previousCubes = previousLevel?.requiredIceCubes ?? 0;

  const previousXP = previousLevel?.requiredXP ?? 0;

  const requiredCubes =
    (level?.requiredIceCubes ?? previousCubes) - previousCubes;

  const requiredXP = (level?.requiredXP ?? previousXP) - previousXP;

  const cubes = previousCubes + Math.floor(requiredCubes * progress);

  const xp = previousXP + Math.floor(requiredXP * progress);

  return {
    level: levelId,
    iceCubes: cubes,
    totalIceCubesEarned: cubes,
    xp,
  };
}

export default function AdventureDemoPanel({
  demoProgress,
  onChange,
}: AdventureDemoPanelProps) {
  const { colors, isNight } = useTheme();

  const styles = createStyles(colors, isNight);

  // Available only in development mode
  if (!__DEV__) {
    return null;
  }

  const isEnabled = demoProgress !== null;

  const currentLevel = GAME_LEVELS.find(
    (level) => level.id === demoProgress?.level,
  );

  const previousLevel = GAME_LEVELS.find(
    (level) => level.id === (demoProgress?.level ?? 1) - 1,
  );

  const previousCubes = previousLevel?.requiredIceCubes ?? 0;

  const previousXP = previousLevel?.requiredXP ?? 0;

  const requiredCubes =
    (currentLevel?.requiredIceCubes ?? previousCubes) - previousCubes;

  const requiredXP = (currentLevel?.requiredXP ?? previousXP) - previousXP;

  const progress =
    demoProgress && requiredCubes > 0 && requiredXP > 0
      ? Math.max(
          0,
          Math.min(
            1,
            (demoProgress.totalIceCubesEarned - previousCubes) / requiredCubes,
            (demoProgress.xp - previousXP) / requiredXP,
          ),
        )
      : 0;

  const percentage = Math.round(progress * 100);

  // Enable or disable demo mode
  const toggleDemo = () => {
    if (isEnabled) {
      onChange(null);
    } else {
      onChange(createDemoProgress(1));
    }
  };

  // Select a construction
  const selectLevel = (levelId: number) => {
    onChange(createDemoProgress(levelId));
  };

  // Add simulated construction progress
  const addProgress = () => {
    if (!demoProgress || !currentLevel) {
      return;
    }

    const nextProgress = Math.min(1, progress + 0.25);

    onChange(createDemoProgress(demoProgress.level, nextProgress));
  };

  // Unlock the next construction
  const unlockNextLevel = () => {
    if (!demoProgress || progress < 1) {
      return;
    }

    const nextLevel = GAME_LEVELS.find(
      (level) => level.id === demoProgress.level + 1,
    );

    if (!nextLevel) {
      return;
    }

    onChange(createDemoProgress(nextLevel.id));
  };

  const hasNextLevel = GAME_LEVELS.some(
    (level) => level.id === (demoProgress?.level ?? 0) + 1,
  );

  return (
    <View style={styles.container}>
      {/* Demo header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Adventure Demo</Text>

          <Text style={styles.subtitle}>Developer preview</Text>
        </View>

        <Pressable
          style={[styles.toggleButton, isEnabled && styles.toggleActive]}
          onPress={toggleDemo}
        >
          <Text
            style={[styles.toggleText, isEnabled && styles.toggleActiveText]}
          >
            {isEnabled ? "ON" : "OFF"}
          </Text>
        </Pressable>
      </View>

      {isEnabled && demoProgress && (
        <>
          {/* Demo information */}
          <Text style={styles.warning}>
            Demo mode — real progress is not affected.
          </Text>

          {/* Level selector */}
          <View style={styles.levelSelector}>
            {GAME_LEVELS.map((level) => (
              <Pressable
                key={level.id}
                style={[
                  styles.levelButton,
                  demoProgress.level === level.id && styles.selectedLevel,
                ]}
                onPress={() => selectLevel(level.id)}
              >
                <Text
                  style={[
                    styles.levelText,
                    demoProgress.level === level.id && styles.selectedLevelText,
                  ]}
                >
                  Level {level.id}
                </Text>
              </Pressable>
            ))}
          </View>

          {/* Construction name */}
          <Text style={styles.constructionName}>{currentLevel?.name}</Text>

          {/* Progress information */}
          <View style={styles.progressHeader}>
            <Text style={styles.label}>Construction progress</Text>

            <Text style={styles.percentage}>{percentage}%</Text>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${percentage}%`,
                },
              ]}
            />
          </View>

          {/* Demo statistics */}
          <View style={styles.stats}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Ice Cubes</Text>

              <Text style={styles.statValue}>🧊 {demoProgress.iceCubes}</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Experience</Text>

              <Text style={styles.statValue}>⭐ {demoProgress.xp} XP</Text>
            </View>
          </View>

          {/* Add progress */}
          <Pressable
            style={[
              styles.primaryButton,
              progress >= 1 && styles.disabledButton,
            ]}
            disabled={progress >= 1}
            onPress={addProgress}
          >
            <Text style={styles.primaryButtonText}>
              +25% Construction progress
            </Text>
          </Pressable>

          {/* Unlock next level */}
          <Pressable
            style={[
              styles.secondaryButton,
              (progress < 1 || !hasNextLevel) && styles.disabledButton,
            ]}
            disabled={progress < 1 || !hasNextLevel}
            onPress={unlockNextLevel}
          >
            <Text style={styles.secondaryButtonText}>Unlock next level</Text>
          </Pressable>

          {/* Reset demo */}
          <Pressable
            style={styles.resetButton}
            onPress={() => onChange(createDemoProgress(1))}
          >
            <Text style={styles.resetText}>Reset demo</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const createStyles = (colors: typeof dayColors, isNight: boolean) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      padding: spacing.md,
      gap: spacing.sm,
      marginBottom: spacing.md,
    },

    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },

    title: {
      fontSize: 16,
      fontWeight: "bold",
      color: colors.primary,
    },

    subtitle: {
      fontSize: 11,
      color: colors.textSecondary,
      marginTop: 3,
    },

    toggleButton: {
      backgroundColor: colors.secondary,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
    },

    toggleActive: {
      backgroundColor: "#83A98B",
    },

    toggleText: {
      fontSize: 12,
      fontWeight: "bold",
      color: colors.text,
    },

    toggleActiveText: {
      color: "#FFFFFF",
    },

    warning: {
      fontSize: 11,
      color: colors.textSecondary,
      textAlign: "center",
      paddingVertical: 4,
    },

    levelSelector: {
      flexDirection: "row",
      gap: 6,
    },

    levelButton: {
      flex: 1,
      paddingVertical: 10,
      backgroundColor: colors.background,
      borderRadius: radius.md,
      alignItems: "center",
    },

    selectedLevel: {
      backgroundColor: colors.primary,
    },

    levelText: {
      fontSize: 12,
      fontWeight: "600",
      color: colors.textSecondary,
    },

    selectedLevelText: {
      color: isNight ? "#202538" : "#FFFFFF",
    },

    constructionName: {
      fontSize: 17,
      fontWeight: "bold",
      color: colors.primary,
      textAlign: "center",
      marginTop: 4,
    },

    progressHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },

    label: {
      fontSize: 12,
      fontWeight: "600",
      color: colors.textSecondary,
    },

    percentage: {
      fontSize: 13,
      fontWeight: "bold",
      color: colors.primary,
    },

    progressTrack: {
      height: 7,
      backgroundColor: colors.secondary,
      borderRadius: radius.md,
      overflow: "hidden",
    },

    progressFill: {
      height: "100%",
      backgroundColor: "#83A98B",
      borderRadius: radius.md,
    },

    stats: {
      flexDirection: "row",
      gap: spacing.sm,
    },

    statCard: {
      flex: 1,
      backgroundColor: isNight ? "#2C3D50" : "#E8EFF4",
      borderRadius: radius.md,
      padding: spacing.sm,
      alignItems: "center",
      gap: 5,
    },

    statLabel: {
      fontSize: 11,
      color: colors.textSecondary,
    },

    statValue: {
      fontSize: 16,
      fontWeight: "bold",
      color: colors.primary,
    },

    primaryButton: {
      backgroundColor: colors.primary,
      borderRadius: radius.md,
      paddingVertical: 12,
      alignItems: "center",
    },

    primaryButtonText: {
      fontSize: 13,
      fontWeight: "700",
      color: isNight ? "#202538" : "#FFFFFF",
    },

    secondaryButton: {
      borderWidth: 1,
      borderColor: colors.primary,
      borderRadius: radius.md,
      paddingVertical: 10,
      alignItems: "center",
    },

    secondaryButtonText: {
      fontSize: 13,
      fontWeight: "600",
      color: colors.primary,
    },

    disabledButton: {
      opacity: 0.4,
    },

    resetButton: {
      alignItems: "center",
      paddingVertical: 6,
    },

    resetText: {
      fontSize: 12,
      color: colors.textSecondary,
    },
  });
