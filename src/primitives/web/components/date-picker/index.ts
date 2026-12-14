/*
 * Derived from heroui-react/packages/react/src/components/date-picker/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {
  DatePickerPopover,
  DatePickerRoot,
  DatePickerTrigger,
  DatePickerTriggerIndicator,
} from "./date-picker.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const DatePicker = Object.assign(DatePickerRoot, {
  Root: DatePickerRoot,
  Trigger: DatePickerTrigger,
  TriggerIndicator: DatePickerTriggerIndicator,
  Popover: DatePickerPopover,
});

export type DatePicker = {
  Props: ComponentProps<typeof DatePickerRoot>;
  RootProps: ComponentProps<typeof DatePickerRoot>;
  TriggerProps: ComponentProps<typeof DatePickerTrigger>;
  TriggerIndicatorProps: ComponentProps<typeof DatePickerTriggerIndicator>;
  PopoverProps: ComponentProps<typeof DatePickerPopover>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {DatePickerRoot, DatePickerTrigger, DatePickerTriggerIndicator, DatePickerPopover};

export type {
  DatePickerRootProps,
  DatePickerRootProps as DatePickerProps,
  DatePickerTriggerProps,
  DatePickerTriggerIndicatorProps,
  DatePickerPopoverProps,
} from "./date-picker.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {datePickerVariants} from "../../../../styles/web/components/date-picker/date-picker.styles.js";

export type {DatePickerVariants} from "../../../../styles/web/components/date-picker/date-picker.styles.js";
