/*
 * Derived from heroui-native/src/components/link-button/link-button.types.ts at 1980fbbbd6e8112cf9363614abec683379e89da3.
 * Modified locally for owned imports, contracts, or shared styling.
 * Upstream license notice: docs/upstream/licenses/heroui-native.txt.
 */
import type {
  ButtonLabelProps,
  ButtonRootPropsScaleHighlight,
} from '../button/button.types.js';

/**
 * Props for the LinkButton component.
 *
 * Extends ButtonRootPropsScaleHighlight with `variant` omitted — the ghost
 * variant is enforced internally and cannot be overridden by consumers.
 */
export type LinkButtonProps = Omit<ButtonRootPropsScaleHighlight, 'variant'>;

/**
 * Props for the LinkButton.Label sub-component.
 * Equivalent to ButtonLabelProps.
 */
export type LinkButtonLabelProps = ButtonLabelProps;
