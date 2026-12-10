/*
 * Derived from heroui-react/packages/react/src/components/button/button.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {ComponentPropsWithRef} from "react";
import {use, useMemo} from "react";
import {Button as ButtonPrimitive} from "react-aria-components/Button";

import {buttonVariants} from '../../../../styles/web/components/button/button.styles.js';
import type {ButtonVariants} from '../../../../styles/web/components/button/button.styles.js';
import { useResolvedClassName } from '../../utils/compose.js';
import {BUTTON_GROUP_CHILD, ButtonGroupContext} from "../button-group/index.js";

/* -------------------------------------------------------------------------------------------------
 * Button Root
 * -----------------------------------------------------------------------------------------------*/
interface ButtonRootProps extends ComponentPropsWithRef<typeof ButtonPrimitive>, ButtonVariants {
  [BUTTON_GROUP_CHILD]?: boolean;
}

const ButtonRoot = ({
  children,
  className,
  fullWidth,
  isDisabled,
  isIconOnly,
  size,
  slot,
  style,
  variant,
  [BUTTON_GROUP_CHILD]: isButtonGroupChild,
  ...rest
}: ButtonRootProps) => {
  const buttonGroupContext = use(ButtonGroupContext);

  // Only use context if this button is a direct child of ButtonGroup
  const shouldUseContext = isButtonGroupChild === true;

  // Merge props with precedence: direct props > context props
  const finalSize = size ?? (shouldUseContext ? buttonGroupContext?.size : undefined);
  const finalVariant = variant ?? (shouldUseContext ? buttonGroupContext?.variant : undefined);
  const finalIsDisabled =
    isDisabled ?? (shouldUseContext ? buttonGroupContext?.isDisabled : undefined);
  const finalFullWidth =
    fullWidth ?? (shouldUseContext ? buttonGroupContext?.fullWidth : undefined);

  const styles = useMemo(
    () =>
      buttonVariants({
        fullWidth: finalFullWidth,
        isIconOnly,
        size: finalSize,
        variant: finalVariant,
      }),
    [finalFullWidth, finalSize, finalVariant, isIconOnly],
  );
  const resolvedClassName = useResolvedClassName(className, styles);

  return (
    <ButtonPrimitive
      className={resolvedClassName}
      data-slot="button"
      isDisabled={finalIsDisabled}
      slot={slot}
      style={style}
      {...rest}
    >
      {children}
    </ButtonPrimitive>
  );
};

ButtonRoot.displayName = "HeroUI.Button";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {ButtonRoot};

export type {ButtonRootProps};
