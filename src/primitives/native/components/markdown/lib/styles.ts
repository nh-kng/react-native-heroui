import { Platform } from 'react-native';

export const markdownMonospace = { fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' };
export const markdownStructure = {
  row: { flexDirection: 'row' as const, alignItems: 'flex-start' as const },
  content: { flex: 1, minWidth: 0 },
  emphasis: { fontStyle: 'italic' as const },
  strong: { fontWeight: 'bold' as const },
  strike: { textDecorationLine: 'line-through' as const },
};

/** Approximate advance of one monospace digit at the code block's 14px size, used to size the line-number gutter. */
export const markdownCodeDigitWidth = 9;
/** Matches the code text's 12px padding so numbers and code share the same inset. */
export const codeGutterInset = 12;
export const codeStyles = {
  gutter: { paddingVertical: codeGutterInset, paddingLeft: codeGutterInset },
  wrappedLines: { paddingVertical: codeGutterInset },
  wrappedNumber: { paddingLeft: codeGutterInset },
  wrappedLine: { flex: 1, minWidth: 0, paddingVertical: 0 },
};
