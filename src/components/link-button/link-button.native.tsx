import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from 'react';

import type {
  LinkButtonIconProps,
  LinkButtonLabelProps,
  LinkButtonProps,
} from './link-button.types.js';
import { Button as NativeButton } from '../../primitives/native/components/button/index.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { buttonClassNames } from '../button/button.styles.js';
import {
  LinkIconBase,
  renderLinkContent,
  useLinkPress,
  type RouterSlotProps,
} from '../link/link-root.native.js';
import { IconColorContext } from '../shared/icon-color.native.js';

export type * from './link-button.types.js';
export type LinkButtonRef = ComponentRef<typeof NativeButton>;

const LinkButtonLabel = forwardRef<ComponentRef<typeof NativeButton.Label>, LinkButtonLabelProps>(
  function LinkButtonLabel({ children, className, nativeProps, webProps: _webProps }, ref) {
    return (
      <NativeButton.Label {...nativeProps} ref={ref} className={className}>
        {children}
      </NativeButton.Label>
    );
  }
);

const LinkButtonRoot: ForwardRefExoticComponent<LinkButtonProps & RefAttributes<LinkButtonRef>> =
  forwardRef<LinkButtonRef, LinkButtonProps & RouterSlotProps>(function LinkButton(props, ref) {
    const {
      children,
      className,
      variant = 'primary',
      size,
      fullWidth = false,
      isIconOnly,
      isDisabled = false,
      accessibilityLabel,
      nativeProps,
    } = props;
    const onPress = useLinkPress(props);
    return (
      <IconColorContext value={buttonClassNames.label({ variant })}>
        <NativeButton
          {...nativeProps}
          ref={ref}
          className={cn(fullWidth && 'w-full', className)}
          variant={variant}
          size={size}
          isIconOnly={isIconOnly}
          isDisabled={isDisabled}
          accessibilityRole="link"
          accessibilityLabel={accessibilityLabel}
          accessibilityState={{ disabled: isDisabled }}
          onPress={onPress}>
          {renderLinkContent(children, LinkButtonLabel)}
        </NativeButton>
      </IconColorContext>
    );
  });

function LinkButtonIcon(props: LinkButtonIconProps) {
  return <LinkIconBase {...props} />;
}

LinkButtonRoot.displayName = 'LinkButton';
LinkButtonLabel.displayName = 'LinkButton.Label';
LinkButtonIcon.displayName = 'LinkButton.Icon';

export const LinkButton = Object.assign(LinkButtonRoot, {
  Root: LinkButtonRoot,
  Label: LinkButtonLabel,
  Icon: LinkButtonIcon,
});
