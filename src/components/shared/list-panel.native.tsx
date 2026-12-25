import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import type { AnimatedRef } from 'react-native-reanimated';

import { AnchoredPanel } from './anchored-panel.native.js';
import { ListContext, type ListState } from './list-context.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';

interface ListPanelProps {
  children?: ReactNode;
  className?: string;
  /** Stays above the scrolling options, such as a search field. */
  header?: ReactNode;
  /** Replaces the options when none match. */
  emptyState?: ReactNode;
  isEmpty: boolean;
  list: Omit<ListState, 'isInPopover'>;
  anchor: AnimatedRef<RNViewRef>;
  onDismiss: () => void;
  hasBackdrop?: boolean;
  accessibilityLabel?: string;
  nativeProps?: object;
  forwardedRef: React.Ref<RNViewRef>;
}

/** Scrolling list of ListBox items attached to a field. */
export function ListPanel({
  children,
  className,
  header,
  emptyState,
  isEmpty,
  list,
  anchor,
  onDismiss,
  hasBackdrop,
  accessibilityLabel,
  nativeProps,
  forwardedRef,
}: ListPanelProps) {
  return (
    <AnchoredPanel anchor={anchor} onDismiss={onDismiss} hasBackdrop={hasBackdrop}>
      {/* The portal sits outside the caller's tree, so list state is provided here. */}
      <ListContext value={{ ...list, isInPopover: true }}>
        <View {...nativeProps} ref={forwardedRef} className={cn('shrink', className)}>
          {header}
          <ScrollView
            keyboardShouldPersistTaps="always"
            bounces={false}
            accessibilityRole="list"
            accessibilityLabel={accessibilityLabel}
            className="max-h-80 shrink"
            contentContainerClassName="gap-1 p-1.5">
            {isEmpty ? emptyState : children}
          </ScrollView>
        </View>
      </ListContext>
    </AnchoredPanel>
  );
}
