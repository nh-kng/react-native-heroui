/*
 * Derived from heroui-react/packages/react/src/components/kbd/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {KbdAbbr, KbdContent, KbdRoot} from "./kbd.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const Kbd = Object.assign(KbdRoot, {
  Root: KbdRoot,
  Abbr: KbdAbbr,
  Content: KbdContent,
});

export type Kbd = {
  Props: ComponentProps<typeof KbdRoot>;
  RootProps: ComponentProps<typeof KbdRoot>;
  AbbrProps: ComponentProps<typeof KbdAbbr>;
  ContentProps: ComponentProps<typeof KbdContent>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {KbdRoot, KbdAbbr, KbdContent};

export type {KbdRootProps, KbdAbbrProps, KbdContentProps, KbdRootProps as KbdProps} from "./kbd.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {kbdVariants} from "../../../../styles/web/components/kbd/kbd.styles.js";

export type {KbdVariants} from "../../../../styles/web/components/kbd/kbd.styles.js";

/* -------------------------------------------------------------------------------------------------
 * Constants
 * -----------------------------------------------------------------------------------------------*/
export {kbdKeysMap, kbdKeysLabelMap} from "./kbd.constants.js";

export type {KbdKey} from "./kbd.constants.js";
