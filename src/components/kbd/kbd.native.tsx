import { forwardRef } from 'react';
import { View } from 'react-native';

import type { KbdAbbrProps, KbdContentProps, KbdProps } from './kbd.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import type { TextRef as RNTextRef, ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { kbdKeysLabelMap, kbdKeysMap } from '../../primitives/web/components/kbd/kbd.constants.js';
import { nativeTextPart, wrapNativeText } from '../shared/native-parts.js';

export type * from './kbd.types.js';
export type KbdRootRef = RNViewRef;
export type KbdAbbrRef = RNTextRef;
export type KbdContentRef = RNTextRef;

const TEXT = 'text-center text-sm font-medium text-muted';

const KbdRoot = forwardRef<KbdRootRef, KbdProps>(function Kbd(
  { children, className, variant = 'default', nativeProps },
  ref
) {
  return (
    <View
      {...nativeProps}
      ref={ref}
      className={cn(
        'h-6 flex-row items-center gap-0.5 self-start rounded-lg px-2',
        variant === 'light' ? 'bg-transparent' : 'bg-default',
        className
      )}>
      {wrapNativeText(children, TEXT)}
    </View>
  );
});

const KbdAbbr = forwardRef<KbdAbbrRef, KbdAbbrProps>(function KbdAbbr(
  { className, keyValue, nativeProps },
  ref
) {
  return (
    <HeroText
      accessibilityLabel={kbdKeysLabelMap[keyValue]}
      {...nativeProps}
      ref={ref}
      className={cn(TEXT, className)}>
      {kbdKeysMap[keyValue]}
    </HeroText>
  );
});

const KbdContent = nativeTextPart<KbdContentProps>('KbdContent', TEXT);

export const Kbd = Object.assign(KbdRoot, { Root: KbdRoot, Abbr: KbdAbbr, Content: KbdContent });
