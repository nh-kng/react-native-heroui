/*
 * Derived from heroui-react/packages/react/src/utils/tv.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import {createTV} from "tailwind-variants";

export type {VariantProps} from "tailwind-variants";

export const tv = createTV({twMerge: false});
