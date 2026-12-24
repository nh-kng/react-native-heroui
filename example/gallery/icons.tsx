import Svg, { Path } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

type IconName = 'brand' | 'menu' | 'close' | 'search' | 'arrow-left' | 'arrow-right' | 'chevron-left' | 'chevron-right' | 'chevron-up' | 'chevron-down' | 'copy' | 'check' | 'globe' | 'arrow-up-right' | 'code' | 'diagram' | 'file';

const paths: Record<IconName, string> = {
  brand: 'M20 35.9116V78.9366C20 80.9702 21.0468 82.8599 22.7689 83.9354L52.1434 102.279C56.0579 104.723 61.1281 101.903 61.1281 97.2801V61.1142C61.1281 59.0335 62.2235 57.1071 64.0098 56.0467L81.9281 45.4096V138.101C81.9281 142.708 86.9678 145.531 90.8833 143.118L121.202 124.432C122.941 123.36 124 121.461 124 119.415V30.4047C124 25.8203 119.004 22.9935 115.088 25.3615L81.9281 45.4096V5.89883C81.9281 1.32685 76.9566 -1.50179 73.0394 0.841368L22.8649 30.8541C21.0882 31.9169 20 33.8378 20 35.9116Z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  search: 'M16 16l4 4M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  'arrow-left': 'M20 12H4m7 7-7-7 7-7',
  'arrow-right': 'M4 12h16m-7-7 7 7-7 7',
  close: 'M6 6l12 12M18 6L6 18',
  'chevron-left': 'M15 5l-7 7 7 7',
  'chevron-right': 'M9 5l7 7-7 7',
  'chevron-up': 'M6 15l6-6 6 6',
  'chevron-down': 'M6 9l6 6 6-6',
  copy: 'M9 9h10v10H9zM15 9V5H5v10h4',
  check: 'M5 12l5 5 9-9',
  globe: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18',
  'arrow-up-right': 'M8 16L16 8M9 8h7v7',
  file: 'M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9zM13 3v6h6M9 13h6M9 17h4',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
  diagram: 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',
};

export function Icon({
  name,
  size = 16,
  tone = 'foreground',
}: {
  name: IconName;
  size?: number;
  tone?: 'foreground' | 'muted';
}) {
  const color = useCSSVariable(tone === 'muted' ? '--color-muted' : '--color-foreground');
  const resolvedColor = typeof color === 'string' ? color : 'currentColor';
  return (
    <Svg viewBox={name === 'brand' ? '-8 -8 160 160' : '0 0 24 24'} width={size} height={size} pointerEvents="none">
      <Path
        d={paths[name]}
        fill={name === 'brand' ? resolvedColor : 'none'}
        stroke={name === 'brand' ? 'none' : resolvedColor}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
