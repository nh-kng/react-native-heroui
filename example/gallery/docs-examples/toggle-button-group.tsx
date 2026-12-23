import { ToggleButton, ToggleButtonGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';
import { Text } from '../text';

const formats = [
  { id: 'bold', label: 'Bold', glyph: 'B', className: 'font-bold' },
  { id: 'italic', label: 'Italic', glyph: 'I', className: 'italic' },
  { id: 'underline', label: 'Underline', glyph: 'U', className: 'underline' },
  { id: 'strikethrough', label: 'Strikethrough', glyph: 'S', className: 'line-through' },
];

function formatButtons({
  count = 4,
  separators = true,
  disabledId,
  buttonClassName,
}: {
  count?: number;
  separators?: boolean;
  disabledId?: string;
  buttonClassName?: (id: string) => string | undefined;
} = {}) {
  return formats.slice(0, count).map((format, index) => (
    <ToggleButton
      key={format.id}
      isIconOnly
      accessibilityLabel={format.label}
      className={buttonClassName?.(format.id)}
      id={format.id}
      isDisabled={format.id === disabledId}>
      {separators && index > 0 && <ToggleButtonGroup.Separator />}
      <ToggleButton.Label className={format.className}>{format.glyph}</ToggleButton.Label>
    </ToggleButton>
  ));
}

const alignments = [
  { id: 'left', label: 'Left', glyph: '⇤' },
  { id: 'center', label: 'Center', glyph: '↔' },
  { id: 'right', label: 'Right', glyph: '⇥' },
];

function alignmentButtons() {
  return alignments.map((alignment, index) => (
    <ToggleButton key={alignment.id} id={alignment.id}>
      {index > 0 && <ToggleButtonGroup.Separator />}
      <ToggleButton.Label>{alignment.glyph}</ToggleButton.Label>
      <ToggleButton.Label>{alignment.label}</ToggleButton.Label>
    </ToggleButton>
  ));
}

function Caption({ children }: { children: string }) {
  return <Text className="text-sm text-muted">{children}</Text>;
}

export function ToggleButtonGroupBasic() {
  return (
    <ToggleButtonGroup
      className="self-center"
      accessibilityLabel="Text formatting"
      selectionMode="multiple">
      {formatButtons()}
    </ToggleButtonGroup>
  );
}

export function ToggleButtonGroupSizes() {
  return (
    <View className="gap-6">
      {(
        [
          ['Small', 'sm'],
          ['Medium (default)', 'md'],
          ['Large', 'lg'],
        ] as const
      ).map(([label, size]) => (
        <View key={size} className="items-start gap-2">
          <Caption>{label}</Caption>
          <ToggleButtonGroup
            accessibilityLabel={`${label} formatting`}
            selectionMode="multiple"
            size={size}>
            {formatButtons()}
          </ToggleButtonGroup>
        </View>
      ))}
    </View>
  );
}

export function ToggleButtonGroupOrientation() {
  return (
    <View className="flex-row items-start gap-8">
      {(
        [
          ['Horizontal', 'horizontal'],
          ['Vertical', 'vertical'],
        ] as const
      ).map(([label, orientation]) => (
        <View key={orientation} className="gap-2">
          <Caption>{label}</Caption>
          <ToggleButtonGroup
            accessibilityLabel={`${label} formatting`}
            orientation={orientation}
            selectionMode="multiple">
            {formatButtons({ count: 3 })}
          </ToggleButtonGroup>
        </View>
      ))}
    </View>
  );
}

export function ToggleButtonGroupFullWidth() {
  return (
    <View className="w-full max-w-md gap-3">
      <ToggleButtonGroup fullWidth accessibilityLabel="Text formatting" selectionMode="multiple">
        {formatButtons()}
      </ToggleButtonGroup>
      <ToggleButtonGroup fullWidth accessibilityLabel="Text alignment" selectionMode="single">
        {alignmentButtons()}
      </ToggleButtonGroup>
    </View>
  );
}

export function ToggleButtonGroupDisabled() {
  return (
    <View className="gap-6">
      <View className="items-start gap-2">
        <Caption>All buttons disabled</Caption>
        <ToggleButtonGroup isDisabled accessibilityLabel="Text formatting" selectionMode="multiple">
          {formatButtons({ count: 3 })}
        </ToggleButtonGroup>
      </View>
      <View className="items-start gap-2">
        <Caption>Individual button disabled</Caption>
        <ToggleButtonGroup accessibilityLabel="Text formatting" selectionMode="multiple">
          {formatButtons({ count: 3, disabledId: 'italic' })}
        </ToggleButtonGroup>
      </View>
    </View>
  );
}

export function ToggleButtonGroupWithoutSeparator() {
  return (
    <ToggleButtonGroup
      className="self-center"
      accessibilityLabel="Text formatting"
      selectionMode="multiple">
      {formatButtons({ separators: false })}
    </ToggleButtonGroup>
  );
}

export function ToggleButtonGroupAttached() {
  return (
    <View className="gap-6">
      <View className="items-start gap-2">
        <Caption>Attached (default)</Caption>
        <ToggleButtonGroup accessibilityLabel="Text formatting" selectionMode="multiple">
          {formatButtons()}
        </ToggleButtonGroup>
      </View>
      <View className="items-start gap-2">
        <Caption>Detached</Caption>
        <ToggleButtonGroup isDetached accessibilityLabel="Text formatting" selectionMode="multiple">
          {formatButtons({ separators: false })}
        </ToggleButtonGroup>
      </View>
    </View>
  );
}

export function ToggleButtonGroupSelectionMode() {
  return (
    <View className="gap-6">
      <View className="items-start gap-2">
        <Caption>Single selection</Caption>
        <ToggleButtonGroup
          accessibilityLabel="Text alignment"
          defaultSelectedKeys={new Set(['center'])}
          selectionMode="single">
          {alignmentButtons()}
        </ToggleButtonGroup>
      </View>
      <View className="items-start gap-2">
        <Caption>Multiple selection</Caption>
        <ToggleButtonGroup
          accessibilityLabel="Text formatting"
          defaultSelectedKeys={new Set(['bold', 'underline'])}
          selectionMode="multiple">
          {formatButtons()}
        </ToggleButtonGroup>
      </View>
    </View>
  );
}

export function ToggleButtonGroupControlled() {
  const [selectedKeys, setSelectedKeys] = useState<ReadonlySet<string>>(new Set(['bold']));
  return (
    <View className="gap-4">
      <ToggleButtonGroup
        accessibilityLabel="Text formatting"
        selectedKeys={selectedKeys}
        selectionMode="multiple"
        onSelectionChange={setSelectedKeys}>
        {formatButtons()}
      </ToggleButtonGroup>
      <Text className="text-sm text-muted">
        {'Selected: '}
        <Text className="font-medium">
          {selectedKeys.size > 0 ? [...selectedKeys].join(', ') : 'None'}
        </Text>
      </Text>
    </View>
  );
}

export function ToggleButtonGroupCustomStyles() {
  const [selectedKeys, setSelectedKeys] = useState<ReadonlySet<string>>(new Set());
  return (
    <ToggleButtonGroup
      isDetached
      accessibilityLabel="Text formatting"
      className="self-center gap-1 rounded-xl border border-border/80 bg-surface p-1 shadow-sm"
      selectedKeys={selectedKeys}
      selectionMode="multiple"
      onSelectionChange={setSelectedKeys}>
      {formatButtons({
        buttonClassName: (id) =>
          selectedKeys.has(id) ? 'rounded-lg bg-accent-soft' : 'rounded-lg bg-transparent',
        count: 3,
        separators: false,
      })}
    </ToggleButtonGroup>
  );
}

export const toggleButtonGroupDemos = {
  'toggle-button-group-basic': ToggleButtonGroupBasic,
  'toggle-button-group-sizes': ToggleButtonGroupSizes,
  'toggle-button-group-orientation': ToggleButtonGroupOrientation,
  'toggle-button-group-full-width': ToggleButtonGroupFullWidth,
  'toggle-button-group-disabled': ToggleButtonGroupDisabled,
  'toggle-button-group-without-separator': ToggleButtonGroupWithoutSeparator,
  'toggle-button-group-attached': ToggleButtonGroupAttached,
  'toggle-button-group-selection-mode': ToggleButtonGroupSelectionMode,
  'toggle-button-group-controlled': ToggleButtonGroupControlled,
  'toggle-button-group-custom-styles': ToggleButtonGroupCustomStyles,
};
