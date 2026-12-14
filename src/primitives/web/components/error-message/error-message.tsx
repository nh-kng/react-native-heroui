/*
 * Derived from heroui-react/packages/react/src/components/error-message/error-message.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {ErrorMessageVariants} from "../../../../styles/web/components/error-message/error-message.styles.js";
import type {ComponentPropsWithRef} from "react";
import type {TextProps} from "react-aria-components/Text";

import {errorMessageVariants} from "../../../../styles/web/components/error-message/error-message.styles.js";
import {useMemo} from "react";
import {Text} from "react-aria-components/Text";

import {useHasTextSlot} from "../../utils/use-has-text-slot.js";

/* -------------------------------------------------------------------------------------------------
 * Error Message Root
 * -----------------------------------------------------------------------------------------------*/
interface ErrorMessageRootProps
  extends ComponentPropsWithRef<typeof Text>, TextProps, ErrorMessageVariants {}

const ErrorMessageRoot = ({children, className, ...rest}: ErrorMessageRootProps) => {
  const resolvedClassName = useMemo(() => errorMessageVariants({className}), [className]);
  const hasErrorMessage = useHasTextSlot("errorMessage");

  if (!hasErrorMessage) {
    return null;
  }

  return (
    <Text className={resolvedClassName} data-slot="error-message" slot="errorMessage" {...rest}>
      {children}
    </Text>
  );
};

ErrorMessageRoot.displayName = "HeroUI.ErrorMessage";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {ErrorMessageRoot};

export type {ErrorMessageRootProps};
