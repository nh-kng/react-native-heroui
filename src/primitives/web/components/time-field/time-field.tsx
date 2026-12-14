/*
 * Derived from heroui-react/packages/react/src/components/time-field/time-field.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {TimeFieldVariants} from "../../../../styles/web/components/time-field/time-field.styles.js";
import type {ComponentPropsWithRef} from "react";
import type {TimeValue} from "react-aria-components/TimeField";

import {timeFieldVariants} from "../../../../styles/web/components/time-field/time-field.styles.js";
import React from "react";
import {TimeField as TimeFieldPrimitive} from "react-aria-components/TimeField";

import {dataAttr} from "../../utils/assertion.js";
import {useResolvedClassName} from "../../utils/compose.js";

/* -------------------------------------------------------------------------------------------------
 * TimeField Root
 * -----------------------------------------------------------------------------------------------*/
interface TimeFieldRootProps<T extends TimeValue>
  extends ComponentPropsWithRef<typeof TimeFieldPrimitive<T>>, TimeFieldVariants {}

function TimeFieldRoot<T extends TimeValue>({
  children,
  className,
  fullWidth,
  ...props
}: TimeFieldRootProps<T>) {
  const styles = React.useMemo(() => timeFieldVariants({fullWidth}), [fullWidth]);

  return (
    <TimeFieldPrimitive
      data-required={dataAttr(props.isRequired)}
      data-slot="time-field"
      {...props}
      className={useResolvedClassName(className, styles)}
    >
      {children}
    </TimeFieldPrimitive>
  );
}

TimeFieldRoot.displayName = "HeroUI.TimeField";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {TimeFieldRoot};

export type {TimeFieldRootProps};
