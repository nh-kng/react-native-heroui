/*
 * Derived from heroui-react/packages/react/src/components/field-error/field-error.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {ComponentPropsWithRef} from "react";
import {useMemo} from "react";
import {FieldError as FieldErrorPrimitive} from "react-aria-components/FieldError";

import type {FieldErrorVariants} from '../../../../styles/web/components/field-error/field-error.styles.js';
import {fieldErrorVariants} from '../../../../styles/web/components/field-error/field-error.styles.js';
import {useResolvedClassName} from "../../utils/compose.js";

/* -------------------------------------------------------------------------------------------------
 * Field Error Root
 * -----------------------------------------------------------------------------------------------*/
interface FieldErrorRootProps
  extends ComponentPropsWithRef<typeof FieldErrorPrimitive>, FieldErrorVariants {}

const FieldErrorRoot = ({children, className, ...rest}: FieldErrorRootProps) => {
  const styles = useMemo(() => fieldErrorVariants(), []);
  const resolvedClassName = useResolvedClassName(className, styles);

  return (
    <FieldErrorPrimitive
      data-visible
      className={resolvedClassName}
      data-slot="field-error"
      {...rest}
    >
      {children}
    </FieldErrorPrimitive>
  );
};

FieldErrorRoot.displayName = "HeroUI.FieldError";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {FieldErrorRoot};

export type {FieldErrorRootProps};
