# Example app

This private Expo SDK 57 app consumes the workspace package and presents it in a layout modeled on the [HeroUI React documentation](https://heroui.com/en/docs/react/getting-started). From 768px wide, a 264px sidebar lists Getting Started guides (Introduction, Quick Start, Platform Support, Colors, Theming, Dark Mode) and components grouped in the upstream sidebar's categories; package-authored components join the closest category (LoadingText in Feedback, Markdown in Typography, PressableFeedback in Utilities, SegmentedControl in Controls). A full-width header carries the HeroUI wordmark on the left and, from 768px, the Appearance control on the right. Below 768px the menu button that opens the navigation drawer sits at the top left with the wordmark beside it (the adapter badge is hidden below 360px), and the Appearance control sits at the end of the drawer. From 1280px wide, an "On this page" column lists the page's sections, scrolls to them, and highlights the current one. Content is capped at 892px. Each page shows its breadcrumb, title, description, an upstream documentation link where one exists, and previous/next links. Switching pages resets the examples and scroll position; the selected theme persists during the session. The gallery contains previews without API tables.

Component pages group previews like the upstream page: Usage, then Examples, then Customization, followed by Upstream API differences. Previews render in a tinted frame around a page-background stage, as on the HeroUI site. Demos made of intrinsic-width controls (Avatar, Button, Card, Chip, CloseButton, Popover, Spinner, Toast) are centered on the stage; other demos keep full width so layout-dependent parts such as Skeleton and Separator stay visible. Sidebar items use the package's PressableFeedback with a Highlight overlay. The group order and component descriptions live in `gallery/sidebar.ts`; the Getting Started content lives in `gallery/guides.tsx`. The PressableFeedback gallery page demonstrates the root scale, ripple, child scale, disabled state, and animation controls.

Code panels and the fenced code blocks in Getting Started guides are syntax-highlighted with Shiki in `gallery/syntax-highlight.ts`, using a port of the HeroUI docs' muted light and dark themes. Guides and the Markdown component page wire it through the package's public `renderCodeBlock` hook (`gallery/highlighted-code.tsx`), which keeps the package's default code-block layout. The Markdown page's snippets omit the hook and the page says so; its streaming preview keeps the package's default code block. Shiki runs with its JavaScript regex engine and runtime-compiled grammars for CSS, diff, HTML, JavaScript, JSON, JSX, Python, shell, SQL, TSX, TypeScript, and YAML; other languages, and any runtime that cannot compile the grammars, fall back to plain text. On native, code renders as plain text first and gains syntax highlighting when the JavaScript thread is idle. Native highlighting has only been checked statically.

Math on the Markdown page is typeset on web with KaTeX, wired through the public `renderMath` hook (`gallery/markdown-math.web.tsx`). It uses KaTeX's MathML output, which the browser lays out itself, so no KaTeX stylesheet or fonts are loaded; systems without an installed math font show text-sized operators and brackets. The hook also adds the thin space after operator names and the column alignment that browsers leave out. Native typesets with MathJax 3's SVG output drawn by `react-native-svg` (`gallery/markdown-math.tsx`). Inline formulas are shifted onto the text baseline with an iOS-only correction measured on the iOS simulator. Earlier manual checks in Expo Go on an Android 16 phone emulator confirmed inline baseline alignment without that correction, display formula layout, horizontal scrolling of wide formulas, and foreground colors in light and dark mode. TeX that MathJax rejects falls back to the package's source text.

Mermaid diagrams on the Markdown page are drawn on web through the public `renderMermaid` hook (`gallery/markdown-mermaid.web.tsx`). The engine is imported on first use, follows the light or dark appearance, and leaves the fenced source visible while it loads or when a diagram is invalid. A button beside copy switches between the diagram and its code; copy writes a PNG of the diagram in diagram view and the source in code view. Labels are drawn as SVG text rather than HTML so browsers allow the PNG export. Native has no diagram engine (`gallery/markdown-mermaid.tsx`) and shows the source.

## Run the example

Install from the repository root with `pnpm install` and compile the workspace package with `pnpm run build`. For the first native launch, use Xcode for iOS or the Android SDK for Android, then run the corresponding command from the repository root. These commands generate the platform project as needed, build and install the example app, and start Metro. VS Code's `Example: ios + watch` and `Example: android + watch` tasks also watch the workspace package.

```sh
pnpm --filter heroui-example ios
pnpm --filter heroui-example android
```

For JavaScript and TypeScript changes, use `pnpm --filter heroui-example start` or VS Code's `Example: start + watch` task with the native app already installed. Press `i` or `a` in Metro to open the installed iOS or Android build. Rebuild after changing native dependencies or configuration. See [Expo's local app development guide](https://docs.expo.dev/guides/local-app-development/).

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
