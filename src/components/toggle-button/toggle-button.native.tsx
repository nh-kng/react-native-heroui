import { forwardRef, useContext } from 'react';
import { Pressable } from 'react-native';

import type { ToggleButtonLabelProps, ToggleButtonProps } from './toggle-button.types.js';
import { cn, tv } from '../../primitives/native/helpers/external/utils/cn.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import type { TextRef as RNTextRef, ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { IconColorContext } from '../shared/icon-color.native.js';
import { segmentCorners } from '../shared/segment.js';
import { ToggleButtonStyleContext, ToggleGroupItemContext } from '../shared/toggle-group-context.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './toggle-button.types.js';
export type ToggleButtonRootRef = RNViewRef;
export type ToggleButtonLabelRef = RNTextRef;

const styles = tv({
  slots: {
    root: 'relative flex-row items-center justify-center gap-2 self-start rounded-3xl px-4',
    label: 'text-sm font-medium text-default-foreground',
  },
  variants: {
    size: {
      sm: { root: 'h-9 px-3 active:scale-[0.98]' },
      md: { root: 'h-10 active:scale-[0.97]' },
      lg: { root: 'h-11 active:scale-[0.96]', label: 'text-base' },
    },
    variant: {
      default: { root: 'bg-default active:bg-default-hover' },
      ghost: { root: 'bg-transparent active:bg-default' },
    },
    isSelected: {
      true: {
        root: 'bg-accent-soft active:bg-accent-soft-hover',
        label: 'text-accent-soft-foreground',
      },
    },
    isIconOnly: { true: { root: 'aspect-square px-0' } },
    isDisabled: { true: { root: 'opacity-disabled' } },
    isGrouped: { true: { root: 'active:scale-100' } },
  },
});

const ToggleButtonRoot = forwardRef<ToggleButtonRootRef, ToggleButtonProps>(function ToggleButton(
  {
    children,
    className,
    id,
    isSelected,
    defaultSelected = false,
    onSelectedChange,
    isDisabled = false,
    isIconOnly = false,
    fullWidth = false,
    size,
    variant = 'default',
    onPress,
    accessibilityLabel,
    nativeProps,
  },
  ref
) {
  const group = useContext(ToggleGroupItemContext);
  if (group && id === undefined) {
    throw new Error('ToggleButton requires an id inside ToggleButtonGroup');
  }
  const [ownSelected, setOwnSelected] = useControllableValue(
    isSelected,
    defaultSelected,
    onSelectedChange
  );
  const selected = group && id !== undefined ? group.selectedKeys.has(id) : ownSelected;
  const disabled = isDisabled || (group?.isDisabled ?? false);
  const { root, label } = styles({
    size: size ?? group?.size ?? 'md',
    variant,
    isSelected: selected,
    isIconOnly,
    isDisabled: disabled,
    isGrouped: group?.segment != null,
  });
  const labelClass = label();
  const content =
    typeof children === 'function'
      ? children({ isSelected: selected, isDisabled: disabled })
      : children;
  return (
    <ToggleButtonStyleContext value={{ labelClassName: labelClass, isSelected: selected }}>
      <Pressable
        {...nativeProps}
        ref={ref}
        accessibilityRole={group?.selectionMode === 'single' ? 'radio' : 'togglebutton'}
        accessibilityState={{ checked: selected, disabled }}
        accessibilityLabel={accessibilityLabel}
        disabled={disabled}
        onPress={() => {
          if (group && id !== undefined) group.toggle(id);
          else setOwnSelected(!selected);
          onPress?.();
        }}
        style={[group?.segment && segmentCorners(group.segment), nativeProps?.style as object]}
        className={root({
          className: cn(
            fullWidth && 'w-full',
            group?.isStretched && 'aspect-auto flex-1',
            group?.segment?.orientation === 'vertical' && 'self-stretch',
            className
          ),
        })}>
        {typeof content === 'string' || typeof content === 'number' ? (
          <HeroText className={labelClass}>{content}</HeroText>
        ) : (
          <IconColorContext value={labelClass}>{content}</IconColorContext>
        )}
      </Pressable>
    </ToggleButtonStyleContext>
  );
});

const ToggleButtonLabel = forwardRef<ToggleButtonLabelRef, ToggleButtonLabelProps>(
  function ToggleButtonLabel({ children, className, nativeProps }, ref) {
    const { labelClassName } = useContext(ToggleButtonStyleContext);
    return (
      <HeroText {...nativeProps} ref={ref} className={cn(labelClassName, className)}>
        {children}
      </HeroText>
    );
  }
);

export const ToggleButton = Object.assign(ToggleButtonRoot, {
  Root: ToggleButtonRoot,
  Label: ToggleButtonLabel,
});
