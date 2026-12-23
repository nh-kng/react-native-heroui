import type { ComponentType, ReactNode } from 'react';
import { Platform, ScrollView, View } from 'react-native';
import { Text } from '../text';

export function Row({ children }: { children: ReactNode }) {
  return <View className="flex-row flex-wrap items-center justify-center gap-3">{children}</View>;
}

export function Glyph({
  children,
  className = 'text-foreground',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <Text className={`text-base ${className}`}>{children}</Text>;
}

export const colors = ['default', 'accent', 'success', 'warning', 'danger'] as const;
export const sizes = ['sm', 'md', 'lg'] as const;
export const variants = ['primary', 'secondary', 'tertiary', 'soft'] as const;
export type DemoProps = { id: string };

export function NativeHorizontalScroller({
  children,
  enabled,
}: {
  children: ReactNode;
  enabled: boolean;
}) {
  return Platform.OS === 'web' || !enabled ? (
    <>{children}</>
  ) : (
    <ScrollView horizontal style={{ flexGrow: 0 }}>
      {children}
    </ScrollView>
  );
}

/** Renders the standalone demo registered for a preview ID. */
export function byId(demos: Readonly<Record<string, ComponentType>>) {
  return function DemoById({ id }: DemoProps) {
    const Demo = demos[id];
    return Demo ? <Demo /> : null;
  };
}
