/*
 * Derived from heroui-react/packages/react/src/components/date-range-picker/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {
  DateRangePickerPopover,
  DateRangePickerRangeSeparator,
  DateRangePickerRoot,
  DateRangePickerTrigger,
  DateRangePickerTriggerIndicator,
} from "./date-range-picker.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const DateRangePicker = Object.assign(DateRangePickerRoot, {
  Root: DateRangePickerRoot,
  Trigger: DateRangePickerTrigger,
  TriggerIndicator: DateRangePickerTriggerIndicator,
  RangeSeparator: DateRangePickerRangeSeparator,
  Popover: DateRangePickerPopover,
});

export type DateRangePicker = {
  Props: ComponentProps<typeof DateRangePickerRoot>;
  RootProps: ComponentProps<typeof DateRangePickerRoot>;
  TriggerProps: ComponentProps<typeof DateRangePickerTrigger>;
  TriggerIndicatorProps: ComponentProps<typeof DateRangePickerTriggerIndicator>;
  RangeSeparatorProps: ComponentProps<typeof DateRangePickerRangeSeparator>;
  PopoverProps: ComponentProps<typeof DateRangePickerPopover>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {
  DateRangePickerRoot,
  DateRangePickerTrigger,
  DateRangePickerTriggerIndicator,
  DateRangePickerRangeSeparator,
  DateRangePickerPopover,
};

export type {
  DateRangePickerRootProps,
  DateRangePickerRootProps as DateRangePickerProps,
  DateRangePickerTriggerProps,
  DateRangePickerTriggerIndicatorProps,
  DateRangePickerRangeSeparatorProps,
  DateRangePickerPopoverProps,
} from "./date-range-picker.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {dateRangePickerVariants} from "../../../../styles/web/components/date-range-picker/date-range-picker.styles.js";

export type {DateRangePickerVariants} from "../../../../styles/web/components/date-range-picker/date-range-picker.styles.js";
