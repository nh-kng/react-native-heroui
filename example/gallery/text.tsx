import type { ComponentProps } from 'react';
import { Text as NativeText } from 'react-native';
import { twMerge } from 'tailwind-merge';

/** React Native text in the package font. Plain `Text` does not inherit it. */
export function Text({ className, ...props }: ComponentProps<typeof NativeText>) {
  return <NativeText {...props} className={twMerge('font-sans', className)} />;
}
