import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from '../theme/tokens';

interface BrandLogoProps {
  size?: number;
  color?: string;
}

/** Símbolo oficial da marca VaiDeQuê? (ponto de partida + seta em V). */
export function BrandLogo({ size = 40, color = colors.white }: BrandLogoProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <Circle cx="13.5" cy="14" r="4.3" fill={color} />
      <Path
        d="M14.2 22.8L22.2 33.4C22.8 34.2 24 34.2 24.6 33.4L33.5 19.6"
        stroke={color}
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M27.4 17.6L36.2 13.8C37.1 13.4 38 14.2 37.7 15.1L35.3 24.4C35.1 25.2 34.1 25.4 33.6 24.8L27.1 19.2C26.5 18.7 26.7 17.9 27.4 17.6Z"
        fill={color}
      />
    </Svg>
  );
}
