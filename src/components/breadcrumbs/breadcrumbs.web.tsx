import { forwardRef, type ComponentRef } from 'react';
import { RouterProvider } from 'react-aria-components';

import type { BreadcrumbsItemProps, BreadcrumbsProps } from './breadcrumbs.types.js';
import * as W from '../../primitives/web/components/breadcrumbs/index.js';

export type * from './breadcrumbs.types.js';

export type BreadcrumbsRootRef = ComponentRef<typeof W.Breadcrumbs>;
const BreadcrumbsRoot = forwardRef<BreadcrumbsRootRef, BreadcrumbsProps>(function Breadcrumbs(
  {
    children,
    className,
    separator,
    isDisabled,
    accessibilityLabel,
    onNavigate,
    onNavigationError: _onNavigationError,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  const breadcrumbs = (
    <W.Breadcrumbs
      {...webProps}
      ref={ref}
      className={className}
      separator={separator}
      isDisabled={isDisabled}
      aria-label={accessibilityLabel}>
      {children}
    </W.Breadcrumbs>
  );
  return onNavigate ? (
    <RouterProvider navigate={(path) => onNavigate(path)}>{breadcrumbs}</RouterProvider>
  ) : (
    breadcrumbs
  );
});

function BreadcrumbsItem({
  children,
  className,
  href,
  isDisabled,
  webProps,
  nativeProps: _nativeProps,
}: BreadcrumbsItemProps) {
  return (
    <W.Breadcrumbs.Item {...webProps} className={className} href={href} isDisabled={isDisabled}>
      {children}
    </W.Breadcrumbs.Item>
  );
}

export const Breadcrumbs = Object.assign(BreadcrumbsRoot, {
  Root: BreadcrumbsRoot,
  Item: BreadcrumbsItem,
});
