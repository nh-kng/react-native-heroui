import { PressableFeedback, Typography } from '@nh-kng/react-native-heroui';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { withUniwind } from 'uniwind';

import { AppearanceControl } from './appearance-control';
import { ComponentExamples } from './component-examples';
import { docsPageSlug, type DocsExamplesName } from './docs-examples';
import { TocProvider, useHeadingOffsets, useTocRegistry, type TocEntry } from './docs-page';
import { expandedPages, isExpandedName } from './expanded/pages';
import { GuidePage, guides } from './guides';
import { Icon } from './icons';
import { Navigation, Wordmark, type ComponentName, type ThemeControlsProps } from './navigation';
import {
  componentDescription,
  isSamePage,
  pageGroup,
  pageKey,
  pageOrder,
  pageTitle,
  type PageId,
} from './sidebar';

const StyledSafeAreaView = withUniwind(SafeAreaView);

/** Breakpoints and column widths follow the HeroUI docs shell (md sidebar, xl table of contents). */
const MD = 768;
const XL = 1280;
const SIDEBAR_WIDTH = 264;
const MAIN_WIDTH = 892;
const TOC_WIDTH = 228;
/** Below this width the mobile header drops the wordmark badge so it fits beside the menu trigger. */
const COMPACT_HEADER = 360;

const adapterOnly = new Set<ComponentName>([
  'LoadingText',
  'Markdown',
  'PressableFeedback',
  'SegmentedControl',
]);

function isDocsExamplesName(name: ComponentName): name is DocsExamplesName {
  return !adapterOnly.has(name) && !isExpandedName(name);
}

function upstreamUrl(page: PageId) {
  if (page.kind === 'guide') {
    return page.id === 'introduction' ? 'https://heroui.com/en/docs/react/getting-started' : undefined;
  }
  const slug = isExpandedName(page.id)
    ? expandedPages[page.id].slug
    : isDocsExamplesName(page.id) && docsPageSlug(page.id);
  return slug ? `https://heroui.com/en/docs/react/components/${slug}` : undefined;
}

function pageDescription(page: PageId) {
  return page.kind === 'guide' ? guides[page.id].description : componentDescription(page.id);
}

export function Gallery(theme: ThemeControlsProps) {
  const { width } = useWindowDimensions();
  const isMd = width >= MD;
  const isXl = width >= XL;
  const [page, setPage] = useState<PageId>({ kind: 'guide', id: 'introduction' });
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (isMd) setDrawerOpen(false);
  }, [isMd]);

  const select = (next: PageId) => {
    setPage(next);
    setDrawerOpen(false);
  };

  return (
    <StyledSafeAreaView className="bg-background" style={styles.fill}>
      <View
        className={`flex-row items-center gap-3 border-b border-separator ${isMd ? 'h-16 pe-6' : 'h-14 px-4'}`}>
        <View
          className={`flex-row items-center gap-3 ${isMd ? 'px-5' : ''}`}
          style={isMd ? { width: SIDEBAR_WIDTH } : styles.fill}>
          {!isMd && (
            <IconButton
              icon="menu"
              label="Open navigation"
              expanded={drawerOpen}
              onPress={() => setDrawerOpen(true)}
            />
          )}
          <Wordmark compact={width < COMPACT_HEADER} />
        </View>
        {isMd && (
          <>
            <View style={styles.fill} />
            <View className="w-56">
              <AppearanceControl {...theme} className="w-full" />
            </View>
          </>
        )}
      </View>
      <View style={styles.body}>
        {isMd && (
          <View className="pt-4" style={{ width: SIDEBAR_WIDTH }}>
            <Navigation selected={page} onSelect={select} />
          </View>
        )}
        <DocsPage key={pageKey(page)} page={page} isMd={isMd} isXl={isXl} onSelect={select} {...theme} />
      </View>
      <Modal
        accessibilityLabel="Navigation"
        visible={drawerOpen && !isMd}
        transparent
        animationType="fade"
        onRequestClose={() => setDrawerOpen(false)}>
        <View style={styles.fill}>
          <Pressable
            accessible={false}
            focusable={false}
            importantForAccessibility="no"
            className="bg-backdrop/60"
            style={StyleSheet.absoluteFill}
            onPress={() => setDrawerOpen(false)}
          />
          <StyledSafeAreaView
            accessibilityViewIsModal
            className="bg-background"
            style={[styles.drawer, { width: Math.min(320, width - 48) }]}>
            <View className="h-14 flex-row items-center gap-3 border-b border-separator px-4">
              <IconButton icon="close" label="Close navigation" onPress={() => setDrawerOpen(false)} />
              <Wordmark />
            </View>
            <Navigation selected={page} onSelect={select} />
            <View className="gap-2 border-t border-separator p-4">
              <Typography.Paragraph type="body-sm" color="muted">
                Appearance
              </Typography.Paragraph>
              <AppearanceControl {...theme} className="w-full" />
            </View>
          </StyledSafeAreaView>
        </View>
      </Modal>
    </StyledSafeAreaView>
  );
}

