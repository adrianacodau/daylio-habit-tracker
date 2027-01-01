import { Circle, Ellipse, G, Path, Rect } from "react-native-svg";

interface GreenhouseProps {
  progress: number;
  isNight: boolean;
}

export default function Greenhouse({ progress, isNight }: GreenhouseProps) {
  const safeProgress = Math.max(0, Math.min(1, progress));

  const isCompleted = safeProgress >= 1;

  const frameColor = isNight ? "#789B91" : "#91AA9E";

  const glassColor = isNight ? "#3B5C60" : "#D6EAE2";

  const roofColor = isNight ? "#496D70" : "#C4DDD5";

  const foundationColor = isNight ? "#526D68" : "#B6C5B5";

  const isBuilt = (threshold: number) => safeProgress >= threshold;

  const dash = (threshold: number) => (isBuilt(threshold) ? undefined : "4 4");

  return (
    <G>
      {/* Foundation */}
      <Rect
        x={4}
        y={107}
        width={150}
        height={12}
        rx={4}
        fill={isBuilt(0.1) ? foundationColor : "none"}
        stroke={frameColor}
        strokeWidth={1.5}
        strokeDasharray={dash(0.1)}
      />

      {/* Glass walls */}
      <Rect
        x={11}
        y={47}
        width={136}
        height={60}
        rx={2}
        fill={isBuilt(0.3) ? glassColor : "none"}
        stroke={frameColor}
        strokeWidth={2}
        strokeDasharray={dash(0.3)}
      />

      {/* Glass roof */}
      <Path
        d="M4 47 L79 0 L154 47 Z"
        fill={isBuilt(0.5) ? roofColor : "none"}
        stroke={frameColor}
        strokeWidth={2}
        strokeLinejoin="round"
        strokeDasharray={dash(0.5)}
      />

      {/* Window frames */}
      {[45, 79, 113].map((x) => (
        <Path
          key={`frame-${x}`}
          d={`M${x} 47 V107`}
          stroke={frameColor}
          strokeWidth={2}
          strokeDasharray={dash(0.65)}
        />
      ))}

      <Path
        d="M11 77 H147 M79 0 V47"
        stroke={frameColor}
        strokeWidth={2}
        strokeDasharray={dash(0.65)}
      />

      {/* Warm light in Night Mode */}
      {isNight && isCompleted && (
        <Rect
          x={14}
          y={50}
          width={130}
          height={54}
          rx={4}
          fill="#E2B780"
          opacity={0.25}
        />
      )}

      {/* Greenhouse door */}
      <Rect
        x={63}
        y={68}
        width={32}
        height={39}
        rx={3}
        fill={isBuilt(0.8) ? (isNight ? "#496D70" : "#E8F4EE") : "none"}
        stroke={frameColor}
        strokeWidth={2}
        strokeDasharray={dash(0.8)}
      />

      {/* Door handle */}
      {isBuilt(0.8) && <Circle cx={88} cy={88} r={2} fill="#B9A17E" />}

      {/* Plants */}
      {[29, 129].map((x, index) => {
        const plantBuilt = isBuilt(index === 0 ? 0.9 : 1);

        if (!plantBuilt) {
          return null;
        }

        return (
          <G key={`plant-${index}`}>
            {/* Leaves */}
            <Path
              d={`M${x} 95
                  Q${x - 23} 69 ${x} 83
                  Q${x + 20} 65 ${x} 95`}
              fill={isNight ? "#709A7D" : "#81A984"}
            />

            {/* Stem */}
            <Path d={`M${x} 83 V99`} stroke="#648B70" strokeWidth={1.5} />

            {/* Flower pot */}
            <Rect
              x={x - 9}
              y={94}
              width={18}
              height={13}
              rx={3}
              fill={isNight ? "#A98B7B" : "#C5A08B"}
            />
          </G>
        );
      })}

      {/* Glass reflections */}
      {isBuilt(0.65) && (
        <G opacity={0.65}>
          <Path
            d="M18 57 L32 71 M18 65 L26 73"
            stroke="#FFFFFF"
            strokeWidth={2}
            strokeLinecap="round"
          />

          <Path
            d="M119 57 L133 71"
            stroke="#FFFFFF"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </G>
      )}

      {/* Snow on the roof */}
      {isCompleted && (
        <Path
          d="M24 35 L79 0 L134 35"
          stroke={isNight ? "#C3D7E5" : "#F7FCFF"}
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      )}

      {/* Warm entrance light */}
      {isNight && isCompleted && (
        <Ellipse cx={79} cy={119} rx={27} ry={6} fill="#E2B780" opacity={0.2} />
      )}
    </G>
  );
}
