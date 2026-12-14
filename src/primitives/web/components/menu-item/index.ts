/*
 * Derived from heroui-react/packages/react/src/components/menu-item/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {MenuItemIndicator, MenuItemRoot, MenuItemSubmenuIndicator} from "./menu-item.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const MenuItem = Object.assign(MenuItemRoot, {
  Root: MenuItemRoot,
  Indicator: MenuItemIndicator,
  SubmenuIndicator: MenuItemSubmenuIndicator,
});

export type MenuItem = {
  Props: ComponentProps<typeof MenuItemRoot>;
  RootProps: ComponentProps<typeof MenuItemRoot>;
  IndicatorProps: ComponentProps<typeof MenuItemIndicator>;
  SubmenuIndicatorProps: ComponentProps<typeof MenuItemSubmenuIndicator>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {MenuItemRoot, MenuItemIndicator, MenuItemSubmenuIndicator};

export type {
  MenuItemRootProps,
  MenuItemRootProps as MenuItemProps,
  MenuItemIndicatorProps,
  MenuItemSubmenuIndicatorProps,
} from "./menu-item.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {menuItemVariants} from "../../../../styles/web/components/menu-item/menu-item.styles.js";
export type {MenuItemVariants} from "../../../../styles/web/components/menu-item/menu-item.styles.js";
