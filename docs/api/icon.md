# Icon

`Icon` draws an icon from the default pack, and `createIcon` gives any other icon package the same props. Both work the same way on web, iOS, and Android and are exported from the root and `/icon`.

```tsx
import { Button, Icon } from '@nh-kng/react-native-heroui';

<Button>
  <Icon name="plus" />
  <Button.Label>Add member</Button.Label>
</Button>;
```

Put the icon beside the component's `Label` part. Components with their own icon part, such as `Link.Icon`, `Modal.Icon`, and `SearchField.SearchIcon`, take the icon as children.

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `name` | `IconName`, a Gravity UI name such as `magnifier` | Required |
| `size` | `xs` (12), `sm` (14), `md` (16), `lg` (20), `xl` (24), or a pixel number | 16, or the parent's icon size |
| `className` | Layout classes and a text color class such as `text-danger` | — |
| `color` | Exact color, which wins over `className` | — |
| `accessibilityLabel` | Name for an icon that carries meaning alone | Hidden from assistive technology |

Set the size with `size` rather than a `size-*` class, because font icons cannot read their size from a class. On web, Button, ToggleButton, SegmentedControl, and similar components size the icons inside them; an explicit `size` wins. On native, only SegmentedControl does.

## Color

Web icons use `currentColor`, so they inherit from any parent. Native has no color inheritance for SVG, so the first match applies:

1. `color`
2. The text color class in `className`
3. The label color of the nearest Button, ToggleButton, SegmentedControl item, Chip, Link, or LinkButton
4. The `--foreground` color

Inside other native components, such as Alert or a menu item, add a text color class. A class passed to a `Label` part does not reach the icon next to it, so repeat it on the icon.

## Default pack

The default pack is a set of common [Gravity UI Icons](https://gravity-ui.com/icons). The HeroUI React documentation uses the same pack, and the icons built into the components, such as chevrons and close marks, share its shapes. `iconNames` lists every bundled name, and the gallery's Icon page shows them all.

All bundled names ship together, at about 40 KB before compression, because `name` is resolved at runtime. Add a name to `scripts/generate-icons.mjs` and run `pnpm run generate:icons` to extend the pack.

## Other icon packages

Call `createIcon` once at module level. The result takes `size`, `color`, `className`, and `accessibilityLabel` as above, plus the package's own props with their types.

[React Native Vector Icons](https://github.com/oblador/react-native-vector-icons) publishes one package per icon set:

```sh
pnpm add @react-native-vector-icons/ionicons
```

```tsx
import { createIcon } from '@nh-kng/react-native-heroui';
import { Ionicons } from '@react-native-vector-icons/ionicons';

export const Ionicon = createIcon(Ionicons);

<Ionicon name="cloud-upload" size="lg" className="text-accent" />;
```

In Expo, this import loads the font at runtime and needs no native configuration. The `/static` import embeds the font at build time instead and needs the package's config plugin; follow the [Expo setup guide](https://github.com/oblador/react-native-vector-icons/blob/master/docs/SETUP-EXPO.md). Outside Expo, web apps must declare the font with `@font-face`; follow the [web setup guide](https://github.com/oblador/react-native-vector-icons/blob/master/docs/SETUP-WEB.md). Expo's documentation says `@expo/vector-icons` will be deprecated and recommends these packages.

Any component with `size` and `color` props works without options, including single icons from `lucide-react-native`:

```tsx
import { Rocket } from 'lucide-react-native';

export const RocketIcon = createIcon(Rocket);
```

Use `mapProps` when a component names those props differently, such as an SVG that takes `width` and `height`:

```tsx
export const LogoIcon = createIcon(Logo, {
  mapProps: ({ size, color }) => ({ width: size, height: size, color }),
});
```

## How this differs from HeroUI

Neither HeroUI library exports an Icon component. HeroUI React documentation places `@gravity-ui/icons` or `@iconify/react` icons directly in components, where CSS sizes and colors them. HeroUI Native documentation places `@expo/vector-icons` in components with an explicit size and a color from `useThemeColor`, or wraps the pack with Uniwind's `withUniwind`. Those approaches still work here; `Icon` replaces the two with one.

Keyboard symbols in Kbd stay as text because they are key names, not icons.

Rendering, font loading, and screen-reader output are not verified on devices or in browsers.
