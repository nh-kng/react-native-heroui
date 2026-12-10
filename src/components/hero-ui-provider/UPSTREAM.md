# hero-ui-provider provenance

Stage 2 public implementation; source baseline checkpoint: `31dfac3`.

- heroui-native: `src/providers/hero-ui-native/` at `3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7`; last reviewed and incorporated revision is the same.

## Local changes

- Shared direct props live in a single types module; platform refs and extension props remain distinct.
- Existing theme effect retained; owned Native provider retains optional integrations.
- Web retains the original React slot classes and complete pinned React CSS; native retains Native semantic component styles.

## Upgrade notes

Use the [owned source map](../../../docs/upstream/owned-source-map.json) for every copied file and transformed destination, including support modules under `src/primitives/`. Compare upstream changes from the last incorporated revision; reconcile local contracts and shared styles before applying them. Upstream changes through React 3.2.9 and Native 1.1.2 have been reviewed and incorporated, except those listed in the owned source map as known unapplied changes.

Native 1.1.x moved bottom-sheet presentation from `@gorhom/bottom-sheet` to TrueSheet. That migration is deferred: the native files listed in [retained-source-map.json](../../../docs/upstream/retained-source-map.json) keep the Native 1.0.11 gorhom implementation, and other Native 1.1.2 changes are incorporated.
