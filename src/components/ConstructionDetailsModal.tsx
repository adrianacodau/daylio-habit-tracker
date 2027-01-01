import Ionicons from "@expo/vector-icons/Ionicons";

import {
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import Svg, { Circle, Ellipse, Path, Rect } from "react-native-svg";

import { GAME_LEVELS } from "../constants/gameConfig";

import { dayColors, radius, spacing } from "../constants/daylioTheme";

import { useTheme } from "../context/ThemeContext";

import type { GameProgress } from "../types/game";

import { getConstructionProgress } from "../utils/constructionProgress";

import Construction from "./constructions/Construction";

interface ConstructionDetailsModalProps {
  visible: boolean;
  levelId: number | null;
  gameProgress: GameProgress;
  onClose: () => void;
}

export default function ConstructionDetailsModal({
  visible,
  levelId,
  gameProgress,
  onClose,
}: ConstructionDetailsModalProps) {
  const { colors, isNight } = useTheme();

  const styles = createStyles(colors, isNight);

  const level = GAME_LEVELS.find((item) => item.id === levelId);

  if (!level) {
    return null;
  }

  const isCompleted = gameProgress.level > level.id;

  const isActive = gameProgress.level === level.id;

  const isLocked = gameProgress.level < level.id;

  const progress = getConstructionProgress(level.id, gameProgress);

  const percentage = Math.floor(progress * 100);

  // Previous level requirements
  const previousLevel = GAME_LEVELS.find((item) => item.id === level.id - 1);

  const previousCubes = previousLevel?.requiredIceCubes ?? 0;

  const previousXP = previousLevel?.requiredXP ?? 0;

  // Individual construction requirements
  const requiredCubes = level.requiredIceCubes - previousCubes;

  const requiredXP = level.requiredXP - previousXP;

  const earnedCubes = isCompleted
    ? requiredCubes
    : isLocked
      ? 0
      : Math.max(
          0,
          Math.min(
            requiredCubes,
            gameProgress.totalIceCubesEarned - previousCubes,
          ),
        );

  const earnedXP = isCompleted
    ? requiredXP
    : isLocked
      ? 0
      : Math.max(0, Math.min(requiredXP, gameProgress.xp - previousXP));

  const status = isCompleted
    ? "Completed"
    : isActive
      ? "In progress"
      : "Locked";

  const statusColor = isCompleted
    ? isNight
      ? "#B9D8B7"
      : "#56765F"
    : isActive
      ? colors.primary
      : colors.textSecondary;

  const message = isCompleted
    ? "Amazing work! This construction is now part of your Arctic world."
    : isActive
      ? "Complete your daily goals to continue building your Arctic world."
      : `Complete ${
          previousLevel?.name ?? "the previous level"
        } to unlock this construction.`;

  const sceneBackground = isNight ? "#252D40" : "#E8EFF4";

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        {/* Close when tapping outside */}
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityLabel="Close construction details"
        />

        <SafeAreaView edges={["bottom"]} style={styles.modalContainer}>
          {/* Modal handle */}
          <View style={styles.handle} />

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
          >
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.levelLabel}>LEVEL {level.id}</Text>

              <Pressable
                style={styles.closeButton}
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="Close"
              >
                <Ionicons name="close" size={24} color={colors.textSecondary} />
              </Pressable>
            </View>

            <Text style={styles.title}>{level.name}</Text>

            {/* Construction status */}
            <View style={styles.statusRow}>
              <Ionicons
                name={
                  isCompleted
                    ? "checkmark-circle"
                    : isActive
                      ? "hammer-outline"
                      : "lock-closed"
                }
                size={18}
                color={statusColor}
              />

              <Text style={[styles.statusText, { color: statusColor }]}>
                {status}
              </Text>
            </View>

            {/* Arctic construction preview */}
            <Svg width="100%" height={180} viewBox="0 0 320 180">
              <Rect width={320} height={180} rx={18} fill={sceneBackground} />

              {/* Mountains */}
              <Path
                d="M0 140 L65 35 L130 140
                   L215 20 L320 140 Z"
                fill={isNight ? "#414E65" : "#CBDCE6"}
              />

              {/* Mountain snow */}
              <Path
                d="M43 70 L65 35 L87 70 L65 60 Z
                   M183 62 L215 20 L247 62
                   L215 50 Z"
                fill={isNight ? "#B5C9DA" : "#FFFFFF"}
              />

              {/* Moon and stars */}
              {isNight && (
                <>
                  <Circle cx={280} cy={28} r={13} fill="#F6DCA5" />

                  <Circle cx={286} cy={23} r={12} fill={sceneBackground} />

                  {[25, 100, 160, 245].map((x, index) => (
                    <Circle
                      key={`star-${index}`}
                      cx={x}
                      cy={12 + (index % 2) * 13}
                      r={1.5}
                      fill="#F6DCA5"
                    />
                  ))}
                </>
              )}

              {/* Snow ground */}
              <Ellipse
                cx={160}
                cy={155}
                rx={145}
                ry={15}
                fill={isNight ? "#3B5065" : "#F7FCFF"}
              />

              {/* Selected construction */}
              <Construction
                construction={level.construction}
                progress={progress}
                isNight={isNight}
                x={81}
                y={36}
                scale={1}
              />

              {/* Locked construction icon */}
              {isLocked && (
                <>
                  <Circle
                    cx={160}
                    cy={100}
                    r={22}
                    fill={isNight ? "#414B60" : "#D3DCE5"}
                  />

                  <Rect
                    x={151}
                    y={98}
                    width={18}
                    height={15}
                    rx={3}
                    fill="#8794A5"
                  />

                  <Path
                    d="M154 98 V92
                       A6 6 0 0 1 166 92 V98"
                    stroke="#8794A5"
                    strokeWidth={3}
                    fill="none"
                  />
                </>
              )}
            </Svg>

            {/* Description */}
            <Text style={styles.description}>{level.description}</Text>

            {/* Construction progress */}
            <View style={styles.progressHeader}>
              <Text style={styles.sectionTitle}>Construction progress</Text>

              <Text style={styles.percentage}>{percentage}%</Text>
            </View>

            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${percentage}%`,
                    backgroundColor: isCompleted ? "#83A98B" : colors.primary,
                  },
                ]}
              />
            </View>

            {/* Requirements */}
            <View style={styles.requirements}>
              <View style={styles.cubesCard}>
                <Text style={styles.rewardIcon}>🧊</Text>

                <Text style={styles.rewardLabel}>Ice Cubes</Text>

                <Text style={styles.cubesValue}>
                  {earnedCubes} / {requiredCubes}
                </Text>
              </View>

              <View style={styles.xpCard}>
                <Text style={styles.rewardIcon}>⭐</Text>

                <Text style={styles.rewardLabel}>Experience</Text>

                <Text style={styles.xpValue}>
                  {earnedXP} / {requiredXP}
                </Text>
              </View>
            </View>

            {/* Status message */}
            <View style={styles.messageCard}>
              <Ionicons
                name={
                  isCompleted
                    ? "trophy-outline"
                    : isLocked
                      ? "lock-closed-outline"
                      : "heart-outline"
                }
                size={24}
                color={statusColor}
              />

              <Text style={styles.message}>{message}</Text>
            </View>

            {/* Close button */}
            <Pressable
              style={styles.doneButton}
              onPress={onClose}
              accessibilityRole="button"
            >
              <Text style={styles.doneButtonText}>Back to adventure</Text>
            </Pressable>
          </ScrollView>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const createStyles = (colors: typeof dayColors, isNight: boolean) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      justifyContent: "flex-end",
      backgroundColor: "rgba(0, 0, 0, 0.5)",
    },

    modalContainer: {
      backgroundColor: colors.background,
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      maxHeight: "92%",
    },

    handle: {
      width: 40,
      height: 5,
      borderRadius: 5,
      backgroundColor: colors.textSecondary,
      opacity: 0.4,
      alignSelf: "center",
      marginTop: 10,
      marginBottom: 8,
    },

    content: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.lg,
      gap: spacing.md,
    },

    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },

    levelLabel: {
      fontSize: 13,
      fontWeight: "700",
      letterSpacing: 1.5,
      color: colors.textSecondary,
    },

    closeButton: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: colors.surface,
      justifyContent: "center",
      alignItems: "center",
    },

    title: {
      fontSize: 26,
      fontWeight: "bold",
      color: colors.primary,
    },

    statusRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },

    statusText: {
      fontSize: 14,
      fontWeight: "600",
    },

    description: {
      fontSize: 14,
      lineHeight: 21,
      color: colors.textSecondary,
    },

    progressHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },

    sectionTitle: {
      fontSize: 15,
      fontWeight: "700",
      color: colors.text,
    },

    percentage: {
      fontSize: 15,
      fontWeight: "bold",
      color: colors.primary,
    },

    progressTrack: {
      height: 8,
      borderRadius: radius.md,
      backgroundColor: colors.secondary,
      overflow: "hidden",
    },

    progressFill: {
      height: "100%",
      borderRadius: radius.md,
    },

    requirements: {
      flexDirection: "row",
      gap: spacing.md,
    },

    cubesCard: {
      flex: 1,
      backgroundColor: isNight ? "#2C3D50" : "#E2EDF3",
      borderRadius: radius.lg,
      padding: spacing.md,
      alignItems: "center",
      gap: 6,
    },

    xpCard: {
      flex: 1,
      backgroundColor: isNight ? "#38364E" : "#EAE2F2",
      borderRadius: radius.lg,
      padding: spacing.md,
      alignItems: "center",
      gap: 6,
    },

    rewardIcon: {
      fontSize: 25,
    },

    rewardLabel: {
      fontSize: 12,
      fontWeight: "600",
      color: colors.textSecondary,
    },

    cubesValue: {
      fontSize: 21,
      fontWeight: "bold",
      color: isNight ? "#A8D0E5" : "#547C98",
    },

    xpValue: {
      fontSize: 21,
      fontWeight: "bold",
      color: isNight ? "#C9B6E9" : "#8066A8",
    },

    messageCard: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      padding: spacing.md,
      alignItems: "center",
      gap: 8,
    },

    message: {
      fontSize: 13,
      lineHeight: 20,
      fontWeight: "500",
      textAlign: "center",
      color: colors.textSecondary,
    },

    doneButton: {
      backgroundColor: colors.primary,
      borderRadius: radius.lg,
      paddingVertical: 14,
      alignItems: "center",
    },

    doneButtonText: {
      fontSize: 15,
      fontWeight: "700",
      color: isNight ? "#202538" : "#FFFFFF",
    },
  });
