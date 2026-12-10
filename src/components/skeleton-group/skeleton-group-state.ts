export interface SkeletonGroupState {
  isLoading: boolean;
}

export const SKELETON_GROUP_ITEM_ERROR = 'SkeletonGroup.Item must be used within a SkeletonGroup';

export function isSkeletonGroupHidden(isLoading: boolean, isSkeletonOnly: boolean) {
  return isSkeletonOnly && !isLoading;
}

export function skeletonGroupItemLoading(group: SkeletonGroupState | null) {
  if (!group) throw new Error(SKELETON_GROUP_ITEM_ERROR);
  return group.isLoading;
}
