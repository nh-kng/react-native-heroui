import { Children, createContext, forwardRef, isValidElement, useContext } from 'react';
import { View } from 'react-native';

import type { ButtonGroupProps, ButtonGroupSeparatorProps } from './button-group.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import type { ViewRef as RNViewRef } from '../../primitives/native/helpers/internal/types/index.js';
import {
  ButtonGroupItemContext,
  ButtonGroupSeparatorVariantContext,
} from '../shared/button-group-context.js';
import { GroupSeparator } from '../shared/group-separator.native.js';
import { segmentAt, type Orientation } from '../shared/segment.js';
import { ToolbarOrientationContext } from '../shared/toolbar-context.js';

export type * from './button-group.types.js';
export type ButtonGroupRootRef = RNViewRef;

const OrientationContext = createContext<Orientation>('horizontal');

const separatorColors: Record<NonNullable<ButtonGroupProps['variant']>, string> = {
  primary: 'bg-accent-foreground',
  secondary: 'bg-accent-soft-foreground',
  tertiary: 'bg-default-foreground',
  outline: 'bg-default-foreground',
  ghost: 'bg-default-foreground',
  danger: 'bg-danger-foreground',
  'danger-soft': 'bg-danger-soft-foreground',
};

const ButtonGroupRoot = forwardRef<ButtonGroupRootRef, ButtonGroupProps>(function ButtonGroup(
  {
    children,
    className,
    orientation,
    size,
    variant,
    isDisabled,
    fullWidth,
    accessibilityLabel,
    nativeProps,
  },
  ref
) {
  const toolbar = useContext(ToolbarOrientationContext);
  const direction = orientation ?? toolbar ?? 'horizontal';
  const items = Children.toArray(children).filter(isValidElement);
  return (
    <OrientationContext value={direction}>
      <View
        {...nativeProps}
        ref={ref}
        role="group"
        accessibilityLabel={accessibilityLabel}
        className={cn(
          'items-center justify-center',
          toolbar === 'horizontal' ? 'self-center' : 'self-start',
          direction === 'horizontal' ? 'flex-row' : 'flex-col items-stretch',
          fullWidth && 'w-full self-auto',
          className
        )}>
        {items.map((item, index) => (
          <ButtonGroupItemContext
            key={item.key}
            value={{
              size,
              variant,
              isDisabled,
              fullWidth,
              segment: segmentAt(index, items.length, direction),
            }}>
            {item}
          </ButtonGroupItemContext>
        ))}
      </View>
    </OrientationContext>
  );
});

function ButtonGroupSeparator({ className, nativeProps }: ButtonGroupSeparatorProps) {
  const orientation = useContext(OrientationContext);
  const variant = useContext(ButtonGroupSeparatorVariantContext);
  return (
    <GroupSeparator
      orientation={orientation}
      className={cn(variant && separatorColors[variant], className)}
      nativeProps={nativeProps}
    />
  );
}

export const ButtonGroup = Object.assign(ButtonGroupRoot, {
  Root: ButtonGroupRoot,
  Separator: ButtonGroupSeparator,
});
