import type { ComponentType, ReactNode } from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { gravityIcons, type IconPath } from './gravity-icons.js';
import { resolveIconSize } from './icon-size.js';
import type {
  CreateIcon,
  CreateIconOptions,
  CustomIconProps,
  IconBaseProps,
  IconProps,
} from './icon.types.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { useIconColor } from '../shared/icon-color.native.js';

export { iconNames } from './gravity-icons.js';
export type * from './icon.types.js';

function IconFrame({
  accessibilityLabel,
  className,
  children,
}: Pick<IconBaseProps, 'accessibilityLabel' | 'className'> & { children: ReactNode }) {
  return (
    <View
      {...(accessibilityLabel
        ? { accessible: true, accessibilityRole: 'image', accessibilityLabel }
        : {
            accessibilityElementsHidden: true,
            importantForAccessibility: 'no-hide-descendants',
          })}
      pointerEvents="none"
      className={cn('shrink-0 items-center justify-center', className)}>
      {children}
    </View>
  );
}

export function Icon({ name, size, color, className, accessibilityLabel }: IconProps) {
  const pixels = resolveIconSize(size);
  const fill = useIconColor(className, color);
  const paths: readonly IconPath[] = gravityIcons[name];
  return (
    <IconFrame className={className} accessibilityLabel={accessibilityLabel}>
      <Svg width={pixels} height={pixels} viewBox="0 0 16 16">
        {paths.map(({ d, fillRule }) => (
          <Path
            key={d}
            d={d}
            fill={fill}
            fillRule={fillRule ?? 'evenodd'}
            clipRule={fillRule ?? 'evenodd'}
          />
        ))}
      </Svg>
    </IconFrame>
  );
}

export const createIcon: CreateIcon = <P extends object>(
  Component: ComponentType<P>,
  { mapProps }: CreateIconOptions<P> = {}
) => {
  function CustomIcon({
    size,
    color,
    className,
    accessibilityLabel,
    ...props
  }: CustomIconProps<P>) {
    const values = { size: resolveIconSize(size), color: useIconColor(className, color) };
    return (
      <IconFrame className={className} accessibilityLabel={accessibilityLabel}>
        <Component {...({ ...props, ...(mapProps?.(values) ?? values) } as unknown as P)} />
      </IconFrame>
    );
  }
  CustomIcon.displayName = `Icon(${Component.displayName ?? Component.name})`;
  return CustomIcon;
};
