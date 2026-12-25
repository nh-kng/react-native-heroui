/** Source for previews in button-group.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const buttonGroupCode: Partial<Record<string, string>> = {
  'button-group-basic': `import { Button, ButtonGroup, Chip, Dropdown, Icon } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

function a11y(label: string) {
  return { nativeProps: { accessibilityLabel: label }, webProps: { 'aria-label': label } };
}

const mergeOptions = [
  {
    id: 'merge',
    title: 'Create a merge commit',
    description: 'All commits from this branch will be added to the base branch',
  },
  {
    id: 'squash-and-merge',
    title: 'Squash and merge',
    description:
      'The 14 commits from this branch will be combined into one commit in the base branch',
  },
  {
    id: 'rebase-and-merge',
    title: 'Rebase and merge',
    description: 'The 14 commits from this branch will be rebased and added to the base branch',
  },
];

function MergeOptions({ itemClassName = '' }: { itemClassName?: string }) {
  return mergeOptions.map((option) => (
    <Dropdown.Item
      key={option.id}
      className={\`flex-col items-start gap-1 \${itemClassName}\`}
      id={option.id}
      textValue={option.title}>
      <Dropdown.ItemTitle>{option.title}</Dropdown.ItemTitle>
      <Dropdown.ItemDescription>{option.description}</Dropdown.ItemDescription>
    </Dropdown.Item>
  ));
}

export function ButtonGroupBasic() {
  return (
    <View className="items-start gap-6">
      <ButtonGroup className="self-center">
        <Button>Merge pull request</Button>
        <Dropdown>
          <Dropdown.Trigger>
            <Button isIconOnly {...a11y('More options')}>
              <ButtonGroup.Separator />
              <Icon name="chevron-down" />
            </Button>
          </Dropdown.Trigger>
          <Dropdown.Content accessibilityLabel="Merge options" className="max-w-[290px]">
            <MergeOptions />
          </Dropdown.Content>
        </Dropdown>
      </ButtonGroup>
      <View className="flex-row flex-wrap gap-x-2 gap-y-4">
        <ButtonGroup className="self-center" variant="tertiary">
          <Button>
            <Icon name="code-fork" />
            <Button.Label>Fork</Button.Label>
            <Chip className="self-center" color="accent" size="sm" variant="soft">
              24
            </Chip>
          </Button>
          <Button isIconOnly {...a11y('More fork options')}>
            <ButtonGroup.Separator />
            <Icon name="chevron-down" />
          </Button>
        </ButtonGroup>
        <ButtonGroup className="self-center" variant="tertiary">
          <Button isIconOnly {...a11y('Show QR code')}>
            <Icon name="qr-code" />
          </Button>
          <Button>
            <ButtonGroup.Separator />
            <Button.Label>Scan to pay</Button.Label>
          </Button>
        </ButtonGroup>
        <ButtonGroup className="self-center" variant="tertiary">
          <Button>
            <Icon name="thumbs-up" />
            <Button.Label className="text-xs font-semibold">2.4K</Button.Label>
          </Button>
          <Button isIconOnly {...a11y('Dislike')}>
            <ButtonGroup.Separator />
            <Icon name="thumbs-down" />
          </Button>
        </ButtonGroup>
        <ButtonGroup className="self-center" variant="tertiary">
          <Button>
            <Icon name="star" />
            <Button.Label>Star</Button.Label>
          </Button>
          <Button className="px-2">
            <ButtonGroup.Separator />
            <Chip className="self-center" color="accent" size="sm" variant="soft">
              104
            </Chip>
          </Button>
        </ButtonGroup>
        <ButtonGroup className="self-center" variant="tertiary">
          <Button>
            <Icon name="pin" />
            <Button.Label>Pinned</Button.Label>
          </Button>
          <Button isIconOnly {...a11y('More pin options')}>
            <ButtonGroup.Separator />
            <Icon name="chevron-down" />
          </Button>
        </ButtonGroup>
      </View>
      <ButtonGroup className="self-center" variant="tertiary">
        <Button>
          <Icon name="chevron-left" />
          <Button.Label>Previous</Button.Label>
        </Button>
        <Button>
          <ButtonGroup.Separator />
          <Button.Label>Next</Button.Label>
          <Icon name="chevron-right" />
        </Button>
      </ButtonGroup>
      <ButtonGroup className="self-center" variant="tertiary">
        <Button>
          <Icon name="picture" />
          <Button.Label>Photos</Button.Label>
        </Button>
        <Button>
          <ButtonGroup.Separator />
          <Icon name="filmstrip" />
          <Button.Label>Videos</Button.Label>
        </Button>
        <Button isIconOnly {...a11y('More options')}>
          <ButtonGroup.Separator />
          <Icon name="ellipsis" />
        </Button>
      </ButtonGroup>
      <ButtonGroup className="self-center" variant="tertiary">
        <Button>Left</Button>
        <Button>
          <ButtonGroup.Separator />
          <Button.Label>Center</Button.Label>
        </Button>
        <Button>
          <ButtonGroup.Separator />
          <Button.Label>Right</Button.Label>
        </Button>
      </ButtonGroup>
      <AlignmentGroup justify className="self-center" variant="tertiary" />
    </View>
  );
}

function AlignmentGroup({
  className,
  orientation,
  variant,
  fullWidth,
  justify = false,
}: {
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  variant?: 'tertiary';
  fullWidth?: boolean;
  justify?: boolean;
}) {
  return (
    <ButtonGroup
      className={className}
      fullWidth={fullWidth}
      orientation={orientation}
      variant={variant}>
      <Button isIconOnly {...a11y('Align left')}>
        <Icon name="text-align-left" />
      </Button>
      <Button isIconOnly {...a11y('Align center')}>
        <ButtonGroup.Separator />
        <Icon name="text-align-center" />
      </Button>
      <Button isIconOnly {...a11y('Align right')}>
        <ButtonGroup.Separator />
        <Icon name="text-align-right" />
      </Button>
      {justify && (
        <Button isIconOnly {...a11y('Justify')}>
          <ButtonGroup.Separator />
          <Icon name="text-align-justify" />
        </Button>
      )}
    </ButtonGroup>
  );
}`,
  'button-group-variants': `import { Button, ButtonGroup } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

function Caption({ children }: { children: string }) {
  return <Text className="text-sm text-muted">{children}</Text>;
}

const variantGroups = [
  ['Primary', 'primary'],
  ['Secondary', 'secondary'],
  ['Tertiary', 'tertiary'],
  ['Outline', 'outline'],
  ['Ghost', 'ghost'],
  ['Danger', 'danger'],
] as const;

function ThreeButtons({
  size,
  variant,
  isDisabled,
  thirdLabel = 'Third',
  thirdEnabled = false,
  fullWidth,
}: {
  size?: 'sm' | 'md' | 'lg';
  variant?: (typeof variantGroups)[number][1];
  isDisabled?: boolean;
  thirdLabel?: string;
  thirdEnabled?: boolean;
  fullWidth?: boolean;
}) {
  return (
    <ButtonGroup fullWidth={fullWidth} isDisabled={isDisabled} size={size} variant={variant}>
      <Button>First</Button>
      <Button>
        <ButtonGroup.Separator />
        <Button.Label>Second</Button.Label>
      </Button>
      <Button isDisabled={thirdEnabled ? false : undefined}>
        <ButtonGroup.Separator />
        <Button.Label>{thirdLabel}</Button.Label>
      </Button>
    </ButtonGroup>
  );
}

export function ButtonGroupVariants() {
  return (
    <View className="gap-6">
      {variantGroups.map(([label, variant]) => (
        <View key={variant} className="items-start gap-2">
          <Caption>{label}</Caption>
          <ThreeButtons variant={variant} />
        </View>
      ))}
    </View>
  );
}`,
  'button-group-sizes': `import { Button, ButtonGroup } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

function Caption({ children }: { children: string }) {
  return <Text className="text-sm text-muted">{children}</Text>;
}

const variantGroups = [
  ['Primary', 'primary'],
  ['Secondary', 'secondary'],
  ['Tertiary', 'tertiary'],
  ['Outline', 'outline'],
  ['Ghost', 'ghost'],
  ['Danger', 'danger'],
] as const;

function ThreeButtons({
  size,
  variant,
  isDisabled,
  thirdLabel = 'Third',
  thirdEnabled = false,
  fullWidth,
}: {
  size?: 'sm' | 'md' | 'lg';
  variant?: (typeof variantGroups)[number][1];
  isDisabled?: boolean;
  thirdLabel?: string;
  thirdEnabled?: boolean;
  fullWidth?: boolean;
}) {
  return (
    <ButtonGroup fullWidth={fullWidth} isDisabled={isDisabled} size={size} variant={variant}>
      <Button>First</Button>
      <Button>
        <ButtonGroup.Separator />
        <Button.Label>Second</Button.Label>
      </Button>
      <Button isDisabled={thirdEnabled ? false : undefined}>
        <ButtonGroup.Separator />
        <Button.Label>{thirdLabel}</Button.Label>
      </Button>
    </ButtonGroup>
  );
}

export function ButtonGroupSizes() {
  return (
    <View className="gap-4">
      {(
        [
          ['Small', 'sm'],
          ['Medium (default)', 'md'],
          ['Large', 'lg'],
        ] as const
      ).map(([label, size]) => (
        <View key={size} className="items-start gap-2">
          <Caption>{label}</Caption>
          <ThreeButtons size={size} variant="secondary" />
        </View>
      ))}
    </View>
  );
}`,
  'button-group-orientation': `import { Button, ButtonGroup, Icon } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

function a11y(label: string) {
  return { nativeProps: { accessibilityLabel: label }, webProps: { 'aria-label': label } };
}

function Caption({ children }: { children: string }) {
  return <Text className="text-sm text-muted">{children}</Text>;
}

function AlignmentGroup({
  orientation,
  variant,
  fullWidth,
  justify = false,
}: {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'tertiary';
  fullWidth?: boolean;
  justify?: boolean;
}) {
  return (
    <ButtonGroup fullWidth={fullWidth} orientation={orientation} variant={variant}>
      <Button isIconOnly {...a11y('Align left')}>
        <Icon name="text-align-left" />
      </Button>
      <Button isIconOnly {...a11y('Align center')}>
        <ButtonGroup.Separator />
        <Icon name="text-align-center" />
      </Button>
      <Button isIconOnly {...a11y('Align right')}>
        <ButtonGroup.Separator />
        <Icon name="text-align-right" />
      </Button>
      {justify && (
        <Button isIconOnly {...a11y('Justify')}>
          <ButtonGroup.Separator />
          <Icon name="text-align-justify" />
        </Button>
      )}
    </ButtonGroup>
  );
}

export function ButtonGroupOrientation() {
  return (
    <View className="flex-row items-start gap-8">
      <View className="gap-2">
        <Caption>Horizontal</Caption>
        <AlignmentGroup justify orientation="horizontal" variant="tertiary" />
      </View>
      <View className="gap-2">
        <Caption>Vertical</Caption>
        <AlignmentGroup justify orientation="vertical" variant="tertiary" />
      </View>
    </View>
  );
}`,
  'button-group-with-icons': `import { Button, ButtonGroup, Icon } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

function a11y(label: string) {
  return { nativeProps: { accessibilityLabel: label }, webProps: { 'aria-label': label } };
}

function Caption({ children }: { children: string }) {
  return <Text className="text-sm text-muted">{children}</Text>;
}

const actions = [
  ['Search', 'globe'],
  ['Add', 'plus'],
  ['Delete', 'trash-bin'],
] as const;

export function ButtonGroupWithIcons() {
  return (
    <View className="gap-6">
      <View className="items-start gap-2">
        <Caption>With icons</Caption>
        <ButtonGroup variant="secondary">
          {actions.map(([label, icon], index) => (
            <Button key={label}>
              {index > 0 && <ButtonGroup.Separator />}
              <Icon name={icon} />
              <Button.Label>{label}</Button.Label>
            </Button>
          ))}
        </ButtonGroup>
      </View>
      <View className="items-start gap-2">
        <Caption>Icon only buttons</Caption>
        <ButtonGroup variant="tertiary">
          {actions.map(([label, icon], index) => (
            <Button key={label} isIconOnly {...a11y(label)}>
              {index > 0 && <ButtonGroup.Separator />}
              <Icon name={icon} />
            </Button>
          ))}
        </ButtonGroup>
      </View>
    </View>
  );
}`,
  'button-group-full-width': `import { Button, ButtonGroup, Icon } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

function a11y(label: string) {
  return { nativeProps: { accessibilityLabel: label }, webProps: { 'aria-label': label } };
}

const variantGroups = [
  ['Primary', 'primary'],
  ['Secondary', 'secondary'],
  ['Tertiary', 'tertiary'],
  ['Outline', 'outline'],
  ['Ghost', 'ghost'],
  ['Danger', 'danger'],
] as const;

function ThreeButtons({
  size,
  variant,
  isDisabled,
  thirdLabel = 'Third',
  thirdEnabled = false,
  fullWidth,
}: {
  size?: 'sm' | 'md' | 'lg';
  variant?: (typeof variantGroups)[number][1];
  isDisabled?: boolean;
  thirdLabel?: string;
  thirdEnabled?: boolean;
  fullWidth?: boolean;
}) {
  return (
    <ButtonGroup fullWidth={fullWidth} isDisabled={isDisabled} size={size} variant={variant}>
      <Button>First</Button>
      <Button>
        <ButtonGroup.Separator />
        <Button.Label>Second</Button.Label>
      </Button>
      <Button isDisabled={thirdEnabled ? false : undefined}>
        <ButtonGroup.Separator />
        <Button.Label>{thirdLabel}</Button.Label>
      </Button>
    </ButtonGroup>
  );
}

function AlignmentGroup({
  orientation,
  variant,
  fullWidth,
  justify = false,
}: {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'tertiary';
  fullWidth?: boolean;
  justify?: boolean;
}) {
  return (
    <ButtonGroup fullWidth={fullWidth} orientation={orientation} variant={variant}>
      <Button isIconOnly {...a11y('Align left')}>
        <Icon name="text-align-left" />
      </Button>
      <Button isIconOnly {...a11y('Align center')}>
        <ButtonGroup.Separator />
        <Icon name="text-align-center" />
      </Button>
      <Button isIconOnly {...a11y('Align right')}>
        <ButtonGroup.Separator />
        <Icon name="text-align-right" />
      </Button>
      {justify && (
        <Button isIconOnly {...a11y('Justify')}>
          <ButtonGroup.Separator />
          <Icon name="text-align-justify" />
        </Button>
      )}
    </ButtonGroup>
  );
}

export function ButtonGroupFullWidth() {
  return (
    <View className="w-[400px] max-w-full gap-3">
      <ThreeButtons fullWidth />
      <AlignmentGroup fullWidth />
    </View>
  );
}`,
  'button-group-disabled': `import { Button, ButtonGroup } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

function Caption({ children }: { children: string }) {
  return <Text className="text-sm text-muted">{children}</Text>;
}

const variantGroups = [
  ['Primary', 'primary'],
  ['Secondary', 'secondary'],
  ['Tertiary', 'tertiary'],
  ['Outline', 'outline'],
  ['Ghost', 'ghost'],
  ['Danger', 'danger'],
] as const;

function ThreeButtons({
  size,
  variant,
  isDisabled,
  thirdLabel = 'Third',
  thirdEnabled = false,
  fullWidth,
}: {
  size?: 'sm' | 'md' | 'lg';
  variant?: (typeof variantGroups)[number][1];
  isDisabled?: boolean;
  thirdLabel?: string;
  thirdEnabled?: boolean;
  fullWidth?: boolean;
}) {
  return (
    <ButtonGroup fullWidth={fullWidth} isDisabled={isDisabled} size={size} variant={variant}>
      <Button>First</Button>
      <Button>
        <ButtonGroup.Separator />
        <Button.Label>Second</Button.Label>
      </Button>
      <Button isDisabled={thirdEnabled ? false : undefined}>
        <ButtonGroup.Separator />
        <Button.Label>{thirdLabel}</Button.Label>
      </Button>
    </ButtonGroup>
  );
}

export function ButtonGroupDisabled() {
  return (
    <View className="gap-6">
      <View className="items-start gap-2">
        <Caption>All buttons disabled</Caption>
        <ThreeButtons isDisabled />
      </View>
      <View className="items-start gap-2">
        <Caption>Group disabled, but one button overrides</Caption>
        <ThreeButtons isDisabled thirdEnabled thirdLabel="Third (enabled)" />
      </View>
    </View>
  );
}`,
  'button-group-without-separator': `import { Button, ButtonGroup } from '@nh-kng/react-native-heroui';

export function ButtonGroupWithoutSeparator() {
  return (
    <ButtonGroup className="self-center">
      <Button>First</Button>
      <Button>Second</Button>
      <Button>Third</Button>
    </ButtonGroup>
  );
}`,
  'button-group-custom-styles': `import { Button, ButtonGroup, Dropdown, Icon } from '@nh-kng/react-native-heroui';

function a11y(label: string) {
  return { nativeProps: { accessibilityLabel: label }, webProps: { 'aria-label': label } };
}

const mergeOptions = [
  {
    id: 'merge',
    title: 'Create a merge commit',
    description: 'All commits from this branch will be added to the base branch',
  },
  {
    id: 'squash-and-merge',
    title: 'Squash and merge',
    description:
      'The 14 commits from this branch will be combined into one commit in the base branch',
  },
  {
    id: 'rebase-and-merge',
    title: 'Rebase and merge',
    description: 'The 14 commits from this branch will be rebased and added to the base branch',
  },
];

function MergeOptions({ itemClassName = '' }: { itemClassName?: string }) {
  return mergeOptions.map((option) => (
    <Dropdown.Item
      key={option.id}
      className={\`flex-col items-start gap-1 \${itemClassName}\`}
      id={option.id}
      textValue={option.title}>
      <Dropdown.ItemTitle>{option.title}</Dropdown.ItemTitle>
      <Dropdown.ItemDescription>{option.description}</Dropdown.ItemDescription>
    </Dropdown.Item>
  ));
}

export function ButtonGroupCustomStyles() {
  return (
    <ButtonGroup className="self-center">
      <Button className="rounded-none bg-[#08872B] data-hovered:bg-[#0FBF3E]">
        Merge pull request
      </Button>
      <Dropdown>
        <Dropdown.Trigger>
          <Button
            isIconOnly
            className="rounded-none bg-[#08872B] data-hovered:bg-[#0FBF3E]"
            {...a11y('Merge options')}>
            <ButtonGroup.Separator />
            <Icon name="chevron-down" />
          </Button>
        </Dropdown.Trigger>
        <Dropdown.Content accessibilityLabel="Merge options" className="max-w-[290px] rounded-none">
          <MergeOptions itemClassName="rounded-none" />
        </Dropdown.Content>
      </Dropdown>
    </ButtonGroup>
  );
}`,
};
