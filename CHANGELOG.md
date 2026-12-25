# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Added `size` (`sm`, `md`, or `lg`) to SegmentedControl on web and native. The segments and sliding indicator are as tall as a Button of the same size, and icons inside segments follow the label color and size on their own.
- Added a `ghost` variant on web and native to Input, TextArea, InputGroup, SearchField, NumberField, DateField, TimeField, DatePicker, DateRangePicker, ColorField, ComboBox, and Autocomplete. It removes the fill, border, shadow, and focus ring for fields composed inside another container. TextArea, InputGroup, and SearchField gained the shared `variant` prop, which replaces `variant` in their `webProps` and `nativeProps`.
- Added Chats and Recording prototype pages to the Expo gallery: a conversation sidebar, a composer with dictation, queued messages, collapsible thinking with nested tool calls, and a model and effort selector, and a voice-note recorder with paused, permission, and upload failure states. All data and audio are simulated.
- Added Icon, one icon anatomy for web, iOS, and Android with a bundled Gravity UI pack, typed `name`, shared `size` steps, text color classes, and an accessible name. `createIcon` gives `@react-native-vector-icons/*` packs, Lucide, and custom SVGs the same props. On native, icons follow the label color of Button, ToggleButton, Chip, Link, and LinkButton.
- Added an Icon gallery page, and replaced the emoji and Unicode characters used as icons across the gallery previews with Icon.
- Added one Link anatomy on web, iOS, and Android with `Link.Label` and `Link.Icon`, and a new LinkButton with the same parts and Button's variants and sizes.
- Added `navigate` to HeroUIProvider so in-app links use a client-side router such as Expo Router. Link and LinkButton also work as the child of Expo Router's `Link` with `asChild`. The package still has no router dependency.
- Added gallery pages for Link, covering its HeroUI React previews, and LinkButton, covering use with and without Expo Router.
- Added footnotes to native Markdown, matching web: linked superscript numbers, and a Footnotes heading and numbered list with back links. Native passes footnote links to `onLinkPress` and does not scroll to them.
- Added sanitized HTML tags to Markdown on web and native, including `details`, `kbd`, `sub`, `sup`, `mark`, lists, and tables. Unknown tags stay visible as text.
- Added an Information color on web, iOS, and Android: `information` as a color, status, or variant on Alert, AlertDialog.Icon, Avatar, AvatarGroup, Badge, Chip, Meter, ProgressBar, ProgressCircle, Spinner, and Toast, plus `--information` theme variables and matching utilities.
- Added original AI chat components for web, iOS, and Android, with a conversation layout, scrollable history, composer, response cards, model selection, approval controls, and standalone CodeBlock using the existing Markdown renderer. Added web-only audio playback, microphone selection and recording, waveform and voice status components, plus a local Expo chat preview.

