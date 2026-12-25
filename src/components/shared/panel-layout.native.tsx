import { createContext, forwardRef, useContext, type ReactNode } from 'react';
import { View } from 'react-native';

import { nativeViewPart } from './native-parts.js';
import type { PressableOptions, TextOptions, ViewOptions } from './platform-options.js';
import { withPressHandler, type PressableElement } from './press-handler.js';
import { CloseButton } from '../../primitives/native/components/close-button/index.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';

export interface PanelPartProps<T> {
  children?: ReactNode;
  className?: string;
  nativeProps?: T;
}

interface PanelClasses {
  header: string;
  title: string;
  footer: string;
  closeTrigger: string;
}

export const PanelCloseContext = createContext<(() => void) | null>(null);
/** Status bar height a surface extends under, which its close button has to clear. */
export const CloseInsetContext = createContext(0);

function useClosePanel(name: string) {
  const close = useContext(PanelCloseContext);
  if (!close) throw new Error(`${name} must be used within its panel`);
  return close;
}

/** Parts whose native output is the same for drawers and sheets apart from spacing. */
export function createPanelParts(name: string, classes: PanelClasses) {
  const Header = nativeViewPart<PanelPartProps<ViewOptions>>(`${name}.Header`, classes.header);
  const Footer = nativeViewPart<PanelPartProps<ViewOptions>>(`${name}.Footer`, classes.footer);

  const Title = forwardRef<
    React.ComponentRef<typeof HeroText>,
    PanelPartProps<TextOptions<'nativeID'>>
  >(function PanelTitle({ children, className, nativeProps }, ref) {
    return (
      <HeroText
        {...nativeProps}
        ref={ref}
        accessibilityRole="header"
        className={cn('text-start text-foreground', classes.title, className)}>
        {children}
      </HeroText>
    );
  });
  Title.displayName = `${name}.Title`;

  const Description = forwardRef<
    React.ComponentRef<typeof HeroText>,
    PanelPartProps<TextOptions<'nativeID'>>
  >(function PanelDescription({ children, className, nativeProps }, ref) {
    return (
      <HeroText
        {...nativeProps}
        ref={ref}
        className={cn('text-start text-sm text-muted', className)}>
        {children}
      </HeroText>
    );
  });
  Description.displayName = `${name}.Description`;

  function Close({ children }: { children: PressableElement }) {
    return withPressHandler(children, useClosePanel(`${name}.Close`));
  }
  Close.displayName = `${name}.Close`;

  const CloseTrigger = forwardRef<RNViewRef, PanelPartProps<PressableOptions>>(
    function PanelCloseTrigger({ children, className, nativeProps }, ref) {
      const close = useClosePanel(`${name}.CloseTrigger`);
      const marginTop = useContext(CloseInsetContext);
      return (
        <View className={cn('absolute z-10', classes.closeTrigger)} style={{ marginTop }}>
          <CloseButton {...nativeProps} ref={ref} className={className} onPress={close}>
            {children}
          </CloseButton>
        </View>
      );
    }
  );
  CloseTrigger.displayName = `${name}.CloseTrigger`;

  return { Header, Footer, Title, Description, Close, CloseTrigger };
}
