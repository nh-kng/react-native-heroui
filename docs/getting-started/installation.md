# Installation

Install the declared required peers, even when you ship only one platform. HeroUI component packages are not required. Platform exports keep the runtime implementation separate, while the public types include both owned platform option sets. The package does not bundle React, React Native, or styling runtimes.

Add the package, shared/web peers:

```sh
pnpm add @nh-kng/react-native-heroui@0.1.0 @internationalized/date@3.12.4 @react-aria/utils@3.34.1 react-aria@3.54.0 react-aria-components@1.23.0 tailwind-merge@3.6.0 tailwind-variants@4.1.0 tailwindcss@4.3.3 uniwind@1.13.0
```

In an Expo app, use `expo install` to select SDK-compatible React, React DOM, and native peers:

```sh
pnpm exec expo install react react-dom react-native react-native-gesture-handler react-native-reanimated react-native-safe-area-context react-native-svg react-native-worklets @react-native-masked-view/masked-view
```

LoadingText uses the required MaskedView peer on native; the SDK 57 example pins `0.3.2`. After adding a native dependency, rebuild an existing native host so its binary includes the package. The adapter itself adds no native module code.

Icon needs no extra package: its default Gravity UI pack is bundled and drawn with the required `react-native-svg` peer on native. To add another pack, see [other icon packages](../api/icon.md#other-icon-packages).

Markdown's native Copy button uses the optional `expo-clipboard` peer. Install it when you render Markdown code blocks on native, unless you pass `onCopyCode` or set `showCopyButton={false}`:

```sh
pnpm exec expo install expo-clipboard
```

### Mulish on iOS and Android

The package includes Mulish and uses it by default. Web loads it from the package stylesheet. Native apps must embed the font files at build time, because the package adds no native code. In an Expo app, install `expo-font`:

```sh
pnpm exec expo install expo-font
```

Then add its config plugin to `app.json`:

```json
{
  "expo": {
    "plugins": [
      [
        "expo-font",
        {
          "ios": {
            "fonts": [
              "./node_modules/@nh-kng/react-native-heroui/styles/fonts/Mulish-Regular.ttf",
              "./node_modules/@nh-kng/react-native-heroui/styles/fonts/Mulish-Italic.ttf",
              "./node_modules/@nh-kng/react-native-heroui/styles/fonts/Mulish-Medium.ttf",
              "./node_modules/@nh-kng/react-native-heroui/styles/fonts/Mulish-MediumItalic.ttf",
              "./node_modules/@nh-kng/react-native-heroui/styles/fonts/Mulish-SemiBold.ttf",
              "./node_modules/@nh-kng/react-native-heroui/styles/fonts/Mulish-SemiBoldItalic.ttf",
              "./node_modules/@nh-kng/react-native-heroui/styles/fonts/Mulish-Bold.ttf",
              "./node_modules/@nh-kng/react-native-heroui/styles/fonts/Mulish-BoldItalic.ttf"
            ]
          },
          "android": {
            "fonts": [
              {
                "fontFamily": "Mulish",
                "fontDefinitions": [
                  { "path": "./node_modules/@nh-kng/react-native-heroui/styles/fonts/Mulish-Regular.ttf", "weight": 400 },
                  { "path": "./node_modules/@nh-kng/react-native-heroui/styles/fonts/Mulish-Italic.ttf", "weight": 400, "style": "italic" },
                  { "path": "./node_modules/@nh-kng/react-native-heroui/styles/fonts/Mulish-Medium.ttf", "weight": 500 },
                  { "path": "./node_modules/@nh-kng/react-native-heroui/styles/fonts/Mulish-MediumItalic.ttf", "weight": 500, "style": "italic" },
                  { "path": "./node_modules/@nh-kng/react-native-heroui/styles/fonts/Mulish-SemiBold.ttf", "weight": 600 },
                  { "path": "./node_modules/@nh-kng/react-native-heroui/styles/fonts/Mulish-SemiBoldItalic.ttf", "weight": 600, "style": "italic" },
                  { "path": "./node_modules/@nh-kng/react-native-heroui/styles/fonts/Mulish-Bold.ttf", "weight": 700 },
                  { "path": "./node_modules/@nh-kng/react-native-heroui/styles/fonts/Mulish-BoldItalic.ttf", "weight": 700, "style": "italic" }
                ]
              }
            ]
          }
        }
      ]
    ]
  }
}
```

Config plugins only run during prebuild. If the app already has a generated `ios/` or `android/` folder, regenerate it, then rebuild. Prebuild can overwrite manual changes in those folders; if you maintain them by hand, add the fonts there instead.

```sh
pnpm exec expo prebuild
```

Expo Go cannot use fonts embedded this way; use a development build. Until the app is rebuilt with the fonts, Mulish is unavailable on native. Do not load the files with `useFonts` instead: on Android, fonts loaded at runtime under one family name do not keep separate Medium and SemiBold weights. To use a different font, see [Typography](../api/components.md#typography).

Uniwind's Metro integration compiles the shared global CSS for native and web. No separate Tailwind PostCSS plugin is required for this setup; see [quick start](quick-start.md).

The package peer list and SDK 57 example versions are summarized in [requirements](requirements.md).

The repository example is configured for Expo SDK 57. From the repository root, install once, build the package, then typecheck and inspect the Expo app configuration:

```sh
pnpm install
pnpm run build
pnpm --filter heroui-example exec tsc --noEmit
pnpm --filter heroui-example exec expo config --json
```

The example uses the root package through `workspace:*`; do not install again from `example/`.

The package contains only JavaScript and TypeScript adapters. Native apps use the host React Native build as usual and do not need a package-specific native module, but the [Mulish font files](#mulish-on-ios-and-android) must be part of that build. See [quick start](quick-start.md) for the required styling and root-provider setup.

## Related documentation

- [Requirements](requirements.md)
- [Quick start](quick-start.md)
- [Example app](../../example/README.md)
