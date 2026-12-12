import { useEffect, useState } from 'react';

import { copyMarkdownCode } from './markdown-copy.js';
import type { MarkdownCodeBlockContext, MarkdownProps } from './markdown.types.js';

export type MarkdownCopyStatus = 'idle' | 'copying' | 'copied' | 'failed';

export const markdownCopyMessages: Record<MarkdownCopyStatus, string> = {
  idle: '',
  copying: '',
  copied: 'Code copied',
  failed: 'Copy failed',
};

const resetDelay = 2000;

/** Copy state for one code block; results clear after a delay or as soon as the source changes. */
export function useMarkdownCopy(
  context: MarkdownCodeBlockContext,
  options: Pick<MarkdownProps, 'onCopyCode' | 'onCopySuccess' | 'onCopyError'>,
  writeText?: (source: string) => Promise<void>
) {
  const [state, setState] = useState<{ revision: string; status: MarkdownCopyStatus }>();
  const status: MarkdownCopyStatus =
    state?.revision === context.revision ? state.status : 'idle';

  useEffect(() => {
    if (state?.status !== 'copied' && state?.status !== 'failed') return;
    const timer = setTimeout(() => setState(undefined), resetDelay);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy(): Promise<void> {
    if (status === 'copying') return;
    const { revision } = context;
    setState({ revision, status: 'copying' });
    const success = await copyMarkdownCode(context, options, writeText);
    setState({ revision, status: success ? 'copied' : 'failed' });
  }

  return { status, copy };
}