- Added gallery Anatomy outlines, platform-aware global styling guidance, and shipped styling references on catalog-backed component pages. Every gallery component page has API tables for its public parts. API tables scroll horizontally at narrow widths, while styling references stack into labeled fields. Subordinate reference headings stay out of page navigation, and generated data and non-rendering coverage assertions keep the references aligned with the package.
- Added 47 components on web and native, completing the HeroUI React 3.2.9 and HeroUI Native 1.1.2 inventories: AlertDialog, Autocomplete, AvatarGroup, Badge, BottomSheet, Breadcrumbs, ButtonGroup, Calendar, CheckboxGroup, ColorArea, ColorField, ColorPicker, ColorSlider, ColorSwatch, ColorSwatchPicker, ComboBox, ControlField, DateField, DatePicker, DateRangePicker, Disclosure, DisclosureGroup, Drawer, Dropdown, EmptyState, ErrorMessage, Fieldset, Form, Header, Kbd, ListBox, ListGroup, Meter, Modal, NumberField, Pagination, ProgressBar, ProgressCircle, RangeCalendar, Sheet, SwitchGroup, Table, TimeField, ToggleButton, ToggleButtonGroup, Toolbar, and Tooltip. Each has one shared contract, root and subpath exports, typed platform props, refs, and gallery previews. Platforms without an upstream implementation use one authored in this package to match the other side's sizes, tokens, and behavior.
- Added `parseColor`, `formatColor`, and the `HsbaColor` type for the color components.
- Cataloged the 417 HeroUI React previews of the 41 new components that have a React documentation page: the Expo gallery adapts 372 of them through public exports and lists the other 45 under Upstream API differences, with the missing contract for each. The six components without a React page keep package-authored previews.
- Added Markdown code-block layout options on web and native: `showLineNumbers` (default `true`) shows a line-number gutter and `wrapCodeLines` (default `false`) wraps long lines instead of scrolling them. Custom `renderCodeBlock` and `renderMermaid` hooks receive both values through the new `MarkdownCodeBlockPresentation`, and the new `codeLineNumber` class-name slot styles the gutter, which defaults to the `--color-border-tertiary` token.
- Added Link for destination navigation with a required `href`, shared disabled state, accessible name, `onNavigate` router integration, and `onNavigationError`, plus root/subpath exports, typed platform props, and refs. Web uses the pinned React Link and scopes `onNavigate` to a React Aria router; native uses the pinned LinkButton with link semantics and React Native `Linking`.
- Added SkeletonGroup with a shared `isLoading` and `isSkeletonOnly` root, Items that inherit the nearest group's loading state, root/subpath exports, typed platform props, and web refs. Native promotes the pinned HeroUI Native SkeletonGroup; web is a package-authored provider over Skeleton.
- Added horizontally scrolling Markdown tables on web and native, with a rounded container that stays in place, a thin web scrollbar shown on hover or keyboard focus, the platform scroll indicator on native, and right-to-left support.
- Added `showCopyButton` (default `true`) to show or hide the Copy button on Markdown code blocks, also passed to custom code-block renderers, and built-in native copying through the new optional `expo-clipboard` peer (`>=8.0.0`). Without that peer or `onCopyCode`, native hides the button and logs one development warning; `onCopyCode` still takes precedence.
- Added GitHub-style Markdown callouts on web and native, with shared marker detection, custom titles, nested content, Lucide icons, theme-aware Alert presentation, and reusable Callout exports.
- Added LoadingText with shared text, variant, and size props, directional glyph shimmer, pulse and static modes, reduced-motion support, root/subpath exports, typed platform props and refs, documentation, and package-authored gallery examples. Native requires the new `@react-native-masked-view/masked-view` peer (`^0.3.2`); the example pins `0.3.2`.
- Added source-owned Markdown for web and native with typed renderers, math, streaming, safe links, optional sanitized web HTML, theming, code copying, improved native rendering, gallery examples, and migration guidance. Native bare-URL autolinking remains unsupported.
- Expanded the Expo gallery with a complete HeroUI React preview inventory, adapted public-adapter examples, visible upstream API limitations, source links, platform notes, and static coverage checks. Added agent rules requiring future component examples to follow their HeroUI documentation pages.
- Added the remaining 22 shared component families on web and native: Accordion, Alert, Avatar, Checkbox, CloseButton, InputGroup, InputOTP, Popover, RadioGroup, ScrollShadow, SearchField, Select, Separator, Skeleton, Slider, Spinner, Surface, Switch, Tabs, TagGroup, TextArea, and Toast. Each has conditional root/subpath exports, shared contracts, typed platform options, and a gallery showcase.
- Added provider-scoped `useToast()` with string IDs, show/dismiss/dismissAll operations, and millisecond durations including zero for persistent notifications. Web owns an isolated queue per provider; native reuses its existing host.
- Added web hover feedback to `PressableFeedback.Highlight` using the ghost Button hover color, with hover-capable pointer and disabled guards; Scale and Ripple remain press-only.
- Added public cross-platform `PressableFeedback` with Root, Scale, Highlight, and Ripple parts, typed platform props and refs, disabled and animation controls, and a component subpath. Gallery navigation now uses it directly and includes feedback examples. Web uses React Aria button semantics and a centered ripple; native retains HeroUI's touch-origin ripple.
- Added a shared `styles/index.css` Uniwind entry and migrated the Expo example to one global stylesheet for native and web, retaining the existing theme toggle, semantic tokens, and platform stylesheet exports.
- Added pinned HeroUI React 3.2.6 and HeroUI Native 1.0.11 submodules and unchanged owned source baselines with complete file provenance, licenses, component inventory, independent static builds, and stylesheet compilation checks. The unchanged baseline remains the Stage 1 reference.

