import { forwardRef, type ComponentRef } from 'react';

import type {
  ColorSliderOutputProps,
  ColorSliderProps,
  ColorSliderThumbProps,
  ColorSliderTrackProps,
} from './color-slider.types.js';
import * as W from '../../primitives/web/components/color-slider/index.js';
import type { ColorSliderChannelProps } from '../../primitives/web/components/color-slider/index.js';
import { ariaColorProps } from '../shared/color-web.js';
import { channelSpace } from '../shared/color.js';

export type * from './color-slider.types.js';

export type ColorSliderRootRef = ComponentRef<typeof W.ColorSlider>;
const ColorSliderRoot = forwardRef<ColorSliderRootRef, ColorSliderProps>(function ColorSlider(
  {
    children = <ColorSliderTrack />,
    className,
    channel,
    colorSpace,
    value,
    defaultValue,
    onValueChange,
    onChangeEnd,
    orientation,
    isDisabled,
    accessibilityLabel,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  // Every channel is paired with a space that contains it, which the prop union cannot express.
  const channelProps = {
    channel,
    colorSpace: channelSpace(channel, colorSpace),
  } as ColorSliderChannelProps;
  return (
    <W.ColorSlider
      {...webProps}
      {...ariaColorProps({ value, defaultValue, onValueChange, onChangeEnd })}
      {...channelProps}
      ref={ref}
      className={className}
      orientation={orientation}
      isDisabled={isDisabled}
      aria-label={accessibilityLabel}>
      {children}
    </W.ColorSlider>
  );
});

export type ColorSliderOutputRef = ComponentRef<typeof W.ColorSlider.Output>;
const ColorSliderOutput = forwardRef<ColorSliderOutputRef, ColorSliderOutputProps>(
  function ColorSliderOutput({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    return (
      <W.ColorSlider.Output {...webProps} ref={ref} className={className}>
        {children}
      </W.ColorSlider.Output>
    );
  }
);

export type ColorSliderTrackRef = ComponentRef<typeof W.ColorSlider.Track>;
const ColorSliderTrack = forwardRef<ColorSliderTrackRef, ColorSliderTrackProps>(
  function ColorSliderTrack(
    { children = <ColorSliderThumb />, className, webProps, nativeProps: _nativeProps },
    ref
  ) {
    return (
      <W.ColorSlider.Track {...webProps} ref={ref} className={className}>
        {children}
      </W.ColorSlider.Track>
    );
  }
);

export type ColorSliderThumbRef = ComponentRef<typeof W.ColorSlider.Thumb>;
const ColorSliderThumb = forwardRef<ColorSliderThumbRef, ColorSliderThumbProps>(
  function ColorSliderThumb({ className, webProps, nativeProps: _nativeProps }, ref) {
    return <W.ColorSlider.Thumb {...webProps} ref={ref} className={className} />;
  }
);

export const ColorSlider = Object.assign(ColorSliderRoot, {
  Root: ColorSliderRoot,
  Output: ColorSliderOutput,
  Track: ColorSliderTrack,
  Thumb: ColorSliderThumb,
});
