/*
 * Derived from heroui-react/packages/react/src/components/toolbar/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {ToolbarRoot} from "./toolbar.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const Toolbar = Object.assign(ToolbarRoot, {
  Root: ToolbarRoot,
});

export type Toolbar = {
  Props: ComponentProps<typeof ToolbarRoot>;
  RootProps: ComponentProps<typeof ToolbarRoot>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {ToolbarRoot} from "./toolbar.js";

export type {ToolbarRootProps, ToolbarRootProps as ToolbarProps} from "./toolbar.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {toolbarVariants} from "../../../../styles/web/index.js";

export type {ToolbarVariants} from "../../../../styles/web/components/toolbar/toolbar.styles.js";