### Changed

- Darkened the light theme's `--muted` color slightly, from `oklch(0.5517 0.0138 285.94)` to `oklch(0.525 0.0138 285.94)`, so muted text and field placeholders reach the WCAG AA contrast of 4.5:1 on the default background. Override `--muted` to keep the previous color.
- SegmentedControl segments now default to the `md` Button height: 48px instead of 36px on native, and 40px instead of 32px on web, or 36px from 768px wide. The track grows with them.
- Selected text in a focused web field now uses the soft accent colors, or the soft danger colors when the field is invalid, instead of the browser's default blue. Inactive windows keep the browser's grey.
- Chat `Reasoning` and `ChatTool` now use Accordion, with an expand indicator and a filled surface instead of an outline. `ChatConversation.Messages` fades content at its scroll edges.
- Updated the example and development baseline to Expo SDK 58, React Native 0.88.2, and React 19.3.0. The example now sets `web.output` to `single` explicitly. Peer ranges are unchanged. Regenerate the example's `ios` and `android` directories and rebuild its development client after updating.
- Native component ref types such as `BadgeRootRef` are now instance interfaces that work with React Native's Strict TypeScript API, the default since React Native 0.87, and with the earlier types. In strict projects, type your refs with these exports or `ComponentRef<typeof View>` instead of `View`.
- Link's `href` is now optional so a router link can supply it. Native Link no longer adds a gap between its children, matching web; add `gap-*` through `className` to restore it.
- Links now use the accent color by default in Link, Markdown, and Typography prose. The dark theme uses the lighter `--accent-soft-foreground`, so links reach the WCAG AA contrast of 4.5:1 on dark backgrounds. Override `--link` to choose another color, such as `var(--foreground)` for the earlier look.
- Markdown now renders supported HTML tags by default. The shared `allowRawHtml` prop replaces `webProps.allowRawHtml`; set it to `false` to show tags as text.
- Restyled Markdown lists, blockquotes, tables, and code blocks to follow the HeroUI documentation pages on web and native. Bullets are smaller and muted, and bullets, numbers, and checkboxes share one indent. Blockquotes lose their background and gain quotation marks and a rounded bar, colored through the new `quoteBar` class-name slot instead of a border class on `quote`; tables have horizontal rules only, and code blocks use a borderless soft fill with a round copy button that shows the standard button hover and press feedback.
- Markdown callouts no longer have an inline-start border, and their body aligns with the title.
- The gallery's documentation search is now a dialog, full screen on iOS and Android, instead of a separate page. The page outline has tighter line spacing.
- Each example on the gallery's Markdown Streaming page now has a Start streaming button that streams its text a few characters at a time and becomes Reset once started.
- The default accent is now the YourAI purple (`#6242FC`) instead of HeroUI blue on every platform, including focus rings. Its hover and soft colors have their own values, so apps that override only `--accent` must now also override `--accent-hover`, `--accent-soft`, `--accent-soft-hover`, and `--accent-soft-foreground`. Use `information` for components that relied on the blue accent.
- Mulish is now the default font on every platform, and the package includes its files from Google Fonts. Web loads it from the package stylesheet, which adds about 190 kB. Native apps must add the font files with the `expo-font` config plugin, run prebuild again if native folders already exist, and rebuild. Replace earlier `--font-normal` to `--font-bold` overrides with `--font-sans`; those names replace the font weight on web.
- Corrected the brand color guide to override colors in `@layer base`; overrides in `@layer theme` had no effect on web.
- The `--text-xs` to `--text-4xl` variables now hold the YourAI mobile text scale on iOS and Android, so Typography, the other native components, and `text-*` utilities use its sizes and line heights. Native layouts will shift. To override these variables on native, set them inside `@media ios` and `@media android`. Type names and web styles are unchanged.
- Moved the Expo gallery to an Expo Router stack and responsive Drawer. Added component-name filters to the sidebar and All Components page, a header search for documentation content, history-based Back on compact detail pages, and secondary previous and next buttons. Native catalog previews render in a windowed list, and syntax highlighting runs during JavaScript idle time.
- Split the Expo gallery’s Markdown showcase into separate pages for basic syntax, code blocks, LaTeX, Mermaid, streaming, and customization.
- Branded the Expo gallery with the HeroUI mark, including iOS light, dark, and tinted icons, Android adaptive and themed icons, and a light/dark web favicon with a content-hashed URL.
- Native BottomSheet, bottom Sheet, and Popover and Select sheet presentation now use the optional TrueSheet peer. Rebuild existing native apps with TrueSheet. Popover and Select sheet options now use TrueSheet’s `detents` and `dismissible` props. The shared Sheet API still uses `snapPoints` and maps up to two partial positions plus full height on native.
- Updated Tailwind, Uniwind, the Markdown parser and utilities, and gallery dependencies.
- The example's iOS and Android tasks now build and launch the native React Native app. The shared start task targets an installed native build by default.
- Button now inherits `variant`, `size`, `isDisabled`, and `fullWidth` from a surrounding ButtonGroup, Avatar inherits `size` and `color` from AvatarGroup, and native Separator takes its orientation from Toolbar. Explicit props still win, and nothing changes outside those groups.
- Markdown code blocks no longer have a header or language caption. An always-visible Copy icon stays at the top right instead, and the `codeHeader` class-name slot is removed; style the button with `copyButton`.
- The Markdown `table` class-name slot now styles the outer container on web, matching native, instead of the `<table>` element.
- Default Markdown code blocks now show line numbers. Pass `showLineNumbers={false}` to restore the previous gutterless layout; copied code is unchanged.
- Unrecognized uppercase Markdown callout markers such as `[!UNKNOWN]` now render a gray `default` callout with an info icon, titled after the marker, instead of an ordinary blockquote. `CalloutType` and `Callout` accept the new `default` type. Lowercase and malformed markers remain ordinary blockquotes.
- Restyled the Expo gallery after the HeroUI React documentation layout: a grouped 264px sidebar with Getting Started guides and upstream component categories, a mobile top bar and drawer, an "On this page" column from 1280px, breadcrumbs, descriptions, upstream links, previous/next navigation, framed previews, and Usage, Examples, and Customization sections on component pages.
- Synced the owned HeroUI sources to React 3.2.9 and Native 1.1.2, refreshing the pinned submodules, baselines, and provenance. Web picks up the 3.2.7–3.2.9 behavior and style fixes, including the shared overlay motion and Sheet styles, Avatar loading without Radix, Slider marks support in the primitives, and ring-shadow edges and the translucent fill token. Native picks up the rebuilt Toast with `maxToasts`, ScrollShadow's native gradient, theme ring and fill tokens, field variants that no longer switch inside surfaces, and Switch, CloseButton, Dialog, Spinner, and web popup fixes.
- Updated the Slider gallery to the 3.2.9 preview inventory, adding controlled value, USD formatting, and app-controlled custom range output examples, with explicit limitations for the five step-indicator and mark previews.
- Raised the web peers to `react-aria-components` `^1.23.0`, `react-aria` `^3.54.0`, and `tailwind-variants` `^4.1.0`, and removed the unused `@radix-ui/react-avatar` and `@react-aria/ssr` peers. The example now pins the same versions.
- Refined web TagGroup remove buttons with a compact circular shape, matching vertical and trailing spacing, and subtle hover feedback that follows the selected tag's foreground color.
- Updated the example's TypeScript development dependency to Expo's recommended `~6.0.3`.
- Normalized compound parts, controlled/default selection, string collection identities, field changes, and browser slot styles while retaining pinned source ownership. Added the existing Radix Avatar version as a declared peer for the web implementation. No dependency versions were upgraded.
- Reorganized the Expo example into a responsive gallery for all nine public UI components, with a persistent sidebar, a narrow-screen navigation drawer, live previews, and shared theme controls.
- Replaced installed HeroUI runtime components and stylesheet imports with owned web/native implementations and one Native-derived semantic token and component CSS system; browser focus and selector behavior remains platform-specific.
- Extracted shared component contracts, added canonical `Button.isLoading` and consistent native disabled/busy accessibility state, and added `Chip` with shared defaults, colors, sizes, and compound labels.

