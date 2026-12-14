const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Mn}/gu, '')
    .toLocaleLowerCase();

/** Case- and accent-insensitive search, as used by the web option filter. */
export function containsText(text: string, query: string) {
  return normalize(text).includes(normalize(query));
}
