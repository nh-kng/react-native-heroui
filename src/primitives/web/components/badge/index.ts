/*
 * Derived from heroui-react/packages/react/src/components/badge/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {BadgeAnchor, BadgeLabel, BadgeRoot} from "./badge.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const Badge = Object.assign(BadgeRoot, {
  Anchor: BadgeAnchor,
  Label: BadgeLabel,
  Root: BadgeRoot,
});

export type Badge = {
  AnchorProps: ComponentProps<typeof BadgeAnchor>;
  LabelProps: ComponentProps<typeof BadgeLabel>;
  Props: ComponentProps<typeof BadgeRoot>;
  RootProps: ComponentProps<typeof BadgeRoot>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {BadgeRoot, BadgeLabel, BadgeAnchor};

export type {
  BadgeRootProps,
  BadgeRootProps as BadgeProps,
  BadgeLabelProps,
  BadgeAnchorProps,
} from "./badge.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {badgeVariants} from "../../../../styles/web/components/badge/badge.styles.js";

export type {BadgeVariants} from "../../../../styles/web/components/badge/badge.styles.js";
