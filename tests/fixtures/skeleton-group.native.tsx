import { SkeletonGroup, type SkeletonGroupItemProps, type SkeletonGroupProps } from '@nh-kng/react-native-heroui';
import { SkeletonGroup as Subpath } from '@nh-kng/react-native-heroui/skeleton-group';

export const sameExport: typeof SkeletonGroup = Subpath;
export const loading = (
  <SkeletonGroup.Root isLoading className="gap-2">
    <SkeletonGroup.Item className="size-10 rounded-full" />
    <SkeletonGroup.Item className="h-3 w-24 rounded-md">Ada Lovelace</SkeletonGroup.Item>
  </SkeletonGroup.Root>
);
export const placeholderOnly = <Subpath isLoading={false} isSkeletonOnly />;
export const nativeOptions = (
  <SkeletonGroup nativeProps={{ variant: 'pulse', style: { gap: 8 } }}>
    <SkeletonGroup.Item nativeProps={{ variant: 'none' }} className="h-4 w-32 rounded-md" />
  </SkeletonGroup>
);
// @ts-expect-error The shared isSkeletonOnly prop owns placeholder-only visibility.
export const nativeSkeletonOnly: SkeletonGroupProps = { nativeProps: { isSkeletonOnly: true } };
// @ts-expect-error Native group items cannot override the group loading state.
export const nativeItemLoading: SkeletonGroupItemProps = { nativeProps: { isLoading: false } };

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
