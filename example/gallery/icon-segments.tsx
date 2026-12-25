import { Icon, SegmentedControl, type IconName } from '@nh-kng/react-native-heroui';

import type { DisplayIcon } from './icons';

export interface IconSegment<Value extends string> {
  value: Value;
  label: string;
  /** A bundled icon name, or a gallery glyph the pack leaves out. */
  icon: IconName | typeof DisplayIcon;
}

/** Segmented control with an icon per segment; without labels, each icon carries its name. */
export function IconSegments<Value extends string>({
  segments,
  value,
  onValueChange,
  label,
  hasLabels,
  className,
  itemClassName,
}: {
  segments: readonly IconSegment<Value>[];
  value: Value;
  onValueChange: (value: Value) => void;
  /** Accessible name of the whole control. */
  label: string;
  hasLabels: boolean;
  className?: string;
  itemClassName?: string;
}) {
  return (
    <SegmentedControl
      className={className}
      value={value}
      onValueChange={(next) => {
        const match = segments.find((segment) => segment.value === next);
        if (match) onValueChange(match.value);
      }}
      webProps={{ 'aria-label': label }}
      nativeProps={{ accessibilityLabel: label }}>
      <SegmentedControl.List>
        {segments.map((segment) => {
          const Glyph = segment.icon;
          const iconProps = {
            accessibilityLabel: hasLabels ? undefined : segment.label,
          };
          return (
            <SegmentedControl.Item
              key={segment.value}
              value={segment.value}
              textValue={segment.label}
              className={itemClassName}>
              {typeof Glyph === 'string' ? (
                <Icon name={Glyph} {...iconProps} />
              ) : (
                <Glyph {...iconProps} />
              )}
              {hasLabels && <SegmentedControl.Label>{segment.label}</SegmentedControl.Label>}
            </SegmentedControl.Item>
          );
        })}
      </SegmentedControl.List>
    </SegmentedControl>
  );
}
