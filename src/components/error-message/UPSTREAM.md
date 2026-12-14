# error-message

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Text content only. FieldError remains the part tied to an invalid field.

## Behavior

- The native side is authored in this package because HeroUI Native has no counterpart.
- Upstream React renders nothing outside a React Aria field; this adapter renders plain text there so both platforms show the message.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native translates the pinned React sizes, radii, colors, and states to the shared semantic tokens.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
