# skeleton-group

Native is derived from HeroUI Native 1.1.2 at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. HeroUI React 3.2.9 has no SkeletonGroup, so the web group is an authored provider over this package's public web Skeleton. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

Shared direct props cover loading state and placeholder-only visibility; items inherit the nearest group's loading state. Native variant and animation configuration remain in typed `nativeProps`, and synchronized animation timing across platforms is not promised.

Rendering, animation timing and accessibility remain unverified.
