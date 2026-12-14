# color-swatch

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Colors are passed as CSS-style strings or HsbaColor objects and reported as HsbaColor. parseColor and formatColor convert between them. Web converts to React Aria colors at the adapter boundary.
- Hex alpha is preserved at its original precision, including through functional color formats used by the web adapter.

## Behavior

- The native side is authored in this package. Without a color it shows the surrounding ColorPicker color.
- Web names the color in words for assistive technology; native falls back to its hex value.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native uses the React sizes, radii, and transparency pattern.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
