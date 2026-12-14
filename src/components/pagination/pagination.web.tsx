import { forwardRef, type ComponentRef } from 'react';

import type {
  PaginationProps,
  PaginationSummaryProps,
  PaginationContentProps,
  PaginationItemProps,
  PaginationLinkProps,
  PaginationPreviousProps,
  PaginationPreviousIconProps,
  PaginationNextProps,
  PaginationNextIconProps,
  PaginationEllipsisProps,
} from './pagination.types.js';
import * as W from '../../primitives/web/components/pagination/index.js';

export type * from './pagination.types.js';

export type PaginationRootRef = ComponentRef<typeof W.Pagination<'nav'>>;
const PaginationRoot = forwardRef<PaginationRootRef, PaginationProps>(function PaginationRoot(
  {
    children,
    className,
    size,
    accessibilityLabel = 'pagination',
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  const Target = W.Pagination<'nav'>;
  return (
    <Target
      {...webProps}
      ref={ref}
      className={className}
      size={size}
      aria-label={accessibilityLabel}>
      {children}
    </Target>
  );
});

export type PaginationSummaryRef = ComponentRef<typeof W.Pagination.Summary<'div'>>;
const PaginationSummary = forwardRef<PaginationSummaryRef, PaginationSummaryProps>(
  function PaginationSummary({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const Target = W.Pagination.Summary<'div'>;
    return (
      <Target {...webProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export type PaginationContentRef = ComponentRef<typeof W.Pagination.Content<'ul'>>;
const PaginationContent = forwardRef<PaginationContentRef, PaginationContentProps>(
  function PaginationContent({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const Target = W.Pagination.Content<'ul'>;
    return (
      <Target {...webProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export type PaginationItemRef = ComponentRef<typeof W.Pagination.Item<'li'>>;
const PaginationItem = forwardRef<PaginationItemRef, PaginationItemProps>(function PaginationItem(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Pagination.Item<'li'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type PaginationLinkRef = ComponentRef<typeof W.Pagination.Link>;
const PaginationLink = forwardRef<PaginationLinkRef, PaginationLinkProps>(function PaginationLink(
  {
    children,
    className,
    isActive,
    isDisabled,
    onPress,
    accessibilityLabel,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  const Target = W.Pagination.Link;
  return (
    <Target
      {...webProps}
      ref={ref}
      className={className}
      isActive={isActive}
      isDisabled={isDisabled}
      onPress={onPress && (() => onPress())}
      aria-label={accessibilityLabel}>
      {children}
    </Target>
  );
});

export type PaginationPreviousRef = ComponentRef<typeof W.Pagination.Previous>;
const PaginationPrevious = forwardRef<PaginationPreviousRef, PaginationPreviousProps>(
  function PaginationPrevious(
    {
      children,
      className,
      isDisabled,
      onPress,
      accessibilityLabel,
      webProps,
      nativeProps: _nativeProps,
    },
    ref
  ) {
    const Target = W.Pagination.Previous;
    return (
      <Target
        {...webProps}
        ref={ref}
        className={className}
        isDisabled={isDisabled}
        onPress={onPress && (() => onPress())}
        aria-label={accessibilityLabel}>
        {children}
      </Target>
    );
  }
);

export type PaginationPreviousIconRef = ComponentRef<typeof W.Pagination.PreviousIcon<'span'>>;
const PaginationPreviousIcon = forwardRef<PaginationPreviousIconRef, PaginationPreviousIconProps>(
  function PaginationPreviousIcon(
    { children, className, webProps, nativeProps: _nativeProps },
    ref
  ) {
    const Target = W.Pagination.PreviousIcon<'span'>;
    return (
      <Target {...webProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export type PaginationNextRef = ComponentRef<typeof W.Pagination.Next>;
const PaginationNext = forwardRef<PaginationNextRef, PaginationNextProps>(function PaginationNext(
  {
    children,
    className,
    isDisabled,
    onPress,
    accessibilityLabel,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  const Target = W.Pagination.Next;
  return (
    <Target
      {...webProps}
      ref={ref}
      className={className}
      isDisabled={isDisabled}
      onPress={onPress && (() => onPress())}
      aria-label={accessibilityLabel}>
      {children}
    </Target>
  );
});

export type PaginationNextIconRef = ComponentRef<typeof W.Pagination.NextIcon<'span'>>;
const PaginationNextIcon = forwardRef<PaginationNextIconRef, PaginationNextIconProps>(
  function PaginationNextIcon({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const Target = W.Pagination.NextIcon<'span'>;
    return (
      <Target {...webProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export type PaginationEllipsisRef = ComponentRef<typeof W.Pagination.Ellipsis<'span'>>;
const PaginationEllipsis = forwardRef<PaginationEllipsisRef, PaginationEllipsisProps>(
  function PaginationEllipsis({ className, webProps, nativeProps: _nativeProps }, ref) {
    const Target = W.Pagination.Ellipsis<'span'>;
    return <Target {...webProps} ref={ref} className={className} />;
  }
);

export const Pagination = Object.assign(PaginationRoot, {
  Root: PaginationRoot,
  Summary: PaginationSummary,
  Content: PaginationContent,
  Item: PaginationItem,
  Link: PaginationLink,
  Previous: PaginationPrevious,
  PreviousIcon: PaginationPreviousIcon,
  Next: PaginationNext,
  NextIcon: PaginationNextIcon,
  Ellipsis: PaginationEllipsis,
});
