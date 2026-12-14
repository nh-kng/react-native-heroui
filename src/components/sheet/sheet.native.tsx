import { createContext, forwardRef, useContext, type ComponentRef } from 'react';
import { ScrollView, useWindowDimensions, View, type Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type {
  SheetBodyProps,
  SheetContentProps,
  SheetHandleProps,
  SheetProps,
  SheetTriggerProps,
} from './sheet.types.js';
import { BottomSheet } from '../../primitives/native/components/bottom-sheet/index.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import GorhomBottomSheetPackage from '../../primitives/native/optional/gorhom-bottom-sheet.js';
import { wrapNativeText } from '../shared/native-parts.js';
import { createPanelParts, PanelCloseContext } from '../shared/panel-layout.native.js';
import type { PanelPlacement, SnapPoint } from '../shared/panel-types.js';
import {
  PanelContent,
  PanelHandleGesture,
  PanelRoot,
  PanelTrigger,
} from '../shared/panel.native.js';
import { useControllableValue } from '../shared/use-controllable-value.js';

export type * from './sheet.types.js';
export type SheetContentRef = View;
export type SheetHandleRef = View;
export type SheetHeaderRef = View;
export type SheetTitleRef = Text;
export type SheetDescriptionRef = Text;
export type SheetBodyRef = ComponentRef<typeof ScrollView>;
export type SheetFooterRef = View;
export type SheetCloseTriggerRef = View;

const TOP_GAP = 32;
const DETACHED_GAP = 8;

interface SheetSettings {
  placement: PanelPlacement;
  isDismissable: boolean;
  isDetached: boolean;
  snapPoints?: SnapPoint[];
}
const SettingsContext = createContext<SheetSettings | null>(null);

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

/** The bottom placement uses the optional gorhom bottom sheet; other edges use a panel. */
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
    <SettingsContext value={{ placement, isDismissable, isDetached, snapPoints }}>
      {placement === 'bottom' ? (
        <PanelCloseContext value={() => setOpen(false)}>
          <BottomSheet isOpen={open} onOpenChange={setOpen}>
            {children}
          </BottomSheet>
        </PanelCloseContext>
      ) : (
        <PanelRoot isOpen={open} onOpenChange={setOpen}>
          {children}
        </PanelRoot>
      )}
    </SettingsContext>
  );
}

function SheetTrigger({ children }: SheetTriggerProps) {
  const { placement } = useSheetSettings();
  return placement === 'bottom' ? (
    <BottomSheet.Trigger asChild>{children}</BottomSheet.Trigger>
  ) : (
    <PanelTrigger>{children}</PanelTrigger>
  );
}

const SheetContent = forwardRef<SheetContentRef, SheetContentProps>(function SheetContent(
  { children, className, variant = 'opaque', accessibilityLabel, nativeProps },
  ref
) {
  const settings = useSheetSettings();
  const { placement, isDismissable, isDetached, snapPoints } = settings;
  const close = useContext(PanelCloseContext);
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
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
  const hasSnapPoints = snapPoints !== undefined && snapPoints.length > 0;
  return (
    <BottomSheet.Portal>
      <BottomSheet.Overlay
        variant={variant === 'blur' ? 'blur' : 'default'}
        className={variant === 'transparent' ? 'bg-transparent' : undefined}
        isCloseOnPress={isDismissable}
      />
      <BottomSheet.Content
        handleComponent={null}
        enablePanDownToClose={isDismissable}
        enableDynamicSizing={!hasSnapPoints}
        // Full height is the implicit last stop, as on web.
        snapPoints={hasSnapPoints ? [...snapPoints, '100%'] : undefined}
        topInset={insets.top + TOP_GAP}
        maxDynamicContentSize={height - insets.top - TOP_GAP}
        detached={isDetached}
        bottomInset={isDetached ? insets.bottom + DETACHED_GAP : 0}
        style={isDetached ? { marginHorizontal: DETACHED_GAP } : undefined}
        backgroundClassName={isDetached ? 'rounded-2xl' : 'rounded-t-2xl'}
        contentContainerClassName={cn('p-0', hasSnapPoints ? 'h-full' : 'flex-none')}>
        <View
          {...nativeProps}
          ref={ref}
          role="dialog"
          accessibilityViewIsModal
          accessibilityLabel={accessibilityLabel}
          className={cn(hasSnapPoints && 'flex-1', className)}
          style={[{ paddingBottom: isDetached ? 0 : insets.bottom }, nativeProps?.style]}>
          {content}
        </View>
      </BottomSheet.Content>
    </BottomSheet.Portal>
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
  const { placement, snapPoints } = useSheetSettings();
  const content = (
    <View className={cn('px-5 py-2', className)}>
      {wrapNativeText(children, 'text-start text-sm text-overlay-foreground')}
    </View>
  );
  // A sheet sized by its content has nothing to scroll until it reaches the maximum height.
  const Scroll: typeof ScrollView =
    placement === 'bottom'
      ? (GorhomBottomSheetPackage?.BottomSheetScrollView ?? ScrollView)
      : ScrollView;
  return (
    <Scroll
      bounces={false}
      keyboardShouldPersistTaps="handled"
      {...nativeProps}
      ref={ref}
      style={[snapPoints?.length ? { flex: 1 } : { flexShrink: 1 }, nativeProps?.style]}>
      {content}
    </Scroll>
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
