/*
 * Derived from heroui-native/src/components/input/input.styles.ts at 1980fbbbd6e8112cf9363614abec683379e89da3.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-native.txt.
 */
import { StyleSheet } from 'react-native';

import { tv } from '../../helpers/external/utils/cn.js';
import { combineStyles } from '../../helpers/internal/utils/combine-styles.js';

/**
 * Container style definition — wraps the background layer and the text
 * input. The text input cannot host children, so the background renders as
 * a sibling behind it inside this container.
 */
const container = tv({
  base: '',
});

/**
 * Background style definition — absolute-fill container behind the text
 * input, hosting theme-specific layers (e.g. glass blur) or custom content
 * (gradients, images).
 */
const background = tv({
  base: 'input__background',
});

/**
 * @note Platform/state-prefixed Tailwind utilities (`ios:`, `android:`, `focus:`,
 * `disabled:`) stay here because the uniwind CSS parser does not support them
 * inside custom CSS classes. All plain styles live in `styles/components/input.css`.
 *
 * @note `rtl:text-right` is required because React Native resolves a `TextInput`'s
 * `textAlign` physically (unlike `Text`), so the typed text and placeholder must be
 * explicitly aligned to the trailing side in RTL layouts.
 */
const input = tv({
  base: 'input__input ios:outline ios:outline-transparent ios:focus:outline-accent android:border-[1.5px] android:border-transparent android:focus:border-accent rtl:text-right',
  variants: {
    variant: {
      primary:
        'input__input--variant-primary ios:shadow-field android:[elevation:1]',
      secondary: 'input__input--variant-secondary',
      ghost:
        'input__input--variant-ghost ios:focus:outline-transparent android:focus:border-transparent',
    },
    isInvalid: {
      true: 'ios:outline-danger ios:focus:outline-danger android:border-danger android:focus:border-danger',
      false: '',
    },
    isDisabled: {
      true: 'disabled:opacity-disabled',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'primary',
    isInvalid: false,
    isDisabled: false,
  },
});

const placeholderTextColor = tv({
  base: 'accent-field-placeholder',
});

const inputSelectionColor = tv({
  base: 'accent-accent',
  variants: {
    isInvalid: {
      true: 'accent-danger',
    },
  },
});

export const inputClassNames = combineStyles({
  container,
  background,
  input,
  inputSelectionColor,
  placeholderTextColor,
});

export const inputStyleSheet = StyleSheet.create({
  borderCurve: {
    borderCurve: 'continuous',
  },
});
