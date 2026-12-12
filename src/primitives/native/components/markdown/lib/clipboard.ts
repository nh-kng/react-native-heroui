/** The part of expo-clipboard used here; declared locally because an optional peer cannot be imported statically. */
interface ExpoClipboardModule {
  setStringAsync(text: string): Promise<boolean>;
}

let ExpoClipboardPackage: ExpoClipboardModule | undefined;

try {
  ExpoClipboardPackage = require('expo-clipboard');
} catch {
  /* expo-clipboard is an optional peer dependency; it also throws when the native build lacks it */
}

const clipboard = ExpoClipboardPackage;

/** Writes to the system clipboard; `undefined` when expo-clipboard is unavailable. */
export const writeClipboardText: ((source: string) => Promise<void>) | undefined = clipboard
  ? async (source) => {
      if ((await clipboard.setStringAsync(source)) === false) throw new Error('Clipboard write failed');
    }
  : undefined;

let warned = false;

export function warnMissingClipboard(): void {
  if (!__DEV__ || warned) return;
  warned = true;
  console.warn(
    'Markdown hides its Copy button because expo-clipboard is unavailable. Install expo-clipboard and rebuild the app, pass onCopyCode, or set showCopyButton={false}.'
  );
}