function DocsPage({
  page,
  isMd,
  isXl,
  onSelect,
  ...theme
}: ThemeControlsProps & {
  page: PageId;
  isMd: boolean;
  isXl: boolean;
  onSelect: (page: PageId) => void;
}) {
  const scrollRef = useRef<ScrollView>(null);
  const contentRef = useRef<ComponentRef<typeof View>>(null);
  const { registry, entries } = useTocRegistry();
  const { offsets, sorted, measure } = useHeadingOffsets(entries, contentRef);
  const [activeId, setActiveId] = useState<string>();
  const group = pageGroup(page);
  const link = upstreamUrl(page);
  const index = pageOrder.findIndex((item) => isSamePage(item, page));
  const previous = index > 0 ? pageOrder[index - 1] : undefined;
  const next = index >= 0 && index < pageOrder.length - 1 ? pageOrder[index + 1] : undefined;

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const y = contentOffset.y + 96;
    const atBottom = contentOffset.y + layoutMeasurement.height >= contentSize.height - 4;
    let current: string | undefined;
    for (const entry of sorted) {
      const offset = offsets[entry.id];
      if (offset !== undefined && (atBottom || offset <= y)) current = entry.id;
    }
    if (current !== activeId) setActiveId(current);
  };

  const scrollTo = (entry: TocEntry) => {
    const offset = offsets[entry.id];
    if (offset !== undefined) scrollRef.current?.scrollTo({ y: Math.max(0, offset - 24), animated: true });
  };

  return (
    <>
      <ScrollView
        ref={scrollRef}
        className="heroui-scrollbar"
        style={styles.fill}
        contentContainerStyle={styles.scrollContent}
        scrollEventThrottle={32}
        onScroll={onScroll}
        onContentSizeChange={measure}>
        <View
          ref={contentRef}
          collapsable={false}
          style={[
            styles.main,
            { paddingHorizontal: isMd ? 40 : 16, paddingTop: isMd ? 40 : 24 },
          ]}>
          <TocProvider registry={registry}>
            <View className="gap-3 pb-8">
              {group && (
                <Typography.Paragraph type="body-sm" color="muted">
                  {`${group.section} / ${group.group}`}
                </Typography.Paragraph>
              )}
              <Typography.Heading type="h1">{pageTitle(page)}</Typography.Heading>
              <Typography.Paragraph color="muted">{pageDescription(page)}</Typography.Paragraph>
              {link && (
                <PressableFeedback
                  onPress={() => void Linking.openURL(link)}
                  className="flex-row items-center gap-1 self-start rounded-full bg-background-secondary px-3 py-1.5"
                  webProps={{ 'aria-label': `Open the HeroUI React page for ${pageTitle(page)}` }}
                  nativeProps={{ accessibilityLabel: `Open the HeroUI React page for ${pageTitle(page)}` }}>
                  <PressableFeedback.Highlight />
                  <Typography.Paragraph type="body-xs" weight="medium">
                    HeroUI React docs
                  </Typography.Paragraph>
                  <Icon name="arrow-up-right" size={12} />
                </PressableFeedback>
              )}
            </View>
            <View className="gap-10">
              {page.kind === 'guide' ? (
                <GuidePage id={page.id} {...theme} />
              ) : (
                <ComponentExamples name={page.id} />
              )}
            </View>
          </TocProvider>
          <View className="flex-row gap-4 pt-16">
            <View style={styles.fill}>
              {previous && <PagerLink direction="previous" page={previous} onSelect={onSelect} />}
            </View>
            <View style={styles.fill}>
              {next && <PagerLink direction="next" page={next} onSelect={onSelect} />}
            </View>
          </View>
        </View>
      </ScrollView>
      {isXl && (
        <View style={{ width: TOC_WIDTH }} className="pe-5 ps-4 pt-10">
          {sorted.length > 0 && (
            <ScrollView className="heroui-scrollbar" style={styles.fill}>
              <View className="gap-1 pb-8">
                <Typography.Paragraph type="body-sm" color="muted">
                  On this page
                </Typography.Paragraph>
                {sorted.map((entry) => (
                  <PressableFeedback
                    key={entry.id}
                    onPress={() => scrollTo(entry)}
                    className={`justify-center rounded-md py-1 ${entry.level === 3 ? 'ps-3' : ''}`}>
                    <Typography.Paragraph
                      type="body-sm"
                      color={entry.id === activeId ? 'default' : 'muted'}
                      weight="normal">
                      {entry.title}
                    </Typography.Paragraph>
                  </PressableFeedback>
                ))}
              </View>
            </ScrollView>
          )}
        </View>
      )}
    </>
  );
}

