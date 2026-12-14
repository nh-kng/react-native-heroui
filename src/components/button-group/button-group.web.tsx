import { Children, forwardRef, isValidElement, type ComponentRef } from 'react';

import type { ButtonGroupProps, ButtonGroupSeparatorProps } from './button-group.types.js';
import * as W from '../../primitives/web/components/button-group/index.js';
import { ButtonGroupItemContext } from '../shared/button-group-context.js';
import { segmentAt } from '../shared/segment.js';

export type * from './button-group.types.js';

export type ButtonGroupRootRef = ComponentRef<typeof W.ButtonGroup>;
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
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  const items = Children.toArray(children).filter(isValidElement);
  return (
    <W.ButtonGroup
      {...webProps}
      ref={ref}
      className={className}
      orientation={orientation}
      isDisabled={isDisabled}
      fullWidth={fullWidth}
      aria-label={accessibilityLabel}>
      {items.map((item, index) => (
        <ButtonGroupItemContext
          key={item.key}
          value={{
            size,
            variant,
            isDisabled,
            fullWidth,
            segment: segmentAt(index, items.length, orientation ?? 'horizontal'),
          }}>
          {item}
        </ButtonGroupItemContext>
      ))}
    </W.ButtonGroup>
  );
});

function ButtonGroupSeparator({
  className,
  webProps,
  nativeProps: _nativeProps,
}: ButtonGroupSeparatorProps) {
  return <W.ButtonGroup.Separator {...webProps} className={className} />;
}

export const ButtonGroup = Object.assign(ButtonGroupRoot, {
  Root: ButtonGroupRoot,
  Separator: ButtonGroupSeparator,
});
