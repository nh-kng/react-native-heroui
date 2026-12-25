import { Skeleton } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

/** Placeholder with the same frame and stage as PreviewFrame, below a section heading. */
function PreviewPlaceholder() {
  return (
    <View className="gap-4">
      <Skeleton className="mt-4 h-8 w-40 rounded-lg" />
      <View className="rounded-[20px] bg-background-secondary p-2">
        <View className="min-h-[220px] items-center justify-center rounded-[14px] bg-background p-4 sm:p-8">
          <View className="w-full max-w-[480px] gap-4">
            <Skeleton className="h-10 w-full rounded-3xl" />
            <Skeleton className="h-3 w-4/5 rounded-lg" />
            <Skeleton className="h-3 w-3/5 rounded-lg" />
          </View>
        </View>
      </View>
    </View>
  );
}

/** Shown in place of example previews while their code loads. */
export function PreviewsSkeleton() {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Loading examples"
      className="gap-10">
      <PreviewPlaceholder />
      <PreviewPlaceholder />
    </View>
  );
}

/** Shown while a whole example page loads; follows the page's header and column layout. */
export function ExamplePageSkeleton() {
  return (
    <View className="min-h-0 flex-1 flex-row overflow-hidden">
      <View className="min-w-0 flex-1">
        <View className="w-full max-w-[892px] self-center px-4 pt-6 md:px-10 md:pt-10">
          <View className="gap-3 pb-8">
            <Skeleton className="h-4 w-48 rounded-lg" />
            <Skeleton className="h-10 w-56 rounded-lg" />
            <Skeleton className="h-4 w-4/5 rounded-lg" />
          </View>
          <PreviewsSkeleton />
        </View>
      </View>
      <View className="hidden w-[228px] xl:flex" />
    </View>
  );
}
