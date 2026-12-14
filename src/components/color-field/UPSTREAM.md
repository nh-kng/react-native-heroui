# color-field

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Colors are passed as CSS-style strings or HsbaColor objects and reported as HsbaColor. parseColor and formatColor convert between them. Web converts to React Aria colors at the adapter boundary.
- Group, Input, Prefix, and Suffix come from ColorInputGroup. channel edits one channel as a number.

## Behavior

- The native side is authored in this package. Text is committed on blur; text that holds no color restores the old one, and an empty field reports null.
- Arrow-key and wheel stepping are web only.

## Styling

- Web uses the pinned React component CSS and slot classes.
- The native field matches Input height.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
