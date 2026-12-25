import { createContext, forwardRef, useContext } from 'react';
import { I18nManager, View } from 'react-native';

import { badgeOffset, badgeStyles, hasSoftBase } from './badge.styles.js';
import type { BadgeAnchorProps, BadgeLabelProps, BadgeProps } from './badge.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import type { TextRef as RNTextRef, ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { nativeViewPart, wrapNativeText } from '../shared/native-parts.js';

export type * from './badge.types.js';
export type BadgeRootRef = RNViewRef;
export type BadgeAnchorRef = RNViewRef;
export type BadgeLabelRef = RNTextRef;

const BadgeContext = createContext('');

const BadgeRoot = forwardRef<BadgeRootRef, BadgeProps>(function Badge(
  { children, className, color, size, variant, placement = 'top-right', nativeProps },
  ref
) {
  const styles = badgeStyles({ color, size, variant });
  const root = styles.root({ className });
  const label = styles.label();
  const isMirrored = I18nManager.isRTL && I18nManager.doLeftAndRightSwapInRTL;
  return (
    <BadgeContext value={label}>
      <View
        {...nativeProps}
        ref={ref}
        className={root}
        style={[badgeOffset(placement, isMirrored), nativeProps?.style]}>
        {variant === 'soft' && hasSoftBase(root) ? (
          <View className={styles.tint()} pointerEvents="none" />
        ) : null}
        {wrapNativeText(children, label)}
      </View>
    </BadgeContext>
  );
});

const BadgeLabel = forwardRef<BadgeLabelRef, BadgeLabelProps>(function BadgeLabel(
  { children, className, nativeProps },
  ref
) {
  return (
    <HeroText {...nativeProps} ref={ref} className={cn(useContext(BadgeContext), className)}>
      {children}
    </HeroText>
  );
});

const BadgeAnchor = nativeViewPart<BadgeAnchorProps>(
  'BadgeAnchor',
  'relative shrink-0 flex-row self-start'
);

export const Badge = Object.assign(BadgeRoot, {
  Root: BadgeRoot,
  Anchor: BadgeAnchor,
  Label: BadgeLabel,
});
