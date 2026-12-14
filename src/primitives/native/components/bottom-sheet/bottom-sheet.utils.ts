/*
 * Derived from heroui-native/src/components/bottom-sheet/bottom-sheet.utils.ts at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-native.txt.
 */
import { Children, isValidElement, type ReactNode } from 'react';

import { DISPLAY_NAME } from './bottom-sheet.constants.js';
import type { BottomSheetContentProps } from './bottom-sheet.types.js';
import { getElementByDisplayName } from '../../helpers/internal/utils/index.js';

/**
 * Returns the sticky `BottomSheet.Header` / `BottomSheet.Footer` among the
 * direct children of the sheet's `BottomSheet.Content`, if any.
 */
export function getStickyPart(
  children: ReactNode,
  displayName: typeof DISPLAY_NAME.HEADER | typeof DISPLAY_NAME.FOOTER
) {
  const content = getElementByDisplayName(children, DISPLAY_NAME.CONTENT);

  if (!isValidElement<BottomSheetContentProps>(content)) {
    return undefined;
  }

  return Children.toArray(content.props.children).find(
    (child) => isStickyPart(child) && hasDisplayName(child, displayName)
  );
}

/**
 * Whether `child` is a `BottomSheet.Header` / `BottomSheet.Footer` with
 * `isSticky`, which renders in the sheet's header / footer slot instead of
 * inside `BottomSheet.Content`.
 */
export function isStickyPart(child: ReactNode) {
  return (
    isValidElement<{ isSticky?: boolean }>(child) &&
    child.props.isSticky === true &&
    (hasDisplayName(child, DISPLAY_NAME.HEADER) ||
      hasDisplayName(child, DISPLAY_NAME.FOOTER))
  );
}

function hasDisplayName(child: ReactNode, displayName: string) {
  return (
    isValidElement(child) &&
    (child.type as { displayName?: string }).displayName === displayName
  );
}
