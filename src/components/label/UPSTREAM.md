# label provenance

Stage 2 public implementation; source baseline checkpoint: `31dfac3`.

- heroui-react: `packages/react/src/components/label/` at `a546e9e348361a2236dfaa54db6df7d6be714d76`; last reviewed and incorporated revision is the same.
- heroui-native: `src/components/label/` at `3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7`; last reviewed and incorporated revision is the same.

## Local changes

- Shared direct props live in a single types module; platform refs and extension props remain distinct.
- Web retains the original React slot classes and complete pinned React CSS; native retains Native semantic component styles.
- Native text labels without a press handler ignore touches, so a press reaches the control that contains them.

## Upgrade notes

Use the [owned source map](../../../docs/upstream/owned-source-map.json) for every copied file and transformed destination, including support modules under `src/primitives/`. Compare upstream changes from the last incorporated revision; reconcile local contracts and shared styles before applying them. Upstream changes through React 3.2.9 and Native 1.1.2 have been reviewed and incorporated, except those listed in the owned source map as known unapplied changes.
