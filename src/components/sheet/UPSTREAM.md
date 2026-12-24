# sheet

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- placement, isDismissable, snapPoints, and isDetached live on Root. Snap points are pixels or percentages; full size is the implicit last stop.

## Behavior

- The native bottom placement uses TrueSheet and reserves one of its three detents for full height. Other native placements use the authored edge panel, which ignores `snapPoints`.
- Handle, Body, Close, and CloseTrigger retain the sheet settings and close action inside the native portal on every edge.
- Nested sheet scaling is web only.
- Unmounting an open native bottom sheet dismisses it, because React Native recycles the TrueSheet view instead of releasing it.
- A detached edge panel keeps an 8-point gap and stays inside the safe area. A detached bottom Sheet stays attached to the edge on Android because TrueSheet only detaches on web.
- On Android, a tall bottom Sheet leaves room for the navigation bar below its content.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native uses the React header, body, footer, handle, and corner values plus safe-area insets.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
