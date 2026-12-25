import { Markdown, Typography } from '@nh-kng/react-native-heroui';
import type { ComponentType } from 'react';
import { View } from 'react-native';

import { AppearanceControl, schemeLabels } from './appearance-control';
import { DocsHeading } from './docs-page';
import { ChatsPrototype } from './prototypes/chats';
import { RecordingPrototype } from './prototypes/recording';
import {
  Blurs,
  FieldPalette,
  FocusRings,
  Radii,
  RolePalette,
  ScalePalette,
  Shadows,
  TextStyles,
} from './foundations';
import { renderHighlightedCodeBlock } from './highlighted-code';
import type { ThemeControlsProps } from './navigation';
import { PlatformControl, PlatformProvider } from './platform-control';
import { PreviewFrame } from './preview-section';
import type { GuideId } from './sidebar';

interface Section {
  title: string;
  body?: string;
  level?: 2 | 3;
  /** Control at the end of the heading row. */
  Action?: ComponentType<{ section: string }>;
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
      {sections.map(({ title, body, level = 2, Action, Extra }) => (
        <View key={title} className="gap-3">
          <View className="flex-row flex-wrap items-center justify-between gap-3">
            <DocsHeading level={level} className="pt-0">{title}</DocsHeading>
            {Action ? <Action section={title} /> : null}
          </View>
          {body ? <Markdown classNames={guideProse} renderCodeBlock={renderHighlightedCodeBlock}>{body.trim()}</Markdown> : null}
          {Extra ? <Extra {...theme} /> : null}
        </View>
      ))}
    </>
  );
}

