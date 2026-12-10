/*
 * Derived from heroui-react/packages/react/src/components/label/label.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {ComponentPropsWithRef} from "react";
import {useMemo} from "react";
import {Label as LabelPrimitive} from "react-aria-components/Label";

import type {LabelVariants} from '../../../../styles/web/components/label/label.styles.js';
import {labelVariants} from '../../../../styles/web/components/label/label.styles.js';


/* -------------------------------------------------------------------------------------------------
 * Label Root
 * -----------------------------------------------------------------------------------------------*/
interface LabelRootProps extends ComponentPropsWithRef<typeof LabelPrimitive>, LabelVariants {}

const LabelRoot = ({
  children,
  className,
  isDisabled,
  isInvalid,
  isRequired,
  ...rest
}: LabelRootProps) => {
  const resolvedClassName = useMemo(
    () => labelVariants({className, isDisabled, isInvalid, isRequired}),
    [className, isDisabled, isInvalid, isRequired],
  );

  return (
    <LabelPrimitive className={resolvedClassName} data-slot="label" {...rest}>
      {children}
    </LabelPrimitive>
  );
};

LabelRoot.displayName = "HeroUI.Label";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {LabelRoot};

export type {LabelRootProps};
