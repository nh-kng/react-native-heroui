import { forwardRef, type ComponentRef } from 'react';

import type {
  DisclosureProps,
  DisclosureHeadingProps,
  DisclosureTriggerProps,
  DisclosureContentProps,
  DisclosureBodyProps,
  DisclosureIndicatorProps,
} from './disclosure.types.js';
import * as W from '../../primitives/web/components/disclosure/index.js';

export type * from './disclosure.types.js';

export type DisclosureRootRef = ComponentRef<typeof W.Disclosure>;
const DisclosureRoot = forwardRef<DisclosureRootRef, DisclosureProps>(function DisclosureRoot(
  {
    children,
    className,
    id,
    isExpanded,
    defaultExpanded,
    onExpandedChange,
    isDisabled,
    webProps,
    nativeProps: _nativeProps,
  },
  ref
) {
  const Target = W.Disclosure;
  return (
    <Target
      {...webProps}
      ref={ref}
      className={className}
      id={id}
      isExpanded={isExpanded}
      defaultExpanded={defaultExpanded}
      onExpandedChange={onExpandedChange}
      isDisabled={isDisabled}>
      {children}
    </Target>
  );
});

export type DisclosureHeadingRef = ComponentRef<typeof W.Disclosure.Heading>;
const DisclosureHeading = forwardRef<DisclosureHeadingRef, DisclosureHeadingProps>(
  function DisclosureHeading({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const Target = W.Disclosure.Heading;
    return (
      <Target {...webProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

function DisclosureTrigger({
  children,
  className,
  onPress,
  accessibilityLabel,
  webProps,
  nativeProps: _nativeProps,
}: DisclosureTriggerProps) {
  const Target = W.Disclosure.Trigger;
  return (
    <Target
      {...webProps}
      className={className}
      onPress={onPress && (() => onPress())}
      aria-label={accessibilityLabel}>
      {children}
    </Target>
  );
}

function DisclosureContent({
  children,
  className,
  webProps,
  nativeProps: _nativeProps,
}: DisclosureContentProps) {
  const Target = W.Disclosure.Content;
  return (
    <Target {...webProps} className={className}>
      {children}
    </Target>
  );
}

export type DisclosureBodyRef = ComponentRef<typeof W.Disclosure.Body<'div'>>;
const DisclosureBody = forwardRef<DisclosureBodyRef, DisclosureBodyProps>(function DisclosureBody(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Disclosure.Body<'div'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

function DisclosureIndicator({
  children,
  className,
  webProps,
  nativeProps: _nativeProps,
}: DisclosureIndicatorProps) {
  const Target = W.Disclosure.Indicator<'svg'>;
  return (
    <Target {...webProps} className={className}>
      {children}
    </Target>
  );
}

export const Disclosure = Object.assign(DisclosureRoot, {
  Root: DisclosureRoot,
  Heading: DisclosureHeading,
  Trigger: DisclosureTrigger,
  Content: DisclosureContent,
  Body: DisclosureBody,
  Indicator: DisclosureIndicator,
});
