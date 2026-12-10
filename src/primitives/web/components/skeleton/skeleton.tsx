/*
 * Derived from heroui-react/packages/react/src/components/skeleton/skeleton.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import React from "react";

import type {SkeletonVariants} from "../../../../styles/web/index.js";
import {skeletonVariants} from "../../../../styles/web/index.js";
import {useCSSVariable} from "../../hooks/use-css-variable.js";
import type {DOMRenderProps} from "../../utils/dom.js";
import {dom} from "../../utils/dom.js";

/* -------------------------------------------------------------------------------------------------
 * Skeleton Root
 * -----------------------------------------------------------------------------------------------*/
interface SkeletonRootProps<
  E extends keyof React.JSX.IntrinsicElements = "div",
> extends DOMRenderProps<E, undefined> {
  className?: string;
  /** Animation type. */
  animationType?: SkeletonVariants["animationType"];
}

const SkeletonRoot = <E extends keyof React.JSX.IntrinsicElements = "div">({
  animationType,
  className,
  ...props
}: SkeletonRootProps<E> & Omit<React.JSX.IntrinsicElements[E], keyof SkeletonRootProps<E>>) => {
  // Use the new hook to get CSS variable value with SSR support
  const resolvedAnimationType = useCSSVariable("--skeleton-animation", animationType);
  const slots = React.useMemo(
    () =>
      skeletonVariants({
        animationType: resolvedAnimationType as SkeletonVariants["animationType"],
      }),
    [resolvedAnimationType],
  );
  const resolvedClassName = React.useMemo(() => slots.base({className}), [className, slots]);

  return <dom.div className={resolvedClassName} {...(props as any)} />;
};

SkeletonRoot.displayName = "HeroUI.Skeleton";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {SkeletonRoot};

export type {SkeletonRootProps};
