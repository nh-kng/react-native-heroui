# link

Derived from HeroUI React 3.2.9 Link at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 LinkButton at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

The shared contract is destination navigation with a required `href`. Web renders the pinned React Aria anchor; `onNavigate` is supplied through a scoped React Aria `RouterProvider`, which keeps browser navigation for modified clicks, other targets, downloads, and other origins. Native renders the pinned ghost LinkButton with link accessibility semantics, and opens `href` through React Native `Linking` unless `onNavigate` replaces it. Text labels use the `--link` color on both platforms, which this package defaults to `--accent` instead of the upstream foreground color.

The web `Link.Icon` part is not exposed because native has no counterpart. Rendering, focus, keyboard activation, screen-reader output, and native URL opening remain unverified.
