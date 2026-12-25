# Component examples

The Expo gallery follows the Usage, Examples, and Customization previews linked from [HeroUI React components](https://heroui.com/en/docs/react/components). The catalog accounts for 703 previews across 73 public component pages: 611 adapted previews and 92 explicit public API gaps. These are adaptations to the current adapter, not a claim of complete upstream API or visual parity. The package-owned Markdown gallery has six pages under Typography for basic syntax, code blocks, LaTeX, Mermaid, streaming, and customization. Markdown contributes no upstream preview IDs. LoadingText has separate package-authored examples for loading labels, animation variants, sizes, and editable text; it does not contribute upstream preview IDs. Icon has separate package-authored examples for composition, sizes, colors, other icon packs, accessible names, and the bundled names. Previews use it wherever the upstream demo uses an icon. SegmentedControl has separate package-authored examples for controlled and uncontrolled selection, icons, disabled items, and disabled controls; it does not contribute upstream preview IDs. The gallery layout follows the HeroUI documentation shell; see the [example app](../../example/README.md) for its breakpoints, sidebar groups, and Appearance control placement. Component pages place the first preview under Usage, Tailwind CSS, Global CSS, and Custom Image Component previews under Customization, and the rest under Examples, matching the upstream page sections. The 41 [expanded components](../api/expanded-components.md) with a HeroUI React page are cataloged like the rest, contributing 417 previews: 372 adapted and 45 gaps. The six without one, BottomSheet, ControlField, EmptyState, Header, ListGroup, and SwitchGroup, keep package-authored previews under `example/gallery/expanded/` instead of catalog entries. LinkButton has separate package-authored examples for its anatomy, variants, sizes, and navigation with and without Expo Router; it does not contribute upstream preview IDs. SkeletonGroup, which has no React page, has no gallery examples yet. PressableFeedback has its own adapter examples because it has no React documentation page; HeroUIProvider configures the app rather than appearing as a standalone component demo.

## Reference sections

Catalog-backed component pages render Usage with a public-part Anatomy outline, Examples in upstream preview order, Customization, Styling reference, API reference, and Upstream API differences. Anatomy outlines describe composition rather than runnable examples; use the preview source for required values, content, and state. Namespace-part and styling-group headings stay outside the on-page navigation. Every gallery component page shows its API reference in Prop, Type, Default, and Description columns. API tables scroll horizontally when the content area is narrower than the table. Styling references stack into labeled fields below 640 pixels.

`scripts/generate-gallery-reference.mjs` reads the package's web and native public types and generates `example/gallery/docs-examples/reference/api.ts` and `styling.ts`. API rows include each callable namespace part, prop type, required status, platform availability, default, and description; root aliases refer to the corresponding table. Descriptions use JSDoc, curated adapter wording, and matching upstream part/prop rows. A dash means no verified default is documented. Typed platform-option bags are summarized as `WebProps` and `NativeProps`; refs remain platform-specific and are not presented as shared props.

Styling discovery resolves runtime imports through TypeScript symbols, including re-exported components and shared helpers, and intersects their class tokens with the shipped stylesheets. Tables include classes from composed implementations as well as the component itself. Native implementations built from utilities, such as Calendar, have no dedicated native component classes. Customization preserves catalog previews and shows compatible upstream Global CSS on web or a starter override for a shipped component class on native. Native guidance uses Uniwind declarations and public `className` utilities rather than browser selectors.

Regenerate references with `node scripts/generate-gallery-reference.mjs`; verify freshness without writing files with `node scripts/generate-gallery-reference.mjs --check`. `tests/gallery-reference.test.mjs` adds non-rendering assertions for catalog/reference coverage, public anatomy parts, prop descriptions, alias targets, transitive styling, and generated freshness. Run unit tests only when explicitly requested, in accordance with the repository's test execution policy.

## Coverage

| Component | Adapted previews | API gaps |
| --- | --: | --: |
| [Accordion](https://heroui.com/en/docs/react/components/accordion) | 9 | 1 |
| [Alert](https://heroui.com/en/docs/react/components/alert) | 2 | 0 |
| [AlertDialog](https://heroui.com/en/docs/react/components/alert-dialog) | 12 | 2 |
| [Autocomplete](https://heroui.com/en/docs/react/components/autocomplete) | 21 | 3 |
| [Avatar](https://heroui.com/en/docs/react/components/avatar) | 6 | 1 |
| [AvatarGroup](https://heroui.com/en/docs/react/components/avatar-group) | 7 | 0 |
| [Badge](https://heroui.com/en/docs/react/components/badge) | 8 | 0 |
| [Breadcrumbs](https://heroui.com/en/docs/react/components/breadcrumbs) | 6 | 1 |
| [Button](https://heroui.com/en/docs/react/components/button) | 12 | 2 |
| [ButtonGroup](https://heroui.com/en/docs/react/components/button-group) | 9 | 0 |
| [Calendar](https://heroui.com/en/docs/react/components/calendar) | 15 | 4 |
| [Card](https://heroui.com/en/docs/react/components/card) | 7 | 0 |
| [Checkbox](https://heroui.com/en/docs/react/components/checkbox) | 12 | 3 |
| [CheckboxGroup](https://heroui.com/en/docs/react/components/checkbox-group) | 7 | 3 |
| [Chip](https://heroui.com/en/docs/react/components/chip) | 5 | 0 |
| [CloseButton](https://heroui.com/en/docs/react/components/close-button) | 4 | 0 |
| [ColorArea](https://heroui.com/en/docs/react/components/color-area) | 6 | 1 |
| [ColorField](https://heroui.com/en/docs/react/components/color-field) | 12 | 1 |
| [ColorPicker](https://heroui.com/en/docs/react/components/color-picker) | 6 | 0 |
| [ColorSlider](https://heroui.com/en/docs/react/components/color-slider) | 8 | 1 |
| [ColorSwatch](https://heroui.com/en/docs/react/components/color-swatch) | 6 | 1 |
| [ColorSwatchPicker](https://heroui.com/en/docs/react/components/color-swatch-picker) | 9 | 1 |
| [ComboBox](https://heroui.com/en/docs/react/components/combo-box) | 22 | 2 |
| [DateField](https://heroui.com/en/docs/react/components/date-field) | 16 | 1 |
| [DatePicker](https://heroui.com/en/docs/react/components/date-picker) | 8 | 2 |
| [DateRangePicker](https://heroui.com/en/docs/react/components/date-range-picker) | 8 | 2 |
| [Description](https://heroui.com/en/docs/react/components/description) | 2 | 0 |
| [Disclosure](https://heroui.com/en/docs/react/components/disclosure) | 2 | 1 |
| [DisclosureGroup](https://heroui.com/en/docs/react/components/disclosure-group) | 3 | 0 |
| [Drawer](https://heroui.com/en/docs/react/components/drawer) | 9 | 0 |
| [Dropdown](https://heroui.com/en/docs/react/components/dropdown) | 15 | 2 |
| [ErrorMessage](https://heroui.com/en/docs/react/components/error-message) | 2 | 0 |
| [FieldError](https://heroui.com/en/docs/react/components/field-error) | 2 | 0 |
| [Fieldset](https://heroui.com/en/docs/react/components/fieldset) | 3 | 0 |
| [Form](https://heroui.com/en/docs/react/components/form) | 2 | 1 |
| [Input](https://heroui.com/en/docs/react/components/input) | 7 | 0 |
| [InputGroup](https://heroui.com/en/docs/react/components/input-group) | 19 | 2 |
| [InputOTP](https://heroui.com/en/docs/react/components/input-otp) | 11 | 0 |
| [Kbd](https://heroui.com/en/docs/react/components/kbd) | 7 | 0 |
| [Label](https://heroui.com/en/docs/react/components/label) | 2 | 0 |
| [Link](https://heroui.com/en/docs/react/components/link) | 5 | 1 |
| [ListBox](https://heroui.com/en/docs/react/components/list-box) | 7 | 2 |
| [Meter](https://heroui.com/en/docs/react/components/meter) | 6 | 0 |
| [Modal](https://heroui.com/en/docs/react/components/modal) | 12 | 2 |
| [NumberField](https://heroui.com/en/docs/react/components/number-field) | 16 | 1 |
| [Pagination](https://heroui.com/en/docs/react/components/pagination) | 9 | 0 |
| [Popover](https://heroui.com/en/docs/react/components/popover) | 5 | 1 |
| [ProgressBar](https://heroui.com/en/docs/react/components/progress-bar) | 7 | 0 |
| [ProgressCircle](https://heroui.com/en/docs/react/components/progress-circle) | 7 | 0 |
| [RadioGroup](https://heroui.com/en/docs/react/components/radio-group) | 10 | 2 |
| [RangeCalendar](https://heroui.com/en/docs/react/components/range-calendar) | 17 | 3 |
| [ScrollShadow](https://heroui.com/en/docs/react/components/scroll-shadow) | 7 | 0 |
| [SearchField](https://heroui.com/en/docs/react/components/search-field) | 13 | 2 |
| [Select](https://heroui.com/en/docs/react/components/select) | 13 | 6 |
| [Separator](https://heroui.com/en/docs/react/components/separator) | 6 | 1 |
| [Sheet](https://heroui.com/en/docs/react/components/sheet) | 13 | 1 |
| [Skeleton](https://heroui.com/en/docs/react/components/skeleton) | 7 | 1 |
| [Slider](https://heroui.com/en/docs/react/components/slider) | 8 | 6 |
| [Spinner](https://heroui.com/en/docs/react/components/spinner) | 5 | 0 |
| [Surface](https://heroui.com/en/docs/react/components/surface) | 4 | 0 |
| [Switch](https://heroui.com/en/docs/react/components/switch) | 12 | 3 |
| [Table](https://heroui.com/en/docs/react/components/table) | 8 | 5 |
| [Tabs](https://heroui.com/en/docs/react/components/tabs) | 8 | 2 |
| [TagGroup](https://heroui.com/en/docs/react/components/tag-group) | 9 | 3 |
| [TextArea](https://heroui.com/en/docs/react/components/text-area) | 7 | 0 |
| [TextField](https://heroui.com/en/docs/react/components/text-field) | 12 | 1 |
| [TimeField](https://heroui.com/en/docs/react/components/time-field) | 14 | 1 |
| [Toast](https://heroui.com/en/docs/react/components/toast) | 3 | 8 |
| [ToggleButton](https://heroui.com/en/docs/react/components/toggle-button) | 7 | 0 |
| [ToggleButtonGroup](https://heroui.com/en/docs/react/components/toggle-button-group) | 10 | 0 |
| [Toolbar](https://heroui.com/en/docs/react/components/toolbar) | 5 | 0 |
| [Tooltip](https://heroui.com/en/docs/react/components/tooltip) | 5 | 1 |
| [Typography](https://heroui.com/en/docs/react/components/typography) | 5 | 1 |

## Sources and maintenance

The [catalog](../../example/gallery/docs-examples/catalog.ts) preserves every upstream preview ID, heading, and order. The pinned MDX pages under `upstream/heroui-react/apps/docs/content/docs/en/react/components/` define that inventory, and `upstream/heroui-react/apps/docs/src/demos/en/` contains the reference implementations. The component index and current Checkbox, Tabs, and Toast page headings were checked against the live site on October 28, 2026. The Slider page was checked against the live 3.2.9 documentation on December 11, 2026. On December 13, 2026, the Usage, Examples, and Customization heading sequences on all 41 expanded-component live pages matched the pinned MDX, and their 417 catalog IDs, titles, and order matched that MDX. Static inspection also found a snippet for every adapted preview and matching demo/helper function bodies in those snippets. The web reader does not expose live preview IDs, so exact IDs were verified against pinned sources; rendering and interaction were not checked. Other pages use the pinned source snapshot; updating it requires checking the corresponding live pages.

Renderers consume public package exports and use typed platform options. [Adaptation notes](../../example/gallery/docs-examples/notes.ts) identify platform differences, clipboard copying, local form submission, simulated loading, the separate clear-selection action, native separator thicknesses, native tabs behavior, and app-controlled Slider range output. Forms keep their state in the demo; social button examples do not connect authentication.

The [limitations registry](../../example/gallery/docs-examples/limitations.ts) is the authoritative list of unsupported preview IDs and precise missing contracts. The gallery displays those entries under Upstream API differences. Examples include omitted render callbacks, multiple Select values, missing compound parts, browser-only keyboard APIs, and managed Toast queue/rendering options. Do not substitute an unrelated default component and count it as implementing one of these examples.

Previews can show source in a collapsible code panel under the stage, like the HeroUI site's View code control. A long snippet starts as its first four lines at full contrast, and on web a snippet that overflows sideways takes keyboard focus so the arrow keys can scroll it. Code without a preview, such as Anatomy and styling references, always shows in full with no toggle. Previews on the Markdown Streaming page use [StreamingMarkdown](../../example/gallery/examples/streaming-markdown.tsx), which starts empty, streams its source a few characters at a time from a Start streaming button, and shows Reset once started. Pass `code` to `PreviewSection` on package-authored pages; catalog previews read theirs from the [code maps](../../example/gallery/docs-examples/code/index.ts), one file per renderer module and keyed by preview ID, and show no panel without an entry. Snippets must import from `@nh-kng/react-native-heroui` and mirror what the preview renders, never the upstream `@heroui/react` demo source. Every adapted catalog preview and every LoadingText, SegmentedControl, PressableFeedback, and Markdown preview has a snippet; previews listed under Upstream API differences have none. When you change a renderer, update its snippet in the same change, and typecheck snippets by copying them into temporary `.tsx` files under `example/` before running both example TypeScript checks. On web, a copy button appears while the pointer is over the panel or the button has keyboard focus, and uses the browser clipboard through `copy-code.web.ts`; native always shows it and uses `expo-clipboard` through `copy-code.ts`. Markdown showcase previews pass the gallery's Shiki renderer to `renderCodeBlock` to highlight fenced code. Their snippets use the package's default renderer.

Follow the root [agent rules](../../AGENTS.md) and [example rules](../../example/AGENTS.md) when updating previews. Update the catalog, renderer, notes or limitation, and this coverage table together.

Package-authored previews for the six expanded components without a HeroUI React page keep each demo's source in `example/gallery/expanded/code.ts`. A test compares every snippet with the code the preview runs, so change both together. Catalog snippets under `example/gallery/docs-examples/code/` repeat their renderer's demo function and the top-level helpers it uses, so regenerate or edit them with the renderer. Expanded-component previews replace upstream icon libraries with text glyphs and show local status text instead of browser alerts or submitted FormData; previews that need network data, virtualization, or render props are listed as gaps. The [adaptation notes](../../example/gallery/docs-examples/notes.ts) record each substitution.

## Verification

The non-rendering coverage test checks that the catalog includes every implemented React component and every pinned MDX preview in page order, rejects stale limitation IDs and code map entries, and checks that examples import public adapters rather than upstream/private implementations. Both example TypeScript export conditions validate the composed public API.

The reference sections also passed the package TypeScript checks, both example export conditions, focused reference-file lint, and the generator's read-only freshness check on December 13, 2026. The new reference unit tests were written but not executed; responsive layout and runtime accessibility were not verified.

On December 13, 2026, the package build and both example TypeScript checks passed with all 372 adapted expanded-component snippets and the newly supported TagGroup error-message snippet temporarily materialized as standalone `.tsx` files. The temporary files were removed afterward. The TagGroup preview was checked against its live example and pinned source, and now preserves the Amenities options, controlled multiple selection, changing description, and recoverable error message. No unit tests or runtime checks were executed in that verification pass.

```sh
node scripts/generate-gallery-reference.mjs --check
node --test tests/gallery-examples.test.mjs
node --test tests/gallery-reference.test.mjs
pnpm --filter heroui-example exec tsc --noEmit --customConditions browser
pnpm --filter heroui-example exec tsc --noEmit --customConditions react-native
```

These checks do not verify rendering, accessibility, interaction, remote image availability, or native compilation. Follow the repository's [runtime verification boundary](testing.md#runtime-verification-boundary).
