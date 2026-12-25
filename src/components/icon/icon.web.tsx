import type { ComponentType, CSSProperties } from 'react';

import { gravityIcons, type IconPath } from './gravity-icons.js';
import { resolveIconSize } from './icon-size.js';
import type { CreateIcon, CreateIconOptions, CustomIconProps, IconProps } from './icon.types.js';

export { iconNames } from './gravity-icons.js';
export type * from './icon.types.js';

function resolveAccessibility(label: string | undefined) {
  return label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };
}

function joinClasses(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export function Icon({ name, size, color, className, accessibilityLabel }: IconProps) {
  const pixels = resolveIconSize(size);
  const paths: readonly IconPath[] = gravityIcons[name];
  return (
    <svg
      {...resolveAccessibility(accessibilityLabel)}
      data-slot="icon"
      viewBox="0 0 16 16"
      width={pixels}
      height={pixels}
      fill="currentColor"
      className={joinClasses('shrink-0', className)}
      // An inline size wins over the size a parent such as Button gives its icons.
      style={{ color, ...(size !== undefined && { width: pixels, height: pixels }) }}>
      {paths.map(({ d, fillRule }) => (
        <path key={d} d={d} fillRule={fillRule ?? 'evenodd'} clipRule={fillRule ?? 'evenodd'} />
      ))}
    </svg>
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
    const values = { size: resolveIconSize(size), color: 'currentColor' };
    const style: CSSProperties & Record<'--icon-size', string | undefined> = {
      color,
      '--icon-size': size === undefined ? undefined : `${values.size}px`,
    };
    return (
      <span
        {...resolveAccessibility(accessibilityLabel)}
        data-slot="icon"
        className={joinClasses(
          'inline-flex shrink-0 items-center justify-center',
          size !== undefined && 'icon--sized',
          className
        )}
        style={style}>
        <Component {...({ ...props, ...(mapProps?.(values) ?? values) } as unknown as P)} />
      </span>
    );
  }
  CustomIcon.displayName = `Icon(${Component.displayName ?? Component.name})`;
  return CustomIcon;
};
