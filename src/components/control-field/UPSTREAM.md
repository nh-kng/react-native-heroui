# control-field

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Root control selects checkbox or switch semantics for the whole row, replacing the upstream Indicator variant. The upstream radio variant is not shared; use RadioGroup.

## Behavior

- The web side is authored in this package because HeroUI React has no counterpart. The inner input owns name, description, role, and keyboard behavior; a row click forwards to it.
- Native exposes the row as one checkbox or switch element.

## Styling

- Both platforms use the shared row layout and each platform control style.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
