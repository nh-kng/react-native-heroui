/*
 * Derived from heroui-react/packages/react/src/components/close-button/close-button.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {ComponentPropsWithRef} from "react";
import {useMemo} from "react";
import {ButtonContext, Button as ButtonPrimitive} from "react-aria-components/Button";
import {useSlottedContext} from "react-aria-components/slots";

import {closeButtonVariants} from "../../../../styles/web/index.js";
import type {CloseButtonVariants} from "../../../../styles/web/index.js";
import {useResolvedClassName} from "../../utils/index.js";
import {CloseIcon} from "../icons.js";

/* -------------------------------------------------------------------------------------------------
 * Close Button Root
 * -----------------------------------------------------------------------------------------------*/
interface CloseButtonRootProps
  extends ComponentPropsWithRef<typeof ButtonPrimitive>, CloseButtonVariants {}

const CloseButtonRoot = ({
  "aria-label": ariaLabel,
  children,
  className,
  slot,
  style,
  variant,
  ...rest
}: CloseButtonRootProps) => {
  const styles = useMemo(() => closeButtonVariants({variant}), [variant]);
  const slotProps = useSlottedContext(ButtonContext, slot);
  const resolvedAriaLabel =
    ariaLabel ??
    (rest["aria-labelledby"] != null ||
    (slotProps != null && (slotProps["aria-label"] != null || slotProps["aria-labelledby"] != null))
      ? undefined
      : "Close");

  return (
    <ButtonPrimitive
      aria-label={resolvedAriaLabel}
      className={useResolvedClassName(className, styles)}
      data-slot="close-button"
      slot={slot}
      style={style}
      type="button"
      {...rest}
    >
      {typeof children === "function"
        ? children
        : (children ?? <CloseIcon data-slot="close-button-icon" />)}
    </ButtonPrimitive>
  );
};

CloseButtonRoot.displayName = "HeroUI.CloseButton";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {CloseButtonRoot};

export type {CloseButtonRootProps};
