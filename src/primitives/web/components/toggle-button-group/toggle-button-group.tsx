/*
 * Derived from heroui-react/packages/react/src/components/toggle-button-group/toggle-button-group.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {DOMRenderProps} from "../../utils/dom.js";
import type {ToggleButtonGroupVariants} from "../../../../styles/web/components/toggle-button-group/toggle-button-group.styles.js";
import type {ToggleButtonVariants} from "../../../../styles/web/components/toggle-button/toggle-button.styles.js";
import type {ComponentPropsWithRef} from "react";

import {toggleButtonGroupVariants} from "../../../../styles/web/components/toggle-button-group/toggle-button-group.styles.js";
import React, {createContext, use} from "react";
import {useSlottedContext} from "react-aria-components/slots";
import {
  ToggleButtonGroupContext as RACToggleButtonGroupContext,
  ToggleButtonGroup as ToggleButtonGroupPrimitive,
} from "react-aria-components/ToggleButtonGroup";

import {composeSlotClassName, useResolvedClassName} from "../../utils/index.js";
import {dom} from "../../utils/dom.js";

/* -------------------------------------------------------------------------------------------------
 * ToggleButtonGroup Context
 * -----------------------------------------------------------------------------------------------*/
type ToggleButtonGroupContext = {
  slots?: ReturnType<typeof toggleButtonGroupVariants>;
  size?: ToggleButtonVariants["size"];
  isDisabled?: boolean;
};

const ToggleButtonGroupContext = createContext<ToggleButtonGroupContext>({});

// Property name to mark direct children of ToggleButtonGroup
export const TOGGLE_BUTTON_GROUP_CHILD = "__toggle_button_group_child";

/* -------------------------------------------------------------------------------------------------
 * ToggleButtonGroup Root
 * -----------------------------------------------------------------------------------------------*/
interface ToggleButtonGroupRootProps
  extends ComponentPropsWithRef<typeof ToggleButtonGroupPrimitive>, ToggleButtonGroupVariants {
  /** Size to propagate to all child ToggleButtons */
  size?: ToggleButtonVariants["size"];
  /** Whether the group buttons are visually separated (detached) instead of connected */
  isDetached?: boolean;
}

const ToggleButtonGroupRoot = ({
  children,
  className,
  fullWidth,
  isDetached = false,
  isDisabled,
  orientation: orientationProp,
  render,
  size,
  ...rest
}: ToggleButtonGroupRootProps) => {
  const racContext = useSlottedContext(RACToggleButtonGroupContext, rest.slot);
  const resolvedRender = render ?? racContext?.render;
  const orientation = orientationProp ?? racContext?.orientation ?? "horizontal";

  const slots = React.useMemo(
    () => toggleButtonGroupVariants({fullWidth, isDetached, orientation}),
    [fullWidth, isDetached, orientation],
  );
  const contextValue = React.useMemo(() => ({slots, size, isDisabled}), [slots, size, isDisabled]);

  return (
    <ToggleButtonGroupContext value={contextValue}>
      <ToggleButtonGroupPrimitive
        className={useResolvedClassName(className, slots.base())}
        data-slot="toggle-button-group"
        isDisabled={isDisabled}
        orientation={orientation}
        {...rest}
        render={(domProps, values) => {
          // Custom renderers may supply their own semantic role.
          if (resolvedRender) return resolvedRender(domProps, values);

          // RAC changes nested toolbars to groups, which do not support aria-orientation.
          const groupProps = {
            ...domProps,
            "aria-orientation":
              domProps.role === "group" ? undefined : domProps["aria-orientation"],
          };

          return <div {...groupProps} />;
        }}
      >
        {children}
      </ToggleButtonGroupPrimitive>
    </ToggleButtonGroupContext>
  );
};

ToggleButtonGroupRoot.displayName = "HeroUI.ToggleButtonGroup";

/* -------------------------------------------------------------------------------------------------
 * ToggleButtonGroup Separator
 * -----------------------------------------------------------------------------------------------*/
interface ToggleButtonGroupSeparatorProps<
  E extends keyof React.JSX.IntrinsicElements = "span",
> extends DOMRenderProps<E, undefined> {
  className?: string;
}

const ToggleButtonGroupSeparator = <E extends keyof React.JSX.IntrinsicElements = "span">({
  className,
  ...props
}: ToggleButtonGroupSeparatorProps<E> &
  Omit<React.JSX.IntrinsicElements[E], keyof ToggleButtonGroupSeparatorProps<E>>) => {
  const {slots} = use(ToggleButtonGroupContext);

  return (
    <dom.span
      aria-hidden="true"
      className={composeSlotClassName(slots?.separator, className)}
      data-slot="toggle-button-group-separator"
      {...(props as any)}
    />
  );
};

ToggleButtonGroupSeparator.displayName = "HeroUI.ToggleButtonGroup.Separator";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {ToggleButtonGroupRoot, ToggleButtonGroupSeparator, ToggleButtonGroupContext};

export type {ToggleButtonGroupRootProps, ToggleButtonGroupSeparatorProps};
