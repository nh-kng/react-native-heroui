# breadcrumbs

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Items take href, isDisabled, and children. Root onNavigate replaces navigation for app routers, following Link.

## Behavior

- The native side is authored in this package. The last item is the current page and is not pressable; links underline while pressed because native has no hover.

## Styling

- Web uses the pinned React component CSS and slot classes, except that a rule in `styles/web-only.css` keeps the current item in the foreground color because this package's `--link` is the accent color.
- Native translates the pinned React sizes, radii, colors, and states to the shared semantic tokens.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
