import { Markdown, Typography } from '@nh-kng/react-native-heroui';
import type { ComponentType } from 'react';
import { View } from 'react-native';

import { AppearanceControl } from './appearance-control';
import { DocsHeading } from './docs-page';
import { ChatDemo } from './examples/chat';
import { renderHighlightedCodeBlock } from './highlighted-code';
import type { ThemeControlsProps } from './navigation';
import { PreviewFrame } from './preview-section';
import type { GuideId } from './sidebar';

interface Section {
  title: string;
  body?: string;
  level?: 2 | 3;
  Extra?: ComponentType<ThemeControlsProps>;
}

interface Guide {
  description: string;
  intro?: string;
  sections: Section[];
}

const guideProse = {
  paragraph: 'font-normal leading-7 text-foreground/80',
  listItem: 'font-normal leading-7 text-foreground/80',
};

function Sections({ sections, ...theme }: { sections: Section[] } & ThemeControlsProps) {
  return (
    <>
      {sections.map(({ title, body, level = 2, Extra }) => (
        <View key={title} className="gap-3">
          <DocsHeading level={level} className="pt-0">{title}</DocsHeading>
          {body ? <Markdown classNames={guideProse} renderCodeBlock={renderHighlightedCodeBlock}>{body.trim()}</Markdown> : null}
          {Extra ? <Extra {...theme} /> : null}
        </View>
      ))}
    </>
  );
}

const swatchGroups = [
  {
    title: 'Base colors',
    swatches: [
      { token: 'background', className: 'bg-background' },
      { token: 'foreground', className: 'bg-foreground' },
      { token: 'surface', className: 'bg-surface' },
      { token: 'overlay', className: 'bg-overlay' },
      { token: 'muted', className: 'bg-muted' },
      { token: 'border', className: 'bg-border' },
      { token: 'separator', className: 'bg-separator' },
      { token: 'focus', className: 'bg-focus' },
    ],
  },
  {
    title: 'Status colors',
    swatches: [
      { token: 'default', className: 'bg-default' },
      { token: 'accent', className: 'bg-accent' },
      { token: 'success', className: 'bg-success' },
      { token: 'warning', className: 'bg-warning' },
      { token: 'danger', className: 'bg-danger' },
      { token: 'accent-soft', className: 'bg-accent-soft' },
      { token: 'success-soft', className: 'bg-success-soft' },
      { token: 'warning-soft', className: 'bg-warning-soft' },
      { token: 'danger-soft', className: 'bg-danger-soft' },
    ],
  },
  {
    title: 'Form fields',
    swatches: [
      { token: 'field', className: 'bg-field' },
      { token: 'field-border', className: 'bg-field-border' },
      { token: 'field-placeholder', className: 'bg-field-placeholder' },
      { token: 'link', className: 'bg-link' },
    ],
  },
] as const;

function Swatches({ group }: { group: (typeof swatchGroups)[number] }) {
  return (
    <PreviewFrame>
      <View className="flex-row flex-wrap justify-center gap-4">
        {group.swatches.map(({ token, className }) => (
          <View key={token} className="w-24 gap-2">
            <View className={`h-14 w-full rounded-xl border border-border ${className}`} />
            <Typography.Paragraph type="body-xs" color="muted">
              {`--${token}`}
            </Typography.Paragraph>
          </View>
        ))}
      </View>
    </PreviewFrame>
  );
}

function AppearanceDemo(props: ThemeControlsProps) {
  return (
    <PreviewFrame>
      <View className="w-full max-w-72 gap-3 self-center">
        <AppearanceControl {...props} className="w-full" />
        <Typography.Paragraph type="body-sm" color="muted" align="center">
          {`Current selection: ${props.colorScheme}`}
        </Typography.Paragraph>
      </View>
    </PreviewFrame>
  );
}

