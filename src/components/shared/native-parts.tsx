import { forwardRef, type ReactNode } from 'react';
import { View, type Text } from 'react-native';

import type { TextOptions, ViewOptions } from './platform-options.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';

interface PartProps<TNative> {
  children?: ReactNode;
  className?: string;
  webProps?: object;
  nativeProps?: TNative;
}

/** Builds a layout part whose only native behavior is a base class. */
export function nativeViewPart<P extends PartProps<ViewOptions>>(name: string, base: string) {
  const Part = forwardRef<View, P>(function NativeViewPart(props, ref) {
    const { children, className, nativeProps } = props as PartProps<ViewOptions>;
    return (
      <View {...nativeProps} ref={ref} className={cn(base, className)}>
        {children}
      </View>
    );
  });
  Part.displayName = name;
  return Part;
}

/** Builds a text part whose only native behavior is a base class. */
export function nativeTextPart<P extends PartProps<TextOptions>>(name: string, base: string) {
  const Part = forwardRef<Text, P>(function NativeTextPart(props, ref) {
    const { children, className, nativeProps } = props as PartProps<TextOptions>;
    return (
      <HeroText {...nativeProps} ref={ref} className={cn(base, className)}>
        {children}
      </HeroText>
    );
  });
  Part.displayName = name;
  return Part;
}

/** Wraps bare strings and numbers so they can be rendered inside a native View. */
export function wrapNativeText(children: ReactNode, className: string): ReactNode {
  return typeof children === 'string' || typeof children === 'number' ? (
    <HeroText className={className}>{children}</HeroText>
  ) : (
    children
  );
}
