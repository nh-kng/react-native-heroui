# time-field

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Root, Group, Input, Prefix, and Suffix are shared. Input renders its own segments.

## Behavior

- The native side is authored in this package. Segment order and separators come from the locale. Typed digits advance to the next segment, a complete value is reported at once, an impossible date waits for blur, and null is reported after every segment is cleared, as in React Aria.
- The native locale is the one the JavaScript engine reports. Web reads it from the React Aria I18nProvider.
- Era segments and a hidden native form input are web only.

## Styling

- Web uses the pinned React component CSS and slot classes.
- The native field matches Input height.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.

Each native segment draws its highlight on a wrapper, because Android restores its default input padding when an input's background changes.
