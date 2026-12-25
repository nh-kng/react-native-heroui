import {
  forwardRef,
  useContext,
  type ComponentProps,
  type ComponentRef,
  type ReactNode,
} from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  useWindowDimensions,
  View,
  type ScrollViewProps,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { nativeViewPart } from './native-parts.js';
import { CloseInsetContext } from './panel-layout.native.js';
import type { PlatformOptions, TextOptions, ViewOptions } from './platform-options.js';
import { withPressHandler, type PressableElement } from './press-handler.js';
import { StatusIcon, type IconStatus } from './status-icon.native.js';
import { useControllableValue } from './use-controllable-value.js';
import { Dialog, useDialog } from '../../primitives/native/components/dialog/index.js';
import { useThemeColor } from '../../primitives/native/helpers/external/hooks/use-theme-color.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ScrollViewRef as RNScrollViewRef, ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';

export type NativeDialogViewRef = RNViewRef;
export type NativeDialogBodyRef = RNScrollViewRef;
export type NativeDialogContentRef = ComponentRef<typeof Dialog.Content>;
export type NativeDialogTextRef = ComponentRef<typeof Dialog.Title>;
export type NativeDialogCloseRef = ComponentRef<typeof Dialog.Close>;

type Placement = 'auto' | 'top' | 'center' | 'bottom';
type Size = 'xs' | 'sm' | 'md' | 'lg' | 'cover' | 'full';

const SM_BREAKPOINT = 640;
const MAX_WIDTH = {
  xs: 320,
  sm: 384,
  md: 448,
  lg: 512,
  cover: undefined,
  full: undefined,
} as const;
const JUSTIFY = { top: 'justify-start', center: 'justify-center', bottom: 'justify-end' } as const;
const ICON_SURFACE = {
  default: 'bg-default',
  accent: 'bg-accent-soft',
  information: 'bg-information-soft',
  success: 'bg-success-soft',
  warning: 'bg-warning-soft',
  danger: 'bg-danger-soft',
} as const;

interface RootProps {
  children?: ReactNode;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  nativeProps?: PlatformOptions<
    ComponentProps<typeof Dialog>,
    'isOpen' | 'isDefaultOpen' | 'onOpenChange'
  >;
}

interface ContentProps {
  children?: ReactNode;
  className?: string;
  size?: Size;
  placement?: Placement;
  variant?: 'opaque' | 'blur' | 'transparent';
  isDismissable?: boolean;
  accessibilityLabel?: string;
  nativeProps?: {
    portal?: PlatformOptions<ComponentProps<typeof Dialog.Portal>>;
    overlay?: PlatformOptions<ComponentProps<typeof Dialog.Overlay>, 'isCloseOnPress' | 'variant'>;
    content?: PlatformOptions<
      ComponentProps<typeof Dialog.Content>,
      'role' | 'accessibilityLabel' | 'aria-label' | 'isBackDismissDisabled'
    >;
  };
}

interface IconProps {
  children?: ReactNode;
  className?: string;
  status?: IconStatus;
  nativeProps?: ViewOptions;
}

