# skeleton-group

Native is derived from HeroUI Native 1.0.11 at 1980fbbbd6e8112cf9363614abec683379e89da3. HeroUI React 3.2.6 has no SkeletonGroup, so the web group is an authored provider over this package's public web Skeleton. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

Shared direct props cover loading state and placeholder-only visibility; items inherit the nearest group's loading state. Native variant and animation configuration remain in typed `nativeProps`, and synchronized animation timing across platforms is not promised.

Rendering, animation timing and accessibility remain unverified.
