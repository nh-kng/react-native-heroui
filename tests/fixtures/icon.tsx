import { Button, createIcon, Icon, iconNames, type IconName, type IconProps } from '@nh-kng/react-native-heroui';
import { Icon as Subpath } from '@nh-kng/react-native-heroui/icon';

export const sameExport: typeof Icon = Subpath;
export const names: readonly IconName[] = iconNames;
export const basic = <Icon name="magnifier" size="lg" className="text-muted" />;
export const exact = <Icon name="check" size={18} color="#fff" accessibilityLabel="Done" />;
export const inButton = <Button><Icon name="plus" /><Button.Label>Add</Button.Label></Button>;
// @ts-expect-error Names come from the default pack.
export const unknownName: IconProps = { name: 'not-an-icon' };
// @ts-expect-error Sizes are the shared steps or a number.
export const unknownSize: IconProps = { name: 'check', size: 'huge' };

/** The contract of @react-native-vector-icons, Lucide, and similar packs. */
function FontIcon(_props: { name: 'home' | 'planet'; size?: number; color?: string; style?: object }) {
  return null;
}
const Font = createIcon(FontIcon);
export const font = <Font name="home" size="sm" className="text-accent" />;
// @ts-expect-error The wrapped pack keeps its typed names.
export const unknownFontName = <Font name="missing" />;
// @ts-expect-error The adapter owns style.
export const fontStyle = <Font name="home" style={{}} />;

function SvgIcon(_props: { width?: number; height?: number; fill?: string; strokeWidth?: number }) {
  return null;
}
const Custom = createIcon(SvgIcon, { mapProps: ({ size, color }) => ({ width: size, height: size, fill: color }) });
export const custom = <Custom size="xl" strokeWidth={2} />;
// @ts-expect-error mapProps returns props of the wrapped icon.
export const invalidMap = createIcon(SvgIcon, { mapProps: ({ size }) => ({ width: String(size) }) });
