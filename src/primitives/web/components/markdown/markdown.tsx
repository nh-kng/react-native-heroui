import type { Element } from 'hast';
import { toJsxRuntime } from 'hast-util-to-jsx-runtime';
import {
  Children,
  createContext,
  createElement,
  Fragment,
  useContext,
  useMemo,
  useState,
} from 'react';
import type { ComponentProps, HTMLAttributes } from 'react';
import { jsx, jsxs } from 'react/jsx-runtime';

import { MarkdownCopyButton } from './copy-button.js';
import { createMarkdownProcessor, parseMarkdownWeb } from './parser.js';
import { Icon } from '../../../../components/icon/icon.web.js';
import { MarkdownCallout } from '../../../../components/markdown/callout.web.js';
import { shouldOpenMarkdownLink } from '../../../../components/markdown/markdown-policy.js';
import {
  footnoteBackArrow,
  footnoteBackIcon,
  markdownClass,
  markdownCodeLayout,
  markdownCodeLines,
  markdownCodeTextClass,
} from '../../../../components/markdown/markdown-presentation.js';
import { resolveMarkdownReplacement } from '../../../../components/markdown/markdown-renderers.js';
import type {
  MarkdownCodeBlockContext,
  MarkdownProps,
  MarkdownSlot,
} from '../../../../components/markdown/markdown.types.js';
import { Separator } from '../../../../components/separator/separator.web.js';
import { Typography } from '../../../../components/typography/typography.web.js';

const renderingContext = createContext<{
  document: ReturnType<typeof parseMarkdownWeb>;
  options: MarkdownProps;
} | null>(null);

type ElementProps = HTMLAttributes<HTMLElement> & { node?: Element };
const listContext = createContext<{ ordered: boolean; start: number; items: Element[] } | null>(
  null
);
function useSlot(slot: MarkdownSlot, className?: string) {
  return markdownClass(slot, useContext(renderingContext)?.options.classNames, className);
}

function element(
  tag: 'ul' | 'ol' | 'li' | 'tr' | 'th' | 'td',
  slot: MarkdownSlot
) {
  return function MarkdownElement({ node: _node, className, ...props }: ElementProps) {
    return createElement(tag, { ...props, className: useSlot(slot, className) });
  };
}
/** HTML-only elements have package styles but no public class-name slot. */
function htmlElement(tag: 'details' | 'summary' | 'kbd' | 'mark' | 'small') {
  return function MarkdownHtmlElement({ node: _node, className: _className, ...props }: ElementProps) {
    return createElement(tag, { ...props, className: `markdown__${tag}` });
  };
}
function MarkdownQuote({ node: _node, className, children, ...props }: ElementProps) {
  return (
    <blockquote {...props} className={useSlot('quote', className)}>
      <span className={useSlot('quoteBar')} aria-hidden="true" />
      {children}
    </blockquote>
  );
}
function heading(type: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6') {
  return function MarkdownHeading({ node: _node, className, ...props }: ElementProps) {
    return (
      <Typography.Heading type={type} className={useSlot('heading', className)} webProps={props}>
        {props.children}
      </Typography.Heading>
    );
  };
}
function MarkdownParagraph({ node: _node, className, children, ...props }: ElementProps) {
  return (
    <Typography.Paragraph className={useSlot('paragraph', className)} webProps={props}>
      {children}
    </Typography.Paragraph>
  );
}
function MarkdownSeparator({ node: _node, className }: ElementProps) {
  return <Separator className={useSlot('separator', className)} />;
}
function MarkdownAnchor({
  node: _node,
  className,
  children,
  ...props
}: ComponentProps<'a'> & { node?: Element }) {
  const context = useContext(renderingContext);
  return (
    <a
      {...props}
      className={useSlot('link', className)}
      onClick={(event) => {
        if (!shouldOpenMarkdownLink(props.href ?? '', context?.options.onLinkPress))
          event.preventDefault();
      }}>
      {Children.map(children, (child) =>
        child === footnoteBackArrow ? (
          <Icon name={footnoteBackIcon} size="sm" className="markdown__footnote-back-icon" />
        ) : (
          child
        )
      )}
    </a>
  );
}
function MarkdownImage({
  node: _node,
  className,
  alt = '',
  src,
  ...props
}: ComponentProps<'img'> & { node?: Element }) {
  const [failed, setFailed] = useState<string>();
  const slot = useSlot('image', className);
  if (!src || failed === src)
    return (
      <span className={slot} role="img" aria-label={alt}>
        {alt}
      </span>
    );
  return (
    <img
      {...props}
      className={slot}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(src)}
    />
  );
}
function MarkdownTask({
  node: _node,
  className,
  ...props
}: ComponentProps<'input'> & { node?: Element }) {
  return (
    <span className="markdown__task-control">
      <input
        {...props}
        className={useSlot('taskMarker', className)}
        type="checkbox"
        disabled
        aria-label={props.checked ? 'Completed task' : 'Incomplete task'}
      />
      <span className="markdown__task-check" aria-hidden="true" />
    </span>
  );
}

