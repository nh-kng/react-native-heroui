/** Copies code with the browser clipboard; rejects when the page has no clipboard access. */
export async function copyCode(code: string): Promise<void> {
  if (!navigator.clipboard) throw new Error('Clipboard unavailable');
  await navigator.clipboard.writeText(code);
}
