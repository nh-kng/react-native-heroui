/*
 * Derived from heroui-react/packages/react/src/components/menu/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {MenuItemRoot} from "../menu-item/index.js";
import type {MenuSectionRoot} from "../menu-section/index.js";
import type {ComponentProps} from "react";

import {MenuItem, MenuItemIndicator} from "../menu-item/index.js";
import {MenuSection} from "../menu-section/index.js";

import {MenuRoot} from "./menu.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const Menu = Object.assign(MenuRoot, {
  Root: MenuRoot,
  Item: MenuItem,
  ItemIndicator: MenuItemIndicator,
  Section: MenuSection,
});

export type Menu<T extends object = object> = {
  Props: ComponentProps<typeof MenuRoot<T>>;
  RootProps: ComponentProps<typeof MenuRoot<T>>;
  ItemProps: ComponentProps<typeof MenuItemRoot>;
  SectionProps: ComponentProps<typeof MenuSectionRoot>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {MenuRoot};

export type {MenuRootProps, MenuRootProps as MenuProps} from "./menu.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {menuVariants} from "../../../../styles/web/components/menu/menu.styles.js";

export type {MenuVariants} from "../../../../styles/web/components/menu/menu.styles.js";
