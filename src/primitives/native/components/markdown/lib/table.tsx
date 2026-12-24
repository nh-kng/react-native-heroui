import { useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { useCSSVariable, useUniwind } from 'uniwind';

import {
  markdownCellText,
  markdownColumnWidths,
  markdownTableMeasurementKey,
} from './table-layout.js';
import { MarkdownTableScroll } from './table-scroll.js';
import { markdownClass } from '../../../../../components/markdown/markdown-presentation.js';
import type { MarkdownClassNames } from '../../../../../components/markdown/markdown.types.js';
import { Typography } from '../../../../../components/typography/typography.native.js';
import type { ASTNode } from '../markdown.types.js';

type TableProps = {
  node: ASTNode;
  classNames?: MarkdownClassNames;
  renderCell: (node: ASTNode) => ReactNode;
};

function rows(node: ASTNode): ASTNode[] {
  return node.children.flatMap((child) => (child.type === 'tr' ? [child] : rows(child)));
}
/** Inline code is wider than its plain text, so cells that hold it are measured as rendered. */
function hasNode(node: ASTNode, type: string): boolean {
  return node.type === type || node.children.some((child) => hasNode(child, type));
}
function MeasuredRows({
  node,
  classNames,
  renderCell,
  viewport,
  measurementKey,
}: TableProps & { viewport: number; measurementKey: string }) {
  const tableRows = rows(node);
  const [cache, setMeasurements] = useState<{ key: string; values: Record<string, number> }>({
    key: measurementKey,
    values: {},
  });
  const activeKey = useRef(measurementKey);
  useLayoutEffect(() => {
    activeKey.current = measurementKey;
  }, [measurementKey]);
  const measurements = cache.key === measurementKey ? cache.values : {};
  const widths = markdownColumnWidths(
    tableRows.map((row) => row.children.map((cell) => measurements[cell.key] ?? 0)),
    viewport
  );
  return (
    <>
      <View
        key={measurementKey}
        pointerEvents="none"
        accessible={false}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={{ position: 'absolute', opacity: 0, alignItems: 'flex-start', width: 100000 }}>
        {tableRows.flatMap((row) =>
          row.children.map((cell, column) => (
            <View
              key={cell.key}
              className={markdownClass(
                cell.type === 'th' ? 'tableHeader' : 'tableCell',
                classNames
              )}
              style={[
                { alignSelf: 'flex-start' },
                column === row.children.length - 1 && { paddingEnd: 0 },
              ]}
              onLayout={({ nativeEvent: { layout } }) => {
                const width = Math.ceil(layout.width);
                setMeasurements((current) => {
                  if (activeKey.current !== measurementKey) return current;
                  const values = current.key === measurementKey ? current.values : {};
                  return values[cell.key] === width
                    ? current
                    : { key: measurementKey, values: { ...values, [cell.key]: width } };
                });
              }}>
              {(hasNode(cell, 'code_inline') || hasNode(cell, 'kbd')) && !hasNode(cell, 'image') ? (
                renderCell(cell)
              ) : (
                <Typography.Paragraph weight={cell.type === 'th' ? 'medium' : undefined}>
                  {markdownCellText(cell)}
                </Typography.Paragraph>
              )}
            </View>
          ))
        )}
      </View>
      {tableRows.map((row) => (
        <View
          key={row.key}
          className={markdownClass('tableRow', classNames)}
          style={{ flexDirection: 'row' }}>
          {row.children.map((cell, column) => (
            <View
              key={cell.key}
              className={markdownClass(
                cell.type === 'th' ? 'tableHeader' : 'tableCell',
                classNames
              )}
              style={[
                { width: widths[column], flexShrink: 0 },
                column === row.children.length - 1 && { paddingEnd: 0 },
              ]}>
              {renderCell(cell)}
            </View>
          ))}
        </View>
      ))}
    </>
  );
}
export function MarkdownTable(props: TableProps) {
  const [viewport, setViewport] = useState(0);
  const { fontScale } = useWindowDimensions();
  const { theme } = useUniwind();
  const metrics = useCSSVariable([
    '--text-base',
    '--text-base--line-height',
    '--font-sans',
    '--spacing',
  ]);
  const key = markdownTableMeasurementKey(
    props.node.revision,
    viewport,
    fontScale,
    JSON.stringify([props.classNames, metrics, theme])
  );
  return (
    <View className={markdownClass('table', props.classNames)}>
      <MarkdownTableScroll onViewportChange={setViewport}>
        <MeasuredRows measurementKey={key} {...props} viewport={viewport} />
      </MarkdownTableScroll>
    </View>
  );
}
