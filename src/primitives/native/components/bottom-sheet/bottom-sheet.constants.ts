/*
 * Derived from heroui-native/src/components/bottom-sheet/bottom-sheet.constants.ts at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-native.txt.
 */
import type { SheetDetent } from '@lodev09/react-native-true-sheet';

/**
 * Display names for BottomSheet components
 */
export const DISPLAY_NAME = {
  ROOT: 'HeroUINative.BottomSheet.Root',
  CONTENT: 'HeroUINative.BottomSheet.Content',
  HEADER: 'HeroUINative.BottomSheet.Header',
  BODY: 'HeroUINative.BottomSheet.Body',
  FOOTER: 'HeroUINative.BottomSheet.Footer',
  CLOSE: 'HeroUINative.BottomSheet.Close',
  TITLE: 'HeroUINative.BottomSheet.Title',
  DESCRIPTION: 'HeroUINative.BottomSheet.Description',
};

/**
 * Detents used when `BottomSheet` gets none: size the sheet to its content.
 */
export const DEFAULT_DETENTS: SheetDetent[] = ['auto'];

/**
 * Thrown when `@lodev09/react-native-true-sheet` is not installed.
 */
export const MISSING_PACKAGE_ERROR =
  'BottomSheet requires @lodev09/react-native-true-sheet. Install it to use BottomSheet or presentation="bottom-sheet".';
