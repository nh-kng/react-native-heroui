# color-picker

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Colors are passed as CSS-style strings or HsbaColor objects and reported as HsbaColor. parseColor and formatColor convert between them. Web converts to React Aria colors at the adapter boundary.
- Content replaces Popover and aligns with the start of the trigger.

## Behavior

- The native side uses the owned Popover and shares its color with the controls inside it.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native uses the React width, padding, gap, and radius. The width is fixed at 248 points unless `className` changes it, because a full-width color area would otherwise stretch the panel across the screen.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
