# LoadingText provenance

LoadingText is an original adapter-only component. It is inspired by the [HeroUI React Skeleton](https://heroui.com/en/docs/react/components/skeleton) and [HeroUI Native Skeleton](https://heroui.com/en/docs/native/components/skeleton) animation conventions, but does not copy their placeholder renderers or expose their private APIs.

Native uses the repository's owned theme, text, direction, and animation-settings helpers, Reanimated, react-native-svg, and the public MaskedView API. Web uses a CSS gradient clipped to text. There is no corresponding upstream HeroUI React example inventory.

The native file casts MaskedView to a typed component because the declarations in `@react-native-masked-view/masked-view` 0.3.2 reference `NativeMethods`, which React Native 0.87 removed. Drop the cast once that package updates its types.
