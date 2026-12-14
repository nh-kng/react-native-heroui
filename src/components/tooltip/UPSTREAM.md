# tooltip

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Root delay and closeDelay, one focusable trigger element, and Content with placement and showArrow.

## Behavior

- The native side is authored in this package over the owned Popover. It opens on long press and closes after closeDelay (1500ms by default); it has no overlay and does not take modal focus. Web opens on hover and keyboard focus and does not open on touch.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native uses the React width limit, padding, radius, and text size on the overlay surface.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
