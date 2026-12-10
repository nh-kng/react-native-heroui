/*
 * Derived from heroui-react/packages/react/src/components/description/description.tsx at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
"use client";

import type {ComponentPropsWithRef} from "react";
import {useMemo} from "react";
import type {TextProps} from "react-aria-components/Text";
import {Text} from "react-aria-components/Text";

import {descriptionVariants} from '../../../../styles/web/components/description/description.styles.js';
import type {DescriptionVariants} from '../../../../styles/web/components/description/description.styles.js';
import {useHasTextSlot} from "../../utils/use-has-text-slot.js";

/* -------------------------------------------------------------------------------------------------
 * Description Root
 * -----------------------------------------------------------------------------------------------*/
interface DescriptionRootProps
  extends ComponentPropsWithRef<typeof Text>, TextProps, DescriptionVariants {}

const DescriptionRoot = ({children, className, ...rest}: DescriptionRootProps) => {
  const resolvedClassName = useMemo(() => descriptionVariants({className}), [className]);
  const hasDescription = useHasTextSlot("description");

  if (!hasDescription) {
    return null;
  }

  return (
    <Text className={resolvedClassName} data-slot="description" slot="description" {...rest}>
      {children}
    </Text>
  );
};

DescriptionRoot.displayName = "HeroUI.Description";

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -----------------------------------------------------------------------------------------------*/
export {DescriptionRoot};

export type {DescriptionRootProps};
