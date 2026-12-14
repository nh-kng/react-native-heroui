/*
 * Derived from heroui-react/packages/react/src/components/color-swatch/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {ColorSwatchRoot} from "./color-swatch.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const ColorSwatch = Object.assign(ColorSwatchRoot, {
  Root: ColorSwatchRoot,
});

export type ColorSwatch = {
  Props: ComponentProps<typeof ColorSwatchRoot>;
  RootProps: ComponentProps<typeof ColorSwatchRoot>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {ColorSwatchRoot};

export type {ColorSwatchRootProps, ColorSwatchRootProps as ColorSwatchProps} from "./color-swatch.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {colorSwatchVariants} from "../../../../styles/web/components/color-swatch/color-swatch.styles.js";

export type {ColorSwatchVariants} from "../../../../styles/web/components/color-swatch/color-swatch.styles.js";
