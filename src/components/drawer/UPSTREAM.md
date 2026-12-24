# drawer

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Content assembles the web Backdrop, Content, and Dialog or the native portal, overlay, and panel. Handle, Header, Title, Description, Body, Footer, Close, and CloseTrigger are shared.

## Behavior

- The native side is authored in this package over the owned Dialog portal. It matches the 250ms enter, 200ms exit, 30% distance, and 500px/s flick rules.
- Close and CloseTrigger retain their panel state inside the native portal.
- On native, left and right panels drag from any part of the surface; top and bottom panels drag from Handle so the body can scroll. left and right swap in RTL layouts on both platforms.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native uses the React width, height, padding, and corner values plus safe-area insets.
- The `blur` backdrop blurs on web, and on iOS when `expo-blur` is installed. Android shows the dimmed backdrop.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
