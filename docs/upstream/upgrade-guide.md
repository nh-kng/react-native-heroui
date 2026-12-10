# Controlled upstream synchronization

## Baseline

The Git submodule pointers, file map, and unchanged copies under `baselines/` define the current baseline: HeroUI React 3.2.9 (`a546e9e348361a2236dfaa54db6df7d6be714d76`) and HeroUI Native 1.1.2 (`3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7`). Keep submodule contents read-only. An import or refresh never runs upstream lifecycle scripts or build tools inside the submodules.

`verify:upstream` checks exact versions, commits, indexed Git submodule pointers, remote URLs, clean submodule working trees, component records, source selection coverage, exclusions, file checksums, retained older-revision files, and local resolution of runtime imports. It detects extra files in the baseline as well as missing records.

Owned files that deliberately keep an older upstream revision are listed in [retained-source-map.json](retained-source-map.json) with a reason. Their unchanged upstream copies live under `baselines/retained/<repository>-<version>/` and are checked against that commit's Git blobs, so the owned map can trace them after the main baseline moves on. The Native 1.1.x TrueSheet migration is currently retained this way at Native 1.0.11.

## Synchronization

1. Fetch the new upstream tags and review the diff from each repository's last incorporated commit. Use the owned map to find affected owned files and new upstream files they import; review dependency, peer, and license changes together with the implementation.
2. Merge upstream changes into owned files with a three-way merge: the old and new upstream files, after the same mechanical transform as the owned copy (provenance header, `.js` import specifiers, local `@heroui/styles` paths, lint import order), are the base and theirs, and the owned file is ours. Never reset or replace locally modified files wholesale. Promote newly imported upstream files with provenance headers and owned-map entries. Reapply local policies such as Reanimated `.set()` writes and the React immutability rule.
3. For an upstream change that is deliberately not applied, keep the owned file unchanged, list it in the retained map with the old revision and reason, and record the change in the repository's and affected components' `knownUnappliedChanges`.
4. Check out the new tags in the submodules, update the versions and commits in `scripts/upstream-baselines.mjs`, then run `pnpm run refresh:baselines`. It rewrites `baselines/heroui-react`, `baselines/heroui-native`, their `source-map.json` records, and the retained archive. Update `owned-source-map.json` revisions, per-component `UPSTREAM.md` files, and these upstream documents together.
5. Update dependencies and peers, run the permitted static and non-rendering checks, record remaining runtime verification limits, and update the changelog for public behavior changes. Use a dedicated commit such as `chore(upstream): sync HeroUI React 3.2.9 and Native 1.1.2`, recording the upstream commits in its body.

Stage 2 public exports now use owned source. The [owned implementation map](owned-source-map.json) records their source destinations and public transformations; the original [baseline map](source-map.json) preserves import checksums. See the [migration record](../changes/archive/stage-2-public-surface.md) for the canonical contracts and styling decisions.
