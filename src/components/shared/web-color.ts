import { twMerge } from 'tailwind-merge';

function isUpstreamColor<C extends string>(
  color: C | undefined
): color is Exclude<C, 'information'> | undefined {
  return color !== 'information';
}

/**
 * The React variants stay identical to upstream, which has no Information color. Render Accent
 * and let the package's `--information` class recolor it.
 */
export function resolveWebColor<C extends string>(
  block: string,
  color: C | undefined,
  className: string | undefined
): { color: Exclude<C, 'information'> | 'accent' | undefined; className: string | undefined } {
  return isUpstreamColor(color)
    ? { color, className }
    : { color: 'accent', className: twMerge(`${block}--information`, className) };
}
