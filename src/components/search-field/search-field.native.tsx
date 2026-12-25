import { createContext, forwardRef, useContext, type ComponentRef } from 'react';

import type {
  SearchFieldProps,
  SearchFieldGroupProps,
  SearchFieldInputProps,
  SearchFieldSearchIconProps,
  SearchFieldClearButtonProps,
} from './search-field.types.js';
import * as N from '../../primitives/native/components/search-field/index.js';
import type { FieldVariant } from '../shared/field-variant.js';
import { useControllableValue } from '../shared/use-controllable-value.js';
export type * from './search-field.types.js';

const VariantContext = createContext<FieldVariant | undefined>(undefined);

export type SearchFieldRootRef = ComponentRef<typeof N.SearchField>;
const SearchFieldRoot = forwardRef<SearchFieldRootRef, SearchFieldProps>(function SearchFieldRoot(
  {
    children,
    className,
    value,
    defaultValue,
    onChangeText,
    isDisabled,
    isInvalid,
    variant,
    webProps,
    nativeProps,
  },
  ref
) {
  const Target = N.SearchField;
  const [text, change] = useControllableValue(value, defaultValue ?? '', onChangeText);
  return (
    <VariantContext value={variant}>
      <Target
        {...nativeProps}
        ref={ref}
        className={className}
        value={text}
        onChange={change}
        isDisabled={isDisabled}
        isInvalid={isInvalid}>
        {children}
      </Target>
    </VariantContext>
  );
});

export type SearchFieldGroupRef = ComponentRef<typeof N.SearchField.Group>;
const SearchFieldGroup = forwardRef<SearchFieldGroupRef, SearchFieldGroupProps>(
  function SearchFieldGroup({ children, className, webProps, nativeProps }, ref) {
    const Target = N.SearchField.Group;
    return (
      <Target {...nativeProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export type SearchFieldInputRef = ComponentRef<typeof N.SearchField.Input>;
const SearchFieldInput = forwardRef<SearchFieldInputRef, SearchFieldInputProps>(
  function SearchFieldInput({ className, placeholder, webProps, nativeProps }, ref) {
    const Target = N.SearchField.Input;
    const variant = useContext(VariantContext);
    return (
      <Target
        {...nativeProps}
        ref={ref}
        className={className}
        placeholder={placeholder}
        variant={variant}
      />
    );
  }
);

export type SearchFieldSearchIconRef = ComponentRef<typeof N.SearchField.SearchIcon>;
const SearchFieldSearchIcon = forwardRef<SearchFieldSearchIconRef, SearchFieldSearchIconProps>(
  function SearchFieldSearchIcon({ children, className, webProps, nativeProps }, ref) {
    const Target = N.SearchField.SearchIcon;
    return (
      <Target {...nativeProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export type SearchFieldClearButtonRef = ComponentRef<typeof N.SearchField.ClearButton>;
const SearchFieldClearButton = forwardRef<SearchFieldClearButtonRef, SearchFieldClearButtonProps>(
  function SearchFieldClearButton({ children, className, webProps, nativeProps }, ref) {
    const Target = N.SearchField.ClearButton;
    return (
      <Target {...nativeProps} ref={ref} className={className}>
        {children}
      </Target>
    );
  }
);

export const SearchField = Object.assign(SearchFieldRoot, {
  Root: SearchFieldRoot,
  Group: SearchFieldGroup,
  Input: SearchFieldInput,
  SearchIcon: SearchFieldSearchIcon,
  ClearButton: SearchFieldClearButton,
});
