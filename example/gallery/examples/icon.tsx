import {
  Button,
  Chip,
  createIcon,
  Description,
  Icon,
  iconNames,
  Link,
  ToggleButton,
  Typography,
} from '@nh-kng/react-native-heroui';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { View } from 'react-native';
import Svg, { Path, type SvgProps } from 'react-native-svg';

import { PreviewSection } from '../preview-section';
import { Text } from '../text';

const code = {
  SharedAnatomy: `import { Button, Chip, Icon, Link, ToggleButton } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function SharedAnatomy() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Button>
        <Icon name="plus" />
        <Button.Label>Add member</Button.Label>
      </Button>
      <Button variant="danger-soft">
        <Icon name="trash-bin" />
        <Button.Label>Delete</Button.Label>
      </Button>
      <ToggleButton defaultSelected>
        <Icon name="heart-fill" />
        <ToggleButton.Label>Liked</ToggleButton.Label>
      </ToggleButton>
      <Chip color="success">
        <Icon name="check" size="xs" />
        <Chip.Label>Active</Chip.Label>
      </Chip>
      <Link href="/components">
        <Link.Label>Browse components</Link.Label>
        <Link.Icon className="ms-1">
          <Icon name="arrow-right" size="xs" />
        </Link.Icon>
      </Link>
    </View>
  );
}`,
  Sizes: `import { Icon } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const sizes = ['xs', 'sm', 'md', 'lg', 'xl', 32] as const;

export function Sizes() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {sizes.map((size) => (
        <Icon key={size} name="rocket" size={size} />
      ))}
    </View>
  );
}`,
  Colors: `import { Icon } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Colors() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Icon name="bell" size="xl" />
      <Icon name="bell" size="xl" className="text-muted" />
      <Icon name="bell" size="xl" className="text-accent" />
      <Icon name="bell" size="xl" className="text-success" />
      <Icon name="bell" size="xl" className="text-warning" />
      <Icon name="bell" size="xl" className="text-danger" />
      <Icon name="bell" size="xl" color="#8b5cf6" />
    </View>
  );
}`,
  VectorIcons: `import { Button, createIcon } from '@nh-kng/react-native-heroui';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { View } from 'react-native';

const Ionicon = createIcon(Ionicons);

export function VectorIcons() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Ionicon name="logo-github" size="xl" />
      <Ionicon name="planet" size="xl" className="text-accent" />
      <Button variant="secondary">
        <Ionicon name="cloud-upload" />
        <Button.Label>Upload</Button.Label>
      </Button>
    </View>
  );
}`,
  SvgIcons: `import { Button, createIcon } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';
import Svg, { Path, type SvgProps } from 'react-native-svg';

function Wave(props: SvgProps) {
  return (
    <Svg viewBox="0 0 24 24" fill="none" {...props}>
      <Path
        d="M2 12c2.5-6 5-6 7.5 0s5 6 7.5 0 3.5-4.5 5-4.5"
        stroke={props.color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

const WaveIcon = createIcon(Wave, {
  mapProps: ({ size, color }) => ({ width: size, height: size, color }),
});

export function SvgIcons() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <WaveIcon size="xl" className="text-accent" />
      <Button>
        <WaveIcon />
        <Button.Label>Listen</Button.Label>
      </Button>
    </View>
  );
}`,
  Labels: `import { Button, Icon } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Labels() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Icon name="circle-check" size="lg" className="text-success" accessibilityLabel="Verified" />
      <Button
        isIconOnly
        webProps={{ 'aria-label': 'Settings' }}
        nativeProps={{ accessibilityLabel: 'Settings' }}>
        <Icon name="gear" />
      </Button>
    </View>
  );
}`,
};

function SharedAnatomy() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Button>
        <Icon name="plus" />
        <Button.Label>Add member</Button.Label>
      </Button>
      <Button variant="danger-soft">
        <Icon name="trash-bin" />
        <Button.Label>Delete</Button.Label>
      </Button>
      <ToggleButton defaultSelected>
        <Icon name="heart-fill" />
        <ToggleButton.Label>Liked</ToggleButton.Label>
      </ToggleButton>
      <Chip color="success">
        <Icon name="check" size="xs" />
        <Chip.Label>Active</Chip.Label>
      </Chip>
      <Link href="/components">
        <Link.Label>Browse components</Link.Label>
        <Link.Icon className="ms-1">
          <Icon name="arrow-right" size="xs" />
        </Link.Icon>
      </Link>
    </View>
  );
}

