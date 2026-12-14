/*
 * Derived from heroui-react/packages/react/src/components/error-message/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {ErrorMessageRoot} from "./error-message.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const ErrorMessage = Object.assign(ErrorMessageRoot, {
  Root: ErrorMessageRoot,
});

export type ErrorMessage = {
  Props: ComponentProps<typeof ErrorMessageRoot>;
  RootProps: ComponentProps<typeof ErrorMessageRoot>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {ErrorMessageRoot};

export type {
  ErrorMessageRootProps,
  ErrorMessageRootProps as ErrorMessageProps,
} from "./error-message.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {errorMessageVariants} from "../../../../styles/web/components/error-message/error-message.styles.js";

export type {ErrorMessageVariants} from "../../../../styles/web/components/error-message/error-message.styles.js";
