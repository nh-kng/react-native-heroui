/*
 * Derived from heroui-react/packages/react/src/components/color-swatch/color-swatch.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {ColorSwatchVariants} from "../../../../styles/web/components/color-swatch/color-swatch.styles.js";
import type {CSSProperties, ComponentPropsWithRef} from "react";

import {colorSwatchVariants} from "../../../../styles/web/components/color-swatch/color-swatch.styles.js";
import {useMemo} from "react";
import {ColorSwatch as ColorSwatchPrimitive} from "react-aria-components/ColorSwatch";

import {useResolvedClassName} from "../../utils/compose.js";

/* -------------------------------------------------------------------------------------------------
 * ColorSwatch Root
 * -----------------------------------------------------------------------------------------------*/
interface ColorSwatchRootProps
  extends ComponentPropsWithRef<typeof ColorSwatchPrimitive>, ColorSwatchVariants {}

const ColorSwatchRoot = ({className, shape, size, style, ...props}: ColorSwatchRootProps) => {
  const styles = useMemo(() => colorSwatchVariants({shape, size}), [shape, size]);
  const resolvedClassName = useResolvedClassName(className, styles);

  return (
    <ColorSwatchPrimitive
      {...props}
      className={resolvedClassName}
      data-slot="color-swatch"
      style={(renderProps) => {
        const userStyle = typeof style === "function" ? style(renderProps) : style;

        return {
          "--color-swatch-current": renderProps.color.toString("css"),
          ...userStyle,
        } as CSSProperties;
      }}
    />
  );
};

ColorSwatchRoot.displayName = "HeroUI.ColorSwatch";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {ColorSwatchRoot};

export type {ColorSwatchRootProps};
