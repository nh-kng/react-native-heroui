import { Chip, Icon } from '@nh-kng/react-native-heroui';
import { Fragment, useId, type ReactNode } from 'react';
import { View, type ViewStyle } from 'react-native';
import Svg, {
  ClipPath,
  Defs,
  FeGaussianBlur,
  Filter,
  G,
  LinearGradient,
  Pattern,
  Rect,
  Stop,
} from 'react-native-svg';
import { useUniwind } from 'uniwind';

import { useSpecPlatform } from './platform-control';
import { Text } from './text';

/*
 * Design values from docs/references/foundations-*.md. They are fixed so both appearances can be
 * shown at once; the rest of the gallery renders the package's live tokens.
 */
type Mode = 'light' | 'dark';
type Pair = readonly [light: string, dark: string];

const ink: Pair = ['#18181B', '#FCFCFC'];
const surface: Pair = ['#FFFFFF', '#18181B'];
const pick = (pair: Pair, mode: Mode) => pair[mode === 'light' ? 0 : 1];

interface RoleColors {
  name: string;
  base: Pair;
  hover: Pair;
  foreground: Pair;
  soft?: { base: Pair; hover: Pair; foreground: Pair; onForeground: Pair };
}

export const roles = {
  accent: {
    name: 'Accent',
    base: ['#6242FC', '#6242FC'],
    hover: ['#5334E6', '#5334E6'],
    foreground: ['#FFFFFF', '#FFFFFF'],
    soft: {
      base: ['#E2E0FF', 'rgba(98, 66, 252, 0.12)'],
      hover: ['#D3CFFF', 'rgba(98, 66, 252, 0.16)'],
      foreground: ['#3D21B3', '#837FFF'],
      onForeground: ['#FFFFFF', '#FFFFFF'],
    },
  },
  default: {
    name: 'Default',
    base: ['#EBEBEC', '#27272A'],
    hover: ['#E1E1E2', '#2E2E31'],
    foreground: ink,
  },
  information: {
    name: 'Information',
    base: ['#0485F7', '#0485F7'],
    hover: ['#3592F9', '#3592F9'],
    foreground: ['#FCFCFC', '#FCFCFC'],
    soft: {
      base: ['rgba(4, 133, 247, 0.15)', 'rgba(4, 133, 247, 0.12)'],
      hover: ['rgba(4, 133, 247, 0.2)', 'rgba(4, 133, 247, 0.16)'],
      foreground: ['#1D63AE', '#61A8FC'],
      onForeground: ['#FFFFFF', '#FFFFFF'],
    },
  },
  success: {
    name: 'Success',
    base: ['#17C964', '#17C964'],
    hover: ['#21B55D', '#21B55D'],
    foreground: ['#18181B', '#18181B'],
    soft: {
      base: ['rgba(23, 201, 100, 0.15)', 'rgba(23, 201, 100, 0.12)'],
      hover: ['rgba(23, 201, 100, 0.2)', 'rgba(23, 201, 100, 0.16)'],
      foreground: ['#2B7744', '#74D88F'],
      onForeground: ['#FFFFFF', '#18181B'],
    },
  },
  warning: {
    name: 'Warning',
    base: ['#F5A524', '#F7B750'],
    hover: ['#DC952A', '#DEA54C'],
    foreground: ['#18181B', '#18181B'],
    soft: {
      base: ['rgba(245, 165, 36, 0.15)', 'rgba(247, 183, 80, 0.12)'],
      hover: ['rgba(220, 149, 42, 0.2)', 'rgba(222, 165, 76, 0.16)'],
      foreground: ['#855F2C', '#F9CB87'],
      onForeground: ['#FFFFFF', '#18181B'],
    },
  },
  danger: {
    name: 'Danger',
    base: ['#FF383C', '#DB3B3E'],
    hover: ['#FF5551', '#E15451'],
    foreground: ['#FCFCFC', '#FCFCFC'],
    soft: {
      base: ['rgba(255, 56, 60, 0.15)', 'rgba(219, 59, 62, 0.15)'],
      hover: ['rgba(255, 85, 81, 0.2)', 'rgba(225, 84, 81, 0.2)'],
      foreground: ['#A43532', '#EB7872'],
      onForeground: ['#FFFFFF', '#FFFFFF'],
    },
  },
} as const satisfies Record<string, RoleColors>;

