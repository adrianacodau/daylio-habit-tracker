import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Ellipse, G, Path, Rect } from "react-native-svg";

import { dayColors, radius, spacing } from "../constants/daylioTheme";

const iglooRows = [
  { count: 6, x: 158, y: 121, width: 25 },
  { count: 5, x: 171, y: 98, width: 25 },
  { count: 4, x: 184, y: 75, width: 25 },
  { count: 3, x: 197, y: 52, width: 25 },
  { count: 2, x: 210, y: 29, width: 25 },
];

export default function HomeHeader() {
  const iceCubes: number = 10;
  const totalIceCubes: number = 20;
  const progress = iceCubes / totalIceCubes;

  let cubeIndex = 0;

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>dayliO</Text>

      <Text style={styles.subtitle}>Small steps. Big dreams.</Text>

      <Svg width="100%" height={165} viewBox="0 0 360 165">
        {/* Snow ground */}
        <Ellipse cx={180} cy={151} rx={168} ry={10} fill="#E0E5EA" />

        {/* Igloo moved to the right */}
        <G transform="translate(30 19)">
          {/* Rounded igloo outline */}
          <Path
            d="M156 143
               C156 78 187 24 235 24
               C283 24 314 78 314 143"
            fill="none"
            stroke="#B2C9D7"
            strokeWidth={1.5}
            strokeDasharray="4 5"
          />

          {/* Dynamic ice blocks */}
          {iglooRows.map((row, rowIndex) => (
            <G key={`row-${rowIndex}`}>
              {Array.from({ length: row.count }, (_, i) => {
                const isBuilt = cubeIndex < iceCubes;
                cubeIndex++;

                return (
                  <G key={`cube-${rowIndex}-${i}`}>
                    <Rect
                      x={row.x + i * 26}
                      y={row.y}
                      width={row.width - 2}
                      height={21}
                      rx={5}
                      fill={
                        isBuilt
                          ? rowIndex % 2 === 0
                            ? "#C5E0EC"
                            : "#D6EAF4"
                          : "none"
                      }
                      stroke={isBuilt ? "#99C5DA" : "#B2C9D7"}
                      strokeWidth={1}
                      strokeDasharray={isBuilt ? undefined : "4 4"}
                    />

                    {isBuilt && (
                      <Path
                        d={`M${row.x + i * 26 + 5} ${row.y + 10}
                            L${row.x + i * 26 + 5} ${row.y + 5}
                            L${row.x + i * 26 + 12} ${row.y + 5}`}
                        stroke="#FFFFFF"
                        strokeWidth={1.5}
                        strokeLinecap="round"
                        fill="none"
                        opacity={0.8}
                      />
                    )}
                  </G>
                );
              })}
            </G>
          ))}

          {/* Future igloo entrance */}
          <Path
            d="M219 143 L219 124
               Q219 106 236 106
               Q253 106 253 124
               L253 143 Z"
            fill="#A9C6D8"
            fillOpacity={0.35}
            stroke="#8EADBF"
            strokeWidth={1.5}
            strokeDasharray={iceCubes === totalIceCubes ? undefined : "4 4"}
          />
        </G>

        {/* Penguin enlarged by 20% */}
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

        {/* Loose ice cube moved to the right */}
        <Rect
          x={159}
          y={142}
          width={20}
          height={20}
          rx={5}
          fill="#BBDCEB"
          stroke="#99C5DA"
        />

        {/* Ice cube reflection */}
        <Path
          d="M163 152 L163 146 L171 146"
          stroke="#FFFFFF"
          strokeWidth={2}
          strokeLinecap="round"
          fill="none"
        />
      </Svg>

      {/* Igloo progress */}
      <View style={styles.progressHeader}>
        <Text style={styles.progressTitle}>Build your igloo</Text>

        <Text style={styles.progressCount}>
          {iceCubes}/{totalIceCubes} ice cubes
        </Text>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },

  logo: {
    fontSize: 42,
    fontWeight: "bold",
    color: dayColors.primary,
    letterSpacing: -1,
  },

  subtitle: {
    fontSize: 12,
    color: dayColors.textSecondary,
    marginBottom: spacing.sm,
  },

  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },

  progressTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: dayColors.primary,
  },

  progressCount: {
    fontSize: 12,
    color: dayColors.textSecondary,
  },

  progressTrack: {
    height: 7,
    borderRadius: radius.md,
    backgroundColor: dayColors.secondary,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#9BBED5",
    borderRadius: radius.md,
  },
});
