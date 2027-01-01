import { useCallback, useEffect, useRef, useState } from "react";

import { useFocusEffect } from "expo-router";

import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import AdventureDemoPanel from "../components/AdventureDemoPanel";
import ArcticAdventureMap from "../components/ArcticAdventureMap";
import ConstructionDetailsModal from "../components/ConstructionDetailsModal";

import { GAME_LEVELS } from "../constants/gameConfig";

import { dayColors, radius, spacing } from "../constants/daylioTheme";

import { useTheme } from "../context/ThemeContext";

import useGame from "../hooks/useGame";

import type { GameProgress } from "../types/game";

const LEVEL_SPACING = 190;

export default function PlayScreen() {
  const { colors, isNight } = useTheme();

  const {
    gameProgress: realGameProgress,
    isLoading,
    refreshGameProgress,
  } = useGame();

  // Separate demo progress from real SQLite progress
  const [demoProgress, setDemoProgress] = useState<GameProgress | null>(null);

  const [showDemoPanel, setShowDemoPanel] = useState(false);

  const gameProgress = demoProgress ?? realGameProgress;

  const styles = createStyles(colors, isNight);

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);

  const lastPositionedLevel = useRef<number | null>(null);

  const [viewportHeight, setViewportHeight] = useState(0);

  const [selectedLevelId, setSelectedLevelId] = useState<number | null>(null);

  // Refresh SQLite progress when opening the Play tab
  useFocusEffect(
    useCallback(() => {
      refreshGameProgress().catch((error) => {
        console.error("Error refreshing adventure progress:", error);
      });
    }, [refreshGameProgress]),
  );

  // Position the map at the active level
  const positionMap = useCallback(() => {
    if (!gameProgress || viewportHeight === 0) {
      return;
    }

    if (lastPositionedLevel.current === gameProgress.level) {
      return;
    }

    if (!scrollRef.current) {
      return;
    }

    const mapHeight = GAME_LEVELS.length * LEVEL_SPACING + 40;

    const activeIndex = GAME_LEVELS.findIndex(
      (level) => level.id === gameProgress.level,
    );

    const levelIndex = activeIndex >= 0 ? activeIndex : GAME_LEVELS.length - 1;

    const levelY = mapHeight - 100 - levelIndex * LEVEL_SPACING;

    // Animate scrolling when advancing to a new level
    const shouldAnimate =
      lastPositionedLevel.current !== null &&
      gameProgress.level > lastPositionedLevel.current;

    scrollRef.current.scrollTo({
      y: Math.max(0, levelY - viewportHeight / 2),
      animated: shouldAnimate,
    });

    lastPositionedLevel.current = gameProgress.level;
  }, [gameProgress, viewportHeight]);

  // Reposition when the active level changes
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      positionMap();
    });

    return () => cancelAnimationFrame(frame);
  }, [positionMap]);

  // Handle simulated progress
  const handleDemoChange = (nextProgress: GameProgress | null) => {
    const isAdvancing =
      demoProgress !== null &&
      nextProgress !== null &&
      nextProgress.level > demoProgress.level;

    setDemoProgress(nextProgress);

    // Close the modal to display the penguin animation
    if (isAdvancing) {
      setShowDemoPanel(false);
    }
  };

  // Loading screen
  if (isLoading || !gameProgress) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          {isLoading ? (
            <ActivityIndicator size="large" color={colors.primary} />
          ) : (
            <Text style={styles.subtitle}>Could not load your adventure.</Text>
          )}
        </View>
      </SafeAreaView>
    );
  }

  const completedLevels = GAME_LEVELS.filter(
    (level) =>
      level.id < gameProgress.level ||
      (gameProgress.totalIceCubesEarned >= level.requiredIceCubes &&
        gameProgress.xp >= level.requiredXP),
  ).length;

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* Page header */}
      <View style={styles.header}>
        <Text style={styles.logo}>dayliO</Text>

        <Text style={styles.title}>Arctic Adventure</Text>

        <Text style={styles.subtitle}>
          Small achievements. A whole new world.
        </Text>
      </View>

      {/* Adventure statistics */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Level</Text>

          <Text style={styles.statValue}>🏆 {gameProgress.level}</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Ice Cubes</Text>

          <Text style={styles.statValue}>🧊 {gameProgress.iceCubes}</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Experience</Text>

          <Text style={styles.statValue}>⭐ {gameProgress.xp} XP</Text>
        </View>
      </View>

      {/* World progress */}
      <View style={styles.worldProgress}>
        <Text style={styles.worldProgressTitle}>Your Arctic World</Text>

        <Text style={styles.worldProgressCount}>
          {completedLevels}/{GAME_LEVELS.length} completed
        </Text>
      </View>

      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${(completedLevels / GAME_LEVELS.length) * 100}%`,
            },
          ]}
        />
      </View>

      {/* Developer demo controls */}
      {__DEV__ && (
        <>
          <Pressable
            style={[
              styles.demoToggle,
              demoProgress !== null && styles.demoToggleActive,
            ]}
            onPress={() => setShowDemoPanel(true)}
          >
            <Text
              style={[
                styles.demoToggleText,
                demoProgress !== null && styles.demoToggleActiveText,
              ]}
            >
              {demoProgress
                ? "Show Demo Controls • ACTIVE"
                : "Show Demo Controls"}
            </Text>
          </Pressable>

          {/* Developer demo modal */}
          <Modal
            visible={showDemoPanel}
            transparent
            animationType="fade"
            onRequestClose={() => setShowDemoPanel(false)}
          >
            <View style={styles.demoOverlay}>
              <Pressable
                style={StyleSheet.absoluteFill}
                onPress={() => setShowDemoPanel(false)}
              />

              <View style={styles.demoWindow}>
                <AdventureDemoPanel
                  demoProgress={demoProgress}
                  onChange={handleDemoChange}
                />

                <Pressable
                  style={styles.demoCloseButton}
                  onPress={() => setShowDemoPanel(false)}
                >
                  <Text style={styles.demoCloseText}>Back to Adventure</Text>
                </Pressable>
              </View>
            </View>
          </Modal>
        </>
      )}

      {/* Scrollable adventure map */}
      <ScrollView
        ref={scrollRef}
        style={styles.mapScroll}
        contentContainerStyle={styles.mapContent}
        showsVerticalScrollIndicator={false}
        onLayout={(event) => {
          setViewportHeight(event.nativeEvent.layout.height);
        }}
        onContentSizeChange={positionMap}
      >
        <View onLayout={positionMap}>
          <ArcticAdventureMap
            gameProgress={gameProgress}
            onLevelPress={setSelectedLevelId}
          />
        </View>
      </ScrollView>

      {/* Map legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: "#83A98B" }]} />

          <Text style={styles.legendText}>Completed</Text>
        </View>

        <View style={styles.legendItem}>
          <View
            style={[styles.legendDot, { backgroundColor: colors.primary }]}
          />

          <Text style={styles.legendText}>In progress</Text>
        </View>

        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: "#8794A5" }]} />

          <Text style={styles.legendText}>Locked</Text>
        </View>
      </View>

      {/* Interactive construction details */}
      <ConstructionDetailsModal
        visible={selectedLevelId !== null}
        levelId={selectedLevelId}
        gameProgress={gameProgress}
        onClose={() => setSelectedLevelId(null)}
      />
    </SafeAreaView>
  );
}

const createStyles = (colors: typeof dayColors, isNight: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingHorizontal: spacing.md,
    },

    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },

    header: {
      marginTop: spacing.sm,
      marginBottom: spacing.md,
    },

    logo: {
      fontSize: 36,
      fontWeight: "bold",
      color: colors.primary,
      letterSpacing: -1,
    },

    title: {
      fontSize: 25,
      fontWeight: "bold",
      color: colors.text,
      marginTop: 6,
    },

    subtitle: {
      fontSize: 13,
      fontWeight: "500",
      color: colors.textSecondary,
      marginTop: 4,
    },

    statsContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      paddingVertical: spacing.sm,
      marginBottom: spacing.md,
    },

    statItem: {
      flex: 1,
      alignItems: "center",
      gap: 4,
    },

    statLabel: {
      fontSize: 12,
      fontWeight: "600",
      color: colors.textSecondary,
    },

    statValue: {
      fontSize: 16,
      fontWeight: "bold",
      color: colors.primary,
    },

    statDivider: {
      width: 1,
      height: 30,
      backgroundColor: colors.secondary,
    },

    worldProgress: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: spacing.sm,
    },

    worldProgressTitle: {
      fontSize: 14,
      fontWeight: "700",
      color: colors.primary,
    },

    worldProgressCount: {
      fontSize: 12,
      fontWeight: "600",
      color: colors.textSecondary,
    },

    progressTrack: {
      height: 7,
      borderRadius: radius.md,
      backgroundColor: colors.secondary,
      overflow: "hidden",
      marginBottom: spacing.md,
    },

    progressFill: {
      height: "100%",
      borderRadius: radius.md,
      backgroundColor: isNight ? "#91B49B" : "#83A98B",
    },

    // Developer demo button
    demoToggle: {
      backgroundColor: colors.secondary,
      borderRadius: radius.md,
      paddingVertical: 8,
      alignItems: "center",
      marginBottom: spacing.sm,
    },

    demoToggleActive: {
      backgroundColor: isNight ? "#38594F" : "#DCEBDF",
    },

    demoToggleText: {
      fontSize: 12,
      fontWeight: "600",
      color: colors.primary,
    },

    demoToggleActiveText: {
      color: isNight ? "#B9D8B7" : "#56765F",
    },

    // Developer demo modal
    demoOverlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.45)",
      justifyContent: "center",
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
    },

    demoWindow: {
      width: "100%",
      maxWidth: 480,
      alignSelf: "center",
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      padding: spacing.md,
    },

    demoCloseButton: {
      backgroundColor: colors.secondary,
      borderRadius: radius.md,
      paddingVertical: 12,
      alignItems: "center",
      marginTop: spacing.sm,
    },

    demoCloseText: {
      fontSize: 13,
      fontWeight: "bold",
      color: colors.primary,
    },

    // Adventure map
    mapScroll: {
      flex: 1,
      borderRadius: radius.lg,
    },

    mapContent: {
      paddingBottom: spacing.sm,
    },

    // Map legend
    legend: {
      flexDirection: "row",
      justifyContent: "space-around",
      alignItems: "center",
      paddingVertical: spacing.md,
    },

    legendItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
    },

    legendDot: {
      width: 9,
      height: 9,
      borderRadius: 5,
    },

    legendText: {
      fontSize: 11,
      fontWeight: "500",
      color: colors.textSecondary,
    },
  });
