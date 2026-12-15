import { Button, PressableFeedback, SearchField, Typography } from '@nh-kng/react-native-heroui';
import { usePathname, useRouter } from 'expo-router';
import type { DrawerContentComponentProps, DrawerHeaderProps } from 'expo-router/drawer';
import { useDeferredValue, useMemo, useState } from 'react';
import { FlatList, Platform, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { withUniwind } from 'uniwind';

import { AppearanceControl } from './appearance-control';
import { Icon } from './icons';
import { pageAtPath, pagePath } from './routes';
import { isSamePage, pageKey, pageTitle, sidebar, type PageId } from './sidebar';
import { useGalleryTheme } from './theme';

export type { ComponentName } from './component-names';
export type { ThemeControlsProps } from './theme';

export const SIDEBAR_BREAKPOINT = 768;
export const SIDEBAR_WIDTH = 264;

const StyledSafeAreaView = withUniwind(SafeAreaView);
const navigationItemHeight = Platform.OS === 'web' ? 'h-9 md:h-8' : 'h-11';

function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <View className="min-w-0 flex-1 flex-row items-center gap-2">
      <Icon name="brand" size={24} />
      <Typography.Paragraph weight="semibold">HeroUI</Typography.Paragraph>
      {!compact && (
        <View className="rounded-full bg-background-secondary px-2 py-0.5">
          <Typography.Paragraph type="body-xs" color="muted">
            React Native adapter
          </Typography.Paragraph>
        </View>
      )}
    </View>
  );
}

export function IconButton({
  icon,
  label,
  onPress,
}: {
  icon: 'menu' | 'close' | 'arrow-left' | 'search';
  label: string;
  onPress: () => void;
}) {
  return (
    <Button
      isIconOnly
      variant="tertiary"
      className="rounded-full"
      onPress={onPress}
      webProps={{ 'aria-label': label }}
      nativeProps={{ accessibilityLabel: label }}>
      <Icon name={icon} />
    </Button>
  );
}

export function GalleryHeader({ navigation }: DrawerHeaderProps) {
  const { width } = useWindowDimensions();
  const router = useRouter();
  const pathname = usePathname();
  const compact = width < SIDEBAR_BREAKPOINT;
  const searching = pathname === '/search';
  const showBack = searching || (compact && pathname !== '/' && pathname !== '/components');
  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.navigate('/components');
  };

  return (
    <StyledSafeAreaView edges={['top']} className="bg-background">
      <View
        className={`flex-row items-center gap-3 border-b border-border/60 px-4 ${compact ? 'h-14' : 'h-16 md:px-8'}`}>
        {showBack ? (
          <IconButton icon="arrow-left" label="Go back" onPress={goBack} />
        ) : (
          compact && (
            <IconButton
              icon="menu"
              label="Open navigation"
              onPress={() => navigation.openDrawer()}
            />
          )
        )}
        <Wordmark compact={width < 400} />
        {!searching && (
          <IconButton
            icon="search"
            label="Search documentation"
            onPress={() => router.push({ pathname: '/search', params: { from: pathname } })}
          />
        )}
      </View>
    </StyledSafeAreaView>
  );
}

export function GalleryDrawer({ navigation }: DrawerContentComponentProps) {
  const { width } = useWindowDimensions();
  const pathname = usePathname();
  const selected = pageAtPath(pathname);
  const router = useRouter();
  const theme = useGalleryTheme();
  const compact = width < SIDEBAR_BREAKPOINT;

  return (
    <StyledSafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="h-14 flex-row items-center gap-2 border-b border-border/60 px-5 md:h-16">
        <Typography.Paragraph weight="medium" color="muted" className="flex-1">
          Browse
        </Typography.Paragraph>
        {compact && (
          <IconButton
            icon="close"
            label="Close navigation"
            onPress={() => navigation.closeDrawer()}
          />
        )}
      </View>
      <Navigation
        selected={selected}
        onSelect={(page) => {
          if (compact) navigation.closeDrawer();
          if (pagePath(page) !== pathname) router.push(pagePath(page));
        }}
      />
      <View className="border-t border-border/60 p-4">
        <AppearanceControl {...theme} className="w-full" />
      </View>
    </StyledSafeAreaView>
  );
}

