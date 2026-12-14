# number-field

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- value, defaultValue, and onValueChange use numbers, with NaN for empty. Group, Input, IncrementButton, and DecrementButton are shared.

## Behavior

- The native side is authored in this package because HeroUI Native has no counterpart.
- Native parses localized digits and separators, commits on blur, snaps to step, and supports screen-reader increment and decrement. Press-and-hold repeat, wheel, and arrow keys are web only.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native translates the pinned React sizes, radii, colors, and states to the shared semantic tokens.
- The native group is 48px high to match the native Input.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
