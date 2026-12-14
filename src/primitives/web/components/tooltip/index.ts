/*
 * Derived from heroui-react/packages/react/src/components/tooltip/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {TooltipArrow, TooltipContent, TooltipRoot, TooltipTrigger} from "./tooltip.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const Tooltip = Object.assign(TooltipRoot, {
  Root: TooltipRoot,
  Trigger: TooltipTrigger,
  Content: TooltipContent,
  Arrow: TooltipArrow,
});

export type Tooltip = {
  Props: ComponentProps<typeof TooltipRoot>;
  RootProps: ComponentProps<typeof TooltipRoot>;
  TriggerProps: ComponentProps<typeof TooltipTrigger>;
  ContentProps: ComponentProps<typeof TooltipContent>;
  ArrowProps: ComponentProps<typeof TooltipArrow>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {TooltipRoot, TooltipTrigger, TooltipContent, TooltipArrow};

export type {
  TooltipRootProps,
  TooltipRootProps as TooltipProps,
  TooltipArrowProps,
  TooltipContentProps,
  TooltipTriggerProps,
} from "./tooltip.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {tooltipVariants} from "../../../../styles/web/components/tooltip/tooltip.styles.js";

export type {TooltipVariants} from "../../../../styles/web/components/tooltip/tooltip.styles.js";
