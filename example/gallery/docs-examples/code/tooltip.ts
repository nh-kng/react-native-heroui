/** Source for previews in tooltip.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const tooltipCode: Partial<Record<string, string>> = {
  'tooltip-basic': `import { Button, Tooltip, Typography } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

export function TooltipBasic() {
  return (
    <View className="flex-row items-center gap-4">
      <Tooltip delay={0}>
        <Tooltip.Trigger>
          <Button variant="secondary">Hover me</Button>
        </Tooltip.Trigger>
        <Tooltip.Content>
          <Typography.Paragraph type="body-sm">This is a tooltip</Typography.Paragraph>
        </Tooltip.Content>
      </Tooltip>
      <Tooltip delay={0}>
        <Tooltip.Trigger>
          <Button
            isIconOnly
            variant="tertiary"
            webProps={{ 'aria-label': 'More information' }}
            nativeProps={{ accessibilityLabel: 'More information' }}>
            <Text className="text-base text-foreground">ⓘ</Text>
          </Button>
        </Tooltip.Trigger>
        <Tooltip.Content>
          <Typography.Paragraph type="body-sm">More information</Typography.Paragraph>
        </Tooltip.Content>
      </Tooltip>
    </View>
  );
}`,
  'tooltip-placement': `import { Button, Tooltip, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const tooltipPlacements = [
  [null, 'top', null],
  ['left', 'center', 'right'],
  [null, 'bottom', null],
] as const;

export function TooltipPlacement() {
  return (
    <View className="gap-4">
      {tooltipPlacements.map((row, index) => (
        <View key={index} className="flex-row gap-4">
          {row.map((placement, column) =>
            placement === null ? (
              <View key={column} className="w-24" />
            ) : placement === 'center' ? (
              <View key={column} className="w-24 items-center justify-center">
                <Typography.Paragraph type="body-sm" color="muted">
                  Hover buttons
                </Typography.Paragraph>
              </View>
            ) : (
              <Tooltip key={column} delay={0}>
                <Tooltip.Trigger>
                  <Button className="w-24" variant="tertiary">
                    {placement.charAt(0).toUpperCase() + placement.slice(1)}
                  </Button>
                </Tooltip.Trigger>
                <Tooltip.Content showArrow placement={placement}>
                  <Typography.Paragraph type="body-sm">{\`\${
                    placement.charAt(0).toUpperCase() + placement.slice(1)
                  } placement\`}</Typography.Paragraph>
                </Tooltip.Content>
              </Tooltip>
            )
          )}
        </View>
      ))}
    </View>
  );
}`,
  'tooltip-with-arrow': `import { Button, Tooltip, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function TooltipWithArrow() {
  return (
    <View className="flex-row items-center gap-4">
      <Tooltip delay={0}>
        <Tooltip.Trigger>
          <Button variant="secondary">With Arrow</Button>
        </Tooltip.Trigger>
        <Tooltip.Content showArrow>
          <Typography.Paragraph type="body-sm">Tooltip with arrow indicator</Typography.Paragraph>
        </Tooltip.Content>
      </Tooltip>
      <Tooltip delay={0}>
        <Tooltip.Trigger>
          <Button variant="primary">Custom Offset</Button>
        </Tooltip.Trigger>
        <Tooltip.Content showArrow webProps={{ offset: 12 }} nativeProps={{ offset: 12 }}>
          <Typography.Paragraph type="body-sm">Custom offset from trigger</Typography.Paragraph>
        </Tooltip.Content>
      </Tooltip>
    </View>
  );
}`,
  'tooltip-custom-trigger': `import { Avatar, Chip, PressableFeedback, Tooltip, Typography } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

export function TooltipCustomTrigger() {
  return (
    <View className="flex-row items-center gap-6">
      <Tooltip delay={0}>
        <Tooltip.Trigger>
          <PressableFeedback
            className="rounded-full"
            webProps={{ 'aria-label': 'User avatar' }}
            nativeProps={{ accessibilityLabel: 'User avatar' }}>
            <Avatar size="sm">
              <Avatar.Image
                alt="Jane Doe"
                src="https://img.heroui.chat/image/avatar?w=400&h=400&u=4"
              />
              <Avatar.Fallback>JD</Avatar.Fallback>
            </Avatar>
          </PressableFeedback>
        </Tooltip.Trigger>
        <Tooltip.Content showArrow>
          <View className="py-1">
            <Typography.Paragraph type="body-sm" weight="semibold">
              Jane Doe
            </Typography.Paragraph>
            <Typography.Paragraph type="body-xs" color="muted">
              jane@example.com
            </Typography.Paragraph>
          </View>
        </Tooltip.Content>
      </Tooltip>
      <Tooltip delay={0}>
        <Tooltip.Trigger>
          <PressableFeedback
            className="rounded-full"
            webProps={{ 'aria-label': 'Status chip' }}
            nativeProps={{ accessibilityLabel: 'Status chip' }}>
            <Chip color="success">
              <Text className="text-xs text-success-foreground">●</Text>
              <Chip.Label>Active</Chip.Label>
            </Chip>
          </PressableFeedback>
        </Tooltip.Trigger>
        <Tooltip.Content className="flex flex-row items-center gap-1.5">
          <View className="size-2 rounded-full bg-success" />
          <Typography.Paragraph type="body-sm">Jane is currently online</Typography.Paragraph>
        </Tooltip.Content>
      </Tooltip>
      <Tooltip delay={0}>
        <Tooltip.Trigger>
          <PressableFeedback
            className="size-9 items-center justify-center rounded-full bg-accent-soft web:flex"
            webProps={{ 'aria-label': 'Info icon' }}
            nativeProps={{ accessibilityLabel: 'Info icon' }}>
            <Text className="text-base text-accent">?</Text>
          </PressableFeedback>
        </Tooltip.Trigger>
        <Tooltip.Content showArrow>
          <View className="max-w-xs px-1 py-1.5">
            <Typography.Paragraph type="body-sm" weight="semibold" className="mb-1">
              Help Information
            </Typography.Paragraph>
            <Typography.Paragraph type="body-sm" color="muted">
              This is a helpful tooltip with more detailed information about this feature.
            </Typography.Paragraph>
          </View>
        </Tooltip.Content>
      </Tooltip>
    </View>
  );
}`,
  'tooltip-custom-styles': `import { Button, Tooltip, Typography } from '@nh-kng/react-native-heroui';

export function TooltipCustomStyles() {
  return (
    <Tooltip delay={0}>
      <Tooltip.Trigger>
        <Button variant="secondary">Share link</Button>
      </Tooltip.Trigger>
      <Tooltip.Content className="rounded-lg border border-border/80 bg-surface px-2.5 py-1 shadow-sm">
        <Typography.Paragraph type="body-xs">Copied to clipboard</Typography.Paragraph>
      </Tooltip.Content>
    </Tooltip>
  );
}`,
};
