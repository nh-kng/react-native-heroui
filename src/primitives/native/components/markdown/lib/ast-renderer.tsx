import { Fragment } from 'react';
import type { ReactNode } from 'react';
import { Linking, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import type { TextStyle } from 'react-native';

import { MarkdownCopyButton } from './copy-button.js';
import { MarkdownImage } from './image.js';
import { nativeMarkdownRule } from './render-rules.js';
import { nativeMarkdownSpacing } from './spacing.js';
import {
  codeGutterInset,
  codeStyles,
  markdownCodeDigitWidth,
  markdownMonospace,
  markdownStructure,
} from './styles.js';
import { MarkdownTable } from './table.js';
import { MarkdownCallout } from '../../../../../components/markdown/callout.native.js';
import {
  isNativeMarkdownUrl,
  markdownContext,
  shouldOpenMarkdownLink,
} from '../../../../../components/markdown/markdown-policy.js';
import {
  markdownClass,
  markdownCodeLayout,
  markdownCodeLines,
} from '../../../../../components/markdown/markdown-presentation.js';
import { resolveMarkdownReplacement } from '../../../../../components/markdown/markdown-renderers.js';
import type {
  MarkdownCodeBlockContext,
  MarkdownMathContext,
  MarkdownProps,
  MarkdownSlot,
  MarkdownTheme,
} from '../../../../../components/markdown/markdown.types.js';
import { Separator } from '../../../../../components/separator/separator.native.js';
import type { HeadingType } from '../../../../../components/typography/typography-mapping.js';
import { Typography } from '../../../../../components/typography/typography.native.js';
import type { ASTNode } from '../markdown.types.js';

export function CodeBlock({
  context,
  options,
}: {
  context: MarkdownCodeBlockContext;
  options: MarkdownProps;
}) {
  const slot = (name: MarkdownSlot) => markdownClass(name, options.classNames);
  return (
    <View
      className={
        context.language?.toLowerCase() === 'mermaid'
          ? `${slot('codeBlock')} ${slot('mermaid')}`
          : slot('codeBlock')
      }>
      <CodeLines context={context} options={options} />
      {markdownCodeLayout(options).showCopyButton && (
        <MarkdownCopyButton context={context} options={options} className={slot('copyButton')} />
      )}
    </View>
  );
}

/** Inline views sit above the text baseline; this lines the code up with the text. */
const inlineCodeShift = [{ translateY: Platform.OS === 'android' ? 5 : 3 }];

const hiddenFromAccessibility = {
  accessibilityElementsHidden: true,
  importantForAccessibility: 'no-hide-descendants',
} as const;

function CodeLines({
  context,
  options,
}: {
  context: MarkdownCodeBlockContext;
  options: MarkdownProps;
}) {
  const layout = markdownCodeLayout(options);
  const codeText = markdownClass('codeText', options.classNames);
  const numberClass = markdownClass('codeLineNumber', options.classNames);
  if (!layout.showLineNumbers) {
    const text = (
      <Text selectable className={codeText} style={markdownMonospace}>
        {context.source}
      </Text>
    );
    return layout.wrapCodeLines ? (
      text
    ) : (
      <ScrollView horizontal nestedScrollEnabled>
        {text}
      </ScrollView>
    );
  }
  const lines = markdownCodeLines(context.source);
  const gutterWidth = String(lines.length).length * markdownCodeDigitWidth + codeGutterInset;
  if (layout.wrapCodeLines) {
    return (
      <View style={codeStyles.wrappedLines}>
        {lines.map((line, index) => (
          <View key={index} style={markdownStructure.row}>
            <Text
              {...hiddenFromAccessibility}
              className={numberClass}
              style={[markdownMonospace, codeStyles.wrappedNumber, { minWidth: gutterWidth }]}>
              {index + 1}
            </Text>
            <Text
              selectable
              className={codeText}
              style={[markdownMonospace, codeStyles.wrappedLine]}>
              {line || ' '}
            </Text>
          </View>
        ))}
      </View>
    );
  }
  return (
    <View style={markdownStructure.row}>
      <View {...hiddenFromAccessibility} style={[codeStyles.gutter, { minWidth: gutterWidth }]}>
        {lines.map((_, index) => (
          <Text key={index} className={numberClass} style={markdownMonospace}>
            {index + 1}
          </Text>
        ))}
      </View>
      <ScrollView horizontal nestedScrollEnabled style={markdownStructure.content}>
        <Text selectable className={codeText} style={markdownMonospace}>
          {context.source}
        </Text>
      </ScrollView>
    </View>
  );
}

const headingTypes: Record<string, HeadingType> = {
  heading1: 'h1',
  heading2: 'h2',
  heading3: 'h3',
  heading4: 'h4',
  heading5: 'h5',
  heading6: 'h6',
};

export function renderMarkdownNative(
  tree: ASTNode[],
  options: MarkdownProps,
  theme: MarkdownTheme
): ReactNode {
  const slot = (name: MarkdownSlot) => markdownClass(name, options.classNames);
  function openLink(url: string) {
    if (shouldOpenMarkdownLink(url, options.onLinkPress) && isNativeMarkdownUrl(url)) {
      Linking.openURL(url).catch(() => undefined);
    }
  }
  function render(
    node: ASTNode,
    parents: ASTNode[],
    inText = false,
    inherited: TextStyle = { includeFontPadding: false },
    spacingClass = ''
  ): ReactNode {
    const nodeSlot = (name: MarkdownSlot) =>
      markdownClass(name, options.classNames, spacingClass);
    const textStyle = {
      // React Native text clips by default, cutting inline math taller than its line.
      overflow: 'visible' as const,
      ...inherited,
      ...(node.type === 'strong'
        ? markdownStructure.strong
        : node.type === 'em'
          ? markdownStructure.emphasis
          : node.type === 's'
            ? markdownStructure.strike
            : {}),
    };
    const children = (inside = false) =>
      node.children.map((child, index) =>
        render(
          child,
          [node, ...parents],
          inside,
          textStyle,
          nativeMarkdownSpacing(node.children, index, [node, ...parents])
        )
      );
    if (node.type === 'callout' && node.callout)
      return <MarkdownCallout key={node.key} {...node.callout} classNames={options.classNames}>{node.children.length ? children() : null}</MarkdownCallout>;
    if (node.type === 'image')
      return (
        <MarkdownImage
          key={node.key}
          source={node.attributes.src ?? ''}
          alt={node.attributes.alt ?? ''}
          className={slot('image')}
        />
      );
    if (node.type === 'hr') return <Separator key={node.key} className={slot('separator')} />;
    if (node.type === 'table')
      return (
        <MarkdownTable
          key={node.key}
          node={node}
          classNames={options.classNames}
          renderCell={(cell) => {
            const content = cell.children.map((child) => render(child, [cell, node, ...parents]));
            return (
              <View
                style={{
                  alignItems: cell.attributes.style?.includes('right')
                    ? 'flex-end'
                    : cell.attributes.style?.includes('center')
                      ? 'center'
                      : 'stretch',
                }}>
                {content}
              </View>
            );
          }}
        />
      );
    if (node.type === 'fence' || node.type === 'code_block') {
      const context: MarkdownCodeBlockContext = {
        ...markdownContext(node.content.replace(/\n$/, ''), node.key, node.isComplete),
        language: node.sourceInfo.trim().split(/\s+/)[0] || undefined,
      };
      const replacement = resolveMarkdownReplacement(context, options, theme);
      return (
        <Fragment key={node.key}>
          {replacement === undefined ? (
            <CodeBlock context={context} options={options} />
          ) : (
            replacement
          )}
        </Fragment>
      );
    }
    if (node.type === 'math_inline' || node.type === 'math_block') {
      const context: MarkdownMathContext = {
        ...markdownContext(node.content, node.key, node.isComplete),
        mode: node.type === 'math_inline' ? 'inline' : 'display',
      };
      const replacement = resolveMarkdownReplacement(context, options, theme);
      return (
        <Fragment key={node.key}>
          {replacement === undefined ? (
            context.mode === 'inline' ? (
              <Text className={slot('math')} style={markdownMonospace}>
                {node.content}
              </Text>
            ) : (
              <View className={`${slot('math')} markdown__math--display`}>
                <ScrollView horizontal>
                  <Typography.Paragraph
                    nativeProps={{ selectable: true, style: markdownMonospace }}>
                    {node.content}
                  </Typography.Paragraph>
                </ScrollView>
              </View>
            )
          ) : (
            replacement
          )}
        </Fragment>
      );
    }
    if (node.type === 'list_item') {
      const list = parents.find(
        (parent) => parent.type === 'bullet_list' || parent.type === 'ordered_list'
      );
      const task = node.attributes['data-task-checked'];
      const marker =
        list?.type === 'ordered_list'
          ? `${Number(list.attributes.start ?? 1) + node.index}${node.markup}`
          : '\u2022';
      return (
        <View key={node.key} className={nodeSlot('listItem')} style={markdownStructure.row}>
          {task === undefined ? (
            <Typography.Paragraph
              nativeProps={{ style: { includeFontPadding: false, flexShrink: 0 } }}
              className={markdownClass(
                'listMarker',
                options.classNames,
                list?.type === 'ordered_list' ? undefined : 'markdown__list-marker--bullet'
              )}>
              {marker}
            </Typography.Paragraph>
          ) : (
            <View
              className="markdown__task-control"
              accessible
              accessibilityRole="checkbox"
              accessibilityState={{ checked: task === 'true', disabled: true }}
              accessibilityLabel={task === 'true' ? 'Completed task' : 'Incomplete task'}>
              <View
                className={markdownClass(
                  'taskMarker',
                  options.classNames,
                  task === 'true' ? 'markdown__task-marker--checked' : undefined
                )}>
                {task === 'true' && <View className="markdown__task-check" />}
              </View>
            </View>
          )}
          <View style={markdownStructure.content}>{children()}</View>
        </View>
      );
    }
    const heading = headingTypes[node.type];
    if (heading && node.children.every((child) => !child.block)) {
      return (
        <Typography.Heading
          key={node.key}
          type={heading}
          className={nodeSlot('heading')}
          nativeProps={{ style: textStyle }}>
          {children(true)}
        </Typography.Heading>
      );
    }
    if (node.type === 'paragraph' && node.children.every((child) => !child.block)) {
      return (
        <Typography.Paragraph
          key={node.key}
          className={nodeSlot('paragraph')}
          nativeProps={{ style: textStyle }}>
          {children(true)}
        </Typography.Paragraph>
      );
    }
    if (node.type === 'blocklink')
      return (
        <Pressable
          key={node.key}
          accessibilityRole="link"
          onPress={() => openLink(node.attributes.href ?? '')}>
          {children()}
        </Pressable>
      );
    if (nativeMarkdownRule(node.type, node.block) === 'text') {
      const content =
        node.type === 'text' || node.type === 'code_inline'
          ? node.content
          : node.type.endsWith('break')
            ? '\n'
            : children(true);
      if (node.type === 'textgroup' && !inText) {
        const parentHeading = parents.map((parent) => headingTypes[parent.type]).find(Boolean);
        return parentHeading ? (
          <Typography.Heading
            key={node.key}
            type={parentHeading}
            nativeProps={{ style: textStyle }}>
            {content}
          </Typography.Heading>
        ) : (
          <Typography.Paragraph
            key={node.key}
            className="markdown__body"
            nativeProps={{ style: textStyle }}
            weight={parents.some((parent) => parent.type === 'th') ? 'semibold' : undefined}>
            {content}
          </Typography.Paragraph>
        );
      }
      const inline = node.type === 'code_inline' ? (
        <Fragment key={node.key}>
          {Platform.OS === 'ios' && node.index === 0 && '\u200B'}
          <View
            collapsable={false}
            className={slot('inlineCode')}
            style={{ maxWidth: '100%', overflow: 'hidden', transform: inlineCodeShift }}>
            <Typography.Code
              className={slot('inlineCode')}
              nativeProps={{
                selectable: true,
                accessibilityLabel: node.content,
                style: {
                  ...textStyle,
                  backgroundColor: 'transparent',
                  borderRadius: 0,
                  paddingHorizontal: 0,
                  paddingVertical: 0,
                },
              }}>
              {content}
            </Typography.Code>
          </View>
        </Fragment>
      ) : (
        <Text
          key={node.key}
          selectable
          className={node.type === 'link' ? slot('link') : undefined}
          style={textStyle}
          accessibilityRole={node.type === 'link' ? 'link' : undefined}
          onPress={node.type === 'link' ? () => openLink(node.attributes.href ?? '') : undefined}>
          {content}
        </Text>
      );
      if (!inText) {
        const parentHeading = parents.map((parent) => headingTypes[parent.type]).find(Boolean);
        return parentHeading ? (
          <Typography.Heading
            key={node.key}
            type={parentHeading}
            nativeProps={{ style: textStyle }}>
            {inline}
          </Typography.Heading>
        ) : (
          <Typography.Paragraph
            key={node.key}
            className="markdown__body"
            nativeProps={{ style: textStyle }}>
            {inline}
          </Typography.Paragraph>
        );
      }
      return inline;
    }
    if (nativeMarkdownRule(node.type) === 'unknown') return null;
    const className =
      node.type === 'blockquote'
        ? slot('quote')
        : node.type.endsWith('_list')
          ? nodeSlot('list')
          : node.type === 'paragraph'
            ? nodeSlot('paragraph')
            : heading
              ? nodeSlot('heading')
              : undefined;
    return (
      <View key={node.key} className={className} accessibilityRole={heading ? 'header' : undefined}>
        {children()}
      </View>
    );
  }
  return tree.map((node, index) =>
    render(node, [], false, undefined, nativeMarkdownSpacing(tree, index, []))
  );
}
