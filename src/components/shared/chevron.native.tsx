import { useEffect } from 'react';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Path, Svg } from 'react-native-svg';

import { EASE_OUT, useNativeMotion } from './use-native-motion.js';

/** Dropdown chevron that turns over while its popover is open. */
export function Chevron({
  isOpen,
  color,
  size = 16,
}: {
  isOpen: boolean;
  color: string;
  size?: number;
}) {
  const hasMotion = useNativeMotion();
  const turn = useSharedValue(isOpen ? 180 : 0);
  useEffect(() => {
    const target = isOpen ? 180 : 0;
    turn.set(hasMotion ? withTiming(target, { duration: 150, easing: EASE_OUT }) : target);
  }, [hasMotion, isOpen, turn]);
  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.get()}deg` }] }));
  return (
    <Animated.View style={style}>
      <Svg width={size} height={size} viewBox="0 0 16 16" fill="none">
        <Path
          d="M2.97 5.47a.75.75 0 0 1 1.06 0L8 9.44l3.97-3.97a.75.75 0 1 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 0 1 0-1.06"
          fill={color}
          fillRule="evenodd"
          clipRule="evenodd"
        />
      </Svg>
    </Animated.View>
  );
}
