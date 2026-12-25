# link

Derived from HeroUI React 3.2.9 Link at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 LinkButton at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

The shared contract is destination navigation through `href`, which a parent router link can supply with `asChild`. Web renders the pinned React Aria anchor; `onNavigate` is supplied through a scoped React Aria `RouterProvider`, which keeps browser navigation for modified clicks, other targets, downloads, and other origins. Native renders the pinned ghost LinkButton with link accessibility semantics, and opens `href` through React Native `Linking` unless a parent router link, `onNavigate`, or the provider's `navigate` handles it. Text labels use the `--link` color on both platforms, which this package defaults to `--accent` in the light theme and `--accent-soft-foreground` in the dark theme instead of the upstream foreground color.

Both platforms expose `Label` and `Icon`. Native has no upstream icon part, so its default arrow repeats the pinned web path. Rendering, focus, keyboard activation, screen-reader output, and native URL opening remain unverified.