function list(tag: 'ul' | 'ol') {
  return function MarkdownList({
    node,
    className,
    ...props
  }: ComponentProps<'ol'> & { node?: Element }) {
    const items =
      node?.children.filter(
        (child): child is Element => child.type === 'element' && child.tagName === 'li'
      ) ?? [];
    const slot = useSlot('list', className);
    return (
      <listContext.Provider value={{ ordered: tag === 'ol', start: props.start ?? 1, items }}>
        {createElement(tag, { ...props, className: slot })}
      </listContext.Provider>
    );
  };
}
function hasTask(node: Element | undefined): boolean {
  return !!node?.children.some(
    (child) =>
      child.type === 'element' &&
      (child.tagName === 'input' || (child.tagName === 'p' && hasTask(child)))
  );
}
function MarkdownListItem({ node, className, children, ...props }: ElementProps) {
  const list = useContext(listContext);
  const marker = list?.ordered
    ? `${list.start + Math.max(0, node ? list.items.indexOf(node) : 0)}.`
    : '\u2022';
  const markerClass = useSlot('listMarker');
  return (
    <li {...props} className={useSlot('listItem', className)}>
      {!hasTask(node) && (
        <span className={markerClass} aria-hidden="true">
          {marker}
        </span>
      )}
      {children}
    </li>
  );
}

