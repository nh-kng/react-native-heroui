import { useState } from 'react';
import { I18nManager, type LayoutChangeEvent } from 'react-native';
import { Gesture } from 'react-native-gesture-handler';

interface TrackGestureOptions {
  isDisabled: boolean;
  /** Space at each end of the track where the value no longer changes. */
  inset?: number;
  axis: 'x' | 'y' | 'both';
  /** Positions from 0 to 1, measured from the start edge and from the bottom. */
  onMove: (x: number, y: number) => void;
  onEnd: () => void;
}

/** Press-and-drag over a track. A single-axis track leaves scrolling to the other axis. */
export function useTrackGesture({
  isDisabled,
  inset = 0,
  axis,
  onMove,
  onEnd,
}: TrackGestureOptions) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [isDragging, setDragging] = useState(false);
  const share = (position: number, length: number) =>
    Math.min(1, Math.max(0, (position - inset) / Math.max(1, length - inset * 2)));
  const move = ({ x, y }: { x: number; y: number }) => {
    const left = share(x, size.width);
    onMove(I18nManager.isRTL ? 1 - left : left, 1 - share(y, size.height));
  };
  const base = Gesture.Pan().enabled(!isDisabled).runOnJS(true);
  const directed =
    axis === 'both'
      ? base.minDistance(0)
      : axis === 'x'
        ? base.activeOffsetX([-4, 4]).failOffsetY([-12, 12])
        : base.activeOffsetY([-4, 4]).failOffsetX([-12, 12]);
  const pan = directed
    .onStart((event) => {
      setDragging(true);
      move(event);
    })
    .onUpdate(move)
    .onEnd(onEnd)
    .onFinalize(() => setDragging(false));
  const tap = Gesture.Tap()
    .enabled(!isDisabled)
    .runOnJS(true)
    .onEnd((event) => {
      move(event);
      onEnd();
    });
  return {
    gesture: Gesture.Exclusive(pan, tap),
    isDragging,
    size,
    onLayout: ({ nativeEvent: { layout } }: LayoutChangeEvent) =>
      setSize({ width: layout.width, height: layout.height }),
  };
}
