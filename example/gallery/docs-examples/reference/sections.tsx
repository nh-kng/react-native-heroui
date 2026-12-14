import { Description, Table, Typography } from '@nh-kng/react-native-heroui';
import { useState, type ReactNode } from 'react';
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

function Subheading({ children }: { children: string }) {
  return <Typography.Heading type="h3">{children}</Typography.Heading>;
}

function ReferenceTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: { key: string; cells: ReactNode[] }[];
}) {
  const [width, setWidth] = useState(0);
  const stacked = width < 640;
  return (
    <View
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      className="min-w-0 overflow-hidden rounded-xl border border-border">
      {!stacked && (
        <View className="flex-row gap-4 bg-background-secondary p-3">
          {columns.map((column) => (
            <View key={column} style={{ flex: column === 'Description' ? 2 : 1, minWidth: 0 }}>
              <Typography.Paragraph type="body-sm" weight="semibold">
                {column}
              </Typography.Paragraph>
            </View>
          ))}
        </View>
      )}
      {rows.map((row) => (
        <View
          key={row.key}
          className={`gap-4 border-t border-border p-3 ${stacked ? '' : 'flex-row'}`}>
          {row.cells.map((value, index) => (
            <View
              key={columns[index]}
              className="gap-1"
              style={{
                flex: stacked ? undefined : columns[index] === 'Description' ? 2 : 1,
                minWidth: 0,
              }}>
              {stacked && (
                <Typography.Paragraph type="body-xs" color="muted" weight="medium">
                  {columns[index]}
                </Typography.Paragraph>
              )}
              {value}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

function Cell({ children }: { children: string }) {
  return (
    <Typography.Paragraph
      type="body-sm"
      className="min-w-0"
      webProps={{ style: { overflowWrap: 'anywhere' } }}>
      {children}
    </Typography.Paragraph>
  );
}

function SourceCode({ code, language = 'tsx' }: { code: string; language?: string }) {
  return (
    <View className="min-w-0 rounded-xl bg-background-secondary">
      <CodePanel code={code} language={language} />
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
          {native
            ? styling.native.length
              ? 'No component-root override snippet is available. Choose a class from the native reference below for the intended public part, or use className utilities and typed nativeProps.'
              : 'This implementation has no dedicated native component classes. Customize its public parts with className utilities and typed nativeProps.'
            : 'No compatible upstream Global CSS snippet is available. Use the web classes below, or className utilities on public parts.'}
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
        implementation, including composed parts. Web and native class names can differ. Use
        className on the public part you want to customize.
      </Description>
      <Subheading>Web classes</Subheading>
      {styling.web.length ? (
        <ReferenceTable
          columns={['Class', 'Description']}
          rows={styling.web.map((item) => ({
            key: item.name,
            cells: [
              <Cell key="name">{`.${item.name}`}</Cell>,
              <Cell key="description">
                {item.description || 'Shipped class; see the stylesheet for its declarations.'}
              </Cell>,
            ],
          }))}
        />
      ) : (
        <Description>No dedicated web component classes.</Description>
      )}
      {styling.webFiles.map((file) => (
        <Cell key={file}>{file}</Cell>
      ))}
      <Subheading>Native classes</Subheading>
      {styling.native.length ? (
        <ReferenceTable
          columns={['Class']}
          rows={styling.native.map((name) => ({
            key: name,
            cells: [<Cell key="name">{`.${name}`}</Cell>],
          }))}
        />
      ) : (
        <Description>
          No dedicated native component classes; this implementation uses utility classes on its
          public parts.
        </Description>
      )}
      {styling.nativeFiles.map((file) => (
        <Cell key={file}>{file}</Cell>
      ))}
      {styling.states.length > 0 && (
        <>
          <Subheading>Web interactive states</Subheading>
          <ReferenceTable
            columns={['State', 'Selectors']}
            rows={styling.states.map((state) => ({
              key: state.name,
              cells: [
                <Cell key="name">{state.name}</Cell>,
                <Cell key="selectors">{state.selectors.join(', ')}</Cell>,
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
        dash means no verified default is documented. webProps and nativeProps contain platform
        options with adapter-owned props and refs omitted; refs remain platform-specific.
      </Description>
      {apiReference[name].map((part) => (
        <View key={part.name} className="gap-3">
          <Subheading>{part.name}</Subheading>
          <Description>{platformLabel(part.platforms)}</Description>
          {part.aliasOf ? (
            <Description>{`Alias of ${part.aliasOf}; accepts the same props.`}</Description>
          ) : part.props.length ? (
            <Table variant="secondary" className="rounded-xl border border-border">
              <Table.ScrollContainer>
                <Table.Content accessibilityLabel={`${part.name} props`} className="min-w-[720px]">
                  <Table.Header>
                    <Table.Column id="prop" width={176} isRowHeader>
                      Prop
                    </Table.Column>
                    <Table.Column id="type" minWidth={200}>
                      Type
                    </Table.Column>
                    <Table.Column id="default" width={112}>
                      Default
                    </Table.Column>
                    <Table.Column id="description" minWidth={232}>
                      Description
                    </Table.Column>
                  </Table.Header>
                  <Table.Body>
                    {part.props.map((prop) => (
                      <Table.Row key={prop.name} id={prop.name}>
                        <Table.Cell>
                          <Cell>{`${prop.name}${prop.required ? ' (required)' : ''}`}</Cell>
                        </Table.Cell>
                        <Table.Cell>
                          <Cell>{prop.type}</Cell>
                        </Table.Cell>
                        <Table.Cell>
                          <Cell>{prop.default || '—'}</Cell>
                        </Table.Cell>
                        <Table.Cell>
                          <Cell>{`${prop.description}${prop.platforms === 'both' ? '' : ` (${platformLabel(prop.platforms)})`}`}</Cell>
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Content>
              </Table.ScrollContainer>
            </Table>
          ) : (
            <Description>No public props.</Description>
          )}
        </View>
      ))}
    </View>
  );
}