const modes: readonly Mode[] = ['light', 'dark'];
const outline = 'rgba(127, 127, 127, 0.2)';

const modeNames: Record<Mode, string> = { light: 'Light', dark: 'Dark' };

function ModeMark({ mode, color }: { mode: Mode; color: string }) {
  return (
    <View className="flex-row items-center gap-1">
      <Icon name="gear" size={12} color={color} />
      <Text className="text-xs font-medium" style={{ color }}>
        {modeNames[mode]}
      </Text>
    </View>
  );
}

/** Colored for the mode it names, not for the gallery's current appearance. */
function ModeBadge({ mode }: { mode: Mode }) {
  const color = pick(roles.default.foreground, mode);
  const background = { backgroundColor: pick(roles.default.base, mode) };
  return (
    <Chip
      className="self-start"
      webProps={{ style: background }}
      nativeProps={{ style: background }}>
      <Icon name="gear" size={12} color={color} />
      <Chip.Label webProps={{ style: { color } }} nativeProps={{ style: { color } }}>
        {modeNames[mode]}
      </Chip.Label>
    </Chip>
  );
}

function Row({ label, background, color }: { label: string; background: string; color: string }) {
  return (
    <View
      className="rounded-lg border px-3 py-1.5"
      style={{ backgroundColor: background, borderColor: outline }}>
      <Text className="text-xs font-medium" style={{ color }}>
        {label}
      </Text>
    </View>
  );
}

function RoleCard({
  name,
  mode,
  background,
  color,
  hover,
  foreground,
  onForeground,
  isSoft = false,
}: {
  name: string;
  mode: Mode;
  background: string;
  color: string;
  hover: string;
  foreground: string;
  onForeground: string;
  /** Soft backgrounds can be translucent, so they are painted over the surface color. */
  isSoft?: boolean;
}) {
  return (
    <View
      className="min-w-32 flex-1 overflow-hidden rounded-xl"
      style={{ backgroundColor: isSoft ? pick(surface, mode) : undefined }}>
      <View className="flex-1 gap-2 p-3" style={{ backgroundColor: background }}>
        <Text className="text-sm font-medium" style={{ color }}>
          {name}
        </Text>
        <Row label="Hover" background={hover} color={color} />
        <Row label="Foreground" background={foreground} color={onForeground} />
      </View>
    </View>
  );
}

export function RolePalette({ role }: { role: keyof typeof roles }) {
  const { name, base, hover, foreground, soft }: RoleColors = roles[role];
  return (
    <View className="flex-row flex-wrap gap-4">
      {modes.map((mode) => (
        <View key={mode} className="min-w-72 flex-1 gap-2">
          <View
            className="flex-row items-center justify-between rounded-xl p-3"
            style={{ backgroundColor: pick(base, mode) }}>
            <Text className="text-sm font-medium" style={{ color: pick(foreground, mode) }}>
              {name}
            </Text>
            <ModeMark mode={mode} color={pick(foreground, mode)} />
          </View>
          <View className="flex-row gap-2">
            <RoleCard
              name={name}
              mode={mode}
              background={pick(base, mode)}
              color={pick(foreground, mode)}
              hover={pick(hover, mode)}
              foreground={pick(foreground, mode)}
              onForeground={role === 'default' ? pick(surface, mode) : pick(base, mode)}
            />
            {soft && (
              <RoleCard
                isSoft
                name={`${name} Soft`}
                mode={mode}
                background={pick(soft.base, mode)}
                color={pick(ink, mode)}
                hover={pick(soft.hover, mode)}
                foreground={pick(soft.foreground, mode)}
                onForeground={pick(soft.onForeground, mode)}
              />
            )}
          </View>
        </View>
      ))}
    </View>
  );
}

interface Swatch {
  name: string;
  color: Pair;
  label: Pair;
  /** Painted under translucent colors. */
  backdrop?: string;
}

