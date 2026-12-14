# pagination

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Link, Previous, and Next take onPress, isDisabled, and accessibilityLabel; Link also takes isActive. The component is controlled by its handlers and does not compute pages.

## Behavior

- The native side is authored in this package because HeroUI Native has no counterpart.
- Native stacks summary and pages below a 640px window width, matching the web sm breakpoint, and flips its chevrons for RTL.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native translates the pinned React sizes, radii, colors, and states to the shared semantic tokens.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