const sizes = ['xs', 'sm', 'md', 'lg', 'xl', 32] as const;

function Sizes() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {sizes.map((size) => (
        <Icon key={size} name="rocket" size={size} />
      ))}
    </View>
  );
}

function Colors() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Icon name="bell" size="xl" />
      <Icon name="bell" size="xl" className="text-muted" />
      <Icon name="bell" size="xl" className="text-accent" />
      <Icon name="bell" size="xl" className="text-success" />
      <Icon name="bell" size="xl" className="text-warning" />
      <Icon name="bell" size="xl" className="text-danger" />
      <Icon name="bell" size="xl" color="#8b5cf6" />
    </View>
  );
}

const Ionicon = createIcon(Ionicons);

function VectorIcons() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Ionicon name="logo-github" size="xl" />
      <Ionicon name="planet" size="xl" className="text-accent" />
      <Button variant="secondary">
        <Ionicon name="cloud-upload" />
        <Button.Label>Upload</Button.Label>
      </Button>
    </View>
  );
}

function Wave(props: SvgProps) {
  return (
    <Svg viewBox="0 0 24 24" fill="none" {...props}>
      <Path
        d="M2 12c2.5-6 5-6 7.5 0s5 6 7.5 0 3.5-4.5 5-4.5"
        stroke={props.color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

const WaveIcon = createIcon(Wave, {
  mapProps: ({ size, color }) => ({ width: size, height: size, color }),
});

function SvgIcons() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <WaveIcon size="xl" className="text-accent" />
      <Button>
        <WaveIcon />
        <Button.Label>Listen</Button.Label>
      </Button>
    </View>
  );
}

function Labels() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Icon name="circle-check" size="lg" className="text-success" accessibilityLabel="Verified" />
      <Button
        isIconOnly
        webProps={{ 'aria-label': 'Settings' }}
        nativeProps={{ accessibilityLabel: 'Settings' }}>
        <Icon name="gear" />
      </Button>
    </View>
  );
}

function DefaultPack() {
  return (
    <View className="flex-row flex-wrap justify-center gap-y-4">
      {iconNames.map((name) => (
        <View key={name} className="w-24 items-center gap-2 px-1">
          <Icon name={name} size="lg" />
          <Text className="text-center text-xs text-muted">{name}</Text>
        </View>
      ))}
    </View>
  );
}

export function IconExamples() {
  return (
    <>
      <Typography.Paragraph color="muted" type="body-sm">
        Package-authored examples. HeroUI has no Icon component; its React documentation uses
        Gravity UI icons, which are the default pack here.
      </Typography.Paragraph>
      <PreviewSection title="Same anatomy" code={code.SharedAnatomy}>
        <SharedAnatomy />
        <Description>
          Put Icon beside the Label part. It follows the label color of Button, ToggleButton, Chip,
          Link, and LinkButton on web, iOS, and Android.
        </Description>
      </PreviewSection>
      <PreviewSection title="Sizes" code={code.Sizes}>
        <Sizes />
        <Description>
          The steps are 12, 14, 16, 20, and 24 pixels. A number sets an exact size.
        </Description>
      </PreviewSection>
      <PreviewSection title="Colors" code={code.Colors}>
        <Colors />
        <Description>
          Use text color classes for theme colors, or color for an exact value. Without either, the
          icon follows its parent.
        </Description>
      </PreviewSection>
      <PreviewSection title="React Native Vector Icons" code={code.VectorIcons}>
        <VectorIcons />
        <Description>
          createIcon gives any @react-native-vector-icons pack the same props as Icon and keeps its
          icon names typed. Call it once at module level.
        </Description>
      </PreviewSection>
      <PreviewSection title="SVG icons" code={code.SvgIcons}>
        <SvgIcons />
        <Description>
          Packs with size and color props, such as Lucide, need no options. Use mapProps for
          components that take width and height.
        </Description>
      </PreviewSection>
      <PreviewSection title="Accessible name" code={code.Labels}>
        <Labels />
        <Description>
          Icons are decorative by default. Label an icon that carries meaning alone, and label the
          control rather than the icon inside an icon-only button.
        </Description>
      </PreviewSection>
      <PreviewSection title="Default pack">
        <DefaultPack />
      </PreviewSection>
    </>
  );
}
