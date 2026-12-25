import {
  Children,
  createContext,
  forwardRef,
  isValidElement,
  useContext,
  type ReactNode,
} from 'react';
import { I18nManager, Linking, Pressable, View } from 'react-native';

import type { BreadcrumbsItemProps, BreadcrumbsProps } from './breadcrumbs.types.js';
import { useThemeColor } from '../../primitives/native/helpers/external/hooks/use-theme-color.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { ChevronRightIcon } from '../../primitives/native/helpers/internal/components/chevron-right-icon.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import { navigateLink } from '../link/link-navigation.js';
import { NavigationContext } from '../shared/navigation-context.js';

export type * from './breadcrumbs.types.js';
export type BreadcrumbsRootRef = RNViewRef;

interface ItemContext {
  isCurrent: boolean;
  isDisabled: boolean;
  separator: ReactNode;
  navigate: (href: string) => void;
}
const Context = createContext<ItemContext | null>(null);

function DefaultSeparator() {
  const color = useThemeColor('muted');
  return (
    <View
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
      style={I18nManager.isRTL ? { transform: [{ rotate: '180deg' }] } : undefined}>
      <ChevronRightIcon size={12} color={color} />
    </View>
  );
}

const BreadcrumbsRoot = forwardRef<BreadcrumbsRootRef, BreadcrumbsProps>(function Breadcrumbs(
  {
    children,
    className,
    separator,
    isDisabled = false,
    accessibilityLabel,
    onNavigate,
    onNavigationError,
    nativeProps,
  },
  ref
) {
  const items = Children.toArray(children).filter(isValidElement);
  const appNavigate = useContext(NavigationContext);
  const navigate = (href: string) => {
    void navigateLink(
      href,
      { onNavigate, onNavigationError, navigate: appNavigate },
      (url) => Linking.openURL(url),
      (error) => {
        if (__DEV__) console.warn('Breadcrumbs could not open its href.', error);
      }
    );
  };
  return (
    <View
      {...nativeProps}
      ref={ref}
      role="navigation"
      accessibilityLabel={accessibilityLabel}
      className={cn('flex-row flex-wrap items-center gap-1.5', className)}>
      {items.map((item, index) => (
        <Context
          key={item.key}
          value={{
            isCurrent: index === items.length - 1,
            isDisabled,
            separator: separator ?? <DefaultSeparator />,
            navigate,
          }}>
          {item}
        </Context>
      ))}
    </View>
  );
});

function BreadcrumbsItem({
  children,
  className,
  href,
  isDisabled: isItemDisabled = false,
  nativeProps,
}: BreadcrumbsItemProps) {
  const context = useContext(Context);
  if (!context) throw new Error('Breadcrumbs.Item must be used within Breadcrumbs');
  const { isCurrent, navigate, separator } = context;
  const isDisabled = context.isDisabled || isItemDisabled;
  const isInert = isCurrent || isDisabled || href === undefined;
  return (
    <View className={cn('shrink-0 flex-row items-center gap-1', className)}>
      <Pressable
        hitSlop={8}
        {...nativeProps}
        accessibilityRole={isCurrent ? 'text' : 'link'}
        accessibilityState={{ disabled: isDisabled, selected: isCurrent }}
        disabled={isInert}
        onPress={() => {
          if (href !== undefined) navigate(href);
        }}>
        {({ pressed }) => (
          <HeroText
            className={cn(
              'text-sm leading-5 font-medium text-muted',
              isCurrent && 'text-foreground',
              pressed && 'underline',
              isDisabled && 'opacity-disabled'
            )}>
            {children}
          </HeroText>
        )}
      </Pressable>
      {!isCurrent &&
        (typeof separator === 'string' ? (
          <HeroText className="text-sm text-muted">{separator}</HeroText>
        ) : (
          separator
        ))}
    </View>
  );
}

export const Breadcrumbs = Object.assign(BreadcrumbsRoot, {
  Root: BreadcrumbsRoot,
  Item: BreadcrumbsItem,
});
