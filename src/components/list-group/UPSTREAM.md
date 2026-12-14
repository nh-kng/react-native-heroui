# list-group

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Items become buttons when onPress is set and stay static otherwise. ItemSuffix shows a chevron when empty.

## Behavior

- The web side is authored in this package because HeroUI React has no counterpart. It uses React Aria button semantics for pressable rows.
- Both platforms dim pressed rows to 70% opacity; upstream native has no default press feedback.

## Styling

- Native uses the shared list-group CSS. Web repeats its spacing, type, and colors with shared token utilities on the pinned Surface.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
