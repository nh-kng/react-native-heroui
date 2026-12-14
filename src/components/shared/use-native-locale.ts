import { useState } from 'react';

/** Locale that the JavaScript engine formats with, which follows the device language. */
export function useNativeLocale() {
  return useState(() => new Intl.DateTimeFormat().resolvedOptions().locale)[0];
}
