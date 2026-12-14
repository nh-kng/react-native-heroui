/*
 * Derived from heroui-react/packages/react/src/components/header/header.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {ComponentPropsWithRef} from "react";

import {headerVariants} from "../../../../styles/web/components/header/header.styles.js";
import {useMemo} from "react";
import {Header as HeaderPrimitive} from "react-aria-components/Header";

/* -------------------------------------------------------------------------------------------------
 * Header Root
 * -----------------------------------------------------------------------------------------------*/
interface HeaderRootProps extends ComponentPropsWithRef<typeof HeaderPrimitive> {}

const HeaderRoot = ({children, className, ...rest}: HeaderRootProps) => {
  const resolvedClassName = useMemo(() => headerVariants({className}), [className]);

  return (
    <HeaderPrimitive className={resolvedClassName} data-slot="header" {...rest}>
      {children}
    </HeaderPrimitive>
  );
};

HeaderRoot.displayName = "HeroUI.Header";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {HeaderRoot};

export type {HeaderRootProps};
