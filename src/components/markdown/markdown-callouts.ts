import type { CalloutMetadata, CalloutType } from './callout.types.js';

const calloutTypes: Record<string, CalloutType | undefined> = {
  NOTE: 'note',
  TIP: 'tip',
  IMPORTANT: 'important',
  WARNING: 'warning',
  CAUTION: 'caution',
};

export interface CalloutTransformation {
  callout: CalloutMetadata;
}

export function maskCalloutMarkers(
  source: string,
  offsets: readonly number[],
  paragraphs: ReadonlySet<number>
): string {
  const characters = source.split('');
  for (const start of offsets) {
    for (let index = start; index < characters.length && characters[index] !== '\n'; index++) {
      if (characters[index] !== '\r') characters[index] = paragraphs.has(start) ? 'x' : ' ';
    }
  }
  return characters.join('');
}

export function transformCalloutParagraph(
  source: string,
  firstInlineIsText: boolean
): CalloutTransformation | undefined {
  if (!firstInlineIsText) return undefined;
  const newline = source.indexOf('\n');
  const line = (newline === -1 ? source : source.slice(0, newline)).replace(/\r$/, '');
  const match = /^\[!([A-Z][A-Z0-9_-]*)\](?:[ \t]+(.+))?$/.exec(line);
  if (!match) return undefined;
  const [, marker, customTitle] = match;
  const type = calloutTypes[marker] ?? 'default';
  const title = customTitle ?? (type === 'default' ? markerLabel(marker) : undefined);
  return { callout: { type, ...(title === undefined ? {} : { title }) } };
}

/** Labels an unrecognized marker such as `MY_NOTE` as "My note". */
function markerLabel(marker: string) {
  const words = marker.toLowerCase().replace(/[_-]+/g, ' ').trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}
