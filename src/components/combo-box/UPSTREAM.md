# combo-box

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- items supplies labels for filtering and for the selected text. value is one string, or a list when selectionMode is multiple.

## Behavior

- The native side is authored in this package.
- Case- and accent-insensitive label filtering follows the React Aria filter. The native list tracks its field every frame and flips above it when the keyboard leaves too little room.
- Text that matches nothing is restored on blur unless allowsCustomValue is set. Clearing the text clears a single choice.

## Styling

- Web uses the pinned React component CSS and slot classes.
- The native field matches Input and Select height; the list uses the React popover and item values.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
