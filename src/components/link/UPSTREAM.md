# link

Derived from HeroUI React 3.2.6 Link at e385ac202b2cdb94b1bf6fa76d32c31c8259cc5e and HeroUI Native 1.0.11 LinkButton at 1980fbbbd6e8112cf9363614abec683379e89da3. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

The shared contract is destination navigation with a required `href`. Web renders the pinned React Aria anchor; `onNavigate` is supplied through a scoped React Aria `RouterProvider`, which keeps browser navigation for modified clicks, other targets, downloads, and other origins. Native renders the pinned ghost LinkButton with link accessibility semantics, and opens `href` through React Native `Linking` unless `onNavigate` replaces it.

The web `Link.Icon` part is not exposed because native has no counterpart. Rendering, focus, keyboard activation, screen-reader output, and native URL opening remain unverified.
