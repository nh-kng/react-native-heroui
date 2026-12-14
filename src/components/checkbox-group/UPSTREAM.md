# checkbox-group

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- value, defaultValue, and onValueChange use string arrays. Item renders its own checkbox control and label.

## Behavior

- The native side is authored in this package because HeroUI Native has no counterpart.
- The standalone Checkbox stays independent of the group; use Item inside it. Native exposes each row as one checkbox.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native translates the pinned React sizes, radii, colors, and states to the shared semantic tokens.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
