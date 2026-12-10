/*
 * Derived from heroui-react/packages/react/src/components/list-box/list-box.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {ComponentPropsWithRef} from "react";
import React from "react";
import {ListBox as ListBoxPrimitive} from "react-aria-components/ListBox";

import {listboxVariants} from "../../../../styles/web/index.js";
import type {ListBoxVariants} from "../../../../styles/web/index.js";
import {useResolvedClassName} from "../../utils/index.js";

/* -------------------------------------------------------------------------------------------------
 * ListBox Root
 * -----------------------------------------------------------------------------------------------*/
interface ListBoxRootProps<T extends object>
  extends ComponentPropsWithRef<typeof ListBoxPrimitive<T>>, ListBoxVariants {
  className?: string;
}

function ListBoxRoot<T extends object>({className, variant, ...props}: ListBoxRootProps<T>) {
  const styles = React.useMemo(() => listboxVariants({variant}), [variant]);

  return (
    <ListBoxPrimitive
      className={useResolvedClassName(className, styles)}
      data-slot="list-box"
      {...props}
    />
  );
}

ListBoxRoot.displayName = "HeroUI.ListBox";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {ListBoxRoot};

export type {ListBoxRootProps};
