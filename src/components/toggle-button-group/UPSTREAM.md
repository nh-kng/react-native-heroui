# toggle-button-group

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- String key sets replace React Aria keys. Each button needs an id. Place Separator inside every button after the first.

## Behavior

- The native side is authored in this package because HeroUI Native has no counterpart.
- Native exposes a radiogroup for single selection and a toolbar for multiple selection.
- Inside a horizontal Toolbar, the native group centers itself vertically.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native translates the pinned React sizes, radii, colors, and states to the shared semantic tokens.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
