import {
  Children,
  Fragment,
  useContext,
  type ComponentType,
  type ReactNode,
} from 'react';
import { Linking, View, type GestureResponderEvent } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { navigateLink } from './link-navigation.js';
import type { LinkBaseProps, LinkIconProps, LinkLabelProps } from './link.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { useIconColor } from '../shared/icon-color.native.js';
import { NavigationContext } from '../shared/navigation-context.js';

/** Props a router link such as Expo Router's `<Link asChild>` clones onto its child on native. */
export interface RouterSlotProps {
  onPress?: (event: GestureResponderEvent) => void;
}

function reportNavigationError(error: unknown) {
  if (__DEV__) console.warn('Link could not open its href.', error);
}

export function useLinkPress({
  href,
  isDisabled,
  onNavigate,
  onNavigationError,
  onPress,
}: LinkBaseProps & RouterSlotProps) {
  const navigate = useContext(NavigationContext);
  return (event: GestureResponderEvent) => {
    if (isDisabled) return;
    // The public props have no onPress, so its presence means a parent router link navigates.
    if (onPress) {
      onPress(event);
      return;
    }
    if (href === undefined) {
      if (__DEV__) console.warn('Link has no href and no parent router link.');
      return;
    }
    void navigateLink(
      href,
      { onNavigate, onNavigationError, navigate },
      (url) => Linking.openURL(url),
      reportNavigationError
    );
  };
}

/** Wraps bare text in the label part, because native text cannot sit directly in a pressable. */
export function renderLinkContent(children: ReactNode, Label: ComponentType<LinkLabelProps>) {
  const content: ReactNode[] = [];
  let text = '';
  const flush = () => {
    if (text.trim()) content.push(<Label key={`label-${content.length}`}>{text.trim()}</Label>);
    text = '';
  };
  for (const child of Children.toArray(children)) {
    if (typeof child === 'string' || typeof child === 'number') text += child;
    else {
      flush();
      content.push(<Fragment key={`part-${content.length}`}>{child}</Fragment>);
    }
  }
  flush();
  return content;
}

export function LinkIconBase({ children, className, nativeProps }: LinkIconProps) {
  const color = useIconColor();
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      pointerEvents="none"
      {...nativeProps}
      className={cn('shrink-0 items-center justify-center', !children && 'opacity-60', className)}>
      {children ?? (
        <Svg width={9} height={9} viewBox="0 0 7 7" fill="none">
          <Path
            d="M1.20592 6.84333L0.379822 6.01723L4.52594 1.8672H1.37819L1.38601 0.731812H6.48742V5.83714H5.34421L5.35203 2.6933L1.20592 6.84333Z"
            fill={color}
          />
        </Svg>
      )}
    </View>
  );
}