export function CodeBlock({
  context,
  options,
}: {
  context: MarkdownCodeBlockContext;
  options: MarkdownProps;
}) {
  const slot = (name: MarkdownSlot) => markdownClass(name, options.classNames);
  const layout = markdownCodeLayout(options);
  const lines = layout.showLineNumbers ? markdownCodeLines(context.source) : [];
  const numberedRows = layout.showLineNumbers && layout.wrapCodeLines;
  const lineNumber = (index: number) => (
    <span key={index} className={slot('codeLineNumber')} aria-hidden="true">
      {index + 1}
    </span>
  );
  return (
    <div
      className={
        context.language?.toLowerCase() === 'mermaid'
          ? `${slot('codeBlock')} ${slot('mermaid')}`
          : slot('codeBlock')
      }>
      <div className="markdown__code-body">
        {layout.showLineNumbers && !numberedRows && (
          <div className="markdown__code-gutter" aria-hidden="true">
            {lines.map((_, index) => lineNumber(index))}
          </div>
        )}
        <pre className={markdownCodeTextClass(layout, options.classNames)}>
          <code>
            {numberedRows
              ? lines.map((line, index) => (
                  <Fragment key={index}>
                    {lineNumber(index)}
                    <span className="markdown__code-line">
                      {index < lines.length - 1 ? `${line}\n` : line}
                    </span>
                  </Fragment>
                ))
              : context.source}
          </code>
        </pre>
      </div>
      {layout.showCopyButton && (
        <MarkdownCopyButton context={context} options={options} className={slot('copyButton')} />
      )}
    </div>
  );
}
function MarkdownPre({ node, children, ...props }: ComponentProps<'pre'> & { node?: Element }) {
  const context = useContext(renderingContext);
  const info = node && context?.document.elements.get(node);
  const mathClass = useSlot('math');
  if (!info || !context) return <pre {...props}>{children}</pre>;
  const output = resolveMarkdownReplacement(info.context, context.options);
  return (
    <Fragment key={info.context.id}>
      {output !== undefined ? (
        output
      ) : 'mode' in info.context ? (
        <pre className={`${mathClass} markdown__math--display`}>{info.context.source}</pre>
      ) : (
        <CodeBlock context={info.context} options={context.options} />
      )}
    </Fragment>
  );
}
function MarkdownCode({
  node,
  children,
  className,
  ...props
}: ComponentProps<'code'> & { node?: Element }) {
  const context = useContext(renderingContext);
  const info = node && context?.document.elements.get(node);
  const inlineClass = useSlot('inlineCode', className);
  const mathClass = useSlot('math', className);
  if (info && context && 'mode' in info.context) {
    if (info.context.mode === 'display') return <code {...props}>{children}</code>;
    const output = resolveMarkdownReplacement(info.context, context.options);
    return (
      <Fragment key={info.context.id}>
        {output === undefined ? (
          <code {...props} className={mathClass}>
            {info.context.source}
          </code>
        ) : (
          output
        )}
      </Fragment>
    );
  }
  return (
    <code {...props} className={info ? className : inlineClass}>
      {children}
    </code>
  );
}

export const markdownWebComponents = {
  div: function MarkdownContainer({ node, ...props }: ElementProps) {
    const context = useContext(renderingContext);
    const callout = node && context?.document.callouts.get(node);
    return callout ? <MarkdownCallout {...callout} classNames={context?.options.classNames}>{props.children}</MarkdownCallout> : <div {...props} />;
  },
  h1: heading('h1'),
  h2: heading('h2'),
  h3: heading('h3'),
  h4: heading('h4'),
  h5: heading('h5'),
  h6: heading('h6'),
  p: MarkdownParagraph,
  a: MarkdownAnchor,
  pre: MarkdownPre,
  code: MarkdownCode,
  img: MarkdownImage,
  hr: MarkdownSeparator,
  blockquote: MarkdownQuote,
  ul: list('ul'),
  ol: list('ol'),
  li: MarkdownListItem,
  table: function MarkdownTable({ node: _node, className, ...props }: ElementProps) {
    return (
      <div className={useSlot('table', className)}>
        <div className="markdown__table-scroll" tabIndex={0} role="region" aria-label="Table">
          <table {...props} className="markdown__table-content" />
        </div>
      </div>
    );
  },
  tr: element('tr', 'tableRow'),
  th: element('th', 'tableHeader'),
  td: element('td', 'tableCell'),
  input: MarkdownTask,
  details: htmlElement('details'),
  summary: htmlElement('summary'),
  kbd: htmlElement('kbd'),
  mark: htmlElement('mark'),
  small: htmlElement('small'),
};

export function Markdown(props: MarkdownProps) {
  const { children, className, isStreaming = false, allowRawHtml = true, webProps } = props;
  const processor = useMemo(() => createMarkdownProcessor(allowRawHtml), [allowRawHtml]);
  const document = useMemo(
    () => parseMarkdownWeb(children, isStreaming, processor),
    [children, isStreaming, processor]
  );
  const output = toJsxRuntime(document.tree, {
    Fragment,
    jsx,
    jsxs,
    components: markdownWebComponents,
    passKeys: true,
    passNode: true,
    ignoreInvalidStyle: true,
  });
  return (
    <div {...webProps} className={markdownClass('root', props.classNames, className)}>
      <renderingContext.Provider value={{ document, options: props }}>
        {output}
      </renderingContext.Provider>
    </div>
  );
}
