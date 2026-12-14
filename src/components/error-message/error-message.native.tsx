import type { Text } from 'react-native';

import type { ErrorMessageProps } from './error-message.types.js';
import { nativeTextPart } from '../shared/native-parts.js';

export type * from './error-message.types.js';
export type ErrorMessageRootRef = Text;

const ErrorMessageRoot = nativeTextPart<ErrorMessageProps>(
  'ErrorMessage',
  'text-start text-xs text-danger'
);

export const ErrorMessage = Object.assign(ErrorMessageRoot, { Root: ErrorMessageRoot });
