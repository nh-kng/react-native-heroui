export const calloutTypes = ['note', 'tip', 'important', 'warning', 'caution'];
export const richCallout = `> [!NOTE] Authentication
> Access tokens expire after **30 minutes**.
>
> Refresh your token before making [another request](https://example.com).
>
> - Store tokens securely.
>   - Never expose credentials.
>
> \`\`\`ts
> const token = 'secret';
> \`\`\`
>
> Last *paragraph* with \`inline code\`.`;
export const unknownMarkers = [
  ['> [!UNKNOWN]\n> body', { type: 'default', title: 'Unknown' }],
  ['> [!MY_NOTE]\n> body', { type: 'default', title: 'My note' }],
  ['> [!SEE-ALSO]\n> body', { type: 'default', title: 'See also' }],
  ['> [!UNKNOWN] Custom **plain** title\n> body', { type: 'default', title: 'Custom **plain** title' }],
];
export const ordinaryQuotes = [
  '> regular quote',
  '> [!note]\n> body',
  '> [!NOTE]suffix\n> body',
  '> before\n> [!NOTE]\n> body',
  '> \\[!NOTE]\n> body',
  '> `[!NOTE]`\n> body',
  '> [!NOTE](https://example.com)\n> body',
  '> **[!NOTE] Custom**\n> body',
  '> # [!NOTE] Heading\n> body',
  '> | [!NOTE] Cell |\n> | --- |',
  '>\n> [!NOTE]\n> body',
  '> ```md\n> [!NOTE]\n> ```',
  '>     [!NOTE]\n>     code',
];
