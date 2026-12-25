import { createContext, useContext, useLayoutEffect, useRef, type ReactNode } from 'react';
import { Keyboard, Pressable, useWindowDimensions, View } from 'react-native';
import { Path, Svg } from 'react-native-svg';

import { fieldClasses } from './field-classes.js';
import type { FieldVariant } from './field-variant.js';
import type { PressableOptions, ViewOptions } from './platform-options.js';
import { Popover, usePopover } from '../../primitives/native/components/popover/index.js';
import { useThemeColor } from '../../primitives/native/helpers/external/hooks/use-theme-color.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { FormFieldProvider } from '../../primitives/native/helpers/internal/contexts/index.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';

interface PickerState {
  isOpen: boolean;
  isReadOnly: boolean;
  setOpen: (isOpen: boolean) => void;
  fieldStyle: { variant: FieldVariant; isDisabled: boolean; isInvalid: boolean };
}
const PickerContext = createContext<PickerState | null>(null);

function usePicker() {
  const picker = useContext(PickerContext);
  if (!picker) throw new Error('Picker parts must be used within a date picker');
  return picker;
}

interface PickerPartProps {
  children?: ReactNode;
  className?: string;
  nativeProps?: ViewOptions;
  forwardedRef: React.Ref<RNViewRef>;
}

export function PickerRoot({
  children,
  className,
  fullWidth,
  isOpen,
  onOpenChange,
  isRequired,
  isReadOnly,
  fieldStyle,
  nativeProps,
  forwardedRef,
}: Omit<PickerPartProps, 'nativeProps'> & {
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label'>;
  fullWidth: boolean;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  isRequired: boolean;
  isReadOnly: boolean;
  fieldStyle: PickerState['fieldStyle'];
}) {
  const { isDisabled, isInvalid } = fieldStyle;
  return (
    <FormFieldProvider value={{ isDisabled, isInvalid, isRequired, hasFieldPadding: false }}>
      <PickerContext value={{ isOpen, isReadOnly, setOpen: onOpenChange, fieldStyle }}>
        <Popover presentation="popover" isOpen={isOpen} onOpenChange={onOpenChange}>
          <View
            {...nativeProps}
            ref={forwardedRef}
            className={cn('gap-1', fullWidth && 'w-full', className)}>
            {children}
          </View>
        </Popover>
      </PickerContext>
    </FormFieldProvider>
  );
}

/** The calendar is positioned against the whole field, as on web. */
export function PickerGroup({ children, className, nativeProps, forwardedRef }: PickerPartProps) {
  const { isOpen, fieldStyle } = usePicker();
  const { setTriggerPosition } = usePopover();
  const anchor = useRef<RNViewRef>(null);
  const { width, height } = useWindowDimensions();
  useLayoutEffect(() => {
    if (!isOpen) return;
    anchor.current?.measure((_x, _y, anchorWidth, anchorHeight, pageX, pageY) => {
      setTriggerPosition({ width: anchorWidth, height: anchorHeight, pageX, pageY });
    });
  }, [isOpen, width, height, setTriggerPosition]);
  return (
    <View ref={anchor} collapsable={false}>
      <View
        {...nativeProps}
        ref={forwardedRef}
        className={cn(fieldClasses({ ...fieldStyle, isFocused: isOpen }), className)}>
        {children}
      </View>
    </View>
  );
}

export function PickerTrigger({
  children,
  className,
  accessibilityLabel = 'Open calendar',
  nativeProps,
  forwardedRef,
}: {
  children?: ReactNode;
  className?: string;
  accessibilityLabel?: string;
  nativeProps?: PressableOptions<'accessibilityLabel' | 'accessibilityRole' | 'role'>;
  forwardedRef: React.Ref<RNViewRef>;
}) {
  const { isOpen, isReadOnly, setOpen, fieldStyle } = usePicker();
  const color = useThemeColor('field-placeholder');
  const isDisabled = fieldStyle.isDisabled || isReadOnly;
  return (
    <Pressable
      hitSlop={8}
      {...nativeProps}
      ref={forwardedRef}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: isDisabled, expanded: isOpen }}
      disabled={isDisabled}
      onPress={() => {
        if (!isOpen) Keyboard.dismiss();
        setOpen(!isOpen);
      }}
      className={cn(
        'me-3 ms-auto shrink-0 items-center justify-center rounded-field p-1 active:opacity-70',
        className
      )}>
      {children ?? (
        <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
          <Path
            d="M5 1.75v2.5M11 1.75v2.5M2.25 6.5h11.5M4 3h8a1.75 1.75 0 0 1 1.75 1.75V12A1.75 1.75 0 0 1 12 13.75H4A1.75 1.75 0 0 1 2.25 12V4.75A1.75 1.75 0 0 1 4 3Z"
            stroke={color}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      )}
    </Pressable>
  );
}

export function PickerContent({
  children,
  className,
  placement = 'bottom',
  nativeProps,
  forwardedRef,
}: Omit<PickerPartProps, 'nativeProps'> & {
  nativeProps?: ViewOptions<'style'>;
  placement?: 'top' | 'bottom';
}) {
  return (
    <Popover.Portal>
      <Popover.Overlay />
      <Popover.Content
        {...nativeProps}
        ref={forwardedRef}
        presentation="popover"
        placement={placement}
        className={cn('rounded-[20px] p-3', className)}>
        {children}
      </Popover.Content>
    </Popover.Portal>
  );
}
