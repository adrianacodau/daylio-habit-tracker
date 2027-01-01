import { G } from "react-native-svg";

import Greenhouse from "./Greenhouse";
import Igloo from "./Igloo";
import Library from "./Library";

interface ConstructionProps {
  construction: string;
  progress: number;
  isNight: boolean;
  x?: number;
  y?: number;
  scale?: number;
}

export default function Construction({
  construction,
  progress,
  isNight,
  x = 0,
  y = 0,
  scale = 1,
}: ConstructionProps) {
  const renderConstruction = () => {
    switch (construction) {
      case "igloo":
        return <Igloo progress={progress} isNight={isNight} />;

      case "greenhouse":
        return <Greenhouse progress={progress} isNight={isNight} />;

      case "library":
        return <Library progress={progress} isNight={isNight} />;

      default:
        return null;
    }
  };

  return (
    <G transform={`translate(${x} ${y}) scale(${scale})`}>
      {renderConstruction()}
    </G>
  );
}
