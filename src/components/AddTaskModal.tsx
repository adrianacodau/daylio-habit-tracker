import { useState } from "react";

import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import type { TaskPeriod } from "../types/task";

import { dayColors, fontSize, radius, spacing } from "../constants/daylioTheme";

import { useTheme } from "../context/ThemeContext";

interface AddTaskModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (
    title: string,
    icon: string,
    period: TaskPeriod,
    subtasks: string[],
  ) => void;
}

const icons = ["📚", "💧", "🏃", "📖", "🧘", "💻", "🌱", "📝"];

const periods: TaskPeriod[] = ["Morning", "Afternoon", "Evening"];

const periodIcons = {
  Morning: "🌅",
  Afternoon: "☀️",
  Evening: "🌙",
};

export default function AddTaskModal({
  visible,
  onClose,
  onAdd,
}: AddTaskModalProps) {
  // Active application theme
  const { colors, isNight } = useTheme();

  const styles = createStyles(colors, isNight);

  const [title, setTitle] = useState("");
  const [icon, setIcon] = useState("📝");

  const [period, setPeriod] = useState<TaskPeriod>("Morning");

  const [subtaskTitle, setSubtaskTitle] = useState("");

  const [subtasks, setSubtasks] = useState<string[]>([]);

  // Add a subtask to the form
  const addSubtask = () => {
    if (!subtaskTitle.trim()) {
      return;
    }

    setSubtasks((previous) => [...previous, subtaskTitle.trim()]);

    setSubtaskTitle("");
  };

  // Remove a subtask from the form
  const removeSubtask = (index: number) => {
    setSubtasks((previous) => previous.filter((_, i) => i !== index));
  };

  // Reset form fields
  const resetForm = () => {
    setTitle("");
    setIcon("📝");
    setPeriod("Morning");
    setSubtaskTitle("");
    setSubtasks([]);
  };

  // Close the form without saving
  const handleClose = () => {
    resetForm();
    onClose();
  };

  // Save the new task
  const handleSubmit = () => {
    if (!title.trim()) {
      return;
    }

    const finalSubtasks = subtaskTitle.trim()
      ? [...subtasks, subtaskTitle.trim()]
      : subtasks;

    onAdd(title.trim(), icon, period, finalSubtasks);

    resetForm();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>New task</Text>

              <Pressable onPress={handleClose} accessibilityLabel="Close form">
                <Text style={styles.closeIcon}>×</Text>
              </Pressable>
            </View>

            <Text style={styles.subtitle}>Make time for what matters.</Text>

            {/* Task name */}
            <Text style={styles.label}>Task name</Text>

            <TextInput
              style={styles.input}
              placeholder="e.g. Study for exam"
              placeholderTextColor={colors.textSecondary}
              selectionColor={colors.primary}
              keyboardAppearance={isNight ? "dark" : "light"}
              value={title}
              onChangeText={setTitle}
              maxLength={100}
            />

            {/* Icon selection */}
            <Text style={styles.label}>Choose an icon</Text>

            <View style={styles.iconsContainer}>
              {icons.map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setIcon(item)}
                  accessibilityRole="button"
                  accessibilityState={{
                    selected: icon === item,
                  }}
                  style={[
                    styles.iconButton,
                    icon === item && styles.selectedOption,
                  ]}
                >
                  <Text style={styles.iconText}>{item}</Text>
                </Pressable>
              ))}
            </View>

            {/* Period selection */}
            <Text style={styles.label}>Time of day</Text>

            <View style={styles.periodContainer}>
              {periods.map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setPeriod(item)}
                  accessibilityRole="button"
                  accessibilityState={{
                    selected: period === item,
                  }}
                  style={[
                    styles.periodButton,
                    period === item && styles.selectedOption,
                  ]}
                >
                  <Text style={styles.iconText}>{periodIcons[item]}</Text>

                  <Text
                    style={[
                      styles.periodText,
                      period === item && styles.selectedPeriodText,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>

            {/* Subtasks */}
            <View style={styles.subtaskHeader}>
              <Text style={styles.label}>Subtasks</Text>

              <Text style={styles.optionalText}>Optional</Text>
            </View>

            {subtasks.map((item, index) => (
              <View key={index} style={styles.subtaskRow}>
                <Text style={styles.subtaskText}>○ {item}</Text>

                <Pressable
                  onPress={() => removeSubtask(index)}
                  accessibilityLabel={`Remove ${item}`}
                >
                  <Text style={styles.removeText}>×</Text>
                </Pressable>
              </View>
            ))}

            <View style={styles.subtaskInputRow}>
              <TextInput
                style={[styles.input, styles.subtaskInput]}
                placeholder="Add a subtask..."
                placeholderTextColor={colors.textSecondary}
                selectionColor={colors.primary}
                keyboardAppearance={isNight ? "dark" : "light"}
                value={subtaskTitle}
                onChangeText={setSubtaskTitle}
                onSubmitEditing={addSubtask}
                maxLength={100}
              />

              <Pressable
                style={styles.addSubtaskButton}
                onPress={addSubtask}
                disabled={!subtaskTitle.trim()}
                accessibilityLabel="Add subtask"
              >
                <Text style={styles.plusText}>+</Text>
              </Pressable>
            </View>

            {/* Create task button */}
            <Pressable
              onPress={handleSubmit}
              disabled={!title.trim()}
              style={[
                styles.createButton,
                !title.trim() && styles.disabledButton,
              ]}
            >
              <Text style={styles.createButtonText}>Create task</Text>
            </Pressable>

            {/* Cancel button */}
            <Pressable onPress={handleClose} style={styles.cancelButton}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

// Dynamic styles based on the active theme
const createStyles = (colors: typeof dayColors, isNight: boolean) =>
  StyleSheet.create({
    overlay: {
      flex: 1,

      backgroundColor: isNight
        ? "rgba(10, 15, 25, 0.75)"
        : "rgba(30, 25, 40, 0.4)",

      justifyContent: "center",
      alignItems: "center",
      padding: spacing.md,
    },

    modal: {
      width: "100%",
      maxWidth: 420,
      maxHeight: "90%",

      backgroundColor: isNight ? "#2C3D50" : colors.background,

      borderRadius: radius.xl,
      padding: spacing.lg,

      borderWidth: isNight ? 1 : 0,
      borderColor: isNight ? "#40566D" : colors.border,
    },

    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    title: {
      fontSize: fontSize.xl,
      fontWeight: "bold",
      color: colors.primary,
    },

    closeIcon: {
      fontSize: 28,
      color: colors.primary,
    },

    subtitle: {
      fontSize: fontSize.sm,
      color: colors.textSecondary,
      marginBottom: spacing.lg,
    },

    label: {
      fontSize: fontSize.sm,
      fontWeight: "600",
      color: colors.text,
      marginBottom: spacing.sm,
      marginTop: spacing.md,
    },

    input: {
      backgroundColor: isNight ? "#202538" : colors.surface,

      borderWidth: 1,

      borderColor: isNight ? "#40566D" : colors.border,

      borderRadius: radius.md,
      padding: spacing.md,
      fontSize: fontSize.sm,
      color: colors.text,
    },

    iconsContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.sm,
    },

    iconButton: {
      width: 48,
      height: 48,

      backgroundColor: isNight ? "#3B5065" : colors.surface,

      borderRadius: radius.md,
      borderWidth: 1,

      borderColor: isNight ? "#40566D" : colors.border,

      alignItems: "center",
      justifyContent: "center",
    },

    iconText: {
      fontSize: 22,
    },

    selectedOption: {
      backgroundColor: isNight ? "#554F70" : colors.secondary,

      borderColor: isNight ? "#B59BC9" : colors.accent,
    },

    periodContainer: {
      flexDirection: "row",
      gap: spacing.sm,
    },

    periodButton: {
      flex: 1,

      backgroundColor: isNight ? "#3B5065" : colors.surface,

      borderRadius: radius.md,
      borderWidth: 1,

      borderColor: isNight ? "#40566D" : colors.border,

      paddingVertical: spacing.md,
      alignItems: "center",
      gap: spacing.xs,
    },

    periodText: {
      fontSize: fontSize.xs,

      color: isNight ? colors.text : colors.primary,

      fontWeight: "500",
    },

    selectedPeriodText: {
      color: isNight ? colors.text : colors.primary,
      fontWeight: isNight ? "700" : "500",
    },

    subtaskHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    optionalText: {
      fontSize: fontSize.xs,
      color: colors.textSecondary,
    },

    subtaskRow: {
      flexDirection: "row",
      alignItems: "center",

      backgroundColor: isNight ? "#3B5065" : colors.surface,

      borderRadius: radius.md,
      padding: spacing.sm,
      marginBottom: spacing.sm,
    },

    subtaskText: {
      flex: 1,
      fontSize: fontSize.sm,
      color: colors.text,
    },

    removeText: {
      fontSize: 24,
      color: colors.danger,
      paddingHorizontal: spacing.sm,
    },

    subtaskInputRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
    },

    subtaskInput: {
      flex: 1,
    },

    addSubtaskButton: {
      backgroundColor: isNight ? "#3B5065" : colors.secondary,

      borderRadius: radius.md,
      width: 44,
      height: 44,
      justifyContent: "center",
      alignItems: "center",
    },

    plusText: {
      fontSize: 24,

      color: isNight ? "#8EBCD5" : colors.primary,
    },

    createButton: {
      backgroundColor: colors.primary,
      borderRadius: radius.lg,
      padding: spacing.md,
      alignItems: "center",
      marginTop: spacing.lg,
    },

    disabledButton: {
      opacity: isNight ? 1 : 0.5,
      backgroundColor: isNight ? "#9387A8" : colors.primary,
    },

    createButtonText: {
      color: isNight ? "#171C2B" : "#FFFFFF",
      fontSize: fontSize.md,
      fontWeight: "700",
    },

    cancelButton: {
      alignItems: "center",
      padding: spacing.md,
    },

    cancelText: {
      color: colors.primary,
      fontSize: fontSize.sm,
    },
  });
