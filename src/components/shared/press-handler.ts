import { cloneElement, type ReactElement } from 'react';

/** An element whose press callback the adapter may extend, such as Button or CloseButton. */
export type PressableElement = ReactElement<{ onPress?: (event: never) => void }>;

/** Runs the child's own press handler first, then the adapter action. */
export function withPressHandler(child: PressableElement, action: () => void) {
  const { onPress } = child.props;
  return cloneElement(child, {
    onPress: (event: never) => {
      onPress?.(event);
      action();
    },
  });
}
