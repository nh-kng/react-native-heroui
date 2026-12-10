/*
 * Derived from heroui-react/packages/react/src/components/input/input.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {ComponentPropsWithRef} from "react";
import {use, useMemo} from "react";
import {Input as InputPrimitive} from "react-aria-components/Input";

import {inputVariants} from '../../../../styles/web/components/input/input.styles.js';
import type {InputVariants} from '../../../../styles/web/components/input/input.styles.js';
import { useResolvedClassName } from '../../utils/compose.js';
import {ComboBoxContext} from "../combo-box/index.js";
import {TextFieldContext} from "../textfield/index.js";

/* -------------------------------------------------------------------------------------------------
 * Input Root
 * -----------------------------------------------------------------------------------------------*/
interface InputRootProps extends ComponentPropsWithRef<typeof InputPrimitive>, InputVariants {}

const InputRoot = ({className, fullWidth, variant: variantProp, ...rest}: InputRootProps) => {
  const textFieldContext = use(TextFieldContext);
  const comboBoxContext = use(ComboBoxContext);

  // Use variant from context if not explicitly provided
  const variant = variantProp ?? textFieldContext.variant ?? comboBoxContext.variant;
  const styles = useMemo(() => inputVariants({fullWidth, variant}), [fullWidth, variant]);
  const resolvedClassName = useResolvedClassName(className, styles);

  return <InputPrimitive className={resolvedClassName} data-slot="input" {...rest} />;
};

InputRoot.displayName = "HeroUI.Input";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {InputRoot};

export type {InputRootProps};
