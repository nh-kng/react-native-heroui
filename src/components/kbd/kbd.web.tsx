import { forwardRef, type ComponentRef } from 'react';

import type { KbdProps, KbdAbbrProps, KbdContentProps } from './kbd.types.js';
import * as W from '../../primitives/web/components/kbd/index.js';

export type * from './kbd.types.js';

export type KbdRootRef = ComponentRef<typeof W.Kbd<'kbd'>>;
const KbdRoot = forwardRef<KbdRootRef, KbdProps>(function KbdRoot(
  { children, className, variant, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Kbd<'kbd'>;
  return (
    <Target {...webProps} ref={ref} className={className} variant={variant}>
      {children}
    </Target>
  );
});

export type KbdAbbrRef = ComponentRef<typeof W.Kbd.Abbr<'abbr'>>;
const KbdAbbr = forwardRef<KbdAbbrRef, KbdAbbrProps>(function KbdAbbr(
  { className, keyValue, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Kbd.Abbr<'abbr'>;
  return <Target {...webProps} ref={ref} className={className} keyValue={keyValue} />;
});

export type KbdContentRef = ComponentRef<typeof W.Kbd.Content<'span'>>;
const KbdContent = forwardRef<KbdContentRef, KbdContentProps>(function KbdContent(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Kbd.Content<'span'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export const Kbd = Object.assign(KbdRoot, { Root: KbdRoot, Abbr: KbdAbbr, Content: KbdContent });