const onInk: Pair = ['#FCFCFC', '#18181B'];

export const scales = {
  foreground: [
    { name: 'Foreground', color: ink, label: onInk },
    { name: 'Muted', color: ['#696972', '#A1A1AA'], label: onInk },
    { name: 'Segment', color: ink, label: onInk },
    { name: 'Overlay', color: ink, label: onInk },
    { name: 'Link', color: ink, label: onInk },
  ],
  background: [
    { name: 'Background', color: ['#F5F5F5', '#060607'], label: ink },
    { name: 'Secondary', color: ['#EBEBEB', '#0C0C0E'], label: ink },
    { name: 'Tertiary', color: ['#E1E1E1', '#131316'], label: ink },
    { name: 'Inverse', color: ink, label: onInk },
  ],
  surface: [
    { name: 'Surface', color: surface, label: ink },
    { name: 'Secondary', color: ['#EFEFF0', '#232325'], label: ink },
    { name: 'Tertiary', color: ['#EAEAEB', '#262728'], label: ink },
    { name: 'Transparent', color: ['transparent', 'transparent'], label: ink },
  ],
  separator: [
    { name: 'Separator', color: ['#E4E4E7', '#1A1A1D'], label: ink },
    { name: 'Secondary', color: ['#D7D7D7', '#353538'], label: ink },
    { name: 'Tertiary', color: ['#CDCDCE', '#3C3C3F'], label: ink },
  ],
  other: [
    { name: 'Border', color: ['#DEDEE0', '#28282C'], label: ink },
    {
      name: 'Backdrop',
      color: ['rgba(0, 0, 0, 0.5)', 'rgba(0, 0, 0, 0.5)'],
      label: ['#FCFCFC', '#FCFCFC'],
      backdrop: '#F5F5F5',
    },
    { name: 'Overlay', color: surface, label: ink },
    { name: 'Segment', color: ['#FFFFFF', '#46464C'], label: ink },
  ],
} as const satisfies Record<string, readonly Swatch[]>;

function Tile({
  name,
  background,
  color,
  className = '',
  children,
}: {
  name: string;
  background: string;
  color?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <View
      className={`overflow-hidden rounded-xl border p-3 ${className}`}
      style={{ backgroundColor: background, borderColor: outline }}>
      {children}
      <Text
        className={`text-sm font-medium ${color ? '' : 'text-foreground'}`}
        style={color ? { color } : undefined}>
        {name}
      </Text>
    </View>
  );
}

function EachMode({ children }: { children: (mode: Mode) => ReactNode }) {
  return (
    <View className="gap-3">
      {modes.map((mode) => (
        <Fragment key={mode}>
          <ModeBadge mode={mode} />
          {children(mode)}
        </Fragment>
      ))}
    </View>
  );
}

export function ScalePalette({ scale }: { scale: keyof typeof scales }) {
  const swatches: readonly Swatch[] = scales[scale];
  return (
    <EachMode>
      {(mode) => (
        <View className="flex-row flex-wrap gap-2">
          {swatches.map(({ name, color, label, backdrop }) => {
            const background = pick(color, mode);
            return (
              <View
                key={name}
                className="min-w-28 flex-1 rounded-xl"
                style={{ backgroundColor: backdrop }}>
                <Tile
                  name={name}
                  background={background}
                  color={background === 'transparent' ? undefined : pick(label, mode)}
                />
              </View>
            );
          })}
        </View>
      )}
    </EachMode>
  );
}

