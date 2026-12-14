import { Spinner } from '@nh-kng/react-native-heroui';
import { lazy, Suspense } from 'react';
import { View } from 'react-native';

const SearchPage = lazy(() => import('../../gallery/search-page'));

export default function SearchRoute() {
  return (
    <Suspense
      fallback={
        <View className="flex-1 items-center justify-center">
          <Spinner />
        </View>
      }>
      <SearchPage />
    </Suspense>
  );
}
