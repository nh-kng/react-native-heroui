import { forwardRef, type ComponentRef } from 'react';

import type { ColorAreaProps, ColorAreaThumbProps } from './color-area.types.js';
import * as W from '../../primitives/web/components/color-area/index.js';
import { ariaColorProps } from '../shared/color-web.js';

export type * from './color-area.types.js';

export type ColorAreaRootRef = ComponentRef<typeof W.ColorArea>;
const ColorAreaRoot = forwardRef<ColorAreaRootRef, ColorAreaProps>(function ColorArea(
  {
    children = <ColorAreaThumb />,
    className,
    value,
    defaultValue,
    onValueChange,
    onChangeEnd,
    colorSpace = 'hsb',
    xChannel = 'saturation',
    yChannel = 'brightness',
    isDisabled,
    showDots,
    accessibilityLabel,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  return (
    <W.ColorArea
      {...webProps}
      {...ariaColorProps({ value, defaultValue, onValueChange, onChangeEnd })}
      ref={ref}
      className={className}
      colorSpace={colorSpace}
      xChannel={xChannel}
      yChannel={yChannel}
      isDisabled={isDisabled}
      showDots={showDots}
      aria-label={accessibilityLabel}>
      {children}
    </W.ColorArea>
  );
});

export type ColorAreaThumbRef = ComponentRef<typeof W.ColorArea.Thumb>;
const ColorAreaThumb = forwardRef<ColorAreaThumbRef, ColorAreaThumbProps>(function ColorAreaThumb(
  { className, webProps, nativeProps: _nativeProps },
  ref
) {
  return <W.ColorArea.Thumb {...webProps} ref={ref} className={className} />;
});

export const ColorArea = Object.assign(ColorAreaRoot, {
  Root: ColorAreaRoot,
  Thumb: ColorAreaThumb,
});
