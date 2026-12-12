import { setStringAsync } from 'expo-clipboard';

/** Copies code with expo-clipboard; rejects when the write does not complete. */
export async function copyCode(code: string): Promise<void> {
  if ((await setStringAsync(code)) === false) throw new Error('Clipboard write failed');
}
