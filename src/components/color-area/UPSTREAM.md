# color-area

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Colors are passed as CSS-style strings or HsbaColor objects and reported as HsbaColor. parseColor and formatColor convert between them. Web converts to React Aria colors at the adapter boundary.
- The channels default to hsb saturation and brightness. React Aria picks hue and saturation for an hsb color when no channels are given.

## Behavior

- The native side is authored in this package with Gesture Handler and react-native-svg gradients. Inside a ColorPicker it edits the picker color unless it has its own value.
- Keyboard movement is web only; native offers accessibility actions for both channels.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native uses the React size, radius, border, dot, and thumb values.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
