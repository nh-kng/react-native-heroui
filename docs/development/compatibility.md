# Compatibility

The package peers are declared in the root `package.json`. They cover the owned components' public runtime/type dependencies because both platform declarations include the typed `nativeProps` and `webProps` escape hatches.

| Dependency group | Declared range | Example pin |
| --- | --- | --- |
| React | `>=19.0.0` | `19.2.3` |
| React DOM | `>=19.0.0` | `19.2.3` |
| React Native | `>=0.81.0` | `0.86.3` |
| Tailwind CSS | `^4.0.0` | `4.3.5` |
| TypeScript (example development) | `~6.0.3` | `6.0.3` |
| React Aria Components (web) | `^1.23.0` | `1.23.0` |
| React Aria (web) | `^3.54.0` | `3.54.0` |
| tailwind-variants | `^4.1.0` | `4.1.0` |
| MaskedView | `^0.3.2` | `0.3.2` |
| Uniwind | `^1.13.0` | `1.14.1` |

HeroUI React 3.2.9 and Native 1.1.2 are development-only source baselines; consumer rendering does not import either installed component package. Web no longer needs the Radix Avatar or `@react-aria/ssr` peers, and tailwind-variants v4 is required. The optional native sheet peer is `@lodev09/react-native-true-sheet` (`^4.1.0`). The example pins TrueSheet `4.2.1`, which requires React Native `>=0.82.0`.

The example is pinned to Expo 57.0.34 and the matching packages reported by Expo's bundled native module metadata. It uses Expo Dev Client so a native build can include TrueSheet.

The repository typechecks and exports JavaScript for web, iOS, and Android. It does not claim that those checks establish browser runtime support, native compilation, or device accessibility behavior.

## Related documentation

- [Requirements](../getting-started/requirements.md)
- [Platform support](../guides/platform-support.md)
- [Testing](testing.md)
