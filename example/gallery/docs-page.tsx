import { Typography } from '@nh-kng/react-native-heroui';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentRef,
  type ReactNode,
  type RefObject,
} from 'react';
import { View } from 'react-native';

type HostView = ComponentRef<typeof View>;

export interface TocEntry {
  id: string;
  title: string;
  level: 2 | 3;
  ref: RefObject<HostView | null>;
}

interface TocRegistry {
  register: (entry: TocEntry) => () => void;
}

const TocContext = createContext<TocRegistry | null>(null);

/** Collects the page's section headings so the "On this page" column can list and scroll to them. */
export function useTocRegistry() {
  const entries = useRef(new Map<string, TocEntry>());
  const [version, setVersion] = useState(0);
  const registry = useMemo<TocRegistry>(
    () => ({
      register(entry) {
        entries.current.set(entry.id, entry);
        setVersion((value) => value + 1);
        return () => {
          entries.current.delete(entry.id);
          setVersion((value) => value + 1);
        };
      },
    }),
    []
  );
  const list = useMemo(() => [...entries.current.values()], [version]);
  return { registry, entries: list };
}

export function TocProvider({ registry, children }: { registry: TocRegistry; children: ReactNode }) {
  return <TocContext.Provider value={registry}>{children}</TocContext.Provider>;
}

/** Section heading that registers itself with the page's table of contents. */
export function DocsHeading({ level, children, className }: { level: 2 | 3; children: string; className?: string }) {
  const registry = useContext(TocContext);
  const id = useId();
  const ref = useRef<HostView>(null);
  useEffect(() => registry?.register({ id, title: children, level, ref }), [registry, id, children, level]);
  return (
    <View ref={ref} collapsable={false} className={className ?? (level === 2 ? 'pt-4' : 'pt-2')}>
      <Typography.Heading type={level === 2 ? 'h2' : 'h3'}>{children}</Typography.Heading>
    </View>
  );
}

/** Measures heading offsets relative to the scroll content so the TOC can scroll and highlight. */
export function useHeadingOffsets(entries: TocEntry[], contentRef: RefObject<HostView | null>) {
  const [offsets, setOffsets] = useState<Record<string, number>>({});
  const measure = useCallback(() => {
    const content = contentRef.current;
    if (!content) return;
    for (const entry of entries) {
      entry.ref.current?.measureLayout(content, (_x, y) => {
        setOffsets((current) => (current[entry.id] === y ? current : { ...current, [entry.id]: y }));
      });
    }
  }, [contentRef, entries]);
  useEffect(measure, [measure]);
  const sorted = useMemo(
    () =>
      [...entries].sort(
        (a, b) => (offsets[a.id] ?? Number.MAX_SAFE_INTEGER) - (offsets[b.id] ?? Number.MAX_SAFE_INTEGER)
      ),
    [entries, offsets]
  );
  return { offsets, sorted, measure };
}
