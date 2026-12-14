# progress-circle

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Shared direct props and compound parts normalize the pinned React API; typed platform options exclude adapter-owned props and refs.

## Behavior

- The native side is authored in this package because HeroUI Native has no counterpart.
- Native draws the upstream geometry with react-native-svg, animates the dash offset over 300ms, and spins once per second while indeterminate.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native translates the pinned React sizes, radii, colors, and states to the shared semantic tokens.
- className on TrackCircle and FillCircle applies on web only; use nativeProps.stroke on native.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
