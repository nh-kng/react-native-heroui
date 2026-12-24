import { useEffect, useState } from 'react';

import { Button } from '../../../../components/button/button.web.js';
import { markdownCopyIcons } from '../../../../components/markdown/markdown-copy-icons.js';
import type {
  MarkdownCodeBlockContext,
  MarkdownProps,
} from '../../../../components/markdown/markdown.types.js';
import {
  markdownCopyMessages,
  useMarkdownCopy,
} from '../../../../components/markdown/use-markdown-copy.js';

export function MarkdownCopyButton({
  context,
  options,
  className,
}: {
  context: MarkdownCodeBlockContext;
  options: MarkdownProps;
  className: string;
}) {
  const [clipboardAvailable, setClipboardAvailable] = useState(false);
  useEffect(() => {
    setClipboardAvailable(
      typeof navigator !== 'undefined' && typeof navigator.clipboard?.writeText === 'function'
    );
  }, []);
  const { status, copy } = useMarkdownCopy(
    context,
    options,
    clipboardAvailable ? (source) => navigator.clipboard.writeText(source) : undefined
  );
  if (!options.onCopyCode && !clipboardAvailable) return null;
  return (
    <div className="markdown__code-copy">
      <Button
        isIconOnly
        size="sm"
        variant="tertiary"
        className={className}
        isDisabled={!context.isComplete}
        onPress={copy}
        webProps={{ 'aria-label': 'Copy code' }}>
        <svg
          width={16}
          height={16}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false">
          {markdownCopyIcons[status].map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      </Button>
      <span className="markdown__copy-status" role="status">
        {markdownCopyMessages[status]}
      </span>
    </div>
  );
}
