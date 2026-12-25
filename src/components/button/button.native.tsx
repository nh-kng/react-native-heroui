import type { ComponentRef, ForwardRefExoticComponent, RefAttributes } from 'react';
import { forwardRef, useContext } from 'react';

import { resolveButtonState } from './button-state.js';
import { buttonClassNames } from './button.styles.js';
import type { ButtonBackgroundProps, ButtonLabelProps, ButtonProps } from './button.types.js';
import { Button as NativeButton } from '../../primitives/native/components/button/index.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import {
  ButtonGroupItemContext,
  ButtonGroupSeparatorVariantContext,
} from '../shared/button-group-context.js';
import { IconColorContext } from '../shared/icon-color.native.js';
import { segmentBorders, segmentCorners } from '../shared/segment.js';
export type {
  ButtonBackgroundProps,
  ButtonLabelProps,
  ButtonNativeProps,
  ButtonPressEvent,
  ButtonProps,
  ButtonWebProps,
} from './button.types.js';

// Grouped buttons keep their edges aligned, so only the highlight responds to a press.
const GROUPED_FEEDBACK = {
  feedbackVariant: 'scale-highlight',
  animation: { scale: { value: 1 } },
} as const;

export type ButtonRef = ComponentRef<typeof NativeButton>;

const ButtonRoot: ForwardRefExoticComponent<ButtonProps & RefAttributes<ButtonRef>> = forwardRef<
  ButtonRef,
  ButtonProps
>(function ButtonRoot(
  {
    children,
    className,
    fullWidth,
    isDisabled,
    isIconOnly,
    isLoading = false,
    isPending = false,
    nativeProps,
    onPress,
    size,
    variant,
    webProps: _webProps,
  },
  ref
) {
  const group = useContext(ButtonGroupItemContext);
  const { isDisabled: disabled, isLoading: loading } = resolveButtonState(
    isDisabled ?? group?.isDisabled,
    isLoading,
    isPending
  );
  const resolvedClassName =
    [
      className,
      (fullWidth ?? group?.fullWidth)
        ? group?.segment.orientation === 'horizontal'
          ? cn('flex-1', isIconOnly && 'aspect-auto')
          : 'w-full'
        : undefined,
    ]
      .filter(Boolean)
      .join(' ') || undefined;
  const resolvedVariant = variant ?? group?.variant;
  const labelClassName = buttonClassNames.label({ variant: resolvedVariant });

  if (group) {
    return (
      <ButtonGroupItemContext value={null}>
        <ButtonGroupSeparatorVariantContext value={resolvedVariant ?? 'primary'}>
          <IconColorContext value={labelClassName}>
            <NativeButton
              {...nativeProps}
              {...GROUPED_FEEDBACK}
              ref={ref}
              accessibilityState={{ disabled, busy: loading }}
              className={resolvedClassName}
              style={[
                segmentCorners(group.segment),
                resolvedVariant === 'outline' && segmentBorders(group.segment),
                nativeProps?.style,
              ]}
              isDisabled={disabled}
              isIconOnly={isIconOnly}
              onPress={onPress}
              size={size ?? group.size}
              variant={resolvedVariant}>
              {children}
            </NativeButton>
          </IconColorContext>
        </ButtonGroupSeparatorVariantContext>
      </ButtonGroupItemContext>
    );
  }

  return (
    <IconColorContext value={labelClassName}>
      <NativeButton
        {...nativeProps}
        ref={ref}
        accessibilityState={{ disabled, busy: loading }}
        className={resolvedClassName}
        isDisabled={disabled}
        isIconOnly={isIconOnly}
        onPress={onPress}
        size={size}
        variant={variant}>
        {children}
      </NativeButton>
    </IconColorContext>
  );
});

type ButtonLabelRef = ComponentRef<typeof NativeButton.Label>;

const ButtonLabel: ForwardRefExoticComponent<ButtonLabelProps & RefAttributes<ButtonLabelRef>> =
  forwardRef<ButtonLabelRef, ButtonLabelProps>(function ButtonLabel(
    { children, className, nativeProps, webProps: _webProps },
    ref
  ) {
    return (
      <NativeButton.Label {...nativeProps} ref={ref} className={className}>
        {children}
      </NativeButton.Label>
    );
  });

type ButtonBackgroundRef = ComponentRef<typeof NativeButton.Background>;

const ButtonBackground: ForwardRefExoticComponent<
  ButtonBackgroundProps & RefAttributes<ButtonBackgroundRef>
> = forwardRef<ButtonBackgroundRef, ButtonBackgroundProps>(function ButtonBackground(
  { children, className, nativeProps, webProps: _webProps },
  ref
) {
  return (
    <NativeButton.Background {...nativeProps} ref={ref} className={className}>
      {children}
    </NativeButton.Background>
  );
});

ButtonRoot.displayName = 'Button';
ButtonLabel.displayName = 'Button.Label';
ButtonBackground.displayName = 'Button.Background';

type ButtonComponent = typeof ButtonRoot & {
  Root: typeof ButtonRoot;
  Label: typeof ButtonLabel;
  Background: typeof ButtonBackground;
};

export const Button: ButtonComponent = Object.assign(ButtonRoot, {
  Root: ButtonRoot,
  Label: ButtonLabel,
  Background: ButtonBackground,
});
