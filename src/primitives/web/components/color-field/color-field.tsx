/*
 * Derived from heroui-react/packages/react/src/components/color-field/color-field.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {ColorFieldVariants} from "../../../../styles/web/components/color-field/color-field.styles.js";
import type {ComponentPropsWithRef} from "react";
import type {Color} from "react-aria-components/ColorArea";

import {colorFieldVariants} from "../../../../styles/web/components/color-field/color-field.styles.js";
import React from "react";
import {ColorField as ColorFieldPrimitive} from "react-aria-components/ColorField";

import {dataAttr} from "../../utils/assertion.js";
import {useResolvedClassName} from "../../utils/compose.js";

/* -------------------------------------------------------------------------------------------------
 * ColorField Root
 * -----------------------------------------------------------------------------------------------*/
interface ColorFieldRootProps
  extends ComponentPropsWithRef<typeof ColorFieldPrimitive>, ColorFieldVariants {}

function ColorFieldRoot({children, className, fullWidth, ...props}: ColorFieldRootProps) {
  const styles = React.useMemo(() => colorFieldVariants({fullWidth}), [fullWidth]);

  return (
    <ColorFieldPrimitive
      data-required={dataAttr(props.isRequired)}
      data-slot="color-field"
      {...props}
      className={useResolvedClassName(className, styles)}
    >
      {children}
    </ColorFieldPrimitive>
  );
}

ColorFieldRoot.displayName = "HeroUI.ColorField";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {ColorFieldRoot};

export type {ColorFieldRootProps, Color as ColorValue};
