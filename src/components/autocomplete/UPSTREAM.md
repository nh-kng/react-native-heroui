# autocomplete

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- items supplies labels for filtering and for the selected text. Content adds the search field; Trigger adds the chevron.

## Behavior

- The native side is authored in this package over the owned SearchField.
- Case- and accent-insensitive label filtering follows the React Aria filter. The native list tracks its field every frame and flips above it when the keyboard leaves too little room.
- With multiple selection, web shows the selected labels as a list.

## Styling

- Web uses the pinned React component CSS and slot classes.
- The native field matches Input and Select height; the list uses the React popover and item values.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
