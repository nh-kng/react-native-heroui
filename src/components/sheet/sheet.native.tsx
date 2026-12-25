import { createContext, forwardRef, useCallback, useContext, useRef } from 'react';
import { Platform, ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type {
  SheetBodyProps,
  SheetContentProps,
  SheetHandleProps,
  SheetProps,
  SheetTriggerProps,
} from './sheet.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { PopupSheetContent } from '../../primitives/native/helpers/internal/components/popup-sheet-content.js';
import type { ScrollViewRef as RNScrollViewRef, TextRef as RNTextRef, ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { Pressable as SlotPressable } from '../../primitives/native/primitives/slot/index.js';
import { assignRef } from '../shared/assign-ref.js';
import { wrapNativeText } from '../shared/native-parts.js';
import { CloseInsetContext, createPanelParts, PanelCloseContext } from '../shared/panel-layout.native.js';
import type { PanelPlacement, SnapPoint } from '../shared/panel-types.js';
import {
  PanelContent,
  PanelHandleGesture,
  PanelRoot,
  PanelTrigger,
} from '../shared/panel.native.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './sheet.types.js';
export type SheetContentRef = RNViewRef;
export type SheetHandleRef = RNViewRef;
export type SheetHeaderRef = RNViewRef;
export type SheetTitleRef = RNTextRef;
export type SheetDescriptionRef = RNTextRef;
export type SheetBodyRef = RNScrollViewRef;
export type SheetFooterRef = RNViewRef;
export type SheetCloseTriggerRef = RNViewRef;

const TOP_GAP = 32;
interface SheetSettings {
  placement: PanelPlacement;
  isDismissable: boolean;
  isDetached: boolean;
  open: boolean;
  setOpen: (open: boolean) => void;
  snapPoints?: SnapPoint[];
}
const SettingsContext = createContext<SheetSettings | null>(null);
const SheetScrollContext = createContext<React.RefObject<SheetBodyRef | null> | null>(null);

function useSheetSettings() {
  const settings = useContext(SettingsContext);
  if (!settings) throw new Error('Sheet parts must be used within a Sheet');
  return settings;
}

const parts = createPanelParts('Sheet', {
  header: 'shrink-0 gap-1 px-5 pt-4 pb-2',
  title: 'text-lg font-semibold',
  footer: 'shrink-0 flex-row flex-wrap items-center justify-end gap-2 px-5 pt-2 pb-4',
  closeTrigger: 'end-3 top-3',
});

function SheetRoot({
  children,
  isOpen,
  defaultOpen = false,
  onOpenChange,
  placement = 'bottom',
  isDismissable = true,
  isDetached = false,
  snapPoints,
}: SheetProps) {
  const [open, setOpen] = useControllableValue(isOpen, defaultOpen, onOpenChange);
  return (
    <SettingsContext value={{ placement, isDismissable, isDetached, open, setOpen, snapPoints }}>
      <SheetScrollContext value={null}>
        {placement === 'bottom' ? (
          <PanelCloseContext value={() => setOpen(false)}>{children}</PanelCloseContext>
        ) : (
          <PanelRoot isOpen={open} onOpenChange={setOpen}>
            {children}
          </PanelRoot>
        )}
      </SheetScrollContext>
    </SettingsContext>
  );
}

function SheetTrigger({ children }: SheetTriggerProps) {
  const { placement, open, setOpen } = useSheetSettings();
  return placement === 'bottom' ? (
    <SlotPressable role="button" aria-expanded={open} onPress={() => setOpen(!open)}>
      {children}
    </SlotPressable>
  ) : (
    <PanelTrigger>{children}</PanelTrigger>
  );
}

const SheetContent = forwardRef<SheetContentRef, SheetContentProps>(function SheetContent(
  { children, className, variant = 'opaque', accessibilityLabel, nativeProps },
  ref
) {
  const settings = useSheetSettings();
  const { placement, isDismissable, isDetached, open, setOpen, snapPoints } = settings;
  const close = useContext(PanelCloseContext);
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const scrollableRef = useRef<SheetBodyRef | null>(null);
  const content = (
    <SettingsContext value={settings}>
      <PanelCloseContext value={close}>{children}</PanelCloseContext>
    </SettingsContext>
  );
  if (placement !== 'bottom') {
    return (
      <PanelContent
        className={cn('px-0', className)}
        placement={placement}
        variant={variant}
        isDismissable={isDismissable}
        isDetached={isDetached}
        accessibilityLabel={accessibilityLabel}
        nativeProps={nativeProps}
        forwardedRef={ref}>
        {content}
      </PanelContent>
    );
  }
  const maxContentHeight = Math.max(1, height - insets.top - TOP_GAP);
  const availableHeight = Math.max(1, height);
  const fullHeightFraction = maxContentHeight / availableHeight;
  const partialDetents = (snapPoints ?? [])
    .map((point) =>
      typeof point === 'number'
        ? point / availableHeight
        : (Number.parseFloat(point) / 100) * fullHeightFraction
    )
    .filter((point) => point > 0 && point < fullHeightFraction);
  const detents = [...new Set(partialDetents)].sort((a, b) => a - b).slice(0, 2);
  const hasSnapPoints = Boolean(snapPoints?.length);
  return (
    <PopupSheetContent
      isOpen={open}
      onOpenChange={setOpen}
      dismissible={isDismissable}
      detents={hasSnapPoints ? [...detents, 1] : ['auto']}
      maxContentHeight={maxContentHeight}
      presentation={isDetached ? 'form' : 'page'}
      dimBlur={variant === 'blur' ? 'default' : undefined}
      dimOpacity={variant === 'transparent' ? 0 : undefined}
      grabber={false}
      scrollableRef={scrollableRef}
      // The native content view wraps its children unless it is told to fill the detent.
      // Android counts the navigation bar inside the sheet's maximum height.
      style={
        hasSnapPoints
          ? { flex: 1 }
          : { maxHeight: maxContentHeight - (Platform.OS === 'android' ? insets.bottom : 0) }
      }
      contentRef={ref}
      contentProps={{
        'aria-labelledby': undefined,
        ...nativeProps,
        accessibilityLabel,
        accessibilityViewIsModal: true,
      }}
      contentContainerClassName={cn('p-0', hasSnapPoints ? 'flex-1' : 'shrink', className)}>
      <CloseInsetContext value={0}>
        <SheetScrollContext value={scrollableRef}>{content}</SheetScrollContext>
      </CloseInsetContext>
    </PopupSheetContent>
  );
});

const SheetHandle = forwardRef<SheetHandleRef, SheetHandleProps>(function SheetHandle(
  { children, className, nativeProps },
  ref
) {
  const { placement } = useSheetSettings();
  const handle = (
    <View
      {...nativeProps}
      ref={ref}
      collapsable={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      className={cn('shrink-0 items-center justify-center py-3', className)}>
      {children ?? <View className="h-[4.8px] w-8 rounded-full bg-default" />}
    </View>
  );
  // The bottom sheet already drags from its whole surface.
  return placement === 'bottom' ? handle : <PanelHandleGesture>{handle}</PanelHandleGesture>;
});

const SheetBody = forwardRef<SheetBodyRef, SheetBodyProps>(function SheetBody(
  { children, className, nativeProps },
  ref
) {
  const { snapPoints } = useSheetSettings();
  const scrollableRef = useContext(SheetScrollContext);
  const setRef = useCallback((instance: SheetBodyRef | null) => {
    if (scrollableRef) scrollableRef.current = instance;
    const cleanup = assignRef(ref, instance);
    return () => {
      if (scrollableRef) scrollableRef.current = null;
      if (cleanup) cleanup();
      else assignRef(ref, null);
    };
  }, [ref, scrollableRef]);
  const content = (
    <View className={cn('px-5 py-2', className)}>
      {wrapNativeText(children, 'text-start text-sm text-overlay-foreground')}
    </View>
  );
  return (
    <ScrollView
      bounces={false}
      keyboardShouldPersistTaps="handled"
      {...nativeProps}
      ref={setRef}
      style={[snapPoints?.length ? { flex: 1 } : { flexShrink: 1 }, nativeProps?.style]}>
      {content}
    </ScrollView>
  );
});

export const Sheet = Object.assign(SheetRoot, {
  Root: SheetRoot,
  Trigger: SheetTrigger,
  Content: SheetContent,
  Handle: SheetHandle,
  Header: parts.Header,
  Title: parts.Title,
  Description: parts.Description,
  Body: SheetBody,
  Footer: parts.Footer,
  Close: parts.Close,
  CloseTrigger: parts.CloseTrigger,
});
