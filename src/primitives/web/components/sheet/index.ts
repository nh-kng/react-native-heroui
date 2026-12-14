/*
 * Derived from heroui-react/packages/react/src/components/sheet/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {
  SheetBackdrop,
  SheetBody,
  SheetClose,
  SheetCloseTrigger,
  SheetContent,
  SheetDialog,
  SheetFooter,
  SheetHandle,
  SheetHeader,
  SheetHeading,
  SheetNestedRoot,
  SheetRoot,
  SheetTrigger,
} from "./sheet.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const Sheet = Object.assign(SheetRoot, {
  Backdrop: SheetBackdrop,
  Body: SheetBody,
  Close: SheetClose,
  CloseTrigger: SheetCloseTrigger,
  Content: SheetContent,
  Dialog: SheetDialog,
  Footer: SheetFooter,
  Handle: SheetHandle,
  Header: SheetHeader,
  Heading: SheetHeading,
  NestedRoot: SheetNestedRoot,
  Root: SheetRoot,
  Trigger: SheetTrigger,
});

export type Sheet = {
  Props: ComponentProps<typeof SheetRoot>;
  RootProps: ComponentProps<typeof SheetRoot>;
  NestedRootProps: ComponentProps<typeof SheetNestedRoot>;
  TriggerProps: ComponentProps<typeof SheetTrigger>;
  CloseProps: ComponentProps<typeof SheetClose>;
  BackdropProps: ComponentProps<typeof SheetBackdrop>;
  ContentProps: ComponentProps<typeof SheetContent>;
  DialogProps: ComponentProps<typeof SheetDialog>;
  HeaderProps: ComponentProps<typeof SheetHeader>;
  HeadingProps: ComponentProps<typeof SheetHeading>;
  BodyProps: ComponentProps<typeof SheetBody>;
  FooterProps: ComponentProps<typeof SheetFooter>;
  HandleProps: ComponentProps<typeof SheetHandle>;
  CloseTriggerProps: ComponentProps<typeof SheetCloseTrigger>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {
  SheetRoot,
  SheetNestedRoot,
  SheetTrigger,
  SheetClose,
  SheetBackdrop,
  SheetContent,
  SheetDialog,
  SheetHeader,
  SheetHeading,
  SheetBody,
  SheetFooter,
  SheetHandle,
  SheetCloseTrigger,
};

export type {
  SheetRootProps,
  SheetRootProps as SheetProps,
  SheetRootProps as SheetNestedRootProps,
  SheetTriggerProps,
  SheetCloseProps,
  SheetBackdropProps,
  SheetContentProps,
  SheetDialogProps,
  SheetHeaderProps,
  SheetHeadingProps,
  SheetBodyProps,
  SheetFooterProps,
  SheetHandleProps,
  SheetCloseTriggerProps,
} from "./sheet.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {sheetVariants} from "../../../../styles/web/components/sheet/sheet.styles.js";

export type {SheetVariants} from "../../../../styles/web/components/sheet/sheet.styles.js";
