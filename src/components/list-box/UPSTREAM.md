# list-box

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Root, Item, ItemIndicator, ItemTitle, ItemDescription, Section, and SectionLabel share selection by string key.

## Behavior

- The native side is authored in this package. It shares the press scale, checkmark drawing, single and multiple selection, and disabled rules. Typeahead, arrow-key navigation, virtualization, and drag and drop are web only.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native uses the React spacing, radius, and type values. Bare text inside an Item renders as an ItemTitle.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
