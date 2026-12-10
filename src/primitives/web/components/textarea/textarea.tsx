/*
 * Derived from heroui-react/packages/react/src/components/textarea/textarea.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {ComponentPropsWithRef} from "react";
import {use, useMemo} from "react";
import {TextArea as TextAreaPrimitive} from "react-aria-components/TextArea";

import {textAreaVariants} from "../../../../styles/web/index.js";
import type {TextAreaVariants} from "../../../../styles/web/index.js";
import {useResolvedClassName} from "../../utils/index.js";
import {TextFieldContext} from "../textfield/index.js";

/* -------------------------------------------------------------------------------------------------
 * TextArea Root
 * -----------------------------------------------------------------------------------------------*/
interface TextAreaRootProps
  extends ComponentPropsWithRef<typeof TextAreaPrimitive>, TextAreaVariants {}

const TextAreaRoot = ({className, fullWidth, variant, ...rest}: TextAreaRootProps) => {
  const textFieldContext = use(TextFieldContext);
  const resolvedVariant = variant ?? textFieldContext?.variant;
  const styles = useMemo(
    () => textAreaVariants({fullWidth, variant: resolvedVariant}),
    [fullWidth, resolvedVariant],
  );
  const resolvedClassName = useResolvedClassName(className, styles);

  return <TextAreaPrimitive className={resolvedClassName} data-slot="textarea" {...rest} />;
};

TextAreaRoot.displayName = "HeroUI.TextArea";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {TextAreaRoot};

export type {TextAreaRootProps};
