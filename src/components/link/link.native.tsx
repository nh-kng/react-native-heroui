import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from 'react';

import {
  LinkIconBase,
  renderLinkContent,
  useLinkPress,
  type RouterSlotProps,
} from './link-root.native.js';
import type { LinkIconProps, LinkLabelProps, LinkProps } from './link.types.js';
import { LinkButton as NativeLinkButton } from '../../primitives/native/components/link-button/index.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { IconColorContext } from '../shared/icon-color.native.js';

export type * from './link.types.js';
export type LinkRef = ComponentRef<typeof NativeLinkButton>;

const LinkLabel = forwardRef<ComponentRef<typeof NativeLinkButton.Label>, LinkLabelProps>(
  function LinkLabel({ children, className, nativeProps, webProps: _webProps }, ref) {
    return (
      <NativeLinkButton.Label {...nativeProps} ref={ref} className={cn('text-link', className)}>
        {children}
      </NativeLinkButton.Label>
    );
  }
);

const LinkRoot: ForwardRefExoticComponent<LinkProps & RefAttributes<LinkRef>> = forwardRef<
  LinkRef,
  LinkProps & RouterSlotProps
>(function Link(props, ref) {
  const { children, className, isDisabled = false, accessibilityLabel, nativeProps } = props;
  const onPress = useLinkPress(props);
  return (
    <IconColorContext value="text-link">
      <NativeLinkButton
        {...nativeProps}
        ref={ref}
        className={cn('gap-0', className)}
        isDisabled={isDisabled}
        accessibilityRole="link"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ disabled: isDisabled }}
        onPress={onPress}>
        {renderLinkContent(children, LinkLabel)}
      </NativeLinkButton>
    </IconColorContext>
  );
});

function LinkIcon({ className, ...props }: LinkIconProps) {
  return <LinkIconBase {...props} className={cn(!props.children && 'ms-1 pb-1.5', className)} />;
}

LinkRoot.displayName = 'Link';
LinkLabel.displayName = 'Link.Label';
LinkIcon.displayName = 'Link.Icon';

export const Link = Object.assign(LinkRoot, { Root: LinkRoot, Label: LinkLabel, Icon: LinkIcon });
