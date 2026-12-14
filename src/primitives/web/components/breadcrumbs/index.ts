/*
 * Derived from heroui-react/packages/react/src/components/breadcrumbs/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {BreadcrumbsItem, BreadcrumbsRoot} from "./breadcrumbs.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const Breadcrumbs = Object.assign(BreadcrumbsRoot, {
  Root: BreadcrumbsRoot,
  Item: BreadcrumbsItem,
});

export type Breadcrumbs = {
  Props: ComponentProps<typeof BreadcrumbsRoot>;
  RootProps: ComponentProps<typeof BreadcrumbsRoot>;
  ItemProps: ComponentProps<typeof BreadcrumbsItem>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {BreadcrumbsRoot, BreadcrumbsItem};

export type {
  BreadcrumbsRootProps,
  BreadcrumbsRootProps as BreadcrumbsProps,
  BreadcrumbsItemProps,
} from "./breadcrumbs.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {breadcrumbsVariants} from "../../../../styles/web/components/breadcrumbs/breadcrumbs.styles.js";

export type {BreadcrumbsVariants} from "../../../../styles/web/components/breadcrumbs/breadcrumbs.styles.js";
