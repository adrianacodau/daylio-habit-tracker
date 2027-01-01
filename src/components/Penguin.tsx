import Svg, { Circle, Ellipse, G, Path, Rect } from "react-native-svg";

interface PenguinProps {
  size?: number;
}

interface PenguinDrawingProps {
  x?: number;
  y?: number;
  scale?: number;
}

// Reusable penguin drawing
export function PenguinDrawing({
  x = 0,
  y = 0,
  scale = 1,
}: PenguinDrawingProps) {
  return (
    <G transform={`translate(${x} ${y}) scale(${scale})`}>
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
  );
}

// Standalone penguin component
export default function Penguin({ size = 48 }: PenguinProps) {
  return (
    <Svg width={size} height={size} viewBox="42 0 106 140">
      <PenguinDrawing />
    </Svg>
  );
}
