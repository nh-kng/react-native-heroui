/*
 * Derived from heroui-react/packages/react/src/components/disclosure/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {
  DisclosureBody,
  DisclosureContent,
  DisclosureHeading,
  DisclosureIndicator,
  DisclosureRoot,
  DisclosureTrigger,
} from "./disclosure.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const Disclosure = Object.assign(DisclosureRoot, {
  Root: DisclosureRoot,
  Heading: DisclosureHeading,
  Trigger: DisclosureTrigger,
  Content: DisclosureContent,
  Body: DisclosureBody,
  Indicator: DisclosureIndicator,
});

export type Disclosure = {
  Props: ComponentProps<typeof DisclosureRoot>;
  RootProps: ComponentProps<typeof DisclosureRoot>;
  HeadingProps: ComponentProps<typeof DisclosureHeading>;
  TriggerProps: ComponentProps<typeof DisclosureTrigger>;
  ContentProps: ComponentProps<typeof DisclosureContent>;
  BodyProps: ComponentProps<typeof DisclosureBody>;
  IndicatorProps: ComponentProps<typeof DisclosureIndicator>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {
  DisclosureRoot,
  DisclosureHeading,
  DisclosureTrigger,
  DisclosureContent,
  DisclosureBody,
  DisclosureIndicator,
};

export type {
  DisclosureRootProps,
  DisclosureRootProps as DisclosureProps,
  DisclosureContentProps,
  DisclosureHeadingProps,
  DisclosureTriggerProps,
  DisclosureIndicatorProps,
  DisclosureBodyContentProps,
} from "./disclosure.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {disclosureVariants} from "../../../../styles/web/components/disclosure/disclosure.styles.js";

export type {DisclosureVariants} from "../../../../styles/web/components/disclosure/disclosure.styles.js";
