# toggle-button

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- isSelected, defaultSelected, and onSelectedChange follow Switch and Checkbox. Children may be a function of the selected and disabled state. Label styles composed native text.

## Behavior

- The native side is authored in this package because HeroUI Native has no counterpart.
- Native exposes the togglebutton role, or radio inside a single-selection group.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native translates the pinned React sizes, radii, colors, and states to the shared semantic tokens.
- Native heights follow the React touch sizes: 36, 40, and 44. Press and selection colors change without the web transition.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
