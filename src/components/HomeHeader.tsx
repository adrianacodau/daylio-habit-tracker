import Ionicons from "@expo/vector-icons/Ionicons";

import { Pressable, StyleSheet, Text, View } from "react-native";

import Svg, { Circle, Ellipse, G, Path, Rect } from "react-native-svg";

import { dayColors, radius, spacing } from "../constants/daylioTheme";

import { GAME_LEVELS, INITIAL_GAME_PROGRESS } from "../constants/gameConfig";

import { useTheme } from "../context/ThemeContext";

import type { GameProgress } from "../types/game";

import Construction from "./constructions/Construction";

import { getConstructionProgress } from "../utils/constructionProgress";

interface HomeHeaderProps {
  gameProgress?: GameProgress;
}

const stars = [
  { x: 20, y: 25, r: 1.5 },
  { x: 150, y: 15, r: 2 },
  { x: 185, y: 35, r: 1.5 },
  { x: 230, y: 10, r: 2 },
  { x: 340, y: 50, r: 1.5 },
  { x: 165, y: 65, r: 1.5 },
  { x: 280, y: 8, r: 1 },
  { x: 25, y: 80, r: 1 },
];

export default function HomeHeader({
  gameProgress = INITIAL_GAME_PROGRESS,
}: HomeHeaderProps) {
  const { colors, isNight, setMode } = useTheme();

  const styles = createStyles(colors, isNight);

  // Find the active construction
  const activeLevel = GAME_LEVELS.find(
    (level) => level.id === gameProgress.level,
  );

  const lastLevel = GAME_LEVELS[GAME_LEVELS.length - 1];

  const allConstructionsCompleted = gameProgress.level > lastLevel.id;

  const displayedLevel = activeLevel ?? lastLevel;

  // Calculate construction progress
  const progress = getConstructionProgress(displayedLevel.id, gameProgress);

  const previousLevel = GAME_LEVELS.find(
    (level) => level.id === displayedLevel.id - 1,
  );

  const previousCubes = previousLevel?.requiredIceCubes ?? 0;

  const requiredCubes = displayedLevel.requiredIceCubes - previousCubes;

  const earnedCubes = Math.max(
    0,
    Math.min(requiredCubes, gameProgress.totalIceCubesEarned - previousCubes),
  );

  const constructionTitles: Record<string, string> = {
    igloo: "Build your igloo",
    greenhouse: "Build your greenhouse",
    library: "Build your library",
  };

  return (
    <View style={styles.container}>
      {/* Logo and theme selector */}
      <View style={styles.headerRow}>
        <Text style={styles.logo}>dayliO</Text>

        <View style={styles.themeSelector}>
          {/* Day Mode */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Day mode"
            accessibilityState={{ selected: !isNight }}
            onPress={() => setMode("day")}
            style={[styles.themeButton, !isNight && styles.activeThemeButton]}
          >
            <Ionicons
              name={isNight ? "sunny-outline" : "sunny"}
              size={23}
              color={isNight ? colors.textSecondary : "#B98130"}
            />
          </Pressable>

          {/* Night Mode */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Night mode"
            accessibilityState={{ selected: isNight }}
            onPress={() => setMode("night")}
            style={[styles.themeButton, isNight && styles.activeThemeButton]}
          >
            <Ionicons
              name={isNight ? "moon" : "moon-outline"}
              size={22}
              color={isNight ? "#E2B780" : colors.primary}
            />
          </Pressable>
        </View>
      </View>

      <Text style={styles.subtitle}>Small steps. Big dreams.</Text>

      {/* Player statistics */}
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

      {/* Arctic scene */}
      <Svg width="100%" height={165} viewBox="0 0 360 165">
        {/* Night sky */}
        {isNight && (
          <G>
            <Rect
              x={0}
              y={0}
              width={360}
              height={165}
              rx={16}
              fill={colors.background}
            />

            {/* Stars */}
            {stars.map((star, index) => (
              <Circle
                key={`star-${index}`}
                cx={star.x}
                cy={star.y}
                r={star.r}
                fill="#F6DCA5"
                opacity={0.85}
              />
            ))}

            {/* Moon */}
            <Circle cx={320} cy={23} r={15} fill="#F6DCA5" />

            <Circle cx={327} cy={17} r={14} fill={colors.background} />
          </G>
        )}

        {/* Snow ground */}
        <Ellipse
          cx={180}
          cy={151}
          rx={168}
          ry={10}
          fill={isNight ? "#3B5065" : "#E0E5EA"}
        />

        {/* Active construction */}
        <Construction
          construction={displayedLevel.construction}
          progress={progress}
          isNight={isNight}
          x={186}
          y={43}
          scale={1}
        />

        {/* Penguin - unchanged in both modes */}
        <G transform="translate(-27 0) scale(1.2)">
          {/* Feet */}
          <Ellipse cx={79} cy={128} rx={15} ry={7} fill="#E8B477" />

          <Ellipse cx={111} cy={128} rx={15} ry={7} fill="#E8B477" />

          {/* Wings */}
          <Ellipse cx={59} cy={96} rx={11} ry={23} fill="#414653" />

          <Ellipse cx={131} cy={96} rx={11} ry={23} fill="#414653" />

          {/* Body */}
          <Ellipse cx={95} cy={93} rx={34} ry={37} fill="#414653" />

          <Ellipse cx={95} cy={100} rx={26} ry={27} fill="#FFF9F1" />

          {/* Head */}
          <Ellipse cx={95} cy={57} rx={30} ry={28} fill="#414653" />

          {/* Face */}
          <Ellipse cx={83} cy={60} rx={15} ry={17} fill="#FFF9F1" />

          <Ellipse cx={107} cy={60} rx={15} ry={17} fill="#FFF9F1" />

          {/* Eyes */}
          <Circle cx={85} cy={58} r={3.5} fill="#33343C" />

          <Circle cx={105} cy={58} r={3.5} fill="#33343C" />

          {/* Eye highlights */}
          <Circle cx={86} cy={57} r={1} fill="#FFFFFF" />
          <Circle cx={106} cy={57} r={1} fill="#FFFFFF" />

          {/* Blush */}
          <Ellipse cx={74} cy={68} rx={5} ry={3} fill="#EAB4C5" />

          <Ellipse cx={116} cy={68} rx={5} ry={3} fill="#EAB4C5" />

          {/* Beak */}
          <Path d="M87 67 L103 67 L95 77 Z" fill="#E8B477" />

          {/* Pink hat */}
          <Path d="M65 45 Q65 10 95 10 Q125 10 125 45 Z" fill="#D9A2B6" />

          {/* Hat knitting */}
          <Path
            d="M80 17 Q75 30 77 43
               M95 13 L95 43
               M110 17 Q115 30 113 43"
            stroke="#C88EA5"
            strokeWidth={2}
            fill="none"
          />

          {/* Pom-pom */}
          <Circle cx={95} cy={10} r={9} fill="#E7B8C8" />

          {/* Hat brim */}
          <Rect x={62} y={39} width={66} height={12} rx={6} fill="#E7B8C8" />

          {/* Pink scarf */}
          <Rect x={67} y={79} width={56} height={12} rx={6} fill="#D9A2B6" />

          <Rect x={110} y={87} width={13} height={30} rx={4} fill="#D9A2B6" />

          {/* Scarf details */}
          <Path
            d="M113 111 L113 116
               M117 111 L117 116
               M120 111 L120 116"
            stroke="#C88EA5"
            strokeWidth={1.5}
          />
        </G>

        {/* Loose ice cube */}
        <Rect
          x={159}
          y={142}
          width={20}
          height={20}
          rx={5}
          fill={isNight ? "#58758E" : "#BBDCEB"}
          stroke={isNight ? "#789BB6" : "#99C5DA"}
        />

        {/* Ice cube reflection */}
        <Path
          d="M163 152 L163 146 L171 146"
          stroke={isNight ? "#9CB6CE" : "#FFFFFF"}
          strokeWidth={2}
          strokeLinecap="round"
          fill="none"
        />
      </Svg>

      {/* Construction progress */}
      <View style={styles.progressHeader}>
        <Text style={styles.progressTitle}>
          {allConstructionsCompleted
            ? "Arctic world completed!"
            : (constructionTitles[displayedLevel.construction] ??
              displayedLevel.name)}
        </Text>

        <Text style={styles.progressCount}>
          {earnedCubes}/{requiredCubes} ice cubes
        </Text>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>

      {/* Construction name and percentage */}
      <View style={styles.constructionInfo}>
        <Text style={styles.constructionName}>{displayedLevel.name}</Text>

        <Text style={styles.progressCount}>{Math.floor(progress * 100)}%</Text>
      </View>

      {/* All constructions completed */}
      {allConstructionsCompleted && (
        <View style={styles.completedCard}>
          <Text style={styles.completedTitle}>🎉 Amazing work!</Text>

          <Text style={styles.completedMessage}>
            You have completed all available Arctic constructions.
          </Text>

          <Text style={styles.unlockedText}>More adventures coming soon!</Text>
        </View>
      )}
    </View>
  );
}

// Dynamic styles based on the active theme
const createStyles = (colors: typeof dayColors, isNight: boolean) =>
  StyleSheet.create({
    container: {
      marginBottom: spacing.lg,
    },

    headerRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    logo: {
      fontSize: 42,
      fontWeight: "bold",
      color: colors.primary,
      letterSpacing: -1,
    },

    subtitle: {
      fontSize: 13,
      fontWeight: "500",
      color: colors.textSecondary,
      marginBottom: spacing.sm,
    },

    themeSelector: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.secondary,
      borderRadius: radius.round,
      padding: 4,
      gap: 4,
    },

    themeButton: {
      width: 44,
      height: 44,
      borderRadius: radius.round,
      justifyContent: "center",
      alignItems: "center",
    },

    activeThemeButton: {
      backgroundColor: colors.surface,
    },

    statsContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      paddingVertical: spacing.sm,
      marginTop: spacing.sm,
      marginBottom: spacing.sm,
    },

    statItem: {
      flex: 1,
      alignItems: "center",
      gap: 4,
    },

    statLabel: {
      fontSize: 13,
      fontWeight: "600",
      color: colors.textSecondary,
    },

    statValue: {
      fontSize: 17,
      fontWeight: "bold",
      color: colors.primary,
    },

    statDivider: {
      width: 1,
      height: 30,
      backgroundColor: colors.secondary,
    },

    progressHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: spacing.sm,
      marginBottom: spacing.sm,
    },

    progressTitle: {
      fontSize: 14,
      fontWeight: "700",
      color: colors.primary,
    },

    progressCount: {
      fontSize: 13,
      fontWeight: "600",
      color: colors.textSecondary,
    },

    progressTrack: {
      height: 7,
      borderRadius: radius.md,
      backgroundColor: colors.secondary,
      overflow: "hidden",
    },

    progressFill: {
      height: "100%",
      backgroundColor: isNight ? "#789BB6" : "#9BBED5",
      borderRadius: radius.md,
    },

    constructionInfo: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 6,
    },

    constructionName: {
      fontSize: 12,
      fontWeight: "500",
      color: colors.textSecondary,
    },

    completedCard: {
      backgroundColor: isNight ? colors.sage : "#E2EBDD",
      borderRadius: radius.lg,
      padding: spacing.md,
      marginTop: spacing.md,
      alignItems: "center",
      gap: 5,
    },

    completedTitle: {
      fontSize: 17,
      fontWeight: "bold",
      color: isNight ? "#B9D8B7" : "#405E39",
    },

    completedMessage: {
      fontSize: 13,
      fontWeight: "500",
      color: isNight ? "#DCE8D7" : "#405E39",
      textAlign: "center",
    },

    unlockedText: {
      fontSize: 14,
      fontWeight: "700",
      color: colors.primary,
      marginTop: 3,
    },
  });
