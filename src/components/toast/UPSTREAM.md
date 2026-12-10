# toast

Derived from HeroUI React 3.2.9 at a546e9e348361a2236dfaa54db6df7d6be714d76 and HeroUI Native 1.1.2 at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7. Sources and license notices are tracked in the [owned implementation map](../../../docs/upstream/owned-source-map.json).

Shared direct props and compound parts normalize the pinned public APIs; typed platform extensions exclude adapter-owned props and refs.

Provider-scoped useToast normalizes show/dismiss operations and millisecond duration, including zero for persistent notifications. Custom Toast roots require the platform renderer lifecycle props.

Each platform retains its pinned upstream component CSS; web slot generators retain the original React classes. Rendering, interaction and accessibility remain unverified.

Web adds an accent indicator color in `styles/web-only.css` to match the title's `accent-soft-foreground` token; the pinned React stylesheet colors only the accent title. The copied upstream CSS remains unchanged.

Native 1.1.x moved bottom-sheet presentation from `@gorhom/bottom-sheet` to TrueSheet. That migration is deferred: the native files listed in [retained-source-map.json](../../../docs/upstream/retained-source-map.json) keep the Native 1.0.11 gorhom implementation, and other Native 1.1.2 changes are incorporated.
