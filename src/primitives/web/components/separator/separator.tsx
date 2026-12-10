/*
 * Derived from heroui-react/packages/react/src/components/separator/separator.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {ComponentPropsWithRef} from "react";
import React, {useMemo} from "react";
import {SeparatorContext, Separator as SeparatorPrimitive} from "react-aria-components/Separator";
import {useSlottedContext} from "react-aria-components/slots";

import {separatorVariants} from "../../../../styles/web/index.js";
import type {SeparatorVariants} from "../../../../styles/web/index.js";

/* -------------------------------------------------------------------------------------------------
 * Separator Root
 * -----------------------------------------------------------------------------------------------*/
interface SeparatorRootProps
  extends ComponentPropsWithRef<typeof SeparatorPrimitive>, SeparatorVariants {
  /** Whether the divider is purely visual and hidden from assistive technology. @default false */
  isDecorative?: boolean;
}

const SeparatorRoot = ({
  className,
  isDecorative = false,
  orientation,
  render,
  variant,
  ...props
}: SeparatorRootProps) => {
  const context = useSlottedContext(SeparatorContext, props.slot);
  const resolvedRender = render ?? context?.render;
  const resolvedOrientation = orientation ?? context?.orientation ?? "horizontal";
  const elementType = props.elementType ?? context?.elementType ?? "div";
  const resolvedClassName = useMemo(
    () =>
      separatorVariants({
        className,
        orientation: resolvedOrientation,
        variant,
      }),
    [className, resolvedOrientation, variant],
  );

  return (
    <SeparatorPrimitive
      className={resolvedClassName}
      data-orientation={resolvedOrientation}
      data-slot="separator"
      orientation={resolvedOrientation}
      {...props}
      render={
        isDecorative
          ? (domProps, values) => {
              const decorativeProps = {
                ...domProps,
                "aria-hidden": true as const,
                "aria-orientation": undefined,
                role: "presentation",
              };

              return resolvedRender
                ? resolvedRender(decorativeProps, values)
                : React.createElement(
                    elementType === "hr" && resolvedOrientation === "vertical"
                      ? "div"
                      : elementType,
                    decorativeProps,
                  );
            }
          : resolvedRender
            ? // RAC omits the role for its default `<hr>`, which a custom render may replace.
              (domProps, values) => resolvedRender({role: "separator", ...domProps}, values)
            : undefined
      }
    />
  );
};

SeparatorRoot.displayName = "HeroUI.Separator";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {SeparatorRoot};

export type {SeparatorRootProps};
