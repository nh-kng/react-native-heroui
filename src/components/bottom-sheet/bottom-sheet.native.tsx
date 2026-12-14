import type { BottomSheetProps } from './bottom-sheet.types.js';
import { Sheet } from '../sheet/sheet.native.js';

export type * from './bottom-sheet.types.js';
export type {
  SheetContentRef as BottomSheetContentRef,
  SheetHandleRef as BottomSheetHandleRef,
  SheetHeaderRef as BottomSheetHeaderRef,
  SheetTitleRef as BottomSheetTitleRef,
  SheetDescriptionRef as BottomSheetDescriptionRef,
  SheetBodyRef as BottomSheetBodyRef,
  SheetFooterRef as BottomSheetFooterRef,
  SheetCloseTriggerRef as BottomSheetCloseTriggerRef,
} from '../sheet/sheet.native.js';

function BottomSheetRoot(props: BottomSheetProps) {
  return <Sheet {...props} placement="bottom" />;
}

export const BottomSheet = Object.assign(BottomSheetRoot, {
  Root: BottomSheetRoot,
  Trigger: Sheet.Trigger,
  Content: Sheet.Content,
  Handle: Sheet.Handle,
  Header: Sheet.Header,
  Title: Sheet.Title,
  Description: Sheet.Description,
  Body: Sheet.Body,
  Footer: Sheet.Footer,
  Close: Sheet.Close,
  CloseTrigger: Sheet.CloseTrigger,
});
