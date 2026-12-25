import type { ComponentType } from 'react';

import type { IconName } from './gravity-icons.js';

export type { IconName } from './gravity-icons.js';

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** Props every icon accepts, whichever pack draws it. */
export interface IconBaseProps {
  /**
   * A step (12, 14, 16, 20, or 24 pixels) or an exact pixel size.
   * Defaults to 16, except where a web component such as Button sizes its own icons.
   */
  size?: IconSize | number;
  /** Exact color. Prefer a text color class such as `text-danger` in `className`. */
  color?: string;
  /** Layout classes and a text color class. Without a color class the icon follows its parent. */
  className?: string;
  /** Names a meaningful icon. Without it the icon is hidden from assistive technology. */
  accessibilityLabel?: string;
}

export interface IconProps extends IconBaseProps {
  /** Icon from the default Gravity UI pack. */
  name: IconName;
}

type OwnedIconProps = keyof IconBaseProps | 'children' | 'ref' | 'style';
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

/** Shared icon props plus the props of the wrapped icon, such as `name`. */
export type CustomIconProps<P> = IconBaseProps & DistributiveOmit<P, OwnedIconProps>;

export interface CreateIconOptions<P> {
  /** Maps the resolved values for packs without `size` and `color` props. */
  mapProps?: (values: { size: number; color: string }) => Partial<P>;
}

export type CreateIcon = <P extends object>(
  Component: ComponentType<P>,
  options?: CreateIconOptions<P>
) => ComponentType<CustomIconProps<P>>;