### Deprecated

- Deprecated `Button.isPending` in favor of the canonical `Button.isLoading` prop; the alias remains supported.

### Removed

- Removed HeroUI component peer dependencies, retained framework and optional native integration peers, and added owned-source provenance and verification. The existing public surface plus Chip is migrated; remaining baseline-only component groups are not exported.

### Fixed

- Fixed web Markdown footnote back arrows appearing as an emoji on some systems. They now use the package's Icon, as on native.
- Fixed the web jump button in `ChatConversation.Messages`, which took up its own row and shrank the message list instead of floating over it. It is now an icon-only down arrow on web and native, and `latestLabel` sets its accessible name.
- Fixed `ChatConversation.Messages` on web and native, which could stop following new content and show the jump button without any scrolling when several messages or a tall one arrived at once. Only scrolling up now stops following.
- Fixed native text children that rendered invisibly or disappeared: plain text in Tabs.Tab, Slider.Output, Accordion.Trigger, and Accordion.Content, and text mixed with elements in parts such as Disclosure.Trigger.
- Fixed icon-only Button and ToggleButton in full-width native groups, which grew into tall squares instead of filling the row.
- Fixed native ButtonGroup and ToggleButtonGroup sitting at the top of a horizontal Toolbar instead of its center.
- Fixed vertical native Slider tracks overflowing a container with a set height, and the missing gap between a native Select and its Label.
- Fixed native Table columns losing alignment between the header and rows when cell content had different widths.
- Fixed native ScrollShadow drawing a solid block at the scroll edge instead of a fade.
- Fixed native Modal and AlertDialog losing their bottom margin and safe area, which put bottom-placed dialogs under the Android navigation bar.
- Fixed the native Select list being narrower than its trigger. It is now at least as wide, as on web.
- Fixed native text Labels swallowing presses meant for the control around them, such as a ColorPicker trigger.
- Fixed the native ColorPicker panel stretching across the screen instead of using its web width.
- Fixed native Drawers and edge-placed Sheets opening without a visible backdrop.
- Fixed native bottom Sheets staying on screen after the page that opened them unmounts.
- Fixed typed digits being invisible, and a second digit replacing the first, in Android DateField, TimeField, DatePicker, and DateRangePicker inputs.
- Fixed the on-screen keyboard covering the calendar when a native DatePicker or DateRangePicker opens while a date is being typed, on screens that keep the keyboard open when tapped.
- Fixed native Autocomplete and ComboBox lists opening behind the on-screen keyboard when the field is low on the screen.
- Fixed disabled options in native Selects looking the same as available ones.
- Fixed native bottom Sheets with snap points opening without their title and body, and tall bottom Sheets running past the bottom of the screen and cutting off their footer.
- Fixed close buttons overlapping the status bar in full-size native Modals and in Drawers and Sheets that reach the top of the screen.
- Fixed detached native Sheets sitting under the status bar and losing their side margins when `mx-auto` was set.
- Fixed ListBox, ComboBox, and Autocomplete items on native dropping plain text placed next to an indicator or another element.
- Fixed tall native Autocomplete, ComboBox, and picker panels extending under the status bar or home indicator.
- Fixed native Spinner ignoring a `text-*` color class.
- Fixed native Markdown inline code sitting off the text line, and table columns that were too narrow for the inline code inside them.
- Fixed Autocomplete and Select on web running labels together when several options are selected; labels are now separated as a list.
- Fixed ColorSwatchPicker crashing on web when a swatch color was not in RGB.
- Fixed the native Table gallery's Empty State example expanding to fill the screen. The preview keeps the empty message visible beneath the header on phones.
- Improved native ButtonGroup and ToggleButtonGroup divider contrast in light and dark themes. Dividers use the foreground color of the containing button's variant or selection state and stay centered along the full edge of padded buttons.
- Aligned the edges of attached vertical ToggleButtonGroups on native when button labels have different widths.
- Removed extra Markdown list-item and nested-list gaps on web and native while retaining spacing between separate paragraphs within an item. Native inline code now uses a rounded inline container instead of relying on nested text backgrounds to draw its corners.
- Aligned native Markdown list, heading, and inline-code spacing with the web defaults using Typography components, tight/loose list gaps, and adjacent-margin handling. Removed display math backgrounds and rounded corners on both platforms while preserving horizontal overflow scrolling.
- Fixed native Drawer and Sheet close actions and sheet parts losing their contexts inside portals, stale DateRangePicker drafts after controlled resets, calendar and era loss when adding date precision, and color alpha rounding during parsing and web conversion.
- Fixed native range selection crossing unavailable days more than two years from its anchor, stale pending anchors after external value changes, and year navigation displaying months outside date bounds. Disabled calendars now also disable year selection.
- Fixed Table horizontal scrolling looking unscrollable: web now draws a thin scrollbar on hover, keyboard focus, or touch devices, matching Markdown tables. The primary variant's inner card radius now equals the outer radius minus its padding on web and native. Viewport clipping and measured body-start corner masks keep all visible card corners rounded while the content scrolls, including beneath variable-height headers. The secondary header now paints its rounded background at the viewport edges on both platforms so its right corners remain visible during horizontal overflow.
- Fixed web Markdown display math inside blockquotes, lists, and callouts including the container's `>` markers or indentation, and fixed MathML from `renderMath` rendering with text-sized operators, unstretched brackets, collapsed matrix cells, and touching fractions.
- Fixed web PressableFeedback overlay positioning and clipping previously gated behind native stylesheet imports. Added distinct configurable hover and pressed overlays, independent Ripple hover feedback, and a pointer-origin ripple with size-aware expansion, independent opacity animations, overlapping rapid taps, minimum press visibility, graceful release and cancellation fades, and reduced-motion support. Native behavior and the compound React API are unchanged.
- Fixed web accent toast icons retaining the default foreground by matching the title's accent color, filling an omission in the pinned React styles.
- Restored the complete pinned HeroUI React CSS and original web slot classes across components, including default browser tokens, animation utilities/keyframes, state styles, accordion expansion, tabs, switches, overlays, toast stacking, and skeleton shimmer. Both web-capable stylesheet entries include these styles; Native component rules are gated out of the browser. `tw-animate-css` is now a shipped dependency.
- Restored web Checkbox background scaling and checkmark drawing transitions, HeroUI React control sizing, secondary styling, and control focus rings, with disabled hover guards and reduced-motion support.
- Restored web CloseButton defaults, SearchField and InputGroup adornment layout, TextArea field styling, toast foreground colors, and theme-aware scrollbars. Fixed duplicate TagGroup remove buttons and ordinary typography inheriting field description slots.
- Fixed conflicting value/defaultValue DOM props in web TextArea, InputGroup.Input, and InputOTP, retaining leaf defaults and inherited TextField state.
- Paired primary mouse event isolation on web Button and PressableFeedback in Pointer Events browsers to prevent unmatched mouseup events reaching React Native Web; consumer callbacks and the legacy mouse fallback remain available.
- Fixed `PressableFeedback.Highlight` flashing on web hover exit by matching ghost Button's transparent-to-default background transition for hover and press.
- Restored HeroUI's default accent palette across all stylesheet entries and restored web Button hover/press feedback with disabled-state guards and reduced-motion support.
- Fixed brand token declarations so Uniwind extracts the same light and dark accent colors on native and web.
- Excluded `editable` and `readOnly` from `Input.nativeProps` so native escape hatches cannot override the shared disabled state.
- Fixed native soft Badges showing the avatar or button behind them in dark mode.
- Fixed disabled native radios dimming their label but not their circle.
- Fixed native Markdown cutting off the top of inline math taller than its line.

### Security

## [0.1.0] — Initial implementation

### Added

- Initialized the `@nh-kng/react-native-heroui` package as a pnpm workspace library with platform-resolved TypeScript exports.
- Added adapters for HeroUI React on web and HeroUI Native on iOS and Android, including Button, Card, Typography, field components, and HeroUIProvider.
- Added separate native and web CSS entry points with shared brand tokens and an Expo SDK 57 gallery example.

### Fixed

- Kept web `Button.Label` text in normal flow so HeroUI buttons size and align around their labels.
- Routed the uncontrolled web gallery field's initial value through `TextField.webProps` to match HeroUI React's field state ownership.

[Unreleased]: https://github.com/nh-kng/react-native-heroui/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/nh-kng/react-native-heroui/releases/tag/v0.1.0
