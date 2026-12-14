/*
 * Derived from heroui-react/packages/react/src/components/toggle-button/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {ToggleButtonRoot} from "./toggle-button.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const ToggleButton = Object.assign(ToggleButtonRoot, {
  Root: ToggleButtonRoot,
});

export type ToggleButton = {
  Props: ComponentProps<typeof ToggleButtonRoot>;
  RootProps: ComponentProps<typeof ToggleButtonRoot>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {ToggleButtonRoot};

export type {
  ToggleButtonRootProps,
  ToggleButtonRootProps as ToggleButtonProps,
} from "./toggle-button.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {toggleButtonVariants} from "../../../../styles/web/components/toggle-button/toggle-button.styles.js";

export type {ToggleButtonVariants} from "../../../../styles/web/components/toggle-button/toggle-button.styles.js";
