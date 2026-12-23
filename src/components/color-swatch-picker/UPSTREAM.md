# color-swatch-picker

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Colors are passed as CSS-style strings or HsbaColor objects and reported as HsbaColor. parseColor and formatColor convert between them. Web converts to React Aria colors at the adapter boundary. Item colors are passed in RGB because the upstream Indicator reads the red, green, and blue channels.
- Item renders Swatch and Indicator by default.

## Behavior

- The native side is authored in this package as a radio group. Inside a ColorPicker it edits the picker color unless it has its own value.
- Arrow-key navigation and hover growth are web only.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native uses the React sizes, radii, selected ring, and scale values.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
