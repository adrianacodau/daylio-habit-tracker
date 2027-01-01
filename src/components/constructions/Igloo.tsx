import { Ellipse, G, Path, Rect } from "react-native-svg";

interface IglooProps {
  progress: number;
  isNight: boolean;
}

const iglooRows = [
  { count: 6, x: 158, y: 121, width: 25 },
  { count: 5, x: 171, y: 98, width: 25 },
  { count: 4, x: 184, y: 75, width: 25 },
  { count: 3, x: 197, y: 52, width: 25 },
  { count: 2, x: 210, y: 29, width: 25 },
];

export default function Igloo({ progress, isNight }: IglooProps) {
  const safeProgress = Math.max(0, Math.min(1, progress));

  const totalBlocks = iglooRows.reduce((total, row) => total + row.count, 0);

  const builtBlocks = Math.floor(safeProgress * totalBlocks);

  const isIglooCompleted = safeProgress >= 1;

  let cubeIndex = 0;

  return (
    <G transform="translate(-156 -24)">
      {/* Rounded igloo outline */}
      <Path
        d="M156 143
           C156 78 187 24 235 24
           C283 24 314 78 314 143"
        fill="none"
        stroke={isNight ? "#708FA9" : "#B2C9D7"}
        strokeWidth={1.5}
        strokeDasharray={isIglooCompleted ? undefined : "4 5"}
      />

      {/* Dynamic ice blocks */}
      {iglooRows.map((row, rowIndex) => (
        <G key={`row-${rowIndex}`}>
          {Array.from({ length: row.count }, (_, i) => {
            const isBuilt = cubeIndex < builtBlocks;

            cubeIndex++;

            const blockColor = isNight
              ? rowIndex % 2 === 0
                ? "#49677F"
                : "#58758E"
              : rowIndex % 2 === 0
                ? "#C5E0EC"
                : "#D6EAF4";

            return (
              <G key={`cube-${rowIndex}-${i}`}>
                <Rect
                  x={row.x + i * 26}
                  y={row.y}
                  width={row.width - 2}
                  height={21}
                  rx={5}
                  fill={isBuilt ? blockColor : "none"}
                  stroke={
                    isBuilt
                      ? isNight
                        ? "#789BB6"
                        : "#99C5DA"
                      : isNight
                        ? "#708FA9"
                        : "#B2C9D7"
                  }
                  strokeWidth={1}
                  strokeDasharray={isBuilt ? undefined : "4 4"}
                />

                {isBuilt && (
                  <Path
                    d={`M${row.x + i * 26 + 5} ${row.y + 10}
                        L${row.x + i * 26 + 5} ${row.y + 5}
                        L${row.x + i * 26 + 12} ${row.y + 5}`}
                    stroke={isNight ? "#9CB6CE" : "#FFFFFF"}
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

      {/* Warm light in Night Mode */}
      {isNight && isIglooCompleted && (
        <Ellipse
          cx={236}
          cy={143}
          rx={35}
          ry={9}
          fill="#E2B780"
          opacity={0.2}
        />
      )}

      {/* Igloo entrance */}
      <Path
        d="M219 143 L219 124
           Q219 106 236 106
           Q253 106 253 124
           L253 143 Z"
        fill={isNight ? (isIglooCompleted ? "#E2B780" : "#49677F") : "#A9C6D8"}
        fillOpacity={isIglooCompleted ? 0.9 : 0.35}
        stroke={isNight && isIglooCompleted ? "#F3D69B" : "#8EADBF"}
        strokeWidth={1.5}
        strokeDasharray={isIglooCompleted ? undefined : "4 4"}
      />
    </G>
  );
}