function Checkerboard() {
  const id = useId();
  return (
    <View style={fill} pointerEvents="none">
      <Svg width="100%" height="100%">
        <Defs>
          <Pattern id={id} width={12} height={12} patternUnits="userSpaceOnUse">
            <Rect width={6} height={6} fill="#808080" fillOpacity={0.15} />
            <Rect x={6} y={6} width={6} height={6} fill="#808080" fillOpacity={0.15} />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

const fill: ViewStyle = { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 };

export function FieldPalette() {
  return (
    <EachMode>
      {(mode) => (
        <View className="gap-2 web:flex-row web:flex-wrap">
          <View
            className="gap-2 rounded-xl border p-3 web:min-w-64 web:grow-2 web:basis-0"
            style={{ backgroundColor: pick(surface, mode), borderColor: outline }}>
            <Text className="text-sm font-medium" style={{ color: pick(ink, mode) }}>
              Bg
            </Text>
            <Row
              label="Hover"
              background={pick(['rgba(249, 249, 249, 0.92)', 'rgba(28, 28, 31, 0.92)'], mode)}
              color={pick(ink, mode)}
            />
            <Row label="Focus" background={pick(surface, mode)} color={pick(ink, mode)} />
          </View>
          <View className="flex-row gap-2 web:min-w-28 web:grow web:basis-0 web:flex-col">
            <Tile
              name="Placeholder"
              background={pick(['#696972', '#A1A1AA'], mode)}
              color={pick(onInk, mode)}
              className="grow justify-center"
            />
            <Tile
              name="Foreground"
              background={pick(ink, mode)}
              color={pick(onInk, mode)}
              className="grow justify-center"
            />
          </View>
          <View
            className="gap-2 overflow-hidden rounded-xl border p-3 web:min-w-28 web:grow web:basis-0"
            style={{ borderColor: outline, borderStyle: 'dashed' }}>
            <Checkerboard />
            <Text className="text-sm font-medium text-foreground">Border</Text>
            <View className="rounded-lg border px-3 py-1.5 web:grow" style={{ borderColor: outline }}>
              <Text className="text-xs font-medium text-foreground">Hover</Text>
            </View>
          </View>
        </View>
      )}
    </EachMode>
  );
}

type Size = readonly [size: number, lineHeight: number];
type Weight = 'Regular' | 'Medium' | 'SemiBold';

interface TextStyleSpec {
  name: string;
  use: string;
  web: Size;
  ios: Size;
  android: Size;
  weight: Weight;
  /** Set where the web design uses another weight. */
  webWeight?: Weight;
  /** Whether each mobile platform's values are calculated rather than defined in the design. */
  provisional?: 'both' | 'android' | 'ios';
  underline?: boolean;
}

const weights = { Regular: '400', Medium: '500', SemiBold: '600' } as const;

export const textStyles = {
  headings: [
    { name: 'Heading 1', use: 'Main screen title. Use once per screen and pair with Body base.', web: [36, 40], ios: [28, 34], android: [28, 36], weight: 'SemiBold' },
    { name: 'Heading 2', use: 'Main section titles. Use sparingly and pair with Body base.', web: [30, 36], ios: [22, 28], android: [22, 28], weight: 'SemiBold' },
    { name: 'Heading 3', use: 'Subsection titles and important blocks.', web: [24, 32], ios: [20, 25], android: [19, 26], weight: 'SemiBold', provisional: 'both' },
    { name: 'Heading 4', use: 'Titles nested below Heading 3.', web: [20, 28], ios: [19, 24], android: [18, 25], weight: 'SemiBold', provisional: 'both' },
    { name: 'Heading 5', use: 'Titles nested below Heading 4.', web: [18, 28], ios: [18, 23], android: [17, 25], weight: 'SemiBold', provisional: 'both' },
    { name: 'Heading 6', use: 'Smallest heading. Same size as Body base.', web: [16, 24], ios: [17, 22], android: [16, 24], weight: 'SemiBold', provisional: 'both' },
  ],
  body: [
    { name: 'Body base', use: 'Default paragraph text.', web: [16, 28], ios: [17, 22], android: [16, 24], weight: 'Regular' },
    { name: 'Body base medium', use: 'Key points, labels, and short blocks.', web: [16, 28], ios: [17, 22], android: [16, 24], weight: 'Medium', provisional: 'both' },
    { name: 'Body sm', use: 'Secondary text, captions, and metadata.', web: [14, 24], ios: [15, 20], android: [14, 20], weight: 'Regular' },
    { name: 'Body sm medium', use: 'Inline labels and status indicators.', web: [14, 24], ios: [15, 20], android: [14, 20], weight: 'Medium', provisional: 'both' },
    { name: 'Body xs', use: 'Fine print and dense UI. Do not overuse.', web: [12, 20], ios: [12, 16], android: [11, 16], weight: 'Regular' },
    { name: 'Body xs medium', use: 'Tables and input helper text.', web: [12, 20], ios: [12, 16], android: [11, 16], weight: 'Medium', provisional: 'both' },
  ],
  controls: [
    { name: 'Link base', use: 'Links in body content, menus, and lists.', web: [16, 24], ios: [17, 22], android: [16, 24], weight: 'Medium', provisional: 'both', underline: true },
    { name: 'Link sm', use: 'Links in captions and footnotes.', web: [14, 20], ios: [15, 20], android: [14, 20], weight: 'Medium', provisional: 'both', underline: true },
    { name: 'Text field base', use: 'Input text in standard fields.', web: [16, 24], ios: [17, 22], android: [16, 24], weight: 'Regular', provisional: 'both' },
    { name: 'Text field sm', use: 'Input text in compact fields.', web: [14, 20], ios: [15, 20], android: [14, 20], weight: 'Regular', provisional: 'both' },
    { name: 'Button base', use: 'Medium and large buttons. Keep wording short.', web: [16, 24], ios: [17, 22], android: [14, 20], weight: 'SemiBold', webWeight: 'Medium' },
    { name: 'Button sm', use: 'Compact buttons.', web: [14, 20], ios: [15, 20], android: [12, 16], weight: 'SemiBold', webWeight: 'Medium', provisional: 'both' },
  ],
} as const satisfies Record<string, readonly TextStyleSpec[]>;

const units = { web: 'px', ios: 'pt', android: 'sp' } as const;

export function TextStyles({ group }: { group: keyof typeof textStyles }) {
  const platform = useSpecPlatform();
  const specs: readonly TextStyleSpec[] = textStyles[group];
  const unit = units[platform];
  return (
    <View className="gap-6">
      {specs.map(({ name, use, weight, webWeight, provisional, underline, ...sizes }) => {
        const [fontSize, lineHeight] = sizes[platform];
        const shownWeight = platform === 'web' && webWeight ? webWeight : weight;
        const isProvisional =
          platform !== 'web' && (provisional === 'both' || provisional === platform);
        return (
          <View key={name} className="flex-row gap-4">
            <View className="w-28">
              <Text className="text-xs font-medium text-foreground">Mulish</Text>
              <Text className="text-xs text-foreground">{`${shownWeight} ${fontSize} ${unit}`}</Text>
              <Text className="text-xs text-foreground">{`Line height ${lineHeight} ${unit}`}</Text>
            </View>
            <View className="min-w-0 flex-1 gap-1">
              <Text
                className="text-foreground"
                style={{
                  fontSize,
                  lineHeight,
                  fontWeight: weights[shownWeight],
                  textDecorationLine: underline ? 'underline' : 'none',
                }}>
                {name}
              </Text>
              <Text className="text-xs text-muted">
                {isProvisional ? `${use} Provisional.` : use}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

function useMode(): Mode {
  return useUniwind().theme === 'dark' ? 'dark' : 'light';
}

function Specimen({ name, children }: { name: string; children: ReactNode }) {
  return (
    <View className="gap-2">
      {children}
      <Text className="text-xs text-foreground">{name}</Text>
    </View>
  );
}

const surfaceShadow: Pair = [
  '0 0 0 1px rgba(0, 0, 0, 0.04), 0 1px 2px 0 rgba(0, 0, 0, 0.04)',
  '0 0 0 1px rgba(255, 255, 255, 0.14), 0 1px 2px 0 rgba(0, 0, 0, 0.4)',
];
const switchShadow =
  '0 0 5px 0 rgba(0, 0, 0, 0.02), 0 2px 10px 0 rgba(0, 0, 0, 0.06), 0 0 1px 0 rgba(0, 0, 0, 0.3)';
const overlayShadow =
  '0 2px 8px 0 rgba(0, 0, 0, 0.06), 0 -6px 12px 0 rgba(0, 0, 0, 0.03), 0 14px 28px 0 rgba(0, 0, 0, 0.08)';

const shadows: readonly { name: string; value: Pair }[] = [
  {
    name: 'Inner',
    value: [
      'inset 0 0 1px 0 rgba(0, 0, 0, 0.3)',
      'inset 0 0 1px 0 rgba(255, 255, 255, 0.3)',
    ],
  },
  { name: 'Surface', value: surfaceShadow },
  { name: 'Field', value: surfaceShadow },
  { name: 'Switch', value: [switchShadow, switchShadow] },
  { name: 'Tab', value: surfaceShadow },
  {
    name: 'Overlay',
    value: [overlayShadow, `${overlayShadow}, inset 0 0 1px 0 rgba(255, 255, 255, 0.3)`],
  },
];

export function Shadows() {
  const mode = useMode();
  return (
    <View className="flex-row flex-wrap gap-5">
      {shadows.map(({ name, value }) => (
        <Specimen key={name} name={name}>
          <View
            className="size-22 rounded-2xl"
            style={{ backgroundColor: pick(surface, mode), boxShadow: pick(value, mode) }}
          />
        </Specimen>
      ))}
    </View>
  );
}

function BlurSpecimen({ radius }: { radius: number }) {
  const id = useId();
  const gradient = `${id}gradient`;
  const blur = `${id}blur`;
  const pane = `${id}pane`;
  const card = <Rect width={78} height={78} rx={12} fill={`url(#${gradient})`} />;
  return (
    <Svg width={90} height={90} viewBox="0 0 90 90">
      <Defs>
        <LinearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#F9D5DA" />
          <Stop offset="0.4" stopColor="#C6CDEB" />
          <Stop offset="1" stopColor="#E88F72" />
        </LinearGradient>
        <Filter id={blur} x="-20%" y="-20%" width="140%" height="140%">
          <FeGaussianBlur stdDeviation={radius} />
        </Filter>
        <ClipPath id={pane}>
          <Rect x={10} y={10} width={80} height={80} rx={12} />
        </ClipPath>
      </Defs>
      {card}
      <G clipPath={`url(#${pane})`}>
        {radius > 0 && <G filter={`url(#${blur})`}>{card}</G>}
        <Rect x={10} y={10} width={80} height={80} fill="#000000" fillOpacity={0.5} />
      </G>
    </Svg>
  );
}

export function Blurs() {
  return (
    <View className="flex-row flex-wrap gap-5">
      <Specimen name="Blur">
        <BlurSpecimen radius={0} />
      </Specimen>
      <Specimen name="Backdrop">
        <BlurSpecimen radius={6} />
      </Specimen>
    </View>
  );
}

export function FocusRings() {
  const mode = useMode();
  const gap = pick(['#F5F5F5', '#060607'], mode);
  const rings = [
    { name: 'Focus Ring', value: `0 0 0 2px ${gap}, 0 0 0 4px #6242FC` },
    { name: 'Focus Ring Field', value: '0 0 0 2px #6242FC' },
  ];
  return (
    <View className="flex-row flex-wrap gap-6 p-1">
      {rings.map(({ name, value }) => (
        <Specimen key={name} name={name}>
          <View
            className="h-24 w-36 rounded-xl"
            style={{ backgroundColor: pick(surface, mode), boxShadow: value }}
          />
        </Specimen>
      ))}
    </View>
  );
}

const radii = [
  ['None', 0],
  ['xs', 2],
  ['sm', 4],
  ['md', 6],
  ['lg', 8],
  ['xl', 12],
  ['2xl', 16],
  ['2.5xl', 20],
  ['3xl', 24],
  ['4xl', 32],
  ['Full', 9999],
] as const;

export function Radii() {
  return (
    <View className="flex-row flex-wrap gap-4">
      {radii.map(([name, borderRadius]) => (
        <Specimen key={name} name={name === 'Full' ? name : `${name} · ${borderRadius} px`}>
          <View className="size-22 border border-border bg-surface" style={{ borderRadius }} />
        </Specimen>
      ))}
    </View>
  );
}
