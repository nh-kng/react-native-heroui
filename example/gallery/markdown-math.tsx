import type {
  MarkdownMathContext,
  MarkdownPresentation,
  MarkdownProps,
} from '@nh-kng/react-native-heroui';
import { liteAdaptor } from 'mathjax-full/js/adaptors/liteAdaptor.js';
import { RegisterHTMLHandler } from 'mathjax-full/js/handlers/html.js';
import { AmsConfiguration } from 'mathjax-full/js/input/tex/ams/AmsConfiguration.js';
import { BaseConfiguration } from 'mathjax-full/js/input/tex/base/BaseConfiguration.js';
import { TeX } from 'mathjax-full/js/input/tex.js';
import { mathjax } from 'mathjax-full/js/mathjax.js';
import { SVG } from 'mathjax-full/js/output/svg.js';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

/** Pixels per MathJax `ex`, matching MathJax's default 16px em with a half-em ex. */
const exSize = 8;
/**
 * iOS places an inline view's bottom on the line's descender, about a quarter em below the baseline of
 * the 16pt body text. Measured on the iOS simulator only; Android gets no correction.
 */
const inlineViewDrop = Platform.OS === 'ios' ? 4 : 0;
const packages = [BaseConfiguration.name, AmsConfiguration.name];

const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);
let document: ReturnType<typeof mathjax.document> | undefined;

interface TypesetMath {
  xml: string;
  width: number;
  height: number;
  descent: number;
}

function exToPixels(svg: string, pattern: RegExp): number {
  return Number(pattern.exec(svg)?.[1] ?? 0) * exSize;
}

const cache = new Map<string, TypesetMath | undefined>();

function typeset(source: string, display: boolean): TypesetMath | undefined {
  const key = `${display ? 'D' : 'I'}${source}`;
  if (!cache.has(key)) cache.set(key, convert(source, display));
  return cache.get(key);
}

function convert(source: string, display: boolean): TypesetMath | undefined {
  try {
    document ??= mathjax.document('', {
      InputJax: new TeX({ packages }),
      OutputJax: new SVG({ fontCache: 'none' }),
    });
    const container = document.convert(source, { display });
    const svg = adaptor.innerHTML(container);
    if (svg.includes('data-mjx-error')) return undefined;
    return {
      xml: svg.replace(/ style="[^"]*"/, ''),
      width: exToPixels(svg, /width="([\d.]+)ex"/),
      height: exToPixels(svg, /height="([\d.]+)ex"/),
      descent: -exToPixels(svg, /vertical-align: (-?[\d.]+)ex/),
    };
  } catch {
    return undefined;
  }
}

function MathSvg({ math, color, label }: { math: TypesetMath; color: string; label: string }) {
  return (
    <SvgXml
      xml={math.xml}
      width={math.width}
      height={math.height}
      color={color}
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
    />
  );
}

function NativeMath({
  context,
  presentation,
}: {
  context: MarkdownMathContext;
  presentation: MarkdownPresentation;
}) {
  const display = context.mode === 'display';
  const math = typeset(context.source, display);
  if (!math) return null;
  const color = presentation.theme.foreground;
  if (!display) {
    // Line the formula's own baseline up with the text baseline.
    return (
      <View style={{ transform: [{ translateY: math.descent - inlineViewDrop }] }}>
        <MathSvg math={math} color={color} label={context.source} />
      </View>
    );
  }
  return (
    <View className={presentation.className}>
      <ScrollView horizontal contentContainerStyle={styles.display}>
        <MathSvg math={math} color={color} label={context.source} />
      </ScrollView>
    </View>
  );
}

/**
 * `renderMath` hook for gallery Markdown on native: typesets TeX with MathJax's SVG output and
 * draws it with react-native-svg. TeX that MathJax rejects falls back to the package's source text.
 */
export const renderTypesetMath: NonNullable<MarkdownProps['renderMath']> = (
  context,
  presentation
) =>
  typeset(context.source, context.mode === 'display') ? (
    <NativeMath context={context} presentation={presentation} />
  ) : undefined;

const styles = StyleSheet.create({
  display: { flexGrow: 1, justifyContent: 'center' },
});
