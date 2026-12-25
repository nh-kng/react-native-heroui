# Documentation

This index covers package setup, the owned public components, styling, platform behavior, and repository checks.

## Getting started

- [Requirements](getting-started/requirements.md) — peer dependency and example baselines.
- [Installation](getting-started/installation.md) — package peers and workspace setup.
- [Quick start](getting-started/quick-start.md) — stylesheet entry points and a first component tree.

## API and platform behavior

- [API overview](api/README.md) — root and component subpath exports.
- [Components](api/components.md) — props, compound parts, field composition, LoadingText, and refs.
- [Expanded components](api/expanded-components.md) — overlays, collections, forms, dates, colors, and feedback added to complete both HeroUI inventories.
- [SegmentedControl](api/segmented-control.md) — single selection, Tabs styling, and an automatic sliding indicator.
- [Icon](api/icon.md) — the default Gravity UI pack, other icon packages, sizes, and color.
- [AI Chat and web voice](api/chat.md) — conversation, composer, response UI, and browser audio controls.
- [Markdown](api/markdown.md) — themed defaults, slots, copying, renderer hooks, and platform limitations.
- [Types](api/types.md) — shared props and platform escape hatches.
- [Platform support](guides/platform-support.md) — renderers, styles, and verification limits.

## Architecture and development

- [Architecture](architecture/overview.md) — adapter boundaries, package exports, and CSS flow.
- [Architecture decisions](architecture/decisions/README.md) — the original Expo module and workspace decision and the source ownership and shared styling decisions.
- [Stage 2 migration](changes/archive/stage-2-public-surface.md) — owned public surface, canonical contracts, styling changes, and verification limits.
- [Upstream baselines](upstream/README.md) — owned source imports, pinned revisions, licenses, inventory, builds, and controlled synchronization.
- [Development setup](development/setup.md) — workspace commands and repository layout.
- [Testing](development/testing.md) — static checks, Playwright end-to-end tests for the web gallery, and verification limits.
- [Component examples](development/component-examples.md) — HeroUI documentation previews, gallery coverage, and public API gaps.
- [Web styling audit](development/web-styling-audit.md) — component-by-component gaps against the pinned HeroUI React styles and priorities for restoring them.
- [Compatibility](development/compatibility.md) — declared peers and the example's pinned versions.
- [Release](development/release.md) — package-content review and release preparation.

## Research and proposals

- [Remaining components](references/remaining-components-api-implementation.md) — sibling atom comparison and proposed APIs, implementation boundaries, and validation for the remaining catalog mappings; not a released API reference.
- [Foundations: Color Palette](references/foundations-color-palette.md) — YourAI color roles in light and dark, and how they compare with the package themes.
- [Foundations: Typography](references/foundations-typography.md) — text styles in Mulish with web, iOS, and Android sizes, and how the package supports them.
- [Foundations: Radius](references/foundations-radius.md) — corner radius scale and matching package tokens.
- [Foundations: Effect Styles](references/foundations-effect-styles.md) — shadows, blur, and focus rings in light and dark.
