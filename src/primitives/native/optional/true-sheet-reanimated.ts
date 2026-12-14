/*
 * Derived from heroui-native/src/optional/true-sheet-reanimated.ts at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-native.txt.
 */
let TrueSheetReanimatedPackage: typeof import('@lodev09/react-native-true-sheet/reanimated') | undefined;

try {
  TrueSheetReanimatedPackage = require('@lodev09/react-native-true-sheet/reanimated');
} catch {
  /* @lodev09/react-native-true-sheet is an optional peer dependency */
}

export default TrueSheetReanimatedPackage;
