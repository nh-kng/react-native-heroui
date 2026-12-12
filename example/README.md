# Example app

This private Expo SDK 57 app consumes the workspace package and presents it in a layout modeled on the [HeroUI React documentation](https://heroui.com/en/docs/react/getting-started). From 768px wide, a 264px sidebar lists Getting Started guides (Introduction, Quick Start, Platform Support, Colors, Theming, Dark Mode) and components grouped in the upstream sidebar's categories; package-authored components join the closest category (LoadingText in Feedback, Markdown in Typography, PressableFeedback in Utilities, SegmentedControl in Controls). A full-width header carries the HeroUI wordmark on the left and, from 768px, the Appearance control on the right. Below 768px the menu button that opens the navigation drawer sits at the top left with the wordmark beside it (the adapter badge is hidden below 360px), and the Appearance control sits at the end of the drawer. From 1280px wide, an "On this page" column lists the page's sections, scrolls to them, and highlights the current one. Content is capped at 892px. Each page shows its breadcrumb, title, description, an upstream documentation link where one exists, and previous/next links. Switching pages resets the examples and scroll position; the selected theme persists during the session. The gallery contains previews without API tables or source-code panels.

Component pages group previews like the upstream page: Usage, then Examples, then Customization, followed by Upstream API differences. Previews render in a tinted frame around a page-background stage, as on the HeroUI site. Demos made of intrinsic-width controls (Avatar, Button, Card, Chip, CloseButton, Popover, Spinner, Toast) are centered on the stage; other demos keep full width so layout-dependent parts such as Skeleton and Separator stay visible. The Appearance control sits at the top right of the content from 768px and at the bottom of the mobile drawer. Sidebar items use the package's PressableFeedback with a Highlight overlay. The group order and component descriptions live in `gallery/sidebar.ts`; the Getting Started content lives in `gallery/guides.tsx`. The PressableFeedback gallery page demonstrates the root scale, ripple, child scale, disabled state, and animation controls.

Install from the repository root with `pnpm install`. Then run one of these scripts from the root:

```sh
pnpm --filter heroui-example start
pnpm --filter heroui-example web
pnpm --filter heroui-example ios
pnpm --filter heroui-example android
```

`ios` and `android` start Expo for the selected platform; they do not build a development client or native project. The app wraps its tree in the gesture-handler and safe-area roots required by HeroUI Native's provider. The app imports one `global.css`, which loads the package's unified stylesheet and includes the gallery's utility classes. Metro's Uniwind integration compiles that same file on native and web. The System/Light/Dark buttons select the shared provider theme; semantic and brand tokens come from one source. See [quick start](../docs/getting-started/quick-start.md#shared-token-customization) to override tokens in the global stylesheet.

Check the consumer and Expo configuration without launching a runtime:

```sh
pnpm --filter heroui-example exec tsc --noEmit
pnpm --filter heroui-example exec expo config --json
```

See [installation](../docs/getting-started/installation.md), [component API](../docs/api/components.md), and [testing](../docs/development/testing.md) for package setup and verification limits.
