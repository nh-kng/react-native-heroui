/*
 * Derived from heroui-native/src/helpers/internal/hooks/use-web-content-layout-sync.ts at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-native.txt.
 */
import {
  useLayoutEffect,
  useMemo,
  useRef,
  type ForwardedRef,
  type Ref,
} from 'react';
import { Platform, type LayoutRectangle } from 'react-native';

import { composeRefs } from '../../../primitives/slot/utils.js';
import type { ViewRef } from '../types/index.js';

const IS_WEB = Platform.OS === 'web';

interface UseWebContentLayoutSyncArgs {
  /** Ref forwarded to the content by the consumer */
  ref: ForwardedRef<ViewRef>;
  /** Position style from `useRelativePosition`, applied to the content */
  positionStyle: object;
  /** Last layout reported for the content */
  contentLayout: LayoutRectangle | null;
  /** Stores the content layout in the root context */
  setContentLayout: (contentLayout: LayoutRectangle | null) => void;
}

/**
 * Keeps `contentLayout` in sync with the popup content position on web.
 *
 * @description
 * `useRelativePosition` renders the content offscreen until it is measured,
 * then moves it to its computed position. Components show the content only
 * once `contentLayout.y` is on screen. On react-native-web, `onLayout` is
 * backed by a `ResizeObserver` and fires only on size changes, so the move
 * is never reported and the content stays hidden. This hook measures the
 * content again after every position change and stores the new `x`/`y`.
 *
 * On native, `onLayout` already reports position changes: the hook does
 * nothing and returns the forwarded `ref` unchanged.
 *
 * @returns The ref to attach to the content element
 * @see https://github.com/heroui-inc/heroui-native/issues/532
 */
export function useWebContentLayoutSync({
  ref,
  positionStyle,
  contentLayout,
  setContentLayout,
}: UseWebContentLayoutSyncArgs): Ref<ViewRef> {
  const contentRef = useRef<ViewRef | null>(null);

  const composedRef = useMemo<Ref<ViewRef>>(() => {
    if (!IS_WEB) {
      return ref;
    }

    return composeRefs<ViewRef>(ref, contentRef);
  }, [ref]);

  useLayoutEffect(() => {
    if (!IS_WEB || !contentLayout) {
      return;
    }

    contentRef.current?.measure((x, y) => {
      if (x === contentLayout.x && y === contentLayout.y) {
        return;
      }
      setContentLayout({ ...contentLayout, x, y });
    });
  }, [positionStyle, contentLayout, setContentLayout]);

  return composedRef;
}
