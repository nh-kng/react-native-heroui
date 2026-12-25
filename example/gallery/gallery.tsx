import {
  Breadcrumbs,
  Button,
  Icon,
  PressableFeedback,
  Typography,
} from '@nh-kng/react-native-heroui';
import {
  lazy,
  Suspense,
  useRef,
  useState,
  type ComponentRef,
  type ReactElement,
  type ReactNode,
} from 'react';
import {
  FlatList,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

import { docsExamples, isDocsComponentName } from './docs-examples/catalog';
import { TocProvider, useHeadingOffsets, useTocRegistry, type TocEntry } from './docs-page';
import { expandedPages, isExpandedName } from './expanded/pages';
import { GuidePage, guides } from './guides';
import { SIDEBAR_BREAKPOINT } from './navigation';
import { PreviewsSkeleton } from './preview-skeleton';
import { pagePath } from './routes';
import { useGalleryTheme } from './theme';
import { FooterNavigation } from './footer-navigation';
import { componentDescription, markdownPages, pageGroup, pageTitle, type PageId } from './sidebar';

const MarkdownTopicExamples = lazy(async () => ({
  default: (await import('./examples/markdown')).MarkdownTopicExamples,
}));
const XL = 1280;
const MAIN_WIDTH = 892;
const GUIDE_WIDTH = 720;
const TOC_WIDTH = 228;

function upstreamUrl(page: PageId) {
  if (page.kind === 'guide') {
    return page.id === 'introduction'
      ? 'https://heroui.com/en/docs/react/getting-started'
      : undefined;
  }
  if (page.kind === 'markdown') return undefined;
  const slug = isExpandedName(page.id)
    ? expandedPages[page.id].slug
    : isDocsComponentName(page.id) && docsExamples[page.id].slug;
  return slug ? `https://heroui.com/en/docs/react/components/${slug}` : undefined;
}

export default function DocsPage({
  page,
  onSelect,
  children,
  sections,
}: {
  page: PageId;
  onSelect: (page: PageId) => void;
  children?: ReactNode;
  sections?: ReactElement[];
}) {
  const { width } = useWindowDimensions();
  const isMd = width >= SIDEBAR_BREAKPOINT;
  const isXl = width >= XL;
  const isReadingGuide = page.kind === 'guide' && page.id !== 'all-components';
  const theme = useGalleryTheme();
  const pagePadding = { paddingHorizontal: isMd ? 40 : 16, paddingTop: isMd ? 40 : 24 };
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const contentRef = useRef<ComponentRef<typeof View>>(null);
  const { registry, entries } = useTocRegistry();
  const { offsets, sorted, measure } = useHeadingOffsets(entries, contentRef);
  const [activeId, setActiveId] = useState<string>();
  const group = pageGroup(page);
  const link = upstreamUrl(page);
  const description =
    page.kind === 'markdown'
      ? markdownPages[page.id].description
      : page.kind === 'component'
        ? componentDescription(page.id)
        : page.id !== 'all-components' && guides[page.id].description;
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
    if (offset !== undefined)
      scrollRef.current?.scrollTo({ y: Math.max(0, offset - 24), animated: true });
  };

  if (page.kind === 'guide' && (page.id === 'chats' || page.id === 'recording')) {
    return <GuidePage id={page.id} {...theme} />;
  }

  const header = (
    <View className="gap-3 pb-8">
      {group && (
        <Breadcrumbs accessibilityLabel="Breadcrumbs">
          <Breadcrumbs.Item href={pagePath(group.sectionPage)}>{group.section}</Breadcrumbs.Item>
          <Breadcrumbs.Item href={pagePath(group.groupPage)}>{group.group}</Breadcrumbs.Item>
          <Breadcrumbs.Item>{pageTitle(page)}</Breadcrumbs.Item>
        </Breadcrumbs>
      )}
      <Typography.Heading type="h1">{pageTitle(page)}</Typography.Heading>
      {description && <Typography.Paragraph color="muted">{description}</Typography.Paragraph>}
      {link && (
        <PressableFeedback
          onPress={() => void Linking.openURL(link)}
          className="flex-row items-center gap-1 self-start rounded-full bg-background-secondary px-3 py-1.5"
          webProps={{ 'aria-label': `HeroUI React docs for ${pageTitle(page)}` }}
          nativeProps={{ accessibilityLabel: `HeroUI React docs for ${pageTitle(page)}` }}>
          <PressableFeedback.Highlight />
          <Typography.Paragraph type="body-xs" weight="medium">
            HeroUI React docs
          </Typography.Paragraph>
          <Icon name="arrow-up-right" size={12} />
        </PressableFeedback>
      )}
    </View>
  );

  const footer = <FooterNavigation page={page} onSelect={onSelect} />;

  if (Platform.OS !== 'web' && !isXl && sections) {
    return (
      <FlatList
        style={styles.fill}
        contentContainerStyle={[styles.main, pagePadding]}
        data={sections}
        keyExtractor={(section) => String(section.key)}
        initialNumToRender={2}
        maxToRenderPerBatch={2}
        windowSize={7}
        ItemSeparatorComponent={SectionSpacing}
        ListHeaderComponent={header}
        ListFooterComponent={footer}
        renderItem={({ item }) => item}
      />
    );
  }

  const content = (
    <>
      {header}
      <View className="gap-10">
        {page.kind === 'guide' && page.id !== 'all-components' && (
          <GuidePage id={page.id} {...theme} />
        )}
        {page.kind === 'markdown' && (
          <Suspense fallback={<PreviewsSkeleton />}>
            <MarkdownTopicExamples id={page.id} />
          </Suspense>
        )}
        {children}
      </View>
      {footer}
    </>
  );

  return (
    <View style={styles.body}>
      <ScrollView
        ref={scrollRef}
        className="heroui-scrollbar"
        style={styles.fill}
        contentContainerStyle={styles.scrollContent}
        scrollEventThrottle={32}
        onScroll={isXl ? onScroll : undefined}
        onContentSizeChange={isXl ? measure : undefined}>
        <View
          ref={contentRef}
          collapsable={!isXl}
          style={[styles.main, isReadingGuide && styles.guide, pagePadding]}>
          {isXl ? <TocProvider registry={registry}>{content}</TocProvider> : content}
        </View>
      </ScrollView>
      {isXl && (
        <View style={{ width: TOC_WIDTH }} className="pe-5 ps-4 pt-10">
          {sorted.length > 0 && (
            <ScrollView className="heroui-scrollbar" style={styles.fill}>
              <View className="pb-8">
                <Typography.Paragraph
                  color="muted"
                  className="mb-3 text-[13px] leading-[18px]">
                  On this page
                </Typography.Paragraph>
                {sorted.map((entry) => (
                  <PressableFeedback
                    key={entry.id}
                    onPress={() => scrollTo(entry)}
                    className={`justify-center rounded-md py-0.5 ${entry.level === 3 ? 'ps-3' : ''}`}>
                    <Typography.Paragraph
                      className="text-[13px] leading-5"
                      color={entry.id === activeId ? 'default' : 'muted'}
                      weight={entry.id === activeId ? 'medium' : 'normal'}>
                      {entry.title}
                    </Typography.Paragraph>
                  </PressableFeedback>
                ))}
              </View>
            </ScrollView>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, minWidth: 0, minHeight: 0 },
  body: { flex: 1, flexDirection: 'row', minHeight: 0 },
  scrollContent: { flexGrow: 1 },
  main: { width: '100%', maxWidth: MAIN_WIDTH, alignSelf: 'center', paddingBottom: 64 },
  guide: { maxWidth: GUIDE_WIDTH },
});

function SectionSpacing() {
  return <View className="h-8" />;
}
