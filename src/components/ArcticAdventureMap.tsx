import { useEffect, useRef, useState } from "react";

import { Animated, Easing, StyleSheet, View } from "react-native";

import Svg, {
    Circle,
    Ellipse,
    G,
    Path,
    Rect,
    Text as SvgText,
} from "react-native-svg";

import { GAME_LEVELS } from "../constants/gameConfig";

import { useTheme } from "../context/ThemeContext";

import type { GameProgress } from "../types/game";

import { getConstructionProgress } from "../utils/constructionProgress";

import Construction from "./constructions/Construction";
import { PenguinDrawing } from "./Penguin";

interface ArcticAdventureMapProps {
  gameProgress: GameProgress;
  onLevelPress?: (levelId: number) => void;
}

const MAP_WIDTH = 360;
const LEVEL_SPACING = 190;

export default function ArcticAdventureMap({
  gameProgress,
  onLevelPress,
}: ArcticAdventureMapProps) {
  const { colors, isNight } = useTheme();

  const mapHeight = GAME_LEVELS.length * LEVEL_SPACING + 40;

  // Position levels from bottom to top
  const positions = GAME_LEVELS.map((level, index) => ({
    ...level,

    x: index % 2 === 0 ? 100 : 260,

    y: mapHeight - 100 - index * LEVEL_SPACING,
  }));

  // Find the penguin's current location
  const activePosition =
    positions.find((level) => level.id === gameProgress.level) ??
    positions[positions.length - 1];

  // Penguin size and position
  const penguinScale = 0.45;

  const penguinX =
    activePosition.x < MAP_WIDTH / 2
      ? activePosition.x + 95
      : activePosition.x - 95;

  const penguinY = activePosition.y;
  // Penguin animation
  const previousLevel = useRef(gameProgress.level);

  const animation = useRef(new Animated.Value(0)).current;
  // Level unlock animation
  const unlockAnimation = useRef(new Animated.Value(0)).current;

  const [unlockPulse, setUnlockPulse] = useState(0);

  const [animatedPosition, setAnimatedPosition] = useState({
    x: penguinX,
    y: penguinY,
  });

  useEffect(() => {
    const oldLevel = previousLevel.current;

    previousLevel.current = gameProgress.level;

    if (oldLevel >= gameProgress.level) {
      setAnimatedPosition({
        x: penguinX,
        y: penguinY,
      });

      return;
    }

    const oldPosition = positions.find((level) => level.id === oldLevel);

    if (!oldPosition) {
      setAnimatedPosition({
        x: penguinX,
        y: penguinY,
      });

      return;
    }

    const startX =
      oldPosition.x < MAP_WIDTH / 2 ? oldPosition.x + 95 : oldPosition.x - 95;

    const startY = oldPosition.y;

    const middleY = (startY + penguinY) / 2;

    animation.setValue(0);

    const listener = animation.addListener(({ value }) => {
      const t = value;
      const u = 1 - t;

      const x =
        u * u * u * startX +
        3 * u * u * t * oldPosition.x +
        3 * u * t * t * activePosition.x +
        t * t * t * penguinX;

      const y =
        u * u * u * startY +
        3 * u * u * t * middleY +
        3 * u * t * t * middleY +
        t * t * t * penguinY;

      setAnimatedPosition({ x, y });
    });

    const movement = Animated.timing(animation, {
      toValue: 1,
      duration: 2200,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver: false,
    });

    movement.start(({ finished }) => {
      if (finished) {
        setAnimatedPosition({
          x: penguinX,
          y: penguinY,
        });

        unlockAnimation.setValue(0);

        Animated.sequence([
          Animated.timing(unlockAnimation, {
            toValue: 1,
            duration: 600,
            useNativeDriver: false,
          }),

          Animated.timing(unlockAnimation, {
            toValue: 0,
            duration: 600,
            useNativeDriver: false,
          }),

          Animated.timing(unlockAnimation, {
            toValue: 1,
            duration: 600,
            useNativeDriver: false,
          }),

          Animated.timing(unlockAnimation, {
            toValue: 0,
            duration: 600,
            useNativeDriver: false,
          }),
        ]).start();
      }
    });

    return () => {
      animation.removeListener(listener);
      movement.stop();
    };
  }, [gameProgress.level, penguinX, penguinY, animation]);

  useEffect(() => {
    const listener = unlockAnimation.addListener(({ value }) => {
      setUnlockPulse(value);
    });

    return () => {
      unlockAnimation.removeListener(listener);
      unlockAnimation.stopAnimation();
    };
  }, [unlockAnimation]);

  // Create independent route segments
  const routeSegments = positions.slice(1).map((position, index) => {
    const previous = positions[index];

    const middleY = (previous.y + position.y) / 2;

    const start = {
      x: previous.x,
      y: previous.y,
    };

    const control1 = {
      x: previous.x,
      y: middleY,
    };

    const control2 = {
      x: position.x,
      y: middleY,
    };

    const end = {
      x: position.x,
      y: position.y,
    };

    const completed = gameProgress.level >= position.id;

    const active = gameProgress.level === previous.id;

    const progress = completed
      ? 1
      : active
        ? Math.max(
            0,
            Math.min(1, getConstructionProgress(previous.id, gameProgress)),
          )
        : 0;

    // Split the Bezier curve at current progress
    const lerp = (a: typeof start, b: typeof start) => ({
      x: a.x + (b.x - a.x) * progress,
      y: a.y + (b.y - a.y) * progress,
    });

    const a = lerp(start, control1);
    const b = lerp(control1, control2);
    const c = lerp(control2, end);

    const d = lerp(a, b);
    const e = lerp(b, c);

    const f = lerp(d, e);

    return {
      id: position.id,

      path: `
          M${start.x} ${start.y}
          C${control1.x} ${control1.y}
           ${control2.x} ${control2.y}
           ${end.x} ${end.y}
        `,

      progressPath: `
          M${start.x} ${start.y}
          C${a.x} ${a.y}
           ${d.x} ${d.y}
           ${f.x} ${f.y}
        `,

      progress,
      completed,
    };
  });

  // Arctic colors
  const snowColor = isNight ? "#3B5065" : "#DCE7ED";

  const treeColor = isNight ? "#526D68" : "#9BB9AE";

  // Locked route colors
  const lockedPathColor = isNight ? "#3B4659" : "#D3DCE5";

  const lockedTrailColor = "#8794A5";

  // Completed route colors
  const completedPathColor = isNight ? "#38594F" : "#C9DFD1";

  const completedTrailColor = isNight ? "#91B49B" : "#689778";

  // Active route colors
  const activePathColor = isNight ? "#554F70" : "#E1D8EE";

  const activeTrailColor = isNight ? "#C9B6E9" : "#967BB5";

  return (
    <View style={styles.container}>
      <Svg
        width="100%"
        height={mapHeight}
        viewBox={`0 0 ${MAP_WIDTH} ${mapHeight}`}
      >
        {/* Arctic background */}
        <Rect
          x={0}
          y={0}
          width={MAP_WIDTH}
          height={mapHeight}
          rx={20}
          fill={isNight ? "#252D40" : "#E8EFF4"}
        />

        {/* Arctic mountains */}
        <G opacity={isNight ? 0.65 : 0.85}>
          <Path
            d="M0 125 L65 25 L135 125
               L220 10 L360 125 Z"
            fill={isNight ? "#414E65" : "#CBDCE6"}
          />

          <Path
            d="M42 60 L65 25 L90 60
               L65 49 Z
               M183 59 L220 10 L279 59
               L220 44 Z"
            fill={isNight ? "#B5C9DA" : "#FFFFFF"}
          />
        </G>

        {/* Decorative snowdrifts */}
        {positions.map((position, index) => (
          <G key={`snowdrift-${index}`}>
            <Ellipse
              cx={index % 2 === 0 ? 290 : 55}
              cy={position.y + 35}
              rx={30}
              ry={7}
              fill={isNight ? "#344459" : "#F7FCFF"}
            />

            <Ellipse
              cx={index % 2 === 0 ? 315 : 30}
              cy={position.y + 45}
              rx={20}
              ry={5}
              fill={isNight ? "#3B5065" : "#FFFFFF"}
            />
          </G>
        ))}

        {/* Decorative snowflakes and stars */}
        {Array.from({ length: GAME_LEVELS.length * 12 }, (_, index) => (
          <Circle
            key={`snow-${index}`}
            cx={15 + ((index * 73) % 330)}
            cy={15 + ((index * 97) % (mapHeight - 30))}
            r={index % 3 === 0 ? 2 : 1}
            fill={isNight ? "#F6DCA5" : "#FFFFFF"}
            opacity={0.75}
          />
        ))}

        {/* Decorative Arctic trees */}
        {positions.map((position, index) => (
          <G
            key={`tree-${index}`}
            transform={`translate(${
              index % 2 === 0 ? 310 : 40
            } ${position.y - 40})`}
          >
            <Rect x={-3} y={15} width={6} height={12} rx={2} fill="#A99587" />

            <Path
              d="M0 -25
                 L-14 0
                 L-7 0
                 L-20 18
                 L20 18
                 L7 0
                 L14 0 Z"
              fill={treeColor}
            />

            <Path
              d="M0 -25
                 L-9 -9
                 L0 -13
                 L9 -9 Z"
              fill={isNight ? "#C3D7E5" : "#FFFFFF"}
            />
          </G>
        ))}

        {/* Additional Arctic trees */}
        {positions.map((position, index) => (
          <G
            key={`small-tree-${index}`}
            transform={`translate(${
              index % 2 === 0 ? 335 : 15
            } ${position.y - 15}) scale(0.65)`}
          >
            <Rect x={-3} y={15} width={6} height={12} rx={2} fill="#A99587" />

            <Path
              d="M0 -25 L-14 0 L-7 0
                 L-20 18 H20 L7 0 L14 0 Z"
              fill={treeColor}
            />

            <Path
              d="M0 -25 L-9 -9 L0 -13 L9 -9 Z"
              fill={isNight ? "#C3D7E5" : "#FFFFFF"}
            />
          </G>
        ))}

        {/* Dynamic adventure route */}
        {routeSegments.map((segment) => (
          <G key={`route-${segment.id}`} pointerEvents="none">
            {/* Locked route background */}
            <Path
              d={segment.path}
              stroke={lockedPathColor}
              strokeWidth={26}
              strokeLinecap="round"
              fill="none"
            />

            {/* Locked dashed trail */}
            <Path
              d={segment.path}
              stroke={lockedTrailColor}
              strokeWidth={3}
              strokeDasharray="5 9"
              strokeLinecap="round"
              fill="none"
            />

            {/* Completed or active route */}
            {segment.progress > 0 && (
              <>
                <Path
                  d={segment.progressPath}
                  stroke={
                    segment.completed ? completedPathColor : activePathColor
                  }
                  strokeWidth={26}
                  strokeLinecap="round"
                  fill="none"
                />

                <Path
                  d={segment.progressPath}
                  stroke={
                    segment.completed ? completedTrailColor : activeTrailColor
                  }
                  strokeWidth={3}
                  strokeDasharray="5 9"
                  strokeLinecap="round"
                  fill="none"
                />
              </>
            )}
          </G>
        ))}

        {/* Game levels */}
        {positions.map((level) => {
          const isCompleted = gameProgress.level > level.id;

          const isActive = gameProgress.level === level.id;

          const isLocked = gameProgress.level < level.id;

          const progress = getConstructionProgress(level.id, gameProgress);

          const percentage = Math.floor(progress * 100);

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

          return (
            <G
              key={`level-${level.id}`}
              onPress={() => onLevelPress?.(level.id)}
            >
              {/* Snow platform */}
              <Ellipse
                cx={level.x}
                cy={level.y}
                rx={70}
                ry={15}
                fill={snowColor}
              />
              {/* Level unlock glow */}
              {isActive && unlockPulse > 0 && (
                <G pointerEvents="none">
                  <Ellipse
                    cx={level.x}
                    cy={level.y - 45}
                    rx={75 + unlockPulse * 15}
                    ry={65 + unlockPulse * 15}
                    fill={colors.primary}
                    opacity={unlockPulse * 0.18}
                  />

                  <Ellipse
                    cx={level.x}
                    cy={level.y - 45}
                    rx={75 + unlockPulse * 15}
                    ry={65 + unlockPulse * 15}
                    stroke={colors.primary}
                    strokeWidth={2}
                    fill="none"
                    opacity={unlockPulse * 0.7}
                  />
                </G>
              )}
              {/* Active level highlight */}
              {isActive && (
                <Ellipse
                  cx={level.x}
                  cy={level.y - 45}
                  rx={75}
                  ry={65}
                  fill={colors.primary}
                  opacity={0.09}
                />
              )}

              {/* Construction */}
              <G opacity={isLocked ? 0.4 : 1}>
                <Construction
                  construction={level.construction}
                  progress={progress}
                  isNight={isNight}
                  x={level.x - 63}
                  y={level.y - 95}
                  scale={0.8}
                />
              </G>

              {/* Completed level badge */}
              {isCompleted && (
                <G transform={`translate(${level.x + 59} ${level.y - 82})`}>
                  <Circle r={13} fill="#83A98B" />

                  <Path
                    d="M-6 0 L-1 5 L7 -5"
                    stroke="#FFFFFF"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </G>
              )}

              {/* Locked level icon */}
              {isLocked && (
                <G transform={`translate(${level.x} ${level.y - 43})`}>
                  <Circle r={19} fill={isNight ? "#414B60" : "#D3DCE5"} />

                  <Rect
                    x={-8}
                    y={-2}
                    width={16}
                    height={13}
                    rx={3}
                    fill="#8794A5"
                  />

                  <Path
                    d="M-5 -2
                       V-7
                       A5 5 0 0 1 5 -7
                       V-2"
                    stroke="#8794A5"
                    strokeWidth={3}
                    fill="none"
                  />
                </G>
              )}

              {/* Level label background */}
              <Rect
                x={level.x - 82}
                y={level.y + 20}
                width={164}
                height={46}
                rx={12}
                fill={
                  isActive ? (isNight ? "#554F70" : "#E1D8EE") : colors.surface
                }
              />

              {/* Level number */}
              <SvgText
                x={level.x}
                y={level.y + 34}
                textAnchor="middle"
                fontSize={10}
                fontWeight="600"
                fill={statusColor}
              >
                {`LEVEL ${level.id}`}
              </SvgText>

              {/* Construction name */}
              <SvgText
                x={level.x}
                y={level.y + 52}
                textAnchor="middle"
                fontSize={12}
                fontWeight="bold"
                fill={colors.primary}
              >
                {level.name}
              </SvgText>

              {/* Level status */}
              <SvgText
                x={level.x}
                y={level.y + 82}
                textAnchor="middle"
                fontSize={11}
                fontWeight="600"
                fill={statusColor}
              >
                {isLocked ? status : `${status} · ${percentage}%`}
              </SvgText>

              {/* Transparent touch area */}
              <Rect
                x={level.x - 85}
                y={level.y - 105}
                width={170}
                height={192}
                fill="transparent"
              />
            </G>
          );
        })}

        {/* Animated penguin */}
        <G pointerEvents="none">
          <Ellipse
            cx={animatedPosition.x}
            cy={animatedPosition.y}
            rx={25}
            ry={6}
            fill={snowColor}
          />

          <PenguinDrawing
            x={animatedPosition.x - 95 * penguinScale}
            y={animatedPosition.y - 135 * penguinScale}
            scale={penguinScale}
          />
        </G>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    overflow: "hidden",
    borderRadius: 20,
  },
});
