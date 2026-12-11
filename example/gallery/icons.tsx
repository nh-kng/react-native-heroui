import Svg, { Path } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

type IconName = 'menu' | 'close' | 'chevron-left' | 'chevron-right' | 'arrow-up-right';

const paths: Record<IconName, string> = {
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  'chevron-left': 'M15 5l-7 7 7 7',
  'chevron-right': 'M9 5l7 7-7 7',
  'arrow-up-right': 'M8 16L16 8M9 8h7v7',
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
