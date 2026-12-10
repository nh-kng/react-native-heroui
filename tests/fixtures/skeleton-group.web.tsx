import { createRef } from 'react';
import { SkeletonGroup, type SkeletonGroupItemProps, type SkeletonGroupProps, type SkeletonGroupRef, type SkeletonGroupItemRef } from '@nh-kng/react-native-heroui';
import { SkeletonGroup as Subpath } from '@nh-kng/react-native-heroui/skeleton-group';

export const sameExport: typeof SkeletonGroup = Subpath;
export const loading = (
  <SkeletonGroup.Root isLoading className="gap-2">
    <SkeletonGroup.Item className="size-10 rounded-full" />
    <SkeletonGroup.Item className="h-3 w-24 rounded-md">Ada Lovelace</SkeletonGroup.Item>
  </SkeletonGroup.Root>
);
export const placeholderOnly = <Subpath isLoading={false} isSkeletonOnly />;
export const rootRef = createRef<SkeletonGroupRef>();
export const itemRef = createRef<SkeletonGroupItemRef>();
export const withRefs = (
  <SkeletonGroup ref={rootRef} webProps={{ 'aria-label': 'Profile' }}>
    <SkeletonGroup.Item ref={itemRef} className="h-4 w-32 rounded-md" />
  </SkeletonGroup>
);
export const webBusy: SkeletonGroupProps = { webProps: { 'aria-busy': true } };
// @ts-expect-error Platform props cannot replace the public ref.
export const webRef: SkeletonGroupProps = { webProps: { ref: null } };

// @ts-expect-error Items inherit loading state from the nearest group.
export const itemLoading = <SkeletonGroup.Item isLoading={false} />;
// @ts-expect-error Platform props cannot replace the public className.
export const rootClassName: SkeletonGroupProps = { webProps: { className: 'hidden' } };
// @ts-expect-error Platform props cannot replace group loading state.
export const rootLoading: SkeletonGroupProps = { nativeProps: { isLoading: false } };
// @ts-expect-error Web item options cannot override the group loading state.
export const webItemLoading: SkeletonGroupItemProps = { webProps: { isLoading: false } };
// @ts-expect-error Platform props cannot replace item children.
export const itemChildren: SkeletonGroupItemProps = { nativeProps: { children: 'Other' } };
