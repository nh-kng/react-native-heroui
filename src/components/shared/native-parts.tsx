import { Children, forwardRef, type ReactNode } from 'react';
import { View } from 'react-native';

import type { TextOptions, ViewOptions } from './platform-options.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import type { TextRef as RNTextRef, ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';

interface PartProps<TNative> {
  children?: ReactNode;
  className?: string;
  webProps?: object;
  nativeProps?: TNative;
}

/** Builds a layout part whose only native behavior is a base class. */
export function nativeViewPart<P extends PartProps<ViewOptions>>(name: string, base: string) {
  const Part = forwardRef<RNViewRef, P>(function NativeViewPart(props, ref) {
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
  const Part = forwardRef<RNTextRef, P>(function NativeTextPart(props, ref) {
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

/**
 * Passes each run of bare strings and numbers to `renderText`, because a native View cannot render
 * them. Children without bare text are returned unchanged.
 */
export function mapNativeText(
  children: ReactNode,
  renderText: (text: string, key: string) => ReactNode
): ReactNode {
  const items = Children.toArray(children);
  if (!items.some((item) => typeof item === 'string' || typeof item === 'number')) return children;
  const result: ReactNode[] = [];
  let text = '';
  const flush = () => {
    if (text.trim()) result.push(renderText(text, `text-${result.length}`));
    text = '';
  };
  for (const item of items) {
    if (typeof item === 'string' || typeof item === 'number') {
      text += item;
    } else {
      flush();
      result.push(item);
    }
  }
  flush();
  return result;
}

/** Wraps bare strings and numbers so they can be rendered inside a native View. */
export function wrapNativeText(children: ReactNode, className: string): ReactNode {
  return mapNativeText(children, (text, key) => (
    <HeroText key={key} className={className}>
      {text}
    </HeroText>
  ));
}
