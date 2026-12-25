import { Skeleton } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const filterWidths = ['w-10', 'w-24', 'w-16'];
const rowWidths = [
  ['w-24', 'w-11/12'],
  ['w-20', 'w-4/5'],
  ['w-28', 'w-3/5'],
  ['w-32', 'w-3/4'],
  ['w-16', 'w-4/5'],
  ['w-20', 'w-3/5'],
];

/** Shown while the search panel's code loads; follows the panel's layout. */
export function SearchSkeleton() {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Loading search"
      className="min-h-0 flex-1 overflow-hidden">
      <View className="h-[60px] flex-row items-center gap-3 border-b border-border/60 px-4 pb-3 web:h-[57px] web:pr-3 web:pb-0">
        <Skeleton className="size-4 rounded-full" />
        <View className="min-w-0 flex-1">
          <Skeleton className="h-4 w-52 max-w-full rounded-lg" />
        </View>
        <Skeleton className="size-6 rounded-full" />
      </View>
      <View className="flex-row gap-1 px-3 pt-2">
        {filterWidths.map((width) => (
          <Skeleton key={width} className={`h-8 rounded-full ${width}`} />
        ))}
      </View>
      <View className="px-5 pt-4">
        <Skeleton className="h-3 w-16 rounded-lg" />
      </View>
      <View className="mt-2.5 min-h-0 flex-1 overflow-hidden px-2">
        {rowWidths.map(([title, summary], index) => (
          <View key={index} className="h-[54px] flex-row items-center gap-3 px-2.5">
            <Skeleton className="size-8 rounded-lg" />
            <View className="min-w-0 flex-1 gap-2">
              <Skeleton className={`h-3.5 rounded-lg ${title}`} />
              <Skeleton className={`h-3 rounded-lg ${summary}`} />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}
