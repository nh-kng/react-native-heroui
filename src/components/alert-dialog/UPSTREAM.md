# alert-dialog

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Shared Root, Trigger, Content, Header, Icon, Title, Description, Body, Footer, Close, and CloseTrigger parts. Content assembles the web Backdrop, Container, and Dialog or the native Portal, Overlay, and Content; layer options stay in nested webProps and nativeProps.
- Trigger and Close each take one pressable element. Close runs the child press handler before closing.

## Behavior

- Outside presses, Escape, and the back button do not dismiss by default, matching React AlertDialog. Native reuses Dialog with the alertdialog role.
- The owned native dialog primitive adds isBackDismissDisabled so isDismissable={false} also covers the hardware back button; upstream always closes.
- Native swipe dismissal is off by default because the web dialog has none; enable it with nativeProps.content.isSwipeable. Body scrolls on overflow on both platforms.

## Styling

- Web uses the pinned React component CSS. Native keeps the pinned Dialog surface and overlay while using the web widths, 24px padding, text sizes, spacing, and narrow-screen bottom placement.
- The `blur` backdrop blurs on web, and on iOS when `expo-blur` is installed. Android shows the dimmed backdrop.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
