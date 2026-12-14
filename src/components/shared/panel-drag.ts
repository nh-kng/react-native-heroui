import type { PanelPlacement } from './panel-types.js';

const DISMISS_FRACTION = 0.3;
// 0.5px per millisecond on web; Gesture Handler reports pixels per second.
const DISMISS_VELOCITY = 500;

/** Axis and sign of the movement that pushes a panel off its edge. */
export function panelDirection(placement: PanelPlacement, isRTL: boolean) {
  const isVertical = placement === 'top' || placement === 'bottom';
  // React Native mirrors left and right, so the panel sits on the opposite physical edge in RTL.
  const isPositive = isVertical ? placement === 'bottom' : (placement === 'right') !== isRTL;
  return { isVertical, sign: isPositive ? 1 : -1 } as const;
}

export function shouldDismissPanel(offset: number, velocity: number, size: number) {
  'worklet';
  return offset > 0 && (offset > size * DISMISS_FRACTION || velocity > DISMISS_VELOCITY);
}
