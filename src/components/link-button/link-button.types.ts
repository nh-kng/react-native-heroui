import type { ButtonNativeProps, ButtonProps } from '../button/button.types.js';
import type {
  LinkBaseProps,
  LinkIconProps,
  LinkLabelProps,
  LinkNativeProps,
  LinkWebProps,
} from '../link/link.types.js';

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

export type LinkButtonNativeProps = DistributiveOmit<
  ButtonNativeProps,
  Exclude<keyof ButtonNativeProps, keyof LinkNativeProps | 'background' | 'feedbackVariant'>
>;
export type LinkButtonWebProps = LinkWebProps;
export type LinkButtonLabelProps = LinkLabelProps;
export type LinkButtonIconProps = LinkIconProps;

export interface LinkButtonProps extends LinkBaseProps {
  /** @default 'primary' */
  variant?: ButtonProps['variant'];
  /** @default 'md' */
  size?: ButtonProps['size'];
  fullWidth?: boolean;
  isIconOnly?: boolean;
  webProps?: LinkButtonWebProps;
  nativeProps?: LinkButtonNativeProps;
}
