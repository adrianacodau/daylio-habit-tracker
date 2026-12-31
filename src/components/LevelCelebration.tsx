import { useEffect, useRef } from "react";

import {
    Animated,
    Easing,
    StyleSheet,
    useWindowDimensions,
    View,
} from "react-native";

interface LevelCelebrationProps {
  onComplete: () => void;
}

const CONFETTI_COLORS = [
  "#D9A2B6", // Pink
  "#B9A3D3", // Lilac
  "#BBDCEB", // Ice blue
  "#B8CDB0", // Sage green
  "#F3D69B", // Pastel yellow
  "#E7B8C8", // Blush
];

const PARTICLE_COUNT = 60;

export default function LevelCelebration({
  onComplete,
}: LevelCelebrationProps) {
  const { width, height } = useWindowDimensions();

  const progress = useRef(new Animated.Value(0)).current;

  const particles = useRef(
    Array.from({ length: PARTICLE_COUNT }, (_, index) => ({
      id: index,
      x: Math.random(),
      drift: (Math.random() - 0.5) * 160,
      delay: Math.random() * 0.3,
      size: 6 + Math.random() * 7,
      rotation: 180 + Math.random() * 540,
      color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
    })),
  ).current;

  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Start the celebration animation
  useEffect(() => {
    progress.setValue(0);

    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 3000,
      easing: Easing.linear,
      useNativeDriver: true,
    });

    animation.start(({ finished }) => {
      if (finished) {
        onCompleteRef.current();
      }
    });

    return () => animation.stop();
  }, [progress]);

  return (
    <View pointerEvents="none" style={styles.container}>
      {particles.map((particle) => {
        const translateY = progress.interpolate({
          inputRange: [0, particle.delay, 1],
          outputRange: [-30, -30, height + 40],
        });

        const translateX = progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0, particle.drift],
        });

        const rotate = progress.interpolate({
          inputRange: [0, 1],
          outputRange: ["0deg", `${particle.rotation}deg`],
        });

        const opacity = progress.interpolate({
          inputRange: [0, 0.8, 1],
          outputRange: [1, 1, 0],
        });

        return (
          <Animated.View
            key={particle.id}
            style={[
              styles.particle,
              {
                left: particle.x * width,
                width: particle.size,
                height: particle.size * 1.4,
                backgroundColor: particle.color,
                opacity,
                transform: [{ translateX }, { translateY }, { rotate }],
              },
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 100,
    overflow: "hidden",
  },

  particle: {
    position: "absolute",
    top: 0,
    borderRadius: 2,
  },
});
