import { Button } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

import { Icon } from './icons';
import { isSamePage, pageOrder, pageTitle, type PageId } from './sidebar';

export function FooterNavigation({
  page,
  onSelect,
}: {
  page: PageId;
  onSelect: (page: PageId) => void;
}) {
  const index = pageOrder.findIndex((item) => isSamePage(item, page));
  const previous = pageOrder[index - 1];
  const next = pageOrder[index + 1];

  return (
    <View className="flex-row flex-wrap justify-between gap-3 pt-14">
      <View className="shrink">
        {previous && (
          <Button
            variant="secondary"
            size="sm"
            className="rounded-full"
            onPress={() => onSelect(previous)}>
            <Icon name="arrow-left" size={14} />
            <Button.Label>{pageTitle(previous)}</Button.Label>
          </Button>
        )}
      </View>
      {next && (
        <Button
          variant="secondary"
          size="sm"
          className="ms-auto shrink rounded-full"
          onPress={() => onSelect(next)}>
          <Button.Label>{pageTitle(next)}</Button.Label>
          <Icon name="arrow-right" size={14} />
        </Button>
      )}
    </View>
  );
}
