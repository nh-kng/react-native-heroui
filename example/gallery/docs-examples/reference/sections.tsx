import { Description, Markdown, Table, Typography } from '@nh-kng/react-native-heroui';
import { Fragment, type ReactNode } from 'react';
import { Platform, View } from 'react-native';

import { CodePanel } from '../../code-panel';
import type { ComponentName } from '../../component-names';
import { DocsHeading } from '../../docs-page';
import type { DocsComponentName } from '../catalog';
import { anatomies } from './anatomy';
import { apiReference } from './api';
import { stylingReference } from './styling';
import type { Platforms } from './types';

const platformLabel = (platform: Platforms) =>
  platform === 'both' ? 'Web and native' : platform === 'web' ? 'Web only' : 'Native only';

function Subheading({ children }: { children: ReactNode }) {
  return <Typography.Heading type="h3">{children}</Typography.Heading>;
}

function ReferenceTable({
  label,
  columns,
  rows,
  contentClassName,
}: {
  label: string;
  columns: { label: string; width?: number; minWidth?: number }[];
  rows: { key: string; cells: ReactNode[] }[];
  contentClassName?: string;
}) {
  return (
    <Table variant="primary" className="min-w-0">
      <Table.ScrollContainer>
        <Table.Content accessibilityLabel={label} className={contentClassName}>
          <Table.Header>
            {columns.map((column, index) => (
              <Table.Column
                key={column.label}
                id={column.label}
                isRowHeader={index === 0}
                width={column.width}
                minWidth={column.minWidth}>
                {column.label}
              </Table.Column>
            ))}
          </Table.Header>
          <Table.Body>
            {rows.map((row) => (
              <Table.Row key={row.key} id={row.key}>
                {row.cells.map((value, index) => (
                  <Table.Cell key={columns[index].label}>{value}</Table.Cell>
                ))}
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
}

function ReferenceText({ children }: { children: ReactNode }) {
  return (
    <Typography.Paragraph
      type="body-sm"
      className="min-w-0"
      webProps={{ style: { overflowWrap: 'anywhere' } }}>
      {children}
    </Typography.Paragraph>
  );
}

function ReferenceDescription({ children }: { children: string }) {
  if (!/[`*]|\]\(/.test(children)) return <ReferenceText>{children}</ReferenceText>;

  return <Markdown classNames={{ paragraph: 'mb-0 text-sm leading-6' }}>{children}</Markdown>;
}

function SourceCode({ code, language = 'tsx' }: { code: string; language?: string }) {
  return (
    <View className="min-w-0 rounded-xl bg-background-secondary">
      <CodePanel code={code} language={language} isCollapsible={false} />
    </View>
  );
}

export function AnatomyReference({ name }: { name: DocsComponentName }) {
  return (
    <View className="gap-4">
      <Subheading>Anatomy</Subheading>
      <Description>
        Public parts and their nesting. This structural outline omits the content, required values,
        and state shown in the working previews.
      </Description>
      <SourceCode code={anatomies[name]} />
    </View>
  );
}

export function GlobalStylingReference({ name }: { name: DocsComponentName }) {
  const styling = stylingReference[name];
  const native = Platform.OS !== 'web';
  const code = native ? styling.nativeCss : styling.globalCss;
  return (
    <View className="gap-4">
      <DocsHeading level={3}>Global styling</DocsHeading>
      <Description>
        {native
          ? 'Native uses Uniwind utilities and the native classes listed below. Add overrides after the package import in your global stylesheet; browser selectors and DOM state attributes do not apply on native.'
          : 'Add web class overrides after the package import in your global stylesheet. The native implementation has a separate class list and styling contract.'}
      </Description>
      {code ? (
        <>
          <Description>
            {native
              ? 'Starter override for a shipped native class:'
              : 'Upstream Global CSS example using classes shipped by this package:'}
          </Description>
          <SourceCode code={code} language="css" />
        </>
      ) : (
        <Description>
          {native ? (
            <>
              {styling.native.length
                ? 'No component-root override snippet is available. Choose a class from the native reference below for the intended public part, or use '
                : 'This implementation has no dedicated native component classes. Customize its public parts with '}
              <Typography.Code>className</Typography.Code> utilities and typed{' '}
              <Typography.Code>nativeProps</Typography.Code>.
            </>
          ) : (
            <>
              No compatible upstream Global CSS snippet is available. Use the web classes below, or{' '}
              <Typography.Code>className</Typography.Code> utilities on public parts.
            </>
          )}
        </Description>
      )}
    </View>
  );
}

export function StylingReferenceSection({ name }: { name: DocsComponentName }) {
  const styling = stylingReference[name];
  return (
    <View className="gap-4">
      <DocsHeading level={2}>Styling reference</DocsHeading>
      <Description>
        Classes defined in the shipped stylesheets and reached through this component’s
        implementation, including composed parts. Web and native class names can differ. Use{' '}
        <Typography.Code>className</Typography.Code> on the public part you want to customize.
      </Description>
      <Subheading>Web classes</Subheading>
      {styling.web.length ? (
        <ReferenceTable
          label="Web classes"
          columns={[
            { label: 'Class', minWidth: 152 },
            { label: 'Description', minWidth: 136 },
          ]}
          rows={styling.web.map((item) => ({
            key: item.name,
            cells: [
              <ReferenceText>
                <Typography.Code>{`.${item.name}`}</Typography.Code>
              </ReferenceText>,
              <ReferenceDescription>
                {item.description || 'Shipped class; see the stylesheet for its declarations.'}
              </ReferenceDescription>,
            ],
          }))}
        />
      ) : (
        <Description>No dedicated web component classes.</Description>
      )}
      {styling.webFiles.map((file) => (
        <ReferenceText key={file}>
          <Typography.Code>{file}</Typography.Code>
        </ReferenceText>
      ))}
      <Subheading>Native classes</Subheading>
      {styling.native.length ? (
        <ReferenceTable
          label="Native classes"
          columns={[{ label: 'Class' }]}
          rows={styling.native.map((name) => ({
            key: name,
            cells: [
              <ReferenceText>
                <Typography.Code>{`.${name}`}</Typography.Code>
              </ReferenceText>,
            ],
          }))}
        />
      ) : (
        <Description>
          No dedicated native component classes; this implementation uses utility classes on its
          public parts.
        </Description>
      )}
      {styling.nativeFiles.map((file) => (
        <ReferenceText key={file}>
          <Typography.Code>{file}</Typography.Code>
        </ReferenceText>
      ))}
      {styling.states.length > 0 && (
        <>
          <Subheading>Web interactive states</Subheading>
          <ReferenceTable
            label="Web interactive states"
            columns={[
              { label: 'State', width: 112 },
              { label: 'Selectors', minWidth: 184 },
            ]}
            rows={styling.states.map((state) => ({
              key: state.name,
              cells: [
                <ReferenceText>{state.name}</ReferenceText>,
                <ReferenceText>
                  {state.selectors.map((selector, index) => (
                    <Fragment key={selector}>
                      {index > 0 && ', '}
                      <Typography.Code>{selector}</Typography.Code>
                    </Fragment>
                  ))}
                </ReferenceText>,
              ],
            }))}
          />
        </>
      )}
    </View>
  );
}

export function ApiReferenceSection({ name }: { name: ComponentName }) {
  return (
    <View className="gap-6">
      <DocsHeading level={2}>API reference</DocsHeading>
      <Description>
        Public props from this package’s web and native types. Required props are marked below. A
        dash means no verified default is documented. <Typography.Code>webProps</Typography.Code>{' '}
        and <Typography.Code>nativeProps</Typography.Code> contain platform options with
        adapter-owned props and refs omitted; refs remain platform-specific.
      </Description>
      {apiReference[name].map((part) => (
        <View key={part.name} className="gap-3">
          <Subheading>
            <Typography.Code className="text-2xl">{part.name}</Typography.Code>
          </Subheading>
          <Description>{platformLabel(part.platforms)}</Description>
          {part.aliasOf ? (
            <Description>
              Alias of <Typography.Code>{part.aliasOf}</Typography.Code>; accepts the same props.
            </Description>
          ) : part.props.length ? (
            <ReferenceTable
              label={`${part.name} props`}
              contentClassName="min-w-[720px]"
              columns={[
                { label: 'Prop', width: 176 },
                { label: 'Type', minWidth: 200 },
                { label: 'Default', width: 112 },
                { label: 'Description', minWidth: 232 },
              ]}
              rows={part.props.map((prop) => ({
                key: prop.name,
                cells: [
                  <ReferenceText>
                    <Typography.Code>{prop.name}</Typography.Code>
                    {prop.required && ' (required)'}
                  </ReferenceText>,
                  <ReferenceText>
                    <Typography.Code>{prop.type}</Typography.Code>
                  </ReferenceText>,
                  <ReferenceText>
                    {prop.default ? <Typography.Code>{prop.default}</Typography.Code> : '—'}
                  </ReferenceText>,
                  <ReferenceDescription>
                    {`${prop.description}${prop.platforms === 'both' ? '' : ` (${platformLabel(prop.platforms)})`}`}
                  </ReferenceDescription>,
                ],
              }))}
            />
          ) : (
            <Description>No public props.</Description>
          )}
        </View>
      ))}
    </View>
  );
}
