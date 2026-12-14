import { Easing, useReducedMotion } from 'react-native-reanimated';

import { useCombinedAnimationDisabledState } from '../../primitives/native/helpers/internal/hooks/index.js';

/** Web `--ease-out`; keep native transitions on the same curve. */
export const EASE_OUT = Easing.bezier(0, 0, 0.2, 1);

/** False when the system or a HeroUI animation setting asks for no motion. */
export function useNativeMotion(): boolean {
  const reduced = useReducedMotion();
  const disabled = useCombinedAnimationDisabledState(undefined);
  return !reduced && !disabled;
}
