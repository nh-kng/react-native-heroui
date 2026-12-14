# avatar-group

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

## API

- Shared size, color, isGrid, max, and overlap props with an AvatarGroup.Count part. Avatars inherit size and color when they omit them; the upstream variant prop is not shared.

## Behavior

- Root composition is authored on both platforms so the package Avatar adapter, which supplies its own defaults, can inherit group values. An explicit Count replaces the automatic overflow count.

## Styling

- Web uses the pinned React component CSS and slot classes.
- Native draws a 2px background-colored seam for both overlap modes; the transparent clip mask is web only.

Rendering, interaction, and accessibility are statically checked only and remain unverified at runtime.
