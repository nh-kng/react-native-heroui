/*
 * Derived from heroui-react/packages/react/src/components/color-input-group/color-input-group.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {DOMRenderProps} from "../../utils/dom.js";
import type {ColorInputGroupVariants} from "../../../../styles/web/components/color-input-group/color-input-group.styles.js";
import type {ComponentPropsWithRef, ReactNode} from "react";

import {colorInputGroupVariants} from "../../../../styles/web/components/color-input-group/color-input-group.styles.js";
import React, {createContext, use} from "react";
import {Group as GroupPrimitive} from "react-aria-components/Group";
import {Input as InputPrimitive} from "react-aria-components/Input";

import {composeSlotClassName, useResolvedClassName} from "../../utils/compose.js";
import {dom} from "../../utils/dom.js";

/* -------------------------------------------------------------------------------------------------
 * ColorInputGroup Context
 * -----------------------------------------------------------------------------------------------*/
type ColorInputGroupContext = {
  slots?: ReturnType<typeof colorInputGroupVariants>;
};

const ColorInputGroupContext = createContext<ColorInputGroupContext>({});

/* -------------------------------------------------------------------------------------------------
 * ColorInputGroup Root
 * -----------------------------------------------------------------------------------------------*/
interface ColorInputGroupRootProps
  extends ComponentPropsWithRef<typeof GroupPrimitive>, ColorInputGroupVariants {}

const ColorInputGroupRoot = ({
  children,
  className,
  fullWidth,
  variant,
  ...props
}: ColorInputGroupRootProps) => {
  const slots = React.useMemo(
    () => colorInputGroupVariants({fullWidth, variant}),
    [fullWidth, variant],
  );
  const contextValue = React.useMemo(() => ({slots}), [slots]);

  return (
    <ColorInputGroupContext value={contextValue}>
      <GroupPrimitive
        className={useResolvedClassName(className, slots?.base())}
        data-slot="color-input-group"
        {...props}
      >
        {children}
      </GroupPrimitive>
    </ColorInputGroupContext>
  );
};

ColorInputGroupRoot.displayName = "HeroUI.ColorInputGroup";

/* -------------------------------------------------------------------------------------------------
 * ColorInputGroup Prefix
 * -----------------------------------------------------------------------------------------------*/
interface ColorInputGroupPrefixProps<
  E extends keyof React.JSX.IntrinsicElements = "div",
> extends DOMRenderProps<E, undefined> {
  children?: ReactNode;
  className?: string;
}

const ColorInputGroupPrefix = <E extends keyof React.JSX.IntrinsicElements = "div">({
  children,
  className,
  ...props
}: ColorInputGroupPrefixProps<E> &
  Omit<React.JSX.IntrinsicElements[E], keyof ColorInputGroupPrefixProps<E>>) => {
  const {slots} = use(ColorInputGroupContext);

  return (
    <dom.div
      className={composeSlotClassName(slots?.prefix, className)}
      data-slot="color-input-group-prefix"
      {...(props as any)}
    >
      {children}
    </dom.div>
  );
};

ColorInputGroupPrefix.displayName = "HeroUI.ColorInputGroup.Prefix";

/* -------------------------------------------------------------------------------------------------
 * ColorInputGroup Input
 * -----------------------------------------------------------------------------------------------*/
interface ColorInputGroupInputProps extends ComponentPropsWithRef<typeof InputPrimitive> {
  className?: string;
}

const ColorInputGroupInput = ({className, ...props}: ColorInputGroupInputProps) => {
  const {slots} = use(ColorInputGroupContext);

  return (
    <InputPrimitive
      className={useResolvedClassName(className, slots?.input())}
      data-slot="color-input-group-input"
      {...props}
    />
  );
};

ColorInputGroupInput.displayName = "HeroUI.ColorInputGroup.Input";

/* -------------------------------------------------------------------------------------------------
 * ColorInputGroup Suffix
 * -----------------------------------------------------------------------------------------------*/
interface ColorInputGroupSuffixProps<
  E extends keyof React.JSX.IntrinsicElements = "div",
> extends DOMRenderProps<E, undefined> {
  children?: ReactNode;
  className?: string;
}

const ColorInputGroupSuffix = <E extends keyof React.JSX.IntrinsicElements = "div">({
  children,
  className,
  ...props
}: ColorInputGroupSuffixProps<E> &
  Omit<React.JSX.IntrinsicElements[E], keyof ColorInputGroupSuffixProps<E>>) => {
  const {slots} = use(ColorInputGroupContext);

  return (
    <dom.div
      className={composeSlotClassName(slots?.suffix, className)}
      data-slot="color-input-group-suffix"
      {...(props as any)}
    >
      {children}
    </dom.div>
  );
};

ColorInputGroupSuffix.displayName = "HeroUI.ColorInputGroup.Suffix";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {ColorInputGroupRoot, ColorInputGroupInput, ColorInputGroupPrefix, ColorInputGroupSuffix};

export type {
  ColorInputGroupRootProps,
  ColorInputGroupInputProps,
  ColorInputGroupPrefixProps,
  ColorInputGroupSuffixProps,
};
