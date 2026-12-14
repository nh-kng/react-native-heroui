import { forwardRef, type ComponentRef } from 'react';

import type {
  FieldsetProps,
  FieldsetLegendProps,
  FieldsetGroupProps,
  FieldsetActionsProps,
} from './fieldset.types.js';
import * as W from '../../primitives/web/components/fieldset/index.js';

export type * from './fieldset.types.js';

export type FieldsetRootRef = ComponentRef<typeof W.Fieldset<'fieldset'>>;
const FieldsetRoot = forwardRef<FieldsetRootRef, FieldsetProps>(function FieldsetRoot(
  { children, className, isDisabled, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Fieldset<'fieldset'>;
  return (
    <Target {...webProps} ref={ref} className={className} disabled={isDisabled}>
      {children}
    </Target>
  );
});

export type FieldsetLegendRef = ComponentRef<typeof W.Fieldset.Legend<'legend'>>;
const FieldsetLegend = forwardRef<FieldsetLegendRef, FieldsetLegendProps>(function FieldsetLegend(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Fieldset.Legend<'legend'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type FieldsetGroupRef = ComponentRef<typeof W.Fieldset.Group<'div'>>;
const FieldsetGroup = forwardRef<FieldsetGroupRef, FieldsetGroupProps>(function FieldsetGroup(
  { children, className, webProps, nativeProps: _nativeProps },
  ref
) {
  const Target = W.Fieldset.Group<'div'>;
  return (
    <Target {...webProps} ref={ref} className={className}>
      {children}
    </Target>
  );
});

export type FieldsetActionsRef = ComponentRef<typeof W.Fieldset.Actions<'div'>>;
const FieldsetActions = forwardRef<FieldsetActionsRef, FieldsetActionsProps>(
  function FieldsetActions({ children, className, webProps, nativeProps: _nativeProps }, ref) {
    const Target = W.Fieldset.Actions<'div'>;
    return (
      <Target {...webProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export const Fieldset = Object.assign(FieldsetRoot, {
  Root: FieldsetRoot,
  Legend: FieldsetLegend,
  Group: FieldsetGroup,
  Actions: FieldsetActions,
});
