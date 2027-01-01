import {
    Circle,
    Ellipse,
    G,
    Path,
    Rect,
    Text as SvgText,
} from "react-native-svg";

interface LibraryProps {
  progress: number;
  isNight: boolean;
}

export default function Library({ progress, isNight }: LibraryProps) {
  const safeProgress = Math.max(0, Math.min(1, progress));

  const isCompleted = safeProgress >= 1;

  const wallColor = isNight ? "#826C65" : "#D6BCA7";
  const roofColor = isNight ? "#605B77" : "#B4A3C5";
  const frameColor = isNight ? "#B09A8B" : "#A49184";
  const foundationColor = isNight ? "#716A66" : "#B9A99B";
  const windowColor = isNight ? "#E2B780" : "#F5E9CD";
  const doorColor = isNight ? "#61536D" : "#A99ABF";

  const bookColors = ["#8DA88D", "#B8A2C9", "#CE939F", "#8EABC3"];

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

      {/* Wooden walls */}
      <Rect
        x={11}
        y={43}
        width={136}
        height={64}
        rx={3}
        fill={isBuilt(0.3) ? wallColor : "none"}
        stroke={frameColor}
        strokeWidth={2}
        strokeDasharray={dash(0.3)}
      />

      {/* Wooden wall details */}
      {isBuilt(0.3) &&
        [53, 65, 77, 89, 101].map((y) => (
          <Path
            key={`wood-${y}`}
            d={`M13 ${y} H145`}
            stroke={frameColor}
            strokeWidth={0.8}
            opacity={0.45}
          />
        ))}

      {/* Roof */}
      <Path
        d="M2 45 L79 0 L156 45 Z"
        fill={isBuilt(0.5) ? roofColor : "none"}
        stroke={isNight ? "#9188AA" : "#998CA9"}
        strokeWidth={2}
        strokeLinejoin="round"
        strokeDasharray={dash(0.5)}
      />

      {/* Library windows */}
      {[23, 103].map((x, index) => (
        <G key={`window-${index}`}>
          <Rect
            x={x}
            y={61}
            width={32}
            height={33}
            rx={3}
            fill={isBuilt(0.65) ? windowColor : "none"}
            stroke={frameColor}
            strokeWidth={2}
            strokeDasharray={dash(0.65)}
          />

          {/* Books visible through windows */}
          {isBuilt(0.9) &&
            bookColors.map((color, bookIndex) => (
              <Rect
                key={`book-${index}-${bookIndex}`}
                x={x + 4 + bookIndex * 6}
                y={77 - (bookIndex % 2) * 4}
                width={5}
                height={13 + (bookIndex % 2) * 4}
                rx={1}
                fill={color}
              />
            ))}

          {/* Bookshelf */}
          {isBuilt(0.9) && (
            <Rect x={x + 2} y={90} width={28} height={3} fill={frameColor} />
          )}

          {/* Window reflection */}
          {isBuilt(0.65) && (
            <Path
              d={`M${x + 5} 65 L${x + 14} 74`}
              stroke="#FFFFFF"
              strokeWidth={1.5}
              strokeLinecap="round"
              opacity={0.7}
            />
          )}
        </G>
      ))}

      {/* Library door */}
      <Rect
        x={63}
        y={65}
        width={32}
        height={42}
        rx={4}
        fill={isBuilt(0.8) ? doorColor : "none"}
        stroke={isNight ? "#9188AA" : "#8F809F"}
        strokeWidth={2}
        strokeDasharray={dash(0.8)}
      />

      {/* Door handle */}
      {isBuilt(0.8) && <Circle cx={88} cy={87} r={2} fill="#E2B780" />}

      {/* Snow on the roof */}
      {isCompleted && (
        <Path
          d="M4 43 L79 0 L154 43"
          stroke={isNight ? "#C3D7E5" : "#F7FCFF"}
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      )}

      {/* Library sign */}
      {isCompleted && (
        <G>
          <Rect
            x={51}
            y={39}
            width={56}
            height={18}
            rx={4}
            fill="#F4E7D7"
            stroke={frameColor}
            strokeWidth={1}
          />

          <SvgText
            x={79}
            y={51}
            fontSize={9}
            fontWeight="bold"
            textAnchor="middle"
            fill="#806D61"
          >
            LIBRARY
          </SvgText>
        </G>
      )}

      {/* Warm entrance light */}
      {isNight && isCompleted && (
        <Ellipse cx={79} cy={119} rx={27} ry={6} fill="#E2B780" opacity={0.2} />
      )}
    </G>
  );
}
