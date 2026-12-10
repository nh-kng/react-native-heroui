# HeroUI Native baseline

Repository: [heroui-inc/heroui-native](https://github.com/heroui-inc/heroui-native/tree/3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7). Release: v1.1.2. Pinned commit: `3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7`. The previous baseline was v1.0.11 (`1980fbbbd6e8112cf9363614abec683379e89da3`). License: Apache-2.0, retained in `baselines/heroui-native/LICENSE` together with original file headers and any selected upstream license notices. These files retain their upstream license independently of the root adapter package's MIT license.

## Source and dependencies

The entire `src/` tree is copied, including components, primitives, providers, hooks, utilities, contexts, optional integrations, styles, types, documentation, and tests. `src/index.tsx` is the root entry; component subdirectories retain their own entries. The upstream root manifest, TypeScript configurations, Babel configuration, Uniwind declaration reference, and scripts are retained as references.

React, React Native, gesture-handler, Reanimated, worklets, safe-area-context, SVG, tailwind-variants, tailwind-merge, Uniwind, and Tailwind stay external dependencies. Node declarations supply `Error.captureStackTrace` and `NodeJS.Timeout` types used by the preserved source.

Native 1.1.x replaces `@gorhom/bottom-sheet` with the TrueSheet native module (`@lodev09/react-native-true-sheet`). TrueSheet is installed only as a development dependency so the baseline compiles; it is not a peer of this package. The TrueSheet migration is not incorporated into the owned implementation: the BottomSheet, Popover/Select sheet presentation, provider, and overlay files listed in [retained-source-map.json](retained-source-map.json) keep the v1.0.11 gorhom implementation, archived unchanged under `baselines/retained/heroui-native-1.0.11/` and verified against that commit. `@gorhom/bottom-sheet` therefore remains the optional peer and development dependency. Optional `expo-blur` and `react-native-screens` integrations use guarded runtime loading and are not required for this static build. The published owned implementation retains these optional peer declarations; see the root package manifest.

## Build and limits

`tsconfig.baselines.native.json` checks and emits the runtime tree with strict typing, React Native export conditions, and the copied Uniwind declaration reference. Self-imports resolve to owned sources. Upstream test files are retained outside the runtime build.

The baseline build emits JavaScript and declarations and copies the complete stylesheet tree. A standalone smoke stylesheet includes Tailwind, Uniwind, and owned Native styles. Worklet directives remain in the emitted source; this build does not replace the consuming application's Babel/worklets or Metro configuration.

No native module, autolinking, podspec, or native build helper is introduced. JavaScript emission and CSS compilation do not establish native bundling, interaction, accessibility, animation, or native compilation compatibility. The current public components and example now use locally owned sources rather than the installed `heroui-native` package.
