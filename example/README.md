# Example app

This private Expo SDK 57 app consumes the workspace package and presents its guides and demos in a layout inspired by the [HeroUI React documentation](https://heroui.com/en/docs/react/components). Expo Router owns the routes and the navigation stack. The Drawer is a permanent 264px sidebar from 768px wide and an overlay below that breakpoint. The Introduction and All Components pages have a menu button in compact layouts. Compact document pages have a Back button that follows router history, with All Components as the fallback when history is unavailable. Appearance is available at the bottom of the sidebar and compact drawer.

The All Components directory and sidebar both filter by component name. The header’s search icon opens a separate page that searches guide text, Markdown topics, component descriptions, preview titles and notes, and API reference terms. From 1280px wide, document pages have an “On this page” column that links to section headings. Component pages are capped at 892px including padding; reading guides use a narrower 720px container with regular-weight prose and consistent section spacing. Sidebar sections use small uppercase semibold labels, subsections use normal-weight muted labels, and clickable entries use foreground text aligned with the labels. The selected entry uses the existing accent-soft background and accent-soft-foreground text tokens; borders also follow the theme. Previous and next pages appear as secondary buttons below the content.

Catalog-backed component previews use a windowed list in native layouts under 1280px, so offscreen previews mount as you scroll. Preview-local state can reset when a preview scrolls outside the render window. The navigation stack retains earlier pages for Back and freezes inactive native screens.

Component pages group previews like the upstream page: Usage, then Examples, then Customization, followed by Upstream API differences. Previews render in a tinted frame around a page-background stage, as on the HeroUI site. Demos made of intrinsic-width controls (Avatar, Button, Card, Chip, CloseButton, Popover, Spinner, Toast) are centered on the stage; other demos keep full width so layout-dependent parts such as Skeleton and Separator stay visible. Sidebar items use the package's PressableFeedback with a Highlight overlay. The group order and component descriptions live in `gallery/sidebar.ts`; the Getting Started content lives in `gallery/guides.tsx`. The PressableFeedback gallery page demonstrates the root scale, ripple, child scale, disabled state, and animation controls.

Under Typography, Markdown covers basic syntax and GitHub-style extensions. The adjacent Markdown Code Blocks, Markdown LaTeX, Markdown Mermaid, Markdown Streaming, and Markdown Customization pages contain the focused demos.

Code panels and the fenced code blocks in Getting Started guides are syntax-highlighted with Shiki in `gallery/syntax-highlight.ts`, using a port of the HeroUI docs' muted light and dark themes. Guides and Markdown showcase previews wire it through the package's public `renderCodeBlock` hook (`gallery/highlighted-code.tsx`), which keeps the package's default code-block layout. Markdown snippets omit the hook. The interactive Markdown Streaming preview uses the package's default code block. Shiki runs with its JavaScript regex engine and runtime-compiled grammars for CSS, diff, HTML, JavaScript, JSON, JSX, Python, shell, SQL, TSX, TypeScript, and YAML; other languages, and any runtime that cannot compile the grammars, fall back to plain text. On native, code renders as plain text first and gains syntax highlighting when the JavaScript thread is idle. Native highlighting has only been checked statically.

Math on Markdown LaTeX is typeset on web with KaTeX, wired through the public `renderMath` hook (`gallery/markdown-math.web.tsx`). It uses KaTeX's MathML output, which the browser lays out itself, so no KaTeX stylesheet or fonts are loaded; systems without an installed math font show text-sized operators and brackets. The hook also adds the thin space after operator names and the column alignment that browsers leave out. Native typesets with MathJax 3's SVG output drawn by `react-native-svg` (`gallery/markdown-math.tsx`). Inline formulas are shifted onto the text baseline with an iOS-only correction measured on the iOS simulator. Earlier manual checks in Expo Go on an Android 16 phone emulator confirmed inline baseline alignment without that correction, display formula layout, horizontal scrolling of wide formulas, and foreground colors in light and dark mode. TeX that MathJax rejects falls back to the package's source text.

Diagrams on Markdown Mermaid are drawn on web through the public `renderMermaid` hook (`gallery/markdown-mermaid.web.tsx`). The engine is imported on first use, follows the light or dark appearance, and leaves the fenced source visible while it loads or when a diagram is invalid. A button beside copy switches between the diagram and its code; copy writes a PNG of the diagram in diagram view and the source in code view. Labels are drawn as SVG text rather than HTML so browsers allow the PNG export. Native has no diagram engine (`gallery/markdown-mermaid.tsx`) and shows the source.

## Run the example

Install from the repository root with `pnpm install` and compile the workspace package with `pnpm run build`. For the first native launch, use Xcode for iOS or the Android SDK for Android, then run the corresponding command from the repository root. These commands generate the platform project as needed, build and install the example app, and start Metro. VS Code's `Example: ios + watch` and `Example: android + watch` tasks also watch the workspace package.

```sh
pnpm --filter heroui-example ios
pnpm --filter heroui-example android
```

For JavaScript and TypeScript changes, use `pnpm --filter heroui-example start` or VS Code's `Example: start + watch` task with the native app already installed. Press `i` or `a` in Metro to open the installed iOS or Android build. Rebuild an existing development client after this upgrade to include the Expo Router dependencies and the Mulish font files. If `ios/` or `android/` already exists, run `pnpm --filter heroui-example exec expo prebuild` first so the font plugin is applied. See [Expo's local app development guide](https://docs.expo.dev/guides/local-app-development/).

For the web gallery, run `pnpm --filter heroui-example web` or use VS Code's `Example: web + watch` task.

The launcher icons and favicon use the standalone mark from the [HeroUI documentation icons](https://heroui.com/icons/favicon-dark.svg). The transparent SVG favicon follows the browser's light or dark preference. A PNG serves as a favicon fallback, and an Apple touch icon is available for iOS home-screen bookmarks. When changing a web icon, name the new file with the first 12 characters of its SHA-256 hash and update the matching link in [the Metro HTML template](public/index.html). [Expo Metro web assets](https://docs.expo.dev/guides/customizing-metro/#static-files) · [MDN favicon examples](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Webpage_metadata#adding_custom_icons_to_your_site)

Expo uses a transparent white mark for the iOS dark appearance and a grayscale image for tinting. Android shares a transparent foreground between its regular adaptive and themed icons. The default native icon and Apple touch icon use a solid white canvas for their platform formats. [Expo app icon guide](https://docs.expo.dev/develop/user-interface/splash-screen-and-app-icon/#app-icon)

The app wraps its tree in the gesture-handler and safe-area roots required by HeroUI Native's provider. The app imports one `global.css`, which loads the package's unified stylesheet and includes the gallery's utility classes. Metro's Uniwind integration compiles that same file on native and web. The System/Light/Dark buttons select the shared provider theme; semantic and brand tokens come from one source. See [quick start](../docs/getting-started/quick-start.md#shared-token-customization) to override tokens in the global stylesheet.

Check the consumer and Expo configuration without launching a runtime:

```sh
pnpm --filter heroui-example exec tsc --noEmit
pnpm --filter heroui-example exec expo config --json
```

See [installation](../docs/getting-started/installation.md), [component API](../docs/api/components.md), and [testing](../docs/development/testing.md) for package setup and verification limits.
