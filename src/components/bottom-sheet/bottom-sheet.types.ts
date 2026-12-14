import type { SheetProps } from '../sheet/sheet.types.js';

/** A Sheet that always rises from the bottom edge. */
export type BottomSheetProps = Omit<SheetProps, 'placement'>;

export type {
  SheetTriggerProps as BottomSheetTriggerProps,
  SheetContentProps as BottomSheetContentProps,
  SheetHandleProps as BottomSheetHandleProps,
  SheetHeaderProps as BottomSheetHeaderProps,
  SheetTitleProps as BottomSheetTitleProps,
  SheetDescriptionProps as BottomSheetDescriptionProps,
  SheetBodyProps as BottomSheetBodyProps,
  SheetFooterProps as BottomSheetFooterProps,
  SheetCloseProps as BottomSheetCloseProps,
  SheetCloseTriggerProps as BottomSheetCloseTriggerProps,
} from '../sheet/sheet.types.js';
