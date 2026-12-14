/*
 * Derived from heroui-react/packages/react/src/components/toggle-button/toggle-button.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {ToggleButtonVariants} from "../../../../styles/web/components/toggle-button/toggle-button.styles.js";
import type {ComponentPropsWithRef} from "react";

import {toggleButtonVariants} from "../../../../styles/web/components/toggle-button/toggle-button.styles.js";
import {use, useMemo} from "react";
import {ToggleButton as ToggleButtonPrimitive} from "react-aria-components/ToggleButton";

import {useResolvedClassName} from "../../utils/index.js";
import {ToggleButtonGroupContext} from "../toggle-button-group/index.js";

/* -------------------------------------------------------------------------------------------------
 * ToggleButton Root
 * -----------------------------------------------------------------------------------------------*/
interface ToggleButtonRootProps
  extends ComponentPropsWithRef<typeof ToggleButtonPrimitive>, ToggleButtonVariants {}

const ToggleButtonRoot = ({
  children,
  className,
  fullWidth,
  isIconOnly,
  size,
  style,
  variant,
  ...rest
}: ToggleButtonRootProps) => {
  const groupContext = use(ToggleButtonGroupContext);

  // Merge props with precedence: direct props > context props
  const finalSize = size ?? groupContext?.size;

  const styles = useMemo(
    () =>
      toggleButtonVariants({
        fullWidth,
        isIconOnly,
        size: finalSize,
        variant,
      }),
    [finalSize, fullWidth, isIconOnly, variant],
  );
  const resolvedClassName = useResolvedClassName(className, styles);

  return (
    <ToggleButtonPrimitive
      className={resolvedClassName}
      data-slot="toggle-button"
      style={style}
      {...rest}
    >
      {children}
    </ToggleButtonPrimitive>
  );
};

ToggleButtonRoot.displayName = "HeroUI.ToggleButton";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {ToggleButtonRoot};

export type {ToggleButtonRootProps};
