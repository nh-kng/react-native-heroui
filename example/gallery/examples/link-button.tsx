import { Description, Link, LinkButton, Typography } from '@nh-kng/react-native-heroui';
import { Link as RouterLink } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { PreviewSection } from '../preview-section';

const code = {
  Anatomy: `import { Link, LinkButton } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Anatomy() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Link href="/components">
        <Link.Label>Browse components</Link.Label>
        <Link.Icon />
      </Link>
      <LinkButton href="/components">
        <LinkButton.Label>Browse components</LinkButton.Label>
        <LinkButton.Icon />
      </LinkButton>
    </View>
  );
}`,
  Variants: `import { LinkButton } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const variants = [
  'primary',
  'secondary',
  'tertiary',
  'outline',
  'ghost',
  'danger',
  'danger-soft',
] as const;

export function Variants() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {variants.map((variant) => (
        <LinkButton key={variant} href="/components" variant={variant}>
          <LinkButton.Label>{variant}</LinkButton.Label>
          <LinkButton.Icon />
        </LinkButton>
      ))}
    </View>
  );
}`,
  Sizes: `import { LinkButton } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Sizes() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <LinkButton href="/components" size="sm">Small</LinkButton>
      <LinkButton href="/components" size="md">Medium</LinkButton>
      <LinkButton href="/components" size="lg">Large</LinkButton>
    </View>
  );
}`,
  Disabled: `import { Link, LinkButton } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function Disabled() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Link href="/components" isDisabled>Disabled link</Link>
      <LinkButton href="/components" isDisabled>Disabled button</LinkButton>
    </View>
  );
}`,
  WithoutRouter: `import { Link, LinkButton } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

export function WithoutRouter() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Link href="https://heroui.com">
        <Link.Label>HeroUI website</Link.Label>
        <Link.Icon />
      </Link>
      <LinkButton href="https://heroui.com" variant="secondary">
        <LinkButton.Label>HeroUI website</LinkButton.Label>
        <LinkButton.Icon />
      </LinkButton>
    </View>
  );
}`,
  AppRouter: `import { HeroUIProvider, Link, LinkButton } from '@nh-kng/react-native-heroui';
import { router, Stack } from 'expo-router';
import { View } from 'react-native';

// app/_layout.tsx
export default function RootLayout() {
  return (
    <HeroUIProvider navigate={(href) => router.navigate(href)}>
      <Stack />
    </HeroUIProvider>
  );
}

// Any screen
export function AppRouter() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Link href="/docs/component/link">Open Link</Link>
      <LinkButton href="/docs/component/button">Open Button</LinkButton>
    </View>
  );
}`,
  ExpoRouterLink: `import { Link, LinkButton } from '@nh-kng/react-native-heroui';
import { Link as RouterLink } from 'expo-router';
import { View } from 'react-native';

export function ExpoRouterLink() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <RouterLink href="/docs/component/link" push asChild>
        <Link>
          <Link.Label>Push Link page</Link.Label>
          <Link.Icon />
        </Link>
      </RouterLink>
      <RouterLink
        href={{ pathname: '/docs/[kind]/[slug]', params: { kind: 'component', slug: 'button' } }}
        asChild>
        <LinkButton variant="secondary">
          <LinkButton.Label>Open Button page</LinkButton.Label>
        </LinkButton>
      </RouterLink>
    </View>
  );
}`,
  LinkHandler: `import { LinkButton, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

export function LinkHandler() {
  const [destination, setDestination] = useState<string>();
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <LinkButton href="/checkout" onNavigate={setDestination}>Checkout</LinkButton>
      <Typography.Paragraph color="muted">
        {destination ? \`Requested \${destination}\` : 'Nothing requested yet'}
      </Typography.Paragraph>
    </View>
  );
}`,
};

function Anatomy() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Link href="/components">
        <Link.Label>Browse components</Link.Label>
        <Link.Icon />
      </Link>
      <LinkButton href="/components">
        <LinkButton.Label>Browse components</LinkButton.Label>
        <LinkButton.Icon />
      </LinkButton>
    </View>
  );
}

