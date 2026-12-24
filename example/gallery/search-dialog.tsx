import { Button, Modal, Spinner } from '@nh-kng/react-native-heroui';
import { usePathname, useRouter } from 'expo-router';
import { lazy, Suspense, useState } from 'react';
import { Platform, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from './icons';
import { pagePath } from './routes';
import type { PageId } from './sidebar';

const SearchPanel = lazy(() => import('./search-panel'));
const label = 'Search documentation';

/** Header search: a centered dialog on web and a full-screen one on iOS and Android. */
export function SearchDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  const openPage = (page: PageId) => {
    const path = pagePath(page);
    setIsOpen(false);
    if (path !== pathname) router.push(path);
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
      <Modal.Trigger>
        <Button
          isIconOnly
          variant="tertiary"
          className="rounded-full"
          webProps={{ 'aria-label': label }}
          nativeProps={{ accessibilityLabel: label }}>
          <Icon name="search" />
        </Button>
      </Modal.Trigger>
      <Modal.Content
        accessibilityLabel={label}
        size={Platform.OS === 'web' ? 'lg' : 'full'}
        placement="center"
        variant={Platform.OS === 'web' ? 'blur' : 'opaque'}
        className="p-0 web:h-[min(512px,100%)] web:w-[min(640px,calc(100vw-2rem))] web:max-w-none web:overflow-hidden"
        nativeProps={{
          content: {
            // A height relative to the keyboard-avoiding parent keeps results above the keyboard.
            style: {
              height: '100%',
              minHeight: 0,
              paddingTop: insets.top + 8,
              paddingBottom: insets.bottom,
            },
          },
        }}>
        <Suspense
          fallback={
            <View className="flex-1 items-center justify-center">
              <Spinner />
            </View>
          }>
          <SearchPanel onSelect={openPage} />
        </Suspense>
      </Modal.Content>
    </Modal>
  );
}
