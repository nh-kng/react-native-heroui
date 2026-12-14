/*
 * Derived from heroui-react/packages/react/src/components/disclosure-group/disclosure-group.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {DisclosureGroupVariants} from "../../../../styles/web/components/disclosure-group/disclosure-group.styles.js";
import type {ComponentPropsWithRef} from "react";

import {disclosureGroupVariants} from "../../../../styles/web/components/disclosure-group/disclosure-group.styles.js";
import React, {createContext} from "react";
import {DisclosureGroup as DisclosureGroupPrimitive} from "react-aria-components/DisclosureGroup";

import {useResolvedClassName} from "../../utils/compose.js";

/* -------------------------------------------------------------------------------------------------
 * Disclosure Group Context
 * -----------------------------------------------------------------------------------------------*/
type DisclosureGroupContext = {
  slots?: ReturnType<typeof disclosureGroupVariants>;
};

const DisclosureGroupContext = createContext<DisclosureGroupContext>({});

/* -------------------------------------------------------------------------------------------------
 * Disclosure Group Root
 * -----------------------------------------------------------------------------------------------*/
interface DisclosureGroupRootProps
  extends ComponentPropsWithRef<typeof DisclosureGroupPrimitive>, DisclosureGroupVariants {}

const DisclosureGroupRoot = ({children, className, ...props}: DisclosureGroupRootProps) => {
  const slots = React.useMemo(() => disclosureGroupVariants({}), []);

  const contextValue = React.useMemo(() => ({slots}), [slots]);

  return (
    <DisclosureGroupContext value={contextValue}>
      <DisclosureGroupPrimitive
        data-slot="disclosure-group"
        {...props}
        className={useResolvedClassName(className, slots.base())}
      >
        {children}
      </DisclosureGroupPrimitive>
    </DisclosureGroupContext>
  );
};

DisclosureGroupRoot.displayName = "HeroUI.DisclosureGroup";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {DisclosureGroupRoot};

export type {DisclosureGroupRootProps};
