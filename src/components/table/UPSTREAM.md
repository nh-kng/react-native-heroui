# table

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Root, ScrollContainer, Content, Header, Column, Body, Row, Cell, Footer, and SelectionCheckbox are shared. selectedKeys is a key set or all, as in React Aria.

## Behavior

- The native side is authored in this package with flexbox rows. Columns take a fixed width, or start at their minimum width and share the remaining space; they do not size to their content as an HTML table does.
- Columns must be direct children of Header, and cells direct children of Row.
- Column resizing, tree rows, load-more rows, drag and drop, and virtualization are web-only upstream features without a shared API.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native uses the React spacing, separators, radii, and type values.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
