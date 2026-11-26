import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Task } from "../types/task";

import { dayColors, fontSize, radius, spacing } from "../constants/daylioTheme";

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
  const completedSubtasks = task.subtasks.filter(
    (subtask) => subtask.completed,
  ).length;

  const subtaskProgress =
    task.subtasks.length > 0
      ? (completedSubtasks / task.subtasks.length) * 100
      : 0;

  const iconBackground =
    task.period === "Morning"
      ? dayColors.sky
      : task.period === "Afternoon"
        ? dayColors.secondary
        : dayColors.blush;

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

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Delete ${task.title}`}
          onPress={() => onDelete(task.id)}
          style={styles.deleteButton}
        >
          <Text style={styles.deleteText}>×</Text>
        </Pressable>
      </View>

      {task.subtasks.length > 0 && (
        <View style={styles.subtaskContainer}>
          <ProgressBar progress={subtaskProgress} height={5} />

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

const styles = StyleSheet.create({
  card: {
    backgroundColor: dayColors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: dayColors.border,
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
    color: dayColors.text,
  },

  subtitle: {
    fontSize: fontSize.xs,
    color: dayColors.textSecondary,
    marginTop: spacing.xs,
  },

  checkbox: {
    width: 23,
    height: 23,
    borderRadius: radius.round,
    borderWidth: 2,
    borderColor: dayColors.accent,
    alignItems: "center",
    justifyContent: "center",
  },

  checked: {
    backgroundColor: dayColors.success,
    borderColor: dayColors.success,
  },

  checkmark: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },

  deleteButton: {
    padding: spacing.xs,
  },

  deleteText: {
    fontSize: 24,
    color: dayColors.danger,
  },

  completedText: {
    textDecorationLine: "line-through",
    color: dayColors.textSecondary,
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
    borderColor: dayColors.accent,
    alignItems: "center",
    justifyContent: "center",
  },

  subtaskTitle: {
    flex: 1,
    fontSize: fontSize.xs,
    color: dayColors.text,
  },
});
