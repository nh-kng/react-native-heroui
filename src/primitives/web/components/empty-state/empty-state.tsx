/*
 * Derived from heroui-react/packages/react/src/components/empty-state/empty-state.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {DOMRenderProps} from "../../utils/dom.js";
import type {ReactNode} from "react";

import {emptyStateVariants} from "../../../../styles/web/components/empty-state/empty-state.styles.js";
import React, {useMemo} from "react";

import {dom} from "../../utils/dom.js";

/* -------------------------------------------------------------------------------------------------
 * EmptyState Root
 * -----------------------------------------------------------------------------------------------*/
interface EmptyStateRootProps<
  E extends keyof React.JSX.IntrinsicElements = "div",
> extends DOMRenderProps<E, undefined> {
  children?: ReactNode;
  className?: string;
}

const EmptyStateRoot = <E extends keyof React.JSX.IntrinsicElements = "div">({
  children,
  className,
  ...rest
}: EmptyStateRootProps<E> & Omit<React.JSX.IntrinsicElements[E], keyof EmptyStateRootProps<E>>) => {
  const resolvedClassName = useMemo(() => emptyStateVariants({className}), [className]);

  return (
    <dom.div className={resolvedClassName} data-slot="empty-state" {...(rest as any)}>
      {children || "No results found"}
    </dom.div>
  );
};

EmptyStateRoot.displayName = "HeroUI.EmptyState";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {EmptyStateRoot};

export type {EmptyStateRootProps};
