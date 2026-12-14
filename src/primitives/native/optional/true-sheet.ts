/*
 * Derived from heroui-native/src/optional/true-sheet.ts at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-native.txt.
 */
let TrueSheetPackage: typeof import('@lodev09/react-native-true-sheet') | undefined;

try {
  TrueSheetPackage = require('@lodev09/react-native-true-sheet');
} catch {
  /* @lodev09/react-native-true-sheet is an optional peer dependency */
}

export default TrueSheetPackage;
