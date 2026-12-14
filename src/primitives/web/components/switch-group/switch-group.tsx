/*
 * Derived from heroui-react/packages/react/src/components/switch-group/switch-group.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {DOMRenderProps} from "../../utils/dom.js";
import type {SwitchGroupVariants} from "../../../../styles/web/components/switch-group/switch-group.styles.js";
import type {ReactNode} from "react";

import {switchGroupVariants} from "../../../../styles/web/components/switch-group/switch-group.styles.js";
import React from "react";

import {dom} from "../../utils/dom.js";

/* -------------------------------------------------------------------------------------------------
 * Switch Group Root
 * -----------------------------------------------------------------------------------------------*/
interface SwitchGroupRootProps<
  E extends keyof React.JSX.IntrinsicElements = "div",
> extends DOMRenderProps<E, undefined> {
  children?: ReactNode;
  className?: string;
  /** Layout orientation. */
  orientation?: SwitchGroupVariants["orientation"];
}

const SwitchGroupRoot = <E extends keyof React.JSX.IntrinsicElements = "div">({
  children,
  className,
  orientation,
  ...props
}: SwitchGroupRootProps<E> &
  Omit<React.JSX.IntrinsicElements[E], keyof SwitchGroupRootProps<E>>) => {
  const slots = React.useMemo(() => switchGroupVariants({orientation}), [orientation]);

  return (
    <dom.div data-slot="switch-group" {...(props as any)} className={slots.base({className})}>
      <dom.div className={slots.items()} data-slot="switch-group-items">
        {children}
      </dom.div>
    </dom.div>
  );
};

SwitchGroupRoot.displayName = "HeroUI.SwitchGroup";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {SwitchGroupRoot};

export type {SwitchGroupRootProps};
