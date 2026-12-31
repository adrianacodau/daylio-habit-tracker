import { useState } from "react";

import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { dayColors, fontSize, radius, spacing } from "../constants/daylioTheme";

import type { TaskPeriod } from "../types/task";

import AddTaskModal from "../components/AddTaskModal";
import HomeHeader from "../components/HomeHeader";
import ProgressBar from "../components/ProgressBar";
import TaskCard from "../components/TaskCard";
import useTasks from "../hooks/useTasks";
const periods: TaskPeriod[] = ["Morning", "Afternoon", "Evening"];

const periodIcons = {
  Morning: "🌅",
  Afternoon: "☀️",
  Evening: "🌙",
};

export default function HomeScreen() {
  // NEW: Controls the visibility of the modal
  const [isModalVisible, setIsModalVisible] = useState(false);

  const {
    tasks,
    completedTasks,
    dailyProgress,
    isLoading,
    addTask,
    toggleTask,
    toggleSubtask,
    deleteTask,
  } = useTasks();
  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: dayColors.background,
        }}
      >
        <ActivityIndicator size="large" color={dayColors.primary} />

        <Text
          style={{
            marginTop: spacing.md,
            color: dayColors.textSecondary,
          }}
        >
          Loading your goals...
        </Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader />

        <Text style={styles.title}>Today's Goals</Text>

        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Daily progress</Text>

            <Text style={styles.progressCount}>
              {completedTasks}/{tasks.length}
            </Text>
          </View>

          <ProgressBar
            progress={dailyProgress}
            trackColor={dayColors.surface}
          />

          <Text style={styles.progressMessage}>
            {tasks.length > 0 && completedTasks === tasks.length
              ? "Wonderful! All tasks completed!"
              : "Every little step counts!"}
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Tasks</Text>

          {/* NEW: Open the task creation form */}
          <Pressable
            style={styles.addButton}
            onPress={() => setIsModalVisible(true)}
          >
            <Text style={styles.addButtonText}>+ Add task</Text>
          </Pressable>
        </View>

        {tasks.length === 0 && (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No tasks yet</Text>

            <Text style={styles.emptyMessage}>
              Your next small step starts here.
            </Text>
          </View>
        )}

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

      {/* NEW: Task creation modal */}
      <AddTaskModal
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onAdd={addTask}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: dayColors.background,
  },

  content: {
    padding: spacing.md,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
  },

  logo: {
    fontSize: fontSize.xl,
    fontWeight: "bold",
    color: dayColors.primary,
    marginBottom: spacing.lg,
  },

  title: {
    fontSize: fontSize.xl,
    fontWeight: "bold",
    color: dayColors.text,
    marginBottom: spacing.md,
  },

  subtitle: {
    fontSize: fontSize.sm,
    color: dayColors.textSecondary,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },

  progressCard: {
    backgroundColor: dayColors.secondary,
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
    color: dayColors.primary,
  },

  progressCount: {
    fontSize: fontSize.lg,
    fontWeight: "bold",
    color: dayColors.primary,
  },

  progressMessage: {
    fontSize: fontSize.xs,
    color: dayColors.primary,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },

  sectionTitle: {
    fontSize: fontSize.md,
    fontWeight: "bold",
    color: dayColors.text,
  },

  addButton: {
    backgroundColor: dayColors.primary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
  },

  addButtonText: {
    color: "#FFFFFF",
    fontSize: fontSize.xs,
    fontWeight: "600",
  },

  periodSection: {
    marginBottom: spacing.md,
  },

  periodTitle: {
    fontSize: fontSize.sm,
    fontWeight: "600",
    color: dayColors.primary,
    marginBottom: spacing.sm,
  },

  emptyCard: {
    backgroundColor: dayColors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: "center",
    gap: spacing.sm,
  },

  emptyTitle: {
    fontSize: fontSize.md,
    fontWeight: "600",
    color: dayColors.text,
  },

  emptyMessage: {
    fontSize: fontSize.sm,
    color: dayColors.textSecondary,
    textAlign: "center",
  },
});