function AppearanceDemo(props: ThemeControlsProps) {
  return (
    <PreviewFrame>
      <View className="w-full max-w-80 gap-3 self-center">
        <AppearanceControl {...props} className="w-full" />
        <Typography.Paragraph type="body-sm" color="muted" align="center">
          {`Current selection: ${schemeLabels[props.colorScheme]}`}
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
- Adapter components: PressableFeedback, LoadingText, Markdown, SegmentedControl, SkeletonGroup, Icon, Link, and LinkButton
- \`HeroUIProvider\` for color scheme and toast coordination
- Owned sources pinned to HeroUI React 3.2.9 and HeroUI Native 1.1.2
`,
      },
      {
        title: 'About this gallery',
        body: `
Each component page follows its HeroUI React documentation page: the **Usage** preview, every **Examples** preview, and **Customization**. Previews are adapted to this package's public exports. When an upstream preview depends on an API the adapter does not expose, the page lists it under **Upstream API differences** instead of silently omitting it.

Pages such as Modal, Table, and DatePicker show package-authored previews instead; their upstream previews are not adapted yet, and each page says so.

Icon, LinkButton, LoadingText, Markdown, PressableFeedback, and SegmentedControl are authored for this package and have no HeroUI React counterpart; they appear in the closest sidebar category and their pages have no upstream documentation link.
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

Expo SDK 58 and React Native 0.88.2 are the example app's pinned baseline. The package does not require a custom development client or package-specific autolinking.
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
    description: 'Semantic color roles from the YourAI design system, in light and dark.',
    intro: `
The color system is built around semantic intent, not visual abundance. Instead of exposing large raw palettes, it defines a small, meaningful set of color roles that cover most interface needs.

Most colors are derived from a limited number of base values. This keeps contrast, hierarchy, and theming consistent while the system stays easy to reason about and modify.

Colors should communicate purpose and state first. Visual variation comes from scale, emphasis, and context.

The swatches show the design values for both appearances. Components use the matching tokens through utilities such as \`bg-accent\` and \`text-danger\`; a few package tokens, such as the native separator and backdrop, still differ from the design.
`,
    sections: [
      {
        title: 'Accent',
        body: `
Accent is the primary brand color for key actions, selected states, focus, and moments of emphasis. Use \`#6242FC\` for solid Accent, with \`#5334E6\` for hover, \`#4525C9\` for pressed, and white content. Light soft backgrounds use \`#E2E0FF\`, \`#D3CFFF\` on hover, with \`#3D21B3\` content. Dark soft backgrounds use \`#6242FC\` at 12%, 16% on hover, with \`#837FFF\` content. Reserve blue Information for neutral feedback.
`,
        Extra: () => <RolePalette role="accent" />,
      },
      {
        title: 'Default (neutrals)',
        body: `
Default colors form the neutral backbone of the system. They are used for most non-emphasized UI elements.
`,
        Extra: () => <RolePalette role="default" />,
      },
      {
        title: 'Information',
        body: `
Information colors communicate neutral, helpful feedback: tips, notices, contextual guidance, and informational status. Use the blue palette for messages that do not imply success, warning, or danger. Information is separate from the purple brand accent. Use a strong foreground on soft information backgrounds and reserve solid blue for emphasis within informational messages.
`,
        Extra: () => <RolePalette role="information" />,
      },
      {
        title: 'Success',
        body: `
Success colors communicate positive outcomes, confirmations, and completed states. They are typically used in feedback components, status indicators, and validation states.
`,
        Extra: () => <RolePalette role="success" />,
      },
      {
        title: 'Warning',
        body: `
Warning colors indicate caution, risk, or actions that require attention but are not destructive. They are commonly used for alerts, messages, and transitional states where the user should pause or review information.
`,
        Extra: () => <RolePalette role="warning" />,
      },
      {
        title: 'Danger',
        body: `
Danger colors represent destructive, irreversible, or critical actions and states. They should be immediately recognizable and used consistently for errors, destructive buttons, and critical alerts.
`,
        Extra: () => <RolePalette role="danger" />,
      },
      {
        title: 'Foreground',
        body: `
Foreground colors are used for primary content such as text and icons. These colors are optimized for readability and accessibility and adapt automatically to background and surface contexts. Foreground colors should never be hard-coded at the component level.
`,
        Extra: () => <ScalePalette scale="foreground" />,
      },
      {
        title: 'Background',
        body: `
Background colors define the base canvas of the interface. They establish overall contrast and mood while staying visually quiet.
`,
        Extra: () => <ScalePalette scale="background" />,
      },
      {
        title: 'Surface',
        body: `
Surface colors sit on top of backgrounds and are used for containers such as cards, panels, modals, and dropdowns. Surfaces help create visual separation and hierarchy through elevation, contrast, and layering rather than strong color shifts.
`,
        Extra: () => <ScalePalette scale="surface" />,
      },
      {
        title: 'Form field',
        body: `
Form field colors are specialized tokens used for inputs, controls, and interactive fields. They account for multiple states such as default, focus, and hover. Isolating them ensures form elements have a distinct visual language from buttons and the rest of the UI. Borders are transparent by default.
`,
        Extra: FieldPalette,
      },
      {
        title: 'Separator',
        body: `
Separator colors are used for dividers, outlines, and subtle boundaries. They exist to structure content and guide the eye without adding noise. Separator colors should remain low contrast and unobtrusive.
`,
        Extra: () => <ScalePalette scale="separator" />,
      },
      {
        title: 'Other',
        body: `
Shared values for borders, modal backdrops, floating overlays, and segmented controls.
`,
        Extra: () => <ScalePalette scale="other" />,
      },
    ],
  },
  'text-styles': {
    description: 'The Mulish text styles for web, iOS, and Android.',
    intro: `
Mulish is the typeface for YourAI. Measurements show font size and line height: px on web, pt on iOS, sp on Android. Choose a platform beside any section heading to switch the whole page. Sizes marked Provisional are calculated from the defined styles and need review.

Use semantic text styles. Support Dynamic Type and Bold Text on iOS, and system font scaling up to 200% on Android. Allow text containers to wrap and grow.

The Android specimens for Body sm and Body xs follow the package: Regular with a Medium variant, where the design uses Medium and SemiBold. Package headings also use slightly tight letter spacing, which the specimens leave out.
`,
    sections: [
      { title: 'Headings', Action: PlatformControl, Extra: () => <TextStyles group="headings" /> },
      { title: 'Body', Action: PlatformControl, Extra: () => <TextStyles group="body" /> },
      { title: 'Controls', Action: PlatformControl, Extra: () => <TextStyles group="controls" /> },
    ],
  },
  'effect-styles': {
    description: 'The shadows, blur, and focus rings that express depth, separation, and focus.',
    intro: `
Effect styles are system-level styles, applied consistently across the interface to communicate hierarchy without relying on color alone. They are part of the system's shared infrastructure and should not be modified at the component level. Switch the appearance to compare light and dark.
`,
    sections: [
      {
        title: 'Shadows',
        body: `
Shadows are used to represent elevation and layering. They help distinguish surfaces, floating elements, and interactive components while remaining intentionally subtle.
`,
        Extra: Shadows,
      },
      {
        title: 'Blur',
        body: `
Blur is used selectively to create focus and separation in specific contexts such as overlays, backgrounds, or temporary states.
`,
        Extra: Blurs,
      },
      {
        title: 'Focus Rings',
        body: `
Focus rings define how focus and keyboard navigation are communicated. They provide a clear, consistent visual indicator for interactive elements when they are focused, supporting accessibility and usability across the system. Focus rings use the purple Accent, \`#6242FC\`.
`,
        Extra: FocusRings,
      },
    ],
  },
  radius: {
    description: 'The corner radius scale behind the overall shape language.',
    intro: `
Radius is a system-level variable rather than a per-component style. The scale is based on Tailwind's base radius values. Changing the base radius proportionally updates the entire interface, so the UI can feel sharper or softer without redesigning individual components.
`,
    sections: [{ title: 'Scale', Extra: Radii }],
  },
  theming: {
    description: 'Customize the brand palette by overriding tokens in your global stylesheet.',
    sections: [
      {
        title: 'Override tokens',
        body: `
Add overrides after the package import in the same \`global.css\`. Put theme variables inside \`@layer base\` and \`:root\`, which overrides the package colors on web and native, and use the same variable names in both variants:

~~~css
@layer base {
  :root {
    @variant light {
      --accent: oklch(0.5 0.12 165);
      --accent-foreground: oklch(0.99 0.01 165);
      --accent-hover: color-mix(in oklab, var(--accent) 90%, var(--accent-foreground) 10%);
      --accent-soft: color-mix(in oklab, var(--accent) 15%, transparent);
      --accent-soft-hover: color-mix(in oklab, var(--accent) 20%, transparent);
      --accent-soft-foreground: color-mix(in oklab, var(--accent) 70%, var(--foreground) 30%);
    }
    @variant dark {
      --accent: oklch(0.75 0.14 165);
      --accent-foreground: oklch(0.2 0.03 165);
      --accent-hover: color-mix(in oklab, var(--accent) 90%, var(--accent-foreground) 10%);
      --accent-soft: color-mix(in oklab, var(--accent) 12%, transparent);
      --accent-soft-hover: color-mix(in oklab, var(--accent) 16%, transparent);
      --accent-soft-foreground: color-mix(in oklab, var(--accent) 73%, var(--foreground) 27%);
    }
  }
}
~~~

This example replaces the package's purple accent with green. Override the whole accent group: the hover and soft colors have their own values, so changing only \`--accent\` leaves them purple. Focus rings follow \`--accent\`. Utilities such as \`bg-accent\` and component styles resolve the same semantic tokens.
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
  chats: {
    description:
      'Browse conversations, dictate or queue a message, and pick a model in a full-screen chat prototype.',
    sections: [],
  },
  recording: {
    description: 'Record, pause, and save a simulated voice note, including its error states.',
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
  if (id === 'chats') return <ChatsPrototype />;
  if (id === 'recording') return <RecordingPrototype />;
  const guide = guides[id];
  return (
    <View className="gap-8">
      {guide.intro ? <Markdown classNames={guideProse} renderCodeBlock={renderHighlightedCodeBlock}>{guide.intro.trim()}</Markdown> : null}
      <PlatformProvider>
        <Sections sections={guide.sections} {...theme} />
      </PlatformProvider>
    </View>
  );
}
