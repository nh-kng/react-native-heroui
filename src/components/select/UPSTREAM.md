# select

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

Shared direct props and compound parts normalize the pinned public APIs; typed platform extensions exclude adapter-owned props and refs.

Controlled empty selections use an internal owned Select controlled-state flag; omitted values retain uncontrolled defaults.

Web joins the labels of multiple selected items as a list. Native spaces the root's children by 4 points, matching the web field gap, and makes the popover at least as wide as its trigger, as the web stylesheet does.

Each platform retains its pinned upstream component CSS; web slot generators retain the original React classes. Rendering, interaction and accessibility remain unverified.

Native bottom-sheet presentation uses TrueSheet. The `nativeProps` for that presentation accept TrueSheet options such as `detents` and `dismissible`.

Native dims disabled options, as the web stylesheet does.
