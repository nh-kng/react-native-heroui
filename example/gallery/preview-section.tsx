import type { ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { DocsHeading } from './docs-page';

/** Mirrors the HeroUI docs demo frame: a tinted 20px frame around a 14px stage on the page background. */
export function PreviewFrame({ children }: { children: ReactNode }) {
  const { width } = useWindowDimensions();
  return (
    <View className="rounded-[20px] bg-background-secondary p-2">
      <View
        className="rounded-[14px] bg-background"
        style={[styles.stage, { padding: width >= 640 ? 32 : 16 }]}>
        <View className="w-full gap-6" style={styles.examples}>
          {children}
        </View>
      </View>
    </View>
  );
}

export function PreviewSection({
  title,
  level = 2,
  children,
}: {
  title: string;
  level?: 2 | 3;
  children: ReactNode;
}) {
  return (
    <View className="gap-4">
      <DocsHeading level={level}>{title}</DocsHeading>
      <PreviewFrame>{children}</PreviewFrame>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { minHeight: 220, alignItems: 'center', justifyContent: 'center' },
  examples: { maxWidth: 480 },
});
