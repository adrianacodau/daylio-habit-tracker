import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { dayColors, fontSize, radius, spacing } from "../constants/daylioTheme";

import { useTheme } from "../context/ThemeContext";

import type { TaskPeriod } from "../types/task";

import AddTaskModal from "../components/AddTaskModal";
import HomeHeader from "../components/HomeHeader";
import LevelCelebration from "../components/LevelCelebration";
import ProgressBar from "../components/ProgressBar";
import TaskCard from "../components/TaskCard";
import useGame from "../hooks/useGame";
import useTasks from "../hooks/useTasks";

const periods: TaskPeriod[] = ["Morning", "Afternoon", "Evening"];

const periodIcons = {
  Morning: "🌅",
  Afternoon: "☀️",
  Evening: "🌙",
};

export default function HomeScreen() {
  // Active application theme
  const { colors, isNight } = useTheme();

  const styles = createStyles(colors, isNight);

  const [isModalVisible, setIsModalVisible] = useState(false);

  const [showCelebration, setShowCelebration] = useState(false);

  const previousLevel = useRef<number | null>(null);

  // Load game progress
  const {
    gameProgress,
    isLoading: isGameLoading,
    refreshGameProgress,
  } = useGame();

  // Load tasks and refresh game progress after changes
  const {
    tasks,
    completedTasks,
    dailyProgress,
    isLoading: isTasksLoading,
    addTask,
    toggleTask,
    toggleSubtask,
    deleteTask,
  } = useTasks(refreshGameProgress);

  // Celebrate when the player reaches a new level
  useEffect(() => {
    if (!gameProgress) {
      return;
    }

    if (previousLevel.current === null) {
      previousLevel.current = gameProgress.level;
      return;
    }

    if (gameProgress.level > previousLevel.current) {
      setShowCelebration(true);
    }

    previousLevel.current = gameProgress.level;
  }, [gameProgress]);

  // Wait for tasks and game progress
  if (isTasksLoading || isGameLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />

        <Text style={styles.loadingText}>Loading your Arctic adventure...</Text>
      </View>
    );
  }

  // Handle game progress loading errors
  if (!gameProgress) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>
          Could not load your game progress.
        </Text>

        <Pressable
          style={styles.addButton}
          onPress={() => {
            refreshGameProgress().catch((error) => {
              console.error("Could not reload progress:", error);
            });
          }}
        >
          <Text style={styles.addButtonText}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Dynamic game progress */}
        <HomeHeader gameProgress={gameProgress} />

        <Text style={styles.title}>Today's Goals</Text>

        {/* Daily progress */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Daily progress</Text>

            <Text style={styles.progressCount}>
              {completedTasks}/{tasks.length}
            </Text>
          </View>

          <ProgressBar progress={dailyProgress} trackColor={colors.surface} />

          <Text style={styles.progressMessage}>
            {tasks.length > 0 && completedTasks === tasks.length
              ? "Wonderful! All tasks completed!"
              : "Every little step counts!"}
          </Text>
        </View>

        {/* Tasks section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Tasks</Text>

          <Pressable
            style={styles.addButton}
            onPress={() => setIsModalVisible(true)}
          >
            <Text style={styles.addButtonText}>+ Add task</Text>
          </Pressable>
        </View>

        {/* Empty state */}
        {tasks.length === 0 && (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No tasks yet</Text>

            <Text style={styles.emptyMessage}>
              Your next small step starts here.
            </Text>
          </View>
        )}

        {/* Tasks grouped by period */}
        {periods.map((period) => {
          const periodTasks = tasks.filter((task) => task.period === period);

          if (periodTasks.length === 0) {
            return null;
          }

          return (
            <View key={period} style={styles.periodSection}>
              <Text style={styles.periodTitle}>
                {periodIcons[period]} {period}
              </Text>

              {periodTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                  onToggleSubtask={toggleSubtask}
                />
              ))}
            </View>
          );
        })}
      </ScrollView>

      {/* Add task modal */}
      <AddTaskModal
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onAdd={addTask}
      />

      {/* Level celebration */}
      {showCelebration && (
        <LevelCelebration onComplete={() => setShowCelebration(false)} />
      )}
    </SafeAreaView>
  );
}

// Dynamic styles based on the active theme
const createStyles = (colors: typeof dayColors, isNight: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },

    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: colors.background,
      gap: spacing.md,
    },

    loadingText: {
      color: colors.textSecondary,
      textAlign: "center",
      fontWeight: "500",
    },

    content: {
      padding: spacing.md,
      paddingTop: spacing.sm,
      paddingBottom: spacing.xxl,
    },

    title: {
      fontSize: fontSize.xl,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: spacing.md,
    },

    // Daily progress card
    progressCard: {
      backgroundColor: colors.secondary,
      borderRadius: radius.xl,
      padding: spacing.md,
      marginBottom: spacing.lg,
      gap: spacing.sm,
    },

    progressHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    progressTitle: {
      fontSize: fontSize.sm,
      fontWeight: "600",
      color: isNight ? colors.text : colors.primary,
    },

    progressCount: {
      fontSize: fontSize.lg,
      fontWeight: "bold",
      color: isNight ? colors.text : colors.primary,
    },

    progressMessage: {
      fontSize: fontSize.xs,
      fontWeight: "500",
      color: isNight ? colors.text : colors.primary,
    },

    // Tasks section
    sectionHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: spacing.md,
    },

    sectionTitle: {
      fontSize: fontSize.md,
      fontWeight: "bold",
      color: colors.text,
    },

    // Add task button
    addButton: {
      backgroundColor: colors.primary,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: radius.md,
    },

    addButtonText: {
      color: isNight ? colors.background : "#FFFFFF",
      fontSize: fontSize.xs,
      fontWeight: "600",
    },

    // Task periods
    periodSection: {
      marginBottom: spacing.md,
    },

    periodTitle: {
      fontSize: fontSize.sm,
      fontWeight: "600",
      color: colors.primary,
      marginBottom: spacing.sm,
    },

    // Empty state
    emptyCard: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      padding: spacing.lg,
      alignItems: "center",
      gap: spacing.sm,
    },

    emptyTitle: {
      fontSize: fontSize.md,
      fontWeight: "600",
      color: colors.text,
    },

    emptyMessage: {
      fontSize: fontSize.sm,
      color: colors.textSecondary,
      textAlign: "center",
    },
  });
