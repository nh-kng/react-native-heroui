import type { PressableProps, TextProps, ViewProps } from 'react-native';

type AdapterOwned =
  | 'children'
  | 'className'
  | 'ref'
  | 'asChild'
  | 'render'
  | 'dangerouslySetInnerHTML'
  | 'aria-disabled'
  | 'aria-checked'
  | 'aria-selected'
  | 'aria-invalid'
  | 'aria-expanded'
  | 'accessibilityState';

/** Platform escape hatch with every adapter-owned prop removed, distributed over prop unions. */
export type PlatformOptions<T, K extends PropertyKey = never> = T extends unknown
  ? Omit<T, AdapterOwned | K>
  : never;

export type ViewOptions<K extends PropertyKey = never> = PlatformOptions<ViewProps, K>;
export type TextOptions<K extends PropertyKey = never> = PlatformOptions<TextProps, K>;
export type PressableOptions<K extends PropertyKey = never> = PlatformOptions<
  PressableProps,
  K | 'disabled' | 'onPress'
>;
