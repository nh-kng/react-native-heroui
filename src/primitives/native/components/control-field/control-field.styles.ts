/*
 * Derived from heroui-native/src/components/control-field/control-field.styles.ts at 3fe24b219c0dfc0fbd91a582ea6e1f507b0f87d7.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-native.txt.
 */
import { tv } from '../../helpers/external/utils/cn.js';
import { combineStyles } from '../../helpers/internal/utils/index.js';

const root = tv({
  base: 'control-field__root',
});

const indicator = tv({
  base: '',
});

export const controlFieldClassNames = combineStyles({
  root,
  indicator,
});
