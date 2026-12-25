import { Skeleton, Surface } from '@nh-kng/react-native-heroui';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { GuideId } from './sidebar';

function LoadingRegion({ className, children }: { className: string; children: ReactNode }) {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Loading page"
      className={`min-h-0 flex-1 overflow-hidden ${className}`}>
      {children}
    </View>
  );
}

function SectionPlaceholder() {
  return (
    <View className="gap-4">
      <Skeleton className="h-8 w-44 rounded-lg" />
      <View className="gap-3">
        <Skeleton className="h-4 w-full rounded-lg" />
        <Skeleton className="h-4 w-11/12 rounded-lg" />
        <Skeleton className="h-4 w-3/5 rounded-lg" />
      </View>
      <Skeleton className="h-36 w-full rounded-2xl" />
    </View>
  );
}

/** Follows the reading column and header of a text guide. */
function ReadingSkeleton() {
  return (
    <LoadingRegion className="flex-row">
      <View className="min-w-0 flex-1">
        <View className="w-full max-w-[720px] self-center px-4 pt-6 md:px-10 md:pt-10">
          <View className="gap-3 pb-8">
            <Skeleton className="h-4 w-48 rounded-lg" />
            <Skeleton className="h-10 w-56 rounded-lg" />
            <Skeleton className="h-4 w-4/5 rounded-lg" />
          </View>
          <View className="gap-8">
            <SectionPlaceholder />
            <SectionPlaceholder />
            <SectionPlaceholder />
          </View>
        </View>
      </View>
      <View className="hidden w-[228px] gap-3 ps-4 pe-5 pt-10 xl:flex">
        <Skeleton className="h-3 w-20 rounded-lg" />
        <Skeleton className="h-3 w-32 rounded-lg" />
        <Skeleton className="h-3 w-24 rounded-lg" />
        <Skeleton className="h-3 w-28 rounded-lg" />
      </View>
    </LoadingRegion>
  );
}

/** Follows the Chats prototype: conversations, messages, and the composer. */
function ChatsSkeleton() {
  return (
    <LoadingRegion className="flex-row">
      <View className="hidden w-64 gap-5 border-e border-border/60 px-5 py-5 lg:flex">
        <Skeleton className="h-4 w-28 rounded-lg" />
        <Skeleton className="h-4 w-24 rounded-lg" />
        <Skeleton className="h-4 w-32 rounded-lg" />
        <Skeleton className="h-4 w-40 rounded-lg" />
        <Skeleton className="h-4 w-36 rounded-lg" />
      </View>
      <View className="min-w-0 flex-1">
        <View className="h-14 items-center justify-center">
          <Skeleton className="h-4 w-36 rounded-lg" />
        </View>
        <View className="min-h-0 w-full max-w-[960px] flex-1 gap-6 self-center overflow-hidden px-3 pt-3">
          <Skeleton className="h-10 w-3/5 self-end rounded-2xl" />
          <View className="gap-3">
            <Skeleton className="h-4 w-28 rounded-lg" />
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-11/12 rounded-lg" />
            <Skeleton className="h-4 w-2/3 rounded-lg" />
          </View>
        </View>
        <View className="w-full max-w-[960px] self-center p-3">
          <Skeleton className="h-24 w-full rounded-3xl" />
        </View>
      </View>
    </LoadingRegion>
  );
}

/** Follows the Recording prototype's start screen: sidebar, heading, templates, and pinned controls. */
function RecordingSkeleton() {
  return (
    <LoadingRegion className="flex-row">
      <View className="hidden w-64 gap-5 border-e border-border/60 px-5 py-5 lg:flex">
        <Skeleton className="h-4 w-28 rounded-lg" />
        <Skeleton className="h-4 w-24 rounded-lg" />
        <Skeleton className="h-4 w-32 rounded-lg" />
        <Skeleton className="h-4 w-40 rounded-lg" />
        <Skeleton className="h-4 w-36 rounded-lg" />
      </View>
      <View className="min-w-0 flex-1">
        <View className="h-14 items-center justify-center">
          <Skeleton className="h-4 w-32 rounded-lg" />
        </View>
        <View className="min-h-0 w-full max-w-[960px] flex-1 self-center overflow-hidden px-3 py-2">
          <Surface className="gap-3 rounded-3xl p-4">
            <Skeleton className="h-5 w-36 rounded-lg" />
            <Skeleton className="h-4 w-64 max-w-full rounded-lg" />
            <Skeleton className="h-12 w-full rounded-2xl" />
            <Skeleton className="h-12 w-full rounded-2xl" />
            <Skeleton className="h-12 w-full rounded-2xl" />
            <Skeleton className="h-12 w-full rounded-2xl" />
          </Surface>
        </View>
        <View className="h-28 flex-row justify-center gap-2 py-3">
          <View className="h-16 w-20 items-center justify-center">
            <Skeleton className="size-12 rounded-full" />
          </View>
          <View className="w-20 items-center">
            <Skeleton className="size-16 rounded-full" />
          </View>
          <View className="w-20" />
        </View>
      </View>
    </LoadingRegion>
  );
}

/** Shown while a guide's code loads. */
export function GuideSkeleton({ id }: { id: GuideId }) {
  if (id === 'chats') return <ChatsSkeleton />;
  if (id === 'recording') return <RecordingSkeleton />;
  return <ReadingSkeleton />;
}
