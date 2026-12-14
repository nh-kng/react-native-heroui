/*
 * Derived from heroui-react/packages/react/src/components/avatar-group/index.ts at a546e9e348361a2236dfaa54db6df7d6be714d76.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-react.txt.
 */
import type {ComponentProps} from "react";

import {AvatarGroupCount, AvatarGroupRoot} from "./avatar-group.js";

/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/
export const AvatarGroup = Object.assign(AvatarGroupRoot, {
  Root: AvatarGroupRoot,
  Count: AvatarGroupCount,
});

export type AvatarGroup = {
  Props: ComponentProps<typeof AvatarGroupRoot>;
  RootProps: ComponentProps<typeof AvatarGroupRoot>;
  CountProps: ComponentProps<typeof AvatarGroupCount>;
};

/* -------------------------------------------------------------------------------------------------
 * Named Component
 * -----------------------------------------------------------------------------------------------*/
export {AvatarGroupRoot, AvatarGroupCount};

export type {
  AvatarGroupRootProps,
  AvatarGroupRootProps as AvatarGroupProps,
  AvatarGroupCountProps,
} from "./avatar-group.js";

/* -------------------------------------------------------------------------------------------------
 * Context
 * -----------------------------------------------------------------------------------------------*/
export {AvatarGroupContext, AVATAR_GROUP_CHILD} from "./avatar-group.js";

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/
export {avatarGroupVariants} from "../../../../styles/web/components/avatar-group/avatar-group.styles.js";

export type {AvatarGroupVariants} from "../../../../styles/web/components/avatar-group/avatar-group.styles.js";
