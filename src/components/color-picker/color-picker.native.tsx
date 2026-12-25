import { forwardRef, useContext, type ComponentRef } from 'react';
import { View } from 'react-native';

import type {
  ColorPickerContentProps,
  ColorPickerProps,
  ColorPickerTriggerProps,
} from './color-picker.types.js';
import { Popover } from '../../primitives/native/components/popover/index.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { ColorContext, useColorValue } from '../shared/color-context.js';
import { wrapNativeText } from '../shared/native-parts.js';

export type * from './color-picker.types.js';
export type ColorPickerTriggerRef = ComponentRef<typeof Popover.Trigger>;
export type ColorPickerContentRef = RNViewRef;

function ColorPickerRoot({
  children,
  className,
  value,
  defaultValue,
  onValueChange,
  nativeProps,
}: ColorPickerProps) {
  const [color, setColor] = useColorValue(value, defaultValue, onValueChange);
  return (
    <ColorContext value={{ value: color, onValueChange: setColor }}>
      <Popover presentation="popover">
        <View {...nativeProps} className={cn('self-start', className)}>
          {children}
        </View>
      </Popover>
    </ColorContext>
  );
}

const ColorPickerTrigger = forwardRef<ColorPickerTriggerRef, ColorPickerTriggerProps>(
  function ColorPickerTrigger(
    { children, className, isDisabled = false, accessibilityLabel, nativeProps },
    ref
  ) {
    return (
      <Popover.Trigger
        {...nativeProps}
        ref={ref}
        accessibilityLabel={accessibilityLabel}
        isDisabled={isDisabled}
        className={cn(
          'flex-row items-center gap-3 rounded-sm',
          isDisabled && 'opacity-disabled',
          className
        )}>
        {wrapNativeText(children, 'text-sm text-foreground')}
      </Popover.Trigger>
    );
  }
);

const ColorPickerContent = forwardRef<ColorPickerContentRef, ColorPickerContentProps>(
  function ColorPickerContent({ children, className, placement = 'bottom', nativeProps }, ref) {
    const color = useContext(ColorContext);
    return (
      <Popover.Portal>
        <Popover.Overlay />
        <Popover.Content
          {...nativeProps}
          ref={ref}
          presentation="popover"
          placement={placement}
          align="start"
          className={cn('w-62 gap-3 rounded-[calc(var(--radius)*2.5)] px-2 pt-2 pb-3', className)}>
          {/* The portal sits outside the picker's tree, so its color is provided here. */}
          <ColorContext value={color}>{children}</ColorContext>
        </Popover.Content>
      </Popover.Portal>
    );
  }
);

export const ColorPicker = Object.assign(ColorPickerRoot, {
  Root: ColorPickerRoot,
  Trigger: ColorPickerTrigger,
  Content: ColorPickerContent,
});
