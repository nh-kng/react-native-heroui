# typography provenance

Stage 2 public implementation; source baseline checkpoint: `31dfac3`.

- heroui-react: `packages/react/src/components/typography/` at `a546e9e348361a2236dfaa54db6df7d6be714d76`; last reviewed and incorporated revision is the same.
- heroui-native: `src/text/` at `3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7`; last reviewed and incorporated revision is the same.

## Local changes

- Heading and paragraph types map to semantic web elements.
- Ordinary web typography clears the inherited React Aria TextContext so field description/error contexts do not claim prefix, suffix, or other incidental text; an explicit slot retains the inherited context.
- `styles/shared/variables.css` sets the `--text-*` variables to the YourAI iOS and Android scale for all native components. Native heading and body types take their size and line height from those variables instead of the upstream Native values. Headings keep the upstream tight letter spacing, although the YourAI mobile scale specifies zero; reconcile both stylesheets with `docs/references/foundations-typography.md` when upgrading.
- `--font-sans` is Mulish: `styles/mulish.css` sets it and embeds the font for web, and `styles/shared/variables.css` sets the native family name. The `hero-text` base class applies it on native, and native text inputs now use that class too.
- Web retains the original React slot classes and complete pinned React CSS; native retains Native semantic component styles.

## Upgrade notes

Use the [owned source map](../../../docs/upstream/owned-source-map.json) for every copied file and transformed destination, including support modules under `src/primitives/`. Compare upstream changes from the last incorporated revision; reconcile local contracts and shared styles before applying them. Upstream changes through React 3.2.9 and Native 1.1.2 have been reviewed and incorporated, except those listed in the owned source map as known unapplied changes.
