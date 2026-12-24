import { Platform } from 'react-native';

export const markdownMonospace = { fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' };
export const markdownStructure = {
  row: { flexDirection: 'row' as const, alignItems: 'flex-start' as const },
  content: { flex: 1, minWidth: 0 },
  emphasis: { fontStyle: 'italic' as const },
  strong: { fontWeight: 'bold' as const },
  strike: { textDecorationLine: 'line-through' as const },
  underline: { textDecorationLine: 'underline' as const },
};

/** Approximate advance of one monospace digit at the code block's 13px size, used to size the line-number gutter. */
export const markdownCodeDigitWidth = 8;
/** Match the code text's padding so numbers and code share the same inset. */
export const codeGutterInset = 16;
const codeBlockInset = 14;
export const codeStyles = {
  gutter: { paddingVertical: codeBlockInset, paddingLeft: codeGutterInset },
  wrappedLines: { paddingVertical: codeBlockInset },
  wrappedNumber: { paddingLeft: codeGutterInset },
  wrappedLine: { flex: 1, minWidth: 0, paddingVertical: 0 },
};