function PagerLink({
  direction,
  page,
  onSelect,
}: {
  direction: 'previous' | 'next';
  page: PageId;
  onSelect: (page: PageId) => void;
}) {
  const isNext = direction === 'next';
  return (
    <PressableFeedback
      onPress={() => onSelect(page)}
      className={`gap-1 rounded-2xl border border-border p-4 ${isNext ? 'items-end' : 'items-start'}`}>
      <PressableFeedback.Highlight />
      <View className="flex-row items-center gap-1">
        {!isNext && <Icon name="chevron-left" size={12} tone="muted" />}
        <Typography.Paragraph type="body-xs" color="muted">
          {isNext ? 'Next' : 'Previous'}
        </Typography.Paragraph>
        {isNext && <Icon name="chevron-right" size={12} tone="muted" />}
      </View>
      <Typography.Paragraph type="body-sm" weight="medium">
        {pageTitle(page)}
      </Typography.Paragraph>
    </PressableFeedback>
  );
}

function IconButton({
  icon,
  label,
  expanded,
  onPress,
}: {
  icon: 'menu' | 'close';
  label: string;
  expanded?: boolean;
  onPress: () => void;
}) {
  return (
    <PressableFeedback
      onPress={onPress}
      className="size-9 items-center justify-center rounded-full bg-background-secondary"
      webProps={{ 'aria-label': label, 'aria-expanded': expanded }}
      nativeProps={{ accessibilityLabel: label, 'aria-expanded': expanded }}>
      <PressableFeedback.Highlight />
      <Icon name={icon} />
    </PressableFeedback>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, minWidth: 0, minHeight: 0 },
  body: { flex: 1, flexDirection: 'row', minHeight: 0 },
  scrollContent: { flexGrow: 1 },
  main: { width: '100%', maxWidth: MAIN_WIDTH, alignSelf: 'center', paddingBottom: 64 },
  drawer: { flex: 1 },
});
