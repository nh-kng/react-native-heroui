/*
 * Derived from heroui-react/packages/react/src/components/menu/menu.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {MenuVariants} from "../../../../styles/web/components/menu/menu.styles.js";
import type {ComponentPropsWithRef} from "react";

import {menuVariants} from "../../../../styles/web/components/menu/menu.styles.js";
import React from "react";
import {Menu as MenuPrimitive} from "react-aria-components/Menu";

import {useResolvedClassName} from "../../utils/index.js";

/* -------------------------------------------------------------------------------------------------
 * Menu Root
 * -----------------------------------------------------------------------------------------------*/
interface MenuRootProps<T extends object>
  extends ComponentPropsWithRef<typeof MenuPrimitive<T>>, MenuVariants {
  className?: string;
}

function MenuRoot<T extends object>({className, ...props}: MenuRootProps<T>) {
  const styles = React.useMemo(() => menuVariants(), []);

  return (
    <MenuPrimitive
      className={useResolvedClassName(className, styles)}
      data-slot="menu"
      {...props}
    />
  );
}

MenuRoot.displayName = "HeroUI.Menu";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {MenuRoot};

export type {MenuRootProps};
