import Svg, { Path } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

type IconName = 'menu' | 'close' | 'search' | 'arrow-left' | 'arrow-right' | 'chevron-left' | 'chevron-right' | 'chevron-up' | 'chevron-down' | 'copy' | 'check' | 'globe' | 'arrow-up-right' | 'code' | 'diagram';

const paths: Record<IconName, string> = {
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
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size} pointerEvents="none">
      <Path
        d={paths[name]}
        fill="none"
        stroke={typeof color === 'string' ? color : 'currentColor'}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