export const guides: Record<Exclude<GuideId, 'all-components'>, Guide> = {
  introduction: {
    description:
      'Cross-platform HeroUI components for React Native and the web, from one shared API.',
    intro: `
\`@nh-kng/react-native-heroui\` adapts [HeroUI React](https://heroui.com/en/docs/react/getting-started) for the web and [HeroUI Native](https://heroui.com/en/docs/native/getting-started) for iOS and Android behind one set of components. You write one component tree; the package resolves the browser implementation on web and the React Native implementation on iOS and Android. Styling comes from one global stylesheet compiled by Uniwind and Tailwind CSS 4 on every platform.
`,
    sections: [
      {
        title: 'Why this package?',
        body: `
**One API**: Props such as \`variant\`, \`size\`, \`isDisabled\`, and \`onPress\` are shared across web, iOS, and Android.

**Beautiful by default**: Components keep HeroUI's default tokens, spacing, and motion, so they look polished without extra styling.

**Accessible**: Web components are built on React Aria Components with focus management and keyboard navigation. Native components keep HeroUI Native's accessibility semantics.

**Typed escape hatches**: Platform-specific options live in typed \`webProps\` and \`nativeProps\`, so the shared contract stays consistent.

**Shared tokens**: One set of semantic colors such as \`accent\`, \`surface\`, and \`danger\` drives every platform.

**JavaScript only**: The package adds no native module, autolinking, or development client.
`,
      },
      {
        title: 'What is included',
        body: `
- 78 HeroUI component families, from Button and TextField to Table, DatePicker, and ColorPicker
- Adapter components: PressableFeedback, LoadingText, Markdown, SegmentedControl, SkeletonGroup, and Link
- \`HeroUIProvider\` for color scheme and toast coordination
- Owned sources pinned to HeroUI React 3.2.9 and HeroUI Native 1.1.2
`,
      },
      {
        title: 'About this gallery',
        body: `
Each component page follows its HeroUI React documentation page: the **Usage** preview, every **Examples** preview, and **Customization**. Previews are adapted to this package's public exports. When an upstream preview depends on an API the adapter does not expose, the page lists it under **Upstream API differences** instead of silently omitting it.

Pages such as Modal, Table, and DatePicker show package-authored previews instead; their upstream previews are not adapted yet, and each page says so.

LoadingText, Markdown, PressableFeedback, and SegmentedControl are authored for this package and have no HeroUI React counterpart; they appear in the closest sidebar category and their pages have no upstream documentation link.
`,
      },
      {
        title: 'FAQ',
        body: `
**Is this the official HeroUI library?**
No. It is an independent adapter built on HeroUI's open-source React and Native sources. Visit [heroui.com](https://heroui.com) for the official libraries.

**Do I need to install HeroUI packages?**
No. The component sources are owned by this package; install the peers listed in Quick Start.

**Is rendering identical on every platform?**
Same-name components share an API, not pixel-identical rendering. See Platform Support for differences and verification limits.

**Can I customize the components?**
Yes. Pass Tailwind classes through \`className\`, override theme tokens in your global stylesheet, or use the typed platform props.
`,
      },
    ],
  },
  'quick-start': {
    description: 'Install the package, set up the shared stylesheet, and render your first component.',
    sections: [
      {
        title: 'Install packages',
        body: `
Add the package and its shared and web peers:

~~~sh
pnpm add @nh-kng/react-native-heroui @internationalized/date @react-aria/utils react-aria react-aria-components tailwind-merge tailwind-variants tailwindcss uniwind
~~~

In an Expo app, let Expo pick SDK-compatible React and native peers:

~~~sh
pnpm exec expo install react react-dom react-native react-native-gesture-handler react-native-reanimated react-native-safe-area-context react-native-svg react-native-worklets @react-native-masked-view/masked-view
~~~
`,
      },
      {
        title: 'Configure Metro',
        body: `
Uniwind compiles the same global stylesheet for web, iOS, and Android:

~~~js
const { getDefaultConfig } = require('expo/metro-config');
const { withUniwindConfig } = require('uniwind/metro');

module.exports = withUniwindConfig(getDefaultConfig(__dirname), {
  cssEntryFile: './global.css',
  dtsFile: './uniwind-types.d.ts',
});
~~~
`,
      },
      {
        title: 'Import styles',
        body: `
Create \`global.css\` and import it once from \`App.tsx\` (or your root layout with Expo Router):

~~~css
@import '@nh-kng/react-native-heroui/styles/index.css';

@source './App.tsx';
~~~

Add a \`@source\` directive for every folder outside the app's scan root that uses class names.
`,
      },
      {
        title: 'Add the provider',
        body: `
On native, put \`GestureHandlerRootView\` outside \`SafeAreaProvider\`, then render \`HeroUIProvider\` inside both. A web-only app can render \`HeroUIProvider\` directly.

~~~tsx
import { HeroUIProvider } from '@nh-kng/react-native-heroui';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <HeroUIProvider colorScheme="system">{/* your app */}</HeroUIProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
~~~
`,
      },
      {
        title: 'Use a component',
        body: `
~~~tsx
import { Button, Description, FieldError, Input, Label, TextField } from '@nh-kng/react-native-heroui';

export function AccountForm() {
  return (
    <>
      <TextField isRequired>
        <Label>Email</Label>
        <Input keyboardType="email-address" placeholder="you@example.com" />
        <Description>Use your work address.</Description>
        <FieldError>Enter a valid email address.</FieldError>
      </TextField>
      <Button onPress={() => console.log('continue')}>
        <Button.Label>Continue</Button.Label>
      </Button>
    </>
  );
}
~~~

See the repository's \`docs/getting-started\` folder for pinned peer versions and requirements.
`,
      },
    ],
  },
  'platform-support': {
    description: 'How the adapter maps each component to web, iOS, and Android.',
    sections: [
      {
        title: 'Platforms',
        body: `
| Platform | Implementation | Styling |
| --- | --- | --- |
| Web | Owned React Aria components | Uniwind, Tailwind CSS 4, \`styles/index.css\` |
| iOS | Owned React Native components | Uniwind, Tailwind CSS 4, \`styles/index.css\` |
| Android | Owned React Native components | Uniwind, Tailwind CSS 4, \`styles/index.css\` |

Expo SDK 57 and React Native 0.86.3 are the example app's pinned baseline. The package does not require a custom development client or package-specific autolinking.
`,
      },
      {
        title: 'Shared props and platform props',
        body: `
Direct props are shared across platforms. Options that only exist upstream on one platform go in typed \`webProps\` or \`nativeProps\`; the inactive platform ignores them. Adapter-owned props and refs are excluded from these escape hatches.
`,
      },
      {
        title: 'Verification',
        body: `
The package is checked with builds, native and web TypeScript consumers, stylesheet compilation, and non-rendering unit tests. Same-name coverage describes API availability, not identical rendering, accessibility, or animation geometry. Native compilation and full accessibility audits are not part of the static checks.
`,
      },
    ],
  },
  colors: {
    description: 'Semantic color tokens shared by every component on every platform.',
    intro: `
Components never reference raw palette values. They use semantic tokens such as \`accent\`, \`surface\`, and \`danger\`, exposed as Tailwind utilities like \`bg-accent\` and \`text-danger\`. The swatches below render live from the current theme; switch the appearance to compare light and dark values.
`,
    sections: swatchGroups.map((group) => ({
      title: group.title,
      Extra: () => <Swatches group={group} />,
    })),
  },
  theming: {
    description: 'Customize the brand palette by overriding tokens in your global stylesheet.',
    sections: [
      {
        title: 'Override tokens',
        body: `
Add overrides after the package import in the same \`global.css\`. Put theme variables inside \`@layer theme\` and \`:root\` so Uniwind extracts them for native as well as web, and use the same variable names in both variants:

~~~css
@layer theme {
  :root {
    @variant light {
      --accent: oklch(0.59 0.2 279);
      --accent-foreground: oklch(0.99 0.01 280);
      --focus: var(--accent);
    }
    @variant dark {
      --accent: oklch(0.72 0.16 279);
      --accent-foreground: oklch(0.18 0.03 280);
      --focus: var(--accent);
    }
  }
}
~~~

This example opts into a purple brand palette; the package uses HeroUI's default blue accent unless you add overrides. Utilities such as \`bg-accent\` and component styles resolve the same semantic tokens.
`,
      },
      {
        title: 'Per-component styles',
        body: `
Every component accepts \`className\`. Compound parts such as \`Card.Header\` or \`Button.Label\` accept their own classes, so you can restyle one slot without replacing the component.

~~~tsx
<Button className="rounded-full bg-success">
  <Button.Label className="text-success-foreground">Saved</Button.Label>
</Button>
~~~
`,
      },
    ],
  },
  chat: {
    description: 'Send a message, try a sample attachment, or stop a simulated reply.',
    sections: [],
  },
  'dark-mode': {
    description: 'Follow the system appearance or force light or dark mode through the provider.',
    sections: [
      {
        title: 'Try it',
        Extra: AppearanceDemo,
      },
      {
        title: 'Usage',
        body: `
\`HeroUIProvider\` takes a \`colorScheme\` of \`system\`, \`light\`, or \`dark\` and defaults to \`system\`. On native it asks Uniwind to select the theme; on web it coordinates the root \`light\` or \`dark\` class with system color-scheme changes.

~~~tsx
const [colorScheme, setColorScheme] = useState<ColorScheme>('system');

return <HeroUIProvider colorScheme={colorScheme}>{children}</HeroUIProvider>;
~~~

When the provider unmounts it restores the theme selection and classes it found before mounting.
`,
      },
      {
        title: 'Token variants',
        body: `
Each token has a light and a dark value. When you override tokens, define both \`@variant light\` and \`@variant dark\` blocks with the same variable names, as shown in Theming.
`,
      },
    ],
  },
};

export function GuidePage({ id, ...theme }: { id: Exclude<GuideId, 'all-components'> } & ThemeControlsProps) {
  if (id === 'chat') return <ChatDemo />;
  const guide = guides[id];
  return (
    <View className="gap-8">
      {guide.intro ? <Markdown classNames={guideProse} renderCodeBlock={renderHighlightedCodeBlock}>{guide.intro.trim()}</Markdown> : null}
      <Sections sections={guide.sections} {...theme} />
    </View>
  );
}
