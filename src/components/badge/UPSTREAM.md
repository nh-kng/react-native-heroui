# badge

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Shared direct props and compound parts normalize the pinned React API; typed platform options exclude adapter-owned props and refs.
- Use Badge.Label for composed native text; bare strings are wrapped automatically.

## Behavior

- The native side is authored in this package because HeroUI Native has no counterpart.
- Native placement stays on a physical corner in mirrored layouts, matching the web CSS.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native translates the pinned React sizes, radii, colors, and states to the shared semantic tokens.
- Native soft badges fill with the page background and draw the translucent dark mode soft color above it, so the anchor does not show through behind the label. A `className` background replaces both layers. Web keeps the pinned translucent fill.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