/** Modal and AlertDialog share one native composition over the owned HeroUI Native Dialog. */
export function createNativeDialog(
  name: string,
  defaults: { isDismissable: boolean; isAlert: boolean }
) {
  function Root({ children, isOpen, defaultOpen = false, onOpenChange, nativeProps }: RootProps) {
    const [open, setOpen] = useControllableValue(isOpen, defaultOpen, onOpenChange);
    return (
      <Dialog {...nativeProps} isOpen={open} onOpenChange={setOpen}>
        {children}
      </Dialog>
    );
  }
  Root.displayName = name;

  function Trigger({ children }: { children: PressableElement }) {
    return <Dialog.Trigger asChild>{children}</Dialog.Trigger>;
  }
  Trigger.displayName = `${name}.Trigger`;

  const Content = forwardRef<NativeDialogContentRef, ContentProps>(function NativeDialogContent(
    {
      children,
      className,
      size = 'md',
      placement = 'auto',
      variant = 'opaque',
      isDismissable = defaults.isDismissable,
      accessibilityLabel,
      nativeProps,
    },
    ref
  ) {
    const { width, height } = useWindowDimensions();
    const insets = useSafeAreaInsets();
    const isFull = size === 'full';
    const isWide = width >= SM_BREAKPOINT;
    const padding = isFull ? 0 : isWide ? 40 : 16;
    const maxHeight = isFull ? height : height - insets.top - insets.bottom - padding * 2;
    const resolvedPlacement = placement === 'auto' ? (isWide ? 'center' : 'bottom') : placement;
    const isStretched = isFull || size === 'cover';
    return (
      <Dialog.Portal {...nativeProps?.portal} className="p-0">
        <Dialog.Overlay
          {...nativeProps?.overlay}
          variant={variant === 'blur' ? 'blur' : 'default'}
          className={variant === 'transparent' ? 'bg-transparent' : undefined}
          isCloseOnPress={isDismissable}
        />
        {/* KeyboardAvoidingView replaces its own bottom padding, so the inner view holds the margins. */}
        <KeyboardAvoidingView behavior="padding" pointerEvents="box-none" className="flex-1">
          <View
            pointerEvents="box-none"
            className={cn('flex-1', JUSTIFY[resolvedPlacement])}
            style={{
              paddingHorizontal: padding,
              paddingTop: isFull ? 0 : insets.top + padding,
              paddingBottom: isFull ? 0 : insets.bottom + padding,
            }}>
            <Dialog.Content
              isSwipeable={false}
              {...nativeProps?.content}
              ref={ref}
              role={defaults.isAlert ? 'alertdialog' : 'dialog'}
              aria-label={accessibilityLabel}
              isBackDismissDisabled={!isDismissable}
              className={cn(
                'w-full self-center p-6',
                isFull && 'rounded-none shadow-none',
                className
              )}
              style={[
                {
                  maxWidth: MAX_WIDTH[size],
                  maxHeight,
                  minHeight: isStretched ? maxHeight : undefined,
                  paddingTop: isFull ? insets.top + 24 : undefined,
                  paddingBottom: isFull ? insets.bottom + 24 : undefined,
                },
                nativeProps?.content?.style,
              ]}>
              <CloseInsetContext value={isFull ? insets.top : 0}>{children}</CloseInsetContext>
            </Dialog.Content>
          </View>
        </KeyboardAvoidingView>
      </Dialog.Portal>
    );
  });
  Content.displayName = `${name}.Content`;

  const Header = nativeViewPart<{
    children?: ReactNode;
    className?: string;
    nativeProps?: ViewOptions;
  }>(`${name}.Header`, 'gap-3');
  const Footer = nativeViewPart<{
    children?: ReactNode;
    className?: string;
    nativeProps?: ViewOptions;
  }>(`${name}.Footer`, 'mt-5 flex-row flex-wrap items-center justify-end gap-2');

  const Body = forwardRef<
    NativeDialogBodyRef,
    { children?: ReactNode; className?: string; nativeProps?: PlatformOptions<ScrollViewProps> }
  >(function NativeDialogBody({ children, className, nativeProps }, ref) {
    return (
      <ScrollView
        bounces={false}
        keyboardShouldPersistTaps="handled"
        {...nativeProps}
        ref={ref}
        className={cn('mt-2 shrink grow-0', className)}>
        {children}
      </ScrollView>
    );
  });
  Body.displayName = `${name}.Body`;

  const Icon = forwardRef<NativeDialogViewRef, IconProps>(function NativeDialogIcon(
    { children, className, status = 'danger', nativeProps },
    ref
  ) {
    const color = useThemeColor(status === 'default' ? 'foreground' : `${status}-soft-foreground`);
    return (
      <View
        {...nativeProps}
        ref={ref}
        className={cn(
          'size-10 shrink-0 items-center justify-center rounded-3xl',
          defaults.isAlert && ICON_SURFACE[status],
          className
        )}>
        {children ?? (defaults.isAlert ? <StatusIcon status={status} color={color} /> : null)}
      </View>
    );
  });
  Icon.displayName = `${name}.Icon`;

  const Title = forwardRef<
    NativeDialogTextRef,
    {
      children?: ReactNode;
      className?: string;
      nativeProps?: PlatformOptions<ComponentProps<typeof Dialog.Title>, 'nativeID'>;
    }
  >(function NativeDialogTitle({ children, className, nativeProps }, ref) {
    return (
      <Dialog.Title {...nativeProps} ref={ref} className={cn('text-base', className)}>
        {children}
      </Dialog.Title>
    );
  });
  Title.displayName = `${name}.Title`;

  const Description = forwardRef<
    NativeDialogTextRef,
    { children?: ReactNode; className?: string; nativeProps?: TextOptions<'nativeID'> }
  >(function NativeDialogDescription({ children, className, nativeProps }, ref) {
    return (
      <Dialog.Description {...nativeProps} ref={ref} className={cn('text-sm', className)}>
        {children}
      </Dialog.Description>
    );
  });
  Description.displayName = `${name}.Description`;

  function Close({ children }: { children: PressableElement }) {
    const { onOpenChange } = useDialog();
    return withPressHandler(children, () => onOpenChange(false));
  }
  Close.displayName = `${name}.Close`;

  const CloseTrigger = forwardRef<
    NativeDialogCloseRef,
    {
      children?: ReactNode;
      className?: string;
      nativeProps?: PlatformOptions<ComponentProps<typeof Dialog.Close>, 'onPress'>;
    }
  >(function NativeDialogCloseTrigger({ children, className, nativeProps }, ref) {
    const marginTop = useContext(CloseInsetContext);
    return (
      <Dialog.Close
        {...nativeProps}
        ref={ref}
        className={cn('absolute end-4 top-4 z-10', className)}
        style={[{ marginTop }, nativeProps?.style]}>
        {children}
      </Dialog.Close>
    );
  });
  CloseTrigger.displayName = `${name}.CloseTrigger`;

  return {
    Root,
    Trigger,
    Content,
    Header,
    Body,
    Footer,
    Icon,
    Title,
    Description,
    Close,
    CloseTrigger,
  };
}
