import { forwardRef } from 'react';
import { ScrollView, View } from 'react-native';

import type { DrawerBodyProps, DrawerContentProps, DrawerHandleProps } from './drawer.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ScrollViewRef as RNScrollViewRef, TextRef as RNTextRef, ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { wrapNativeText } from '../shared/native-parts.js';
import { createPanelParts } from '../shared/panel-layout.native.js';
import {
  PanelContent,
  PanelHandleGesture,
  PanelRoot,
  PanelTrigger,
} from '../shared/panel.native.js';

export type * from './drawer.types.js';
export type DrawerContentRef = RNViewRef;
export type DrawerHandleRef = RNViewRef;
export type DrawerHeaderRef = RNViewRef;
export type DrawerTitleRef = RNTextRef;
export type DrawerDescriptionRef = RNTextRef;
export type DrawerBodyRef = RNScrollViewRef;
export type DrawerFooterRef = RNViewRef;
export type DrawerCloseTriggerRef = RNViewRef;

const parts = createPanelParts('Drawer', {
  header: 'gap-3',
  title: 'text-base font-medium',
  footer: 'mt-5 flex-row flex-wrap items-center justify-end gap-2',
  closeTrigger: 'end-4 top-4',
});

const DrawerContent = forwardRef<DrawerContentRef, DrawerContentProps>(function DrawerContent(
  { webProps: _webProps, placement = 'bottom', ...props },
  ref
) {
  return <PanelContent {...props} placement={placement} forwardedRef={ref} />;
});

const DrawerHandle = forwardRef<DrawerHandleRef, DrawerHandleProps>(function DrawerHandle(
  { children, className, nativeProps },
  ref
) {
  return (
    <PanelHandleGesture>
      <View
        hitSlop={12}
        {...nativeProps}
        ref={ref}
        collapsable={false}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        className={cn('items-center justify-center pb-2', className)}>
        {children ?? <View className="h-1 w-9 rounded-xs bg-separator" />}
      </View>
    </PanelHandleGesture>
  );
});

const DrawerBody = forwardRef<DrawerBodyRef, DrawerBodyProps>(function DrawerBody(
  { children, className, nativeProps },
  ref
) {
  return (
    <ScrollView
      bounces={false}
      keyboardShouldPersistTaps="handled"
      {...nativeProps}
      ref={ref}
      className={cn('mt-2 shrink', className)}>
      {wrapNativeText(children, 'text-start text-sm text-muted')}
    </ScrollView>
  );
});

export const Drawer = Object.assign(PanelRoot, {
  Root: PanelRoot,
  Trigger: PanelTrigger,
  Content: DrawerContent,
  Handle: DrawerHandle,
  Header: parts.Header,
  Title: parts.Title,
  Description: parts.Description,
  Body: DrawerBody,
  Footer: parts.Footer,
  Close: parts.Close,
  CloseTrigger: parts.CloseTrigger,
});
