/*
 * Derived from heroui-react/packages/react/src/components/color-area/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {ColorAreaRoot, ColorAreaThumb} from "./color-area.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const ColorArea = Object.assign(ColorAreaRoot, {
  Root: ColorAreaRoot,
  Thumb: ColorAreaThumb,
});

export type ColorArea = {
  Props: ComponentProps<typeof ColorAreaRoot>;
  RootProps: ComponentProps<typeof ColorAreaRoot>;
  ThumbProps: ComponentProps<typeof ColorAreaThumb>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {ColorAreaRoot, ColorAreaThumb};

export type {
  ColorAreaRootProps,
  ColorAreaRootProps as ColorAreaProps,
  ColorAreaThumbProps,
} from "./color-area.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {colorAreaVariants} from "../../../../styles/web/components/color-area/color-area.styles.js";

export type {ColorAreaVariants} from "../../../../styles/web/components/color-area/color-area.styles.js";
