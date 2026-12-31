import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Task } from "../types/task";

import { dayColors, fontSize, radius, spacing } from "../constants/daylioTheme";

import { useTheme } from "../context/ThemeContext";

import ProgressBar from "./ProgressBar";

interface TaskCardProps {
  task: Task;
  onToggle: (taskId: string) => void;
  onDelete: (taskId: string) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
}

export default function TaskCard({
  task,
  onToggle,
  onDelete,
  onToggleSubtask,
}: TaskCardProps) {
  // Active application theme
  const { colors, isNight } = useTheme();

  const styles = createStyles(colors, isNight);

  const completedSubtasks = task.subtasks.filter(
    (subtask) => subtask.completed,
  ).length;

  const subtaskProgress =
    task.subtasks.length > 0
      ? (completedSubtasks / task.subtasks.length) * 100
      : 0;

  // Icon background based on theme and task period
  const iconBackground = isNight
    ? "#3B5065"
    : task.period === "Morning"
      ? colors.sky
      : task.period === "Afternoon"
        ? colors.secondary
        : colors.blush;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View
          style={[styles.iconContainer, { backgroundColor: iconBackground }]}
        >
          <Text style={styles.icon}>{task.icon}</Text>
        </View>

        <View style={styles.taskInfo}>
          <Text style={[styles.title, task.completed && styles.completedText]}>
            {task.title}
          </Text>

          {task.subtasks.length > 0 && (
            <Text style={styles.subtitle}>
              {completedSubtasks}/{task.subtasks.length} subtasks
            </Text>
          )}
        </View>

        {/* Complete task */}
        <Pressable
          accessibilityRole="checkbox"
          accessibilityLabel={task.title}
          accessibilityState={{
            checked: task.completed,
          }}
          onPress={() => onToggle(task.id)}
          style={[styles.checkbox, task.completed && styles.checked]}
        >
          {task.completed && <Text style={styles.checkmark}>✓</Text>}
        </Pressable>

        {/* Delete task */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Delete ${task.title}`}
          onPress={() => onDelete(task.id)}
          style={styles.deleteButton}
        >
          <Text style={styles.deleteText}>×</Text>
        </Pressable>
      </View>

      {/* Subtasks */}
      {task.subtasks.length > 0 && (
        <View style={styles.subtaskContainer}>
          <ProgressBar
            progress={subtaskProgress}
            height={5}
            trackColor={isNight ? "#202538" : colors.secondary}
            fillColor={isNight ? "#8EBCD5" : colors.accent}
          />

          {task.subtasks.map((subtask) => (
            <Pressable
              key={subtask.id}
              accessibilityRole="checkbox"
              accessibilityLabel={subtask.title}
              accessibilityState={{
                checked: subtask.completed,
              }}
              onPress={() => onToggleSubtask(task.id, subtask.id)}
              style={styles.subtaskRow}
            >
              <View
                style={[
                  styles.subtaskCheckbox,
                  subtask.completed && styles.checked,
                ]}
              >
                {subtask.completed && <Text style={styles.checkmark}>✓</Text>}
              </View>

              <Text
                style={[
                  styles.subtaskTitle,
                  subtask.completed && styles.completedText,
                ]}
              >
                {subtask.title}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

// Dynamic styles based on the active theme
const createStyles = (colors: typeof dayColors, isNight: boolean) =>
  StyleSheet.create({
    card: {
      backgroundColor: isNight ? "#2C3D50" : colors.surface,

      borderRadius: radius.lg,
      padding: spacing.md,
      marginBottom: spacing.sm,
      borderWidth: 1,

      borderColor: isNight ? "#40566D" : colors.border,
    },

    header: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
    },

    iconContainer: {
      width: 40,
      height: 40,
      borderRadius: radius.md,
      alignItems: "center",
      justifyContent: "center",
    },

    icon: {
      fontSize: fontSize.lg,
    },

    taskInfo: {
      flex: 1,
    },

    title: {
      fontSize: fontSize.sm,
      fontWeight: "600",
      color: colors.text,
    },

    subtitle: {
      fontSize: fontSize.xs,
      fontWeight: "500",
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },

    checkbox: {
      width: 23,
      height: 23,
      borderRadius: radius.round,
      borderWidth: 2,

      borderColor: isNight ? "#8EBCD5" : colors.accent,

      alignItems: "center",
      justifyContent: "center",
    },

    checked: {
      backgroundColor: colors.success,
      borderColor: colors.success,
    },

    checkmark: {
      color: isNight ? "#202538" : "#FFFFFF",
      fontSize: 12,
      fontWeight: "bold",
    },

    deleteButton: {
      padding: spacing.xs,
    },

    deleteText: {
      fontSize: 24,
      color: colors.danger,
    },

    completedText: {
      textDecorationLine: "line-through",
      color: colors.textSecondary,
    },

    subtaskContainer: {
      marginTop: spacing.md,
      gap: spacing.md,
    },

    subtaskRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
    },

    subtaskCheckbox: {
      width: 18,
      height: 18,
      borderRadius: radius.round,
      borderWidth: 1.5,

      borderColor: isNight ? "#8EBCD5" : colors.accent,

      alignItems: "center",
      justifyContent: "center",
    },

    subtaskTitle: {
      flex: 1,
      fontSize: fontSize.xs,
      fontWeight: "500",
      color: colors.text,
    },
  });