const variants = [
  'primary',
  'secondary',
  'tertiary',
  'outline',
  'ghost',
  'danger',
  'danger-soft',
] as const;

function Variants() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      {variants.map((variant) => (
        <LinkButton key={variant} href="/components" variant={variant}>
          <LinkButton.Label>{variant}</LinkButton.Label>
          <LinkButton.Icon />
        </LinkButton>
      ))}
    </View>
  );
}

function Sizes() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <LinkButton href="/components" size="sm">Small</LinkButton>
      <LinkButton href="/components" size="md">Medium</LinkButton>
      <LinkButton href="/components" size="lg">Large</LinkButton>
    </View>
  );
}

function Disabled() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Link href="/components" isDisabled>Disabled link</Link>
      <LinkButton href="/components" isDisabled>Disabled button</LinkButton>
    </View>
  );
}

function WithoutRouter() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Link href="https://heroui.com">
        <Link.Label>HeroUI website</Link.Label>
        <Link.Icon />
      </Link>
      <LinkButton href="https://heroui.com" variant="secondary">
        <LinkButton.Label>HeroUI website</LinkButton.Label>
        <LinkButton.Icon />
      </LinkButton>
    </View>
  );
}

function AppRouter() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <Link href="/docs/component/link">Open Link</Link>
      <LinkButton href="/docs/component/button">Open Button</LinkButton>
    </View>
  );
}

function ExpoRouterLink() {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <RouterLink href="/docs/component/link" push asChild>
        <Link>
          <Link.Label>Push Link page</Link.Label>
          <Link.Icon />
        </Link>
      </RouterLink>
      <RouterLink
        href={{ pathname: '/docs/[kind]/[slug]', params: { kind: 'component', slug: 'button' } }}
        asChild>
        <LinkButton variant="secondary">
          <LinkButton.Label>Open Button page</LinkButton.Label>
        </LinkButton>
      </RouterLink>
    </View>
  );
}

function LinkHandler() {
  const [destination, setDestination] = useState<string>();
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-3">
      <LinkButton href="/checkout" onNavigate={setDestination}>Checkout</LinkButton>
      <Typography.Paragraph color="muted">
        {destination ? `Requested ${destination}` : 'Nothing requested yet'}
      </Typography.Paragraph>
    </View>
  );
}

export function LinkButtonExamples() {
  return (
    <>
      <Typography.Paragraph color="muted" type="body-sm">
        Package-authored examples, separate from HeroUI React documentation coverage. HeroUI Native
        uses the name LinkButton for borderless inline text, which is Link here.
      </Typography.Paragraph>
      <PreviewSection title="Same anatomy" code={code.Anatomy}>
        <Anatomy />
        <Description>
          Link and LinkButton take the same Label and Icon parts and the same navigation props on web, iOS, and Android.
        </Description>
      </PreviewSection>
      <PreviewSection title="Variants" code={code.Variants}>
        <Variants />
      </PreviewSection>
      <PreviewSection title="Sizes" code={code.Sizes}>
        <Sizes />
      </PreviewSection>
      <PreviewSection title="Disabled" code={code.Disabled}>
        <Disabled />
      </PreviewSection>
      <PreviewSection title="Without a router" code={code.WithoutRouter}>
        <WithoutRouter />
        <Description>
          External destinations use the browser on web and React Native Linking on iOS and Android.
        </Description>
      </PreviewSection>
      <PreviewSection title="App-wide Expo Router" code={code.AppRouter}>
        <AppRouter />
        <Description>
          This gallery passes router.navigate to HeroUIProvider once, so in-app paths change the route without a page reload.
        </Description>
      </PreviewSection>
      <PreviewSection title="Expo Router Link" code={code.ExpoRouterLink}>
        <ExpoRouterLink />
        <Description>
          Use asChild for Expo Router options such as push, replace, prefetch, or route objects. The router link owns href and navigation.
        </Description>
      </PreviewSection>
      <PreviewSection title="One link handler" code={code.LinkHandler}>
        <LinkHandler />
        <Description>
          onNavigate overrides the app-wide handler for one link. This preview shows the requested path instead of opening it.
        </Description>
      </PreviewSection>
    </>
  );
}
