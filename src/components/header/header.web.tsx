import { forwardRef, type ComponentRef } from 'react';

import type { HeaderProps } from './header.types.js';
import * as W from '../../primitives/web/components/header/index.js';

export type * from './header.types.js';

export type HeaderRootRef = ComponentRef<typeof W.Header>;
const HeaderRoot = forwardRef<HeaderRootRef, HeaderProps>(function HeaderRoot(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Header;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export const Header = Object.assign(HeaderRoot, { Root: HeaderRoot });
