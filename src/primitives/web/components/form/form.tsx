/*
 * Derived from heroui-react/packages/react/src/components/form/form.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {ComponentPropsWithRef} from "react";

import {Form as FormPrimitive} from "react-aria-components/Form";

/* -------------------------------------------------------------------------------------------------
 * Form Root
 * -----------------------------------------------------------------------------------------------*/
interface FormRootProps extends ComponentPropsWithRef<typeof FormPrimitive> {}

const FormRoot = ({...props}: FormRootProps) => {
  return <FormPrimitive {...props} />;
};

FormRoot.displayName = "HeroUI.Form";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {FormRoot};

export type {FormRootProps};