export function GallerySearchField({
  value,
  onChangeText,
  label,
  autoFocus,
}: {
  value: string;
  onChangeText: (value: string) => void;
  label: string;
  autoFocus?: boolean;
}) {
  return (
    <SearchField value={value} onChangeText={onChangeText} className="w-full">
      <SearchField.Group className="rounded-full">
        <SearchField.SearchIcon />
        <SearchField.Input
          placeholder={label}
          webProps={{ 'aria-label': label, autoFocus }}
          nativeProps={{ accessibilityLabel: label, autoFocus }}
        />
        <SearchField.ClearButton />
      </SearchField.Group>
    </SearchField>
  );
}

export function matchesComponentName(page: PageId, query: string) {
  const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (page.kind !== 'component') return false;
  const filter = normalize(query);
  return filter ? normalize(page.id).includes(filter) : query.trim() === '';
}

type NavigationRow =
  | { key: string; title: string; type: 'section' | 'group' }
  | { key: string; page: PageId; type: 'page' };

function Navigation({
  selected,
  onSelect,
}: {
  selected?: PageId;
  onSelect: (page: PageId) => void;
}) {
  const [query, setQuery] = useState('');
  const filter = useDeferredValue(query.trim());
  const rows = useMemo(
    () =>
      sidebar.flatMap<NavigationRow>((section) => {
        const groups = section.groups.flatMap<NavigationRow>((group) => {
          const pages = filter
            ? group.pages.filter((page) => matchesComponentName(page, filter))
            : group.pages;
          return pages.length
            ? [
                { key: `${section.title}/${group.title}`, title: group.title, type: 'group' },
                ...pages.map((page): NavigationRow => ({ key: pageKey(page), page, type: 'page' })),
              ]
            : [];
        });
        return groups.length
          ? [{ key: section.title, title: section.title, type: 'section' }, ...groups]
          : [];
      }),
    [filter]
  );

  return (
    <View className="min-h-0 flex-1">
      <View className="p-3">
        <GallerySearchField label="Filter components" value={query} onChangeText={setQuery} />
      </View>
      <FlatList
        style={{ flex: 1, minHeight: 0 }}
        contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 24 }}
        keyboardShouldPersistTaps="handled"
        data={rows}
        ListEmptyComponent={
          <Typography.Paragraph type="body-sm" color="muted">
            No components found.
          </Typography.Paragraph>
        }
        renderItem={({ item }) => {
          if (item.type !== 'page') {
            return (
              <View className={item.type === 'section' ? 'px-2 pb-2 pt-6' : 'px-2 pb-1 pt-3'}>
                <Typography.Paragraph
                  type={item.type === 'section' ? 'body-xs' : 'body-sm'}
                  color={item.type === 'section' ? 'default' : 'muted'}
                  weight={item.type === 'section' ? 'semibold' : 'normal'}
                  className={item.type === 'section' ? 'uppercase tracking-wider' : undefined}>
                  {item.title}
                </Typography.Paragraph>
              </View>
            );
          }
          const active = selected !== undefined && isSamePage(item.page, selected);
          return (
            <PressableFeedback
              nativeProps={{ 'aria-selected': active }}
              webProps={{ 'aria-current': active ? 'page' : undefined }}
              onPress={() => onSelect(item.page)}
              className={`w-full ${navigationItemHeight} justify-center rounded-lg px-2 ${active ? 'bg-accent-soft' : ''}`}>
              <PressableFeedback.Highlight />
              <Typography.Paragraph
                type="body-sm"
                className={active ? 'text-accent-soft-foreground' : 'text-foreground'}
                weight={active ? 'medium' : 'normal'}>
                {pageTitle(item.page)}
              </Typography.Paragraph>
            </PressableFeedback>
          );
        }}
      />
    </View>
  );
}
