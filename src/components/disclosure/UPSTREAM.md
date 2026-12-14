# disclosure

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Use Trigger with Heading, Content, Body, and Indicator. Root needs an id inside DisclosureGroup.

## Behavior

- The native side is authored in this package because HeroUI Native has no counterpart.
- Native animates measured height and opacity over 200ms, rotates the indicator, and hides collapsed content from accessibility. Content mounts on first expansion.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native translates the pinned React sizes, radii, colors, and states to the shared semantic tokens.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
