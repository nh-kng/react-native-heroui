export type Orientation = 'horizontal' | 'vertical';
export interface Segment {
  isFirst: boolean;
  isLast: boolean;
  orientation: Orientation;
}

export function segmentAt(index: number, count: number, orientation: Orientation): Segment {
  return { isFirst: index === 0, isLast: index === count - 1, orientation };
}

/** Squares the corners that touch a neighbor; the outer corners keep the control's own radius. */
export function segmentCorners({ isFirst, isLast, orientation }: Segment) {
  const leading = isFirst ? undefined : 0;
  const trailing = isLast ? undefined : 0;
  const isHorizontal = orientation === 'horizontal';
  const corners = {
    borderTopStartRadius: leading,
    borderBottomEndRadius: trailing,
    borderTopEndRadius: isHorizontal ? trailing : leading,
    borderBottomStartRadius: isHorizontal ? leading : trailing,
  };
  return Object.fromEntries(
    Object.entries(corners).filter(([, radius]) => radius !== undefined)
  ) as Partial<Record<keyof typeof corners, 0>>;
}

/** Removes the borders between outlined neighbors. */
export function segmentBorders({ isFirst, isLast, orientation }: Segment) {
  const isHorizontal = orientation === 'horizontal';
  return {
    ...(!isFirst && (isHorizontal ? { borderStartWidth: 0 } : { borderTopWidth: 0 })),
    ...(!isLast && (isHorizontal ? { borderEndWidth: 0 } : { borderBottomWidth: 0 })),
  };
}
