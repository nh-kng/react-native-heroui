/*
 * Derived from heroui-react/packages/react/src/components/drawer/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {
  DrawerBackdrop,
  DrawerBody,
  DrawerCloseTrigger,
  DrawerContent,
  DrawerDialog,
  DrawerFooter,
  DrawerHandle,
  DrawerHeader,
  DrawerHeading,
  DrawerRoot,
  DrawerTrigger,
} from "./drawer.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const Drawer = Object.assign(DrawerRoot, {
  Root: DrawerRoot,
  Trigger: DrawerTrigger,
  Backdrop: DrawerBackdrop,
  Content: DrawerContent,
  Dialog: DrawerDialog,
  Header: DrawerHeader,
  Heading: DrawerHeading,
  Body: DrawerBody,
  Footer: DrawerFooter,
  Handle: DrawerHandle,
  CloseTrigger: DrawerCloseTrigger,
});

export type Drawer = {
  Props: ComponentProps<typeof DrawerRoot>;
  RootProps: ComponentProps<typeof DrawerRoot>;
  TriggerProps: ComponentProps<typeof DrawerTrigger>;
  BackdropProps: ComponentProps<typeof DrawerBackdrop>;
  ContentProps: ComponentProps<typeof DrawerContent>;
  DialogProps: ComponentProps<typeof DrawerDialog>;
  HeaderProps: ComponentProps<typeof DrawerHeader>;
  HeadingProps: ComponentProps<typeof DrawerHeading>;
  BodyProps: ComponentProps<typeof DrawerBody>;
  FooterProps: ComponentProps<typeof DrawerFooter>;
  HandleProps: ComponentProps<typeof DrawerHandle>;
  CloseTriggerProps: ComponentProps<typeof DrawerCloseTrigger>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {
  DrawerRoot,
  DrawerTrigger,
  DrawerBackdrop,
  DrawerContent,
  DrawerDialog,
  DrawerHeader,
  DrawerHeading,
  DrawerBody,
  DrawerFooter,
  DrawerHandle,
  DrawerCloseTrigger,
};

export type {
  DrawerRootProps,
  DrawerRootProps as DrawerProps,
  DrawerTriggerProps,
  DrawerBackdropProps,
  DrawerContentProps,
  DrawerDialogProps,
  DrawerHeaderProps,
  DrawerHeadingProps,
  DrawerBodyProps,
  DrawerFooterProps,
  DrawerHandleProps,
  DrawerCloseTriggerProps,
} from "./drawer.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {drawerVariants} from "../../../../styles/web/components/drawer/drawer.styles.js";

export type {DrawerVariants} from "../../../../styles/web/components/drawer/drawer.styles.js";
