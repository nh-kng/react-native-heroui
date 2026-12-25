/*
 * Derived from heroui-native/src/helpers/internal/components/popup-sheet-content.tsx at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-native.txt.
 */
import { forwardRef, useEffect, useLayoutEffect, useMemo, useRef, type Ref } from 'react';

import BottomSheet from '../../../components/bottom-sheet/bottom-sheet.js';
import type {
  BottomSheetContentProps,
  BottomSheetProps,
  BottomSheetRef,
} from '../../../components/bottom-sheet/bottom-sheet.types.js';
import { composeRefs } from '../../../primitives/slot/utils.js';
import type { PopupSheetContentProps } from '../types/bottom-sheet.js';
import type { ViewRef as RNViewRef } from '../types/index.js';

/*
 * Not re-exported from the internal components barrel: this file imports
 * `BottomSheet`, which imports that barrel, so Popover, Select, and Menu
 * import it by path to avoid the cycle.
 */

/**
 * `BottomSheet` driven by a popup's open state. Used by Popover, Select, and
 * Menu for `presentation="bottom-sheet"`.
 */
export const PopupSheetContent = forwardRef<
  BottomSheetRef,
  PopupSheetContentProps & {
    contentProps?: Omit<BottomSheetContentProps, 'children' | 'className'>;
    contentRef?: Ref<RNViewRef>;
  }
>(
  (
    {
      children,
      isOpen,
      onOpenChange,
      contentContainerClassName,
      contentProps,
      contentRef,
      onDidDismiss,
      ...props
    },
    ref
  ) => {
    const sheetRef = useRef<BottomSheetRef>(null);
    const composedRef = useMemo(() => composeRefs<BottomSheetRef | null>(ref, sheetRef), [ref]);
    const isPresentedRef = useRef(false);
    const transitionRef = useRef(Promise.resolve());

    useEffect(() => {
      let cancelled = false;
      transitionRef.current = transitionRef.current.then(async () => {
        const sheet = sheetRef.current;
        if (cancelled || !sheet || isOpen === isPresentedRef.current) return;
        isPresentedRef.current = isOpen;
        try {
          if (isOpen) await sheet.present();
          else await sheet.dismiss();
        } catch (error) {
          if (sheetRef.current === sheet) {
            isPresentedRef.current = !isOpen;
            console.warn('TrueSheet could not change presentation:', error);
          }
        }
      });
      return () => { cancelled = true; };
    }, [isOpen]);

    /**
     * React Native recycles the native view on unmount instead of releasing it,
     * so a presented sheet would stay on screen after its owner is gone.
     */
    useLayoutEffect(
      () => () => {
        if (!isPresentedRef.current) return;
        isPresentedRef.current = false;
        sheetRef.current?.dismiss(false).catch(() => {});
      },
      []
    );

    /**
     * TrueSheet reads this handler when the sheet dismisses, so `isOpen` is
     * current. Still open means the sheet closed natively (drag down, dimmed
     * area tap, Android back) and the popup has to follow.
     */
    const handleDidDismiss: BottomSheetProps['onDidDismiss'] = (event) => {
      const dismissedInteractively = isPresentedRef.current;
      isPresentedRef.current = false;

      if (isOpen && dismissedInteractively) {
        onOpenChange(false);
      }

      onDidDismiss?.(event);
    };

    return (
      <BottomSheet ref={composedRef} onDidDismiss={handleDidDismiss} {...props}>
        <BottomSheet.Content {...contentProps} ref={contentRef} className={contentContainerClassName}>
          {children}
        </BottomSheet.Content>
      </BottomSheet>
    );
  }
);

PopupSheetContent.displayName = 'HeroUINative.PopupSheetContent';
