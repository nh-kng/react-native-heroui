import { createContext, forwardRef, useContext, type ReactNode } from 'react';
import { I18nManager, Pressable, useWindowDimensions, View } from 'react-native';

import type {
  PaginationContentProps,
  PaginationEllipsisProps,
  PaginationItemProps,
  PaginationLinkProps,
  PaginationNextIconProps,
  PaginationNextProps,
  PaginationPreviousIconProps,
  PaginationPreviousProps,
  PaginationProps,
  PaginationSummaryProps,
} from './pagination.types.js';
import { useThemeColor } from '../../primitives/native/helpers/external/hooks/use-theme-color.js';
import { cn, tv } from '../../primitives/native/helpers/external/utils/cn.js';
import { ChevronRightIcon } from '../../primitives/native/helpers/internal/components/chevron-right-icon.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import type { TextRef as RNTextRef, ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { nativeViewPart, wrapNativeText } from '../shared/native-parts.js';

export type * from './pagination.types.js';
export type PaginationRootRef = RNViewRef;
export type PaginationSummaryRef = RNViewRef;
export type PaginationContentRef = RNViewRef;
export type PaginationItemRef = RNViewRef;
export type PaginationLinkRef = RNViewRef;
export type PaginationPreviousRef = RNViewRef;
export type PaginationPreviousIconRef = RNViewRef;
export type PaginationNextRef = RNViewRef;
export type PaginationNextIconRef = RNViewRef;
export type PaginationEllipsisRef = RNTextRef;

type Size = NonNullable<PaginationProps['size']>;
const SizeContext = createContext<Size>('md');

const link = tv({
  slots: {
    root: 'flex-row items-center justify-center rounded-3xl bg-transparent active:bg-default-hover',
    label: 'font-medium text-default-foreground',
    ellipsis: 'text-center text-muted',
  },
  variants: {
    size: {
      sm: { root: 'size-8 active:scale-[0.98]', label: 'text-xs', ellipsis: 'w-8 text-xs' },
      md: { root: 'size-9 active:scale-[0.97]', label: 'text-sm', ellipsis: 'w-9 text-sm' },
      lg: { root: 'size-10 active:scale-[0.96]', label: 'text-base', ellipsis: 'w-10 text-base' },
    },
    isActive: { true: { root: 'bg-default' } },
    isNav: { true: { root: 'w-auto gap-1.5 px-2.5' } },
    isDisabled: { true: { root: 'opacity-disabled' } },
  },
  compoundVariants: [
    { isNav: true, size: 'sm', class: { root: 'px-2' } },
    { isNav: true, size: 'lg', class: { root: 'px-3' } },
  ],
});

const PaginationRoot = forwardRef<PaginationRootRef, PaginationProps>(function Pagination(
  { children, className, size = 'md', accessibilityLabel = 'pagination', nativeProps },
  ref
) {
  const isWide = useWindowDimensions().width >= 640;
  return (
    <SizeContext value={size}>
      <View
        {...nativeProps}
        ref={ref}
        role="navigation"
        accessibilityLabel={accessibilityLabel}
        className={cn(
          'w-full justify-between gap-4',
          isWide ? 'flex-row items-center' : 'flex-col items-start',
          className
        )}>
        {children}
      </View>
    </SizeContext>
  );
});

const SUMMARY_TEXT = { sm: 'text-xs', md: 'text-sm', lg: 'text-base' } as const;

const PaginationSummary = forwardRef<PaginationSummaryRef, PaginationSummaryProps>(
  function PaginationSummary({ children, className, nativeProps }, ref) {
    const size = useContext(SizeContext);
    return (
      <View {...nativeProps} ref={ref} className={cn('flex-row items-center gap-2', className)}>
        {wrapNativeText(children, cn('text-muted', SUMMARY_TEXT[size]))}
      </View>
    );
  }
);

const PaginationContent = nativeViewPart<PaginationContentProps>(
  'Pagination.Content',
  'flex-row flex-wrap items-center gap-1'
);
const PaginationItem = nativeViewPart<PaginationItemProps>('Pagination.Item', 'flex-row');

const PageButton = forwardRef<RNViewRef, PaginationLinkProps & { isNav?: boolean }>(function PageButton(
  {
    children,
    className,
    isActive = false,
    isDisabled = false,
    isNav = false,
    onPress,
    accessibilityLabel,
    nativeProps,
  },
  ref
) {
  const size = useContext(SizeContext);
  const { root, label } = link({ size, isActive, isDisabled, isNav });
  const content = Array.isArray(children) ? children : [children];
  return (
    <Pressable
      hitSlop={4}
      {...nativeProps}
      ref={ref}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected: isActive, disabled: isDisabled }}
      disabled={isDisabled}
      onPress={() => onPress?.()}
      className={root({ className })}>
      {content.map((child: ReactNode, index) =>
        typeof child === 'string' || typeof child === 'number' ? (
          <HeroText key={index} className={label()}>
            {child}
          </HeroText>
        ) : (
          child
        )
      )}
    </Pressable>
  );
});

const PaginationLink = forwardRef<PaginationLinkRef, PaginationLinkProps>(
  function PaginationLink(props, ref) {
    return <PageButton {...props} ref={ref} />;
  }
);
const PaginationPrevious = forwardRef<PaginationPreviousRef, PaginationPreviousProps>(
  function PaginationPrevious({ webProps: _webProps, ...props }, ref) {
    return <PageButton {...props} ref={ref} isNav />;
  }
);
const PaginationNext = forwardRef<PaginationNextRef, PaginationNextProps>(function PaginationNext(
  { webProps: _webProps, ...props },
  ref
) {
  return <PageButton {...props} ref={ref} isNav />;
});

function navIcon(direction: 'previous' | 'next') {
  return forwardRef<RNViewRef, PaginationPreviousIconProps & PaginationNextIconProps>(
    function PaginationNavIcon({ children, className, nativeProps }, ref) {
      const color = useThemeColor('default-foreground');
      const pointsLeft = (direction === 'previous') !== I18nManager.isRTL;
      return (
        <View
          {...nativeProps}
          ref={ref}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          className={className}>
          {children ?? (
            <View style={pointsLeft ? { transform: [{ rotate: '180deg' }] } : undefined}>
              <ChevronRightIcon size={16} color={color} />
            </View>
          )}
        </View>
      );
    }
  );
}
const PaginationPreviousIcon = navIcon('previous');
const PaginationNextIcon = navIcon('next');

const PaginationEllipsis = forwardRef<PaginationEllipsisRef, PaginationEllipsisProps>(
  function PaginationEllipsis({ className, nativeProps }, ref) {
    const { ellipsis } = link({ size: useContext(SizeContext) });
    return (
      <HeroText
        {...nativeProps}
        ref={ref}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        className={ellipsis({ className })}>
        …
      </HeroText>
    );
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
