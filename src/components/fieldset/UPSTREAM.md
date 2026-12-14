# fieldset

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- isDisabled replaces the DOM disabled attribute. Legend, Group, and Actions are shared.

## Behavior

- The native side is authored in this package because HeroUI Native has no counterpart.
- Web forwards the disabled state to descendant controls. Native dims the group and blocks touches but does not change descendant props, so also disable controls that screen readers must report as disabled.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native translates the pinned React sizes, radii, colors, and states to the shared semantic tokens.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
