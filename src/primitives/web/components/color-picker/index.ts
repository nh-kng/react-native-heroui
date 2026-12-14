/*
 * Derived from heroui-react/packages/react/src/components/color-picker/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {ColorPickerPopover, ColorPickerRoot, ColorPickerTrigger} from "./color-picker.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const ColorPicker = Object.assign(ColorPickerRoot, {
  Root: ColorPickerRoot,
  Trigger: ColorPickerTrigger,
  Popover: ColorPickerPopover,
});

export type ColorPicker = {
  Props: ComponentProps<typeof ColorPickerRoot>;
  RootProps: ComponentProps<typeof ColorPickerRoot>;
  TriggerProps: ComponentProps<typeof ColorPickerTrigger>;
  PopoverProps: ComponentProps<typeof ColorPickerPopover>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {ColorPickerPopover, ColorPickerRoot, ColorPickerTrigger};

export type {
  ColorPickerRootProps,
  ColorPickerRootProps as ColorPickerProps,
  ColorPickerTriggerProps,
  ColorPickerPopoverProps,
} from "./color-picker.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {colorPickerVariants} from "../../../../styles/web/components/color-picker/color-picker.styles.js";

export type {ColorPickerVariants} from "../../../../styles/web/components/color-picker/color-picker.styles.js";
