/** Source for previews in link.tsx, keyed by upstream preview ID. */
export const linkCode: Partial<Record<string, string>> = {
  'link-basic': `import { Link } from '@nh-kng/react-native-heroui';

export function LinkBasic() {
  return (
    <Link href="#" onNavigate={() => undefined}>
      <Link.Label>Call to action</Link.Label>
      <Link.Icon />
    </Link>
  );
}`,
  'link-icon-placement': `import { Link } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function LinkIconPlacement() {
  return (
    <View className="items-start gap-3">
      <Link href="#" onNavigate={() => undefined}>
        <Link.Label>Icon at end (default)</Link.Label>
        <Link.Icon />
      </Link>
      <Link className="gap-1" href="#" onNavigate={() => undefined}>
        <Link.Icon />
        <Link.Label>Icon at start</Link.Label>
      </Link>
    </View>
  );
}`,
  'link-underline-and-offset': `import { Link, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const examples = [
  ['Default underline', [['Underline follows the platform', undefined]]],
  ['Always visible underline', [['Underline always visible', 'underline']]],
  ['No underline', [['Link without any underline', 'no-underline']]],
  [
    'Changing the underline offset',
    [
      ['Offset 1 (1px space)', 'underline underline-offset-1'],
      ['Offset 2 (2px space)', 'underline underline-offset-2'],
      ['Offset 3 (3px space)', 'underline underline-offset-3'],
      ['Offset 4 (4px space)', 'underline underline-offset-4'],
    ],
  ],
] as const;

export function LinkUnderlineAndOffset() {
  return (
    <View className="items-start gap-6">
      {examples.map(([title, links]) => (
        <View key={title} className="items-start gap-2">
          <Typography.Paragraph type="body-sm" color="muted" weight="medium">
            {title}
          </Typography.Paragraph>
          {links.map(([label, className]) => (
            <Link key={label} className={className} href="#" onNavigate={() => undefined}>
              <Link.Label className={className}>{label}</Link.Label>
              <Link.Icon />
            </Link>
          ))}
        </View>
      ))}
    </View>
  );
}`,
  'link-custom-icon': `import { Icon, Link } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function LinkCustomIcon() {
  return (
    <View className="items-start gap-3">
      <Link href="#" onNavigate={() => undefined}>
        <Link.Label>External link</Link.Label>
        <Link.Icon className="ms-1.5">
          <Icon name="arrow-up-right-from-square" size="xs" />
        </Link.Icon>
      </Link>
      <Link className="gap-1" href="#" onNavigate={() => undefined}>
        <Link.Label>Go to page</Link.Label>
        <Link.Icon>
          <Icon name="link" size="xs" />
        </Link.Icon>
      </Link>
    </View>
  );
}`,
  'link-custom-styles': `import { Link } from '@nh-kng/react-native-heroui';

export function LinkCustomStyles() {
  return (
    <Link href="#" onNavigate={() => undefined}>
      <Link.Label className="font-medium text-neutral-700 underline dark:text-neutral-300">
        Call to action
      </Link.Label>
      <Link.Icon />
    </Link>
  );
}`,
};
