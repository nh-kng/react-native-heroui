# Component examples

The Expo gallery follows the Usage, Examples, and Customization previews linked from [HeroUI React components](https://heroui.com/en/docs/react/components). The catalog accounts for 280 previews across 31 public component pages: 234 adapted previews and 46 explicit public API gaps. These are adaptations to the current adapter, not a claim of complete upstream API or visual parity. Markdown has separate package-owned examples for default rich content, Appearance changes, code block options, slots, streaming/copy services, and optional renderer simulations; it does not contribute upstream preview IDs. LoadingText has separate package-authored examples for loading labels, animation variants, sizes, and editable text; it does not contribute upstream preview IDs. SegmentedControl has separate package-authored examples for controlled and uncontrolled selection, icons, disabled items, and disabled controls; it does not contribute upstream preview IDs. The gallery layout follows the HeroUI documentation shell; see the [example app](../../example/README.md) for its breakpoints, sidebar groups, and Appearance control placement. Component pages place the first preview under Usage, Tailwind CSS, Global CSS, and Custom Image Component previews under Customization, and the rest under Examples, matching the upstream page sections. Link and SkeletonGroup have no gallery examples yet: Link's HeroUI React previews are not yet in the catalog, and SkeletonGroup, which has no React page, has no package-authored examples. PressableFeedback has its own adapter examples because it has no React documentation page; HeroUIProvider configures the app rather than appearing as a standalone component demo.

## Coverage

| Component | Adapted previews | API gaps |
| --- | ---: | ---: |
| [Accordion](https://heroui.com/en/docs/react/components/accordion) | 9 | 1 |
| [Alert](https://heroui.com/en/docs/react/components/alert) | 2 | 0 |
| [Avatar](https://heroui.com/en/docs/react/components/avatar) | 6 | 1 |
| [Button](https://heroui.com/en/docs/react/components/button) | 12 | 2 |
| [Card](https://heroui.com/en/docs/react/components/card) | 7 | 0 |
| [Checkbox](https://heroui.com/en/docs/react/components/checkbox) | 12 | 3 |
| [Chip](https://heroui.com/en/docs/react/components/chip) | 5 | 0 |
| [CloseButton](https://heroui.com/en/docs/react/components/close-button) | 4 | 0 |
| [Description](https://heroui.com/en/docs/react/components/description) | 2 | 0 |
| [FieldError](https://heroui.com/en/docs/react/components/field-error) | 2 | 0 |
| [Input](https://heroui.com/en/docs/react/components/input) | 7 | 0 |
| [InputGroup](https://heroui.com/en/docs/react/components/input-group) | 19 | 2 |
| [InputOTP](https://heroui.com/en/docs/react/components/input-otp) | 11 | 0 |
| [Label](https://heroui.com/en/docs/react/components/label) | 2 | 0 |
| [Popover](https://heroui.com/en/docs/react/components/popover) | 5 | 1 |
| [RadioGroup](https://heroui.com/en/docs/react/components/radio-group) | 10 | 2 |
| [ScrollShadow](https://heroui.com/en/docs/react/components/scroll-shadow) | 7 | 0 |
| [SearchField](https://heroui.com/en/docs/react/components/search-field) | 13 | 2 |
| [Select](https://heroui.com/en/docs/react/components/select) | 13 | 6 |
| [Separator](https://heroui.com/en/docs/react/components/separator) | 6 | 1 |
| [Skeleton](https://heroui.com/en/docs/react/components/skeleton) | 7 | 1 |
| [Slider](https://heroui.com/en/docs/react/components/slider) | 8 | 6 |
| [Spinner](https://heroui.com/en/docs/react/components/spinner) | 5 | 0 |
| [Surface](https://heroui.com/en/docs/react/components/surface) | 4 | 0 |
| [Switch](https://heroui.com/en/docs/react/components/switch) | 12 | 3 |
| [Tabs](https://heroui.com/en/docs/react/components/tabs) | 8 | 2 |
| [TagGroup](https://heroui.com/en/docs/react/components/tag-group) | 9 | 3 |
| [TextArea](https://heroui.com/en/docs/react/components/text-area) | 7 | 0 |
| [TextField](https://heroui.com/en/docs/react/components/text-field) | 12 | 1 |
| [Toast](https://heroui.com/en/docs/react/components/toast) | 3 | 8 |
| [Typography](https://heroui.com/en/docs/react/components/typography) | 5 | 1 |

## Sources and maintenance

The [catalog](../../example/gallery/docs-examples/catalog.ts) preserves every upstream preview ID, heading, and order. The pinned MDX pages under `upstream/heroui-react/apps/docs/content/docs/en/react/components/` define that inventory, and `upstream/heroui-react/apps/docs/src/demos/en/` contains the reference implementations. The component index and current Checkbox, Tabs, and Toast page headings were checked against the live site on October 28, 2026. The Slider page was checked against the live 3.2.9 documentation on December 11, 2026. On December 13, 2026, the Usage, Examples, and Customization heading sequences on all 41 expanded-component live pages matched the pinned MDX, and their 417 catalog IDs, titles, and order matched that MDX. Static inspection also found a snippet for every adapted preview and matching demo/helper function bodies in those snippets. The web reader does not expose live preview IDs, so exact IDs were verified against pinned sources; rendering and interaction were not checked. Other pages use the pinned source snapshot; updating it requires checking the corresponding live pages.

Renderers consume public package exports and use typed platform options. [Adaptation notes](../../example/gallery/docs-examples/notes.ts) identify platform differences, clipboard copying, local form submission, simulated loading, the separate clear-selection action, native separator thicknesses, native tabs behavior, and app-controlled Slider range output. Forms keep their state in the demo; social button examples do not connect authentication.

The [limitations registry](../../example/gallery/docs-examples/limitations.ts) is the authoritative list of unsupported preview IDs and precise missing contracts. The gallery displays those entries under Upstream API differences. Examples include omitted render callbacks, multiple Select values, missing compound parts, browser-only keyboard APIs, and managed Toast queue/rendering options. Do not substitute an unrelated default component and count it as implementing one of these examples.

Previews can show source in a collapsible code panel under the stage, like the HeroUI site's View code control. Pass `code` to `PreviewSection` on package-authored pages; catalog previews read theirs from the [code maps](../../example/gallery/docs-examples/code/index.ts), one file per renderer module and keyed by preview ID, and show no panel without an entry. Snippets must import from `@nh-kng/react-native-heroui` and mirror what the preview renders, never the upstream `@heroui/react` demo source. Every adapted catalog preview and every LoadingText, SegmentedControl, PressableFeedback, and Markdown preview has a snippet; previews listed under Upstream API differences have none. When you change a renderer, update its snippet in the same change, and typecheck snippets by copying them into temporary `.tsx` files under `example/` before running both example TypeScript checks. On web, a copy button appears while the pointer is over the panel or the button has keyboard focus, and uses the browser clipboard through `copy-code.web.ts`; native always shows it and uses `expo-clipboard` through `copy-code.ts`. Markdown previews pass the gallery's Shiki renderer to `renderCodeBlock` so fenced code is highlighted; their snippets omit it, and the page says so, because the renderer is not part of this package.

Follow the root [agent rules](../../AGENTS.md) and [example rules](../../example/AGENTS.md) when updating previews. Update the catalog, renderer, notes or limitation, and this coverage table together.

## Verification

The non-rendering coverage test checks that the catalog includes every implemented React component and every pinned MDX preview in page order, rejects stale limitation IDs and code map entries, and checks that examples import public adapters rather than upstream/private implementations. Both example TypeScript export conditions validate the composed public API.

On December 13, 2026, the package build and both example TypeScript checks passed with all 372 adapted expanded-component snippets and the newly supported TagGroup error-message snippet temporarily materialized as standalone `.tsx` files. The temporary files were removed afterward. The TagGroup preview was checked against its live example and pinned source, and now preserves the Amenities options, controlled multiple selection, changing description, and recoverable error message. No unit tests or runtime checks were executed in that verification pass.

```sh
node --test tests/gallery-examples.test.mjs
pnpm --filter heroui-example exec tsc --noEmit --customConditions browser
pnpm --filter heroui-example exec tsc --noEmit --customConditions react-native
```

These checks do not verify rendering, accessibility, interaction, remote image availability, or native compilation. Follow the repository's [runtime verification boundary](testing.md#runtime-verification-boundary).
