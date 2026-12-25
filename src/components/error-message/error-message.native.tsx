
import type { ErrorMessageProps } from './error-message.types.js';
import type { TextRef as RNTextRef } from '../../primitives/native/helpers/internal/types/index.js';
import { nativeTextPart } from '../shared/native-parts.js';

export type * from './error-message.types.js';
export type ErrorMessageRootRef = RNTextRef;

const ErrorMessageRoot = nativeTextPart<ErrorMessageProps>(
  'ErrorMessage',
  'text-start text-xs text-danger'
);

export const ErrorMessage = Object.assign(ErrorMessageRoot, { Root: ErrorMessageRoot });
