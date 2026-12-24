import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import test from 'node:test';

import { CalendarDate, CalendarDateTime, DateFormatter, Time } from '@internationalized/date';
import {
  colorFieldText,
  readColorField,
} from '../build/native/components/color-field/color-field-state.js';
import { visibleAvatars } from '../build/native/components/avatar-group/avatar-group-state.js';
import {
  canStep,
  formatNumber,
  normalizeNumber,
  parseNumber,
  stepNumber,
} from '../build/native/components/number-field/number-field-state.js';
import {
  isRowSelected,
  nextSort,
  selectAllState,
  toggleRow,
} from '../build/native/components/table/table-state.js';
import {
  clampDate,
  createContiguousRangeValidator,
  isOutOfRange,
  monthWeeks,
  orderRange,
  rangePosition,
  replaceDay,
  yearsBetween,
} from '../build/native/components/shared/calendar-state.js';
import { choiceKeys, choiceLabels } from '../build/native/components/shared/choice-selection.js';
import {
  channelLabel,
  channelSpace,
  channelValue,
  formatColor,
  isLightColor,
  isSameColor,
  parseColor,
  snapChannel,
  tryParseColor,
  withChannel,
} from '../build/native/components/shared/color.js';
import * as segments from '../build/native/components/shared/date-segments.js';
import { containsText } from '../build/native/components/shared/filter-options.js';
import {
  panelDirection,
  shouldDismissPanel,
} from '../build/native/components/shared/panel-drag.js';
import { placePanel } from '../build/native/components/shared/panel-position.js';
import { resolveProgress } from '../build/native/components/shared/progress-state.js';
import {
  segmentAt,
  segmentBorders,
  segmentCorners,
} from '../build/native/components/shared/segment.js';
import { toggleSelection } from '../build/native/components/shared/selection-state.js';

const gallery = new URL('../example/gallery/expanded/', import.meta.url);

const expandedComponents = [
  'AlertDialog',
  'Autocomplete',
  'AvatarGroup',
  'Badge',
  'BottomSheet',
  'Breadcrumbs',
  'ButtonGroup',
  'Calendar',
  'CheckboxGroup',
  'ColorArea',
  'ColorField',
  'ColorPicker',
  'ColorSlider',
  'ColorSwatch',
  'ColorSwatchPicker',
  'ComboBox',
  'ControlField',
  'DateField',
  'DatePicker',
  'DateRangePicker',
  'Disclosure',
  'DisclosureGroup',
  'Drawer',
  'Dropdown',
  'EmptyState',
  'ErrorMessage',
  'Fieldset',
  'Form',
  'Header',
  'Kbd',
  'ListBox',
  'ListGroup',
  'Meter',
  'Modal',
  'NumberField',
  'Pagination',
  'ProgressBar',
  'ProgressCircle',
  'RangeCalendar',
  'Sheet',
  'SwitchGroup',
  'Table',
  'TimeField',
  'ToggleButton',
  'ToggleButtonGroup',
  'Toolbar',
  'Tooltip',
];

test('every expanded component is exported from the root and its own subpath', async () => {
  const names = expandedComponents;
  assert.equal(names.length, 47);
  const entries = {
    web: await readFile(new URL('../src/index.web.ts', import.meta.url), 'utf8'),
    native: await readFile(new URL('../src/index.native.ts', import.meta.url), 'utf8'),
  };
  for (const name of names) {
    const slug = name.replace(/(?<=[a-z])[A-Z]/g, '-$&').toLowerCase();
    const subpath = await import(`@nh-kng/react-native-heroui/${slug}`);
    assert.ok(subpath[name], `${name} is a subpath export`);
    assert.equal(subpath[name].Root, subpath[name], `${name} is its own Root`);
    for (const [platform, source] of Object.entries(entries)) {
      assert.ok(
        source.includes(`'./components/${slug}/index.${platform}.js'`),
        `${name} is a ${platform} root export`
      );
    }
  }
});

test('expanded gallery snippets repeat the code that their previews run', async () => {
  const snippets = await readFile(new URL('code.ts', gallery), 'utf8');
  const unescaped = snippets.replace(/\\([`$\\])/g, '$1');
  for (const file of await readdir(gallery)) {
    if (!file.endsWith('.tsx') || file === 'index.tsx') continue;
    const source = await readFile(new URL(file, gallery), 'utf8');
    for (const [component] of source.matchAll(/^export function [\s\S]*?^\}/gm)) {
      assert.ok(unescaped.includes(component), `${file} matches its snippet`);
    }
  }
});

test('selection follows the mode and can refuse to become empty', () => {
  assert.deepEqual([...toggleSelection(new Set(['a']), 'b', 'single')], ['b']);
  assert.deepEqual([...toggleSelection(new Set(['a']), 'b', 'multiple')], ['a', 'b']);
  assert.deepEqual([...toggleSelection(new Set(['a']), 'a', 'multiple')], []);
  assert.deepEqual([...toggleSelection(new Set(['a']), 'a', 'single', true)], ['a']);
  assert.deepEqual([...toggleSelection(new Set(), 'a', 'none')], []);
});

test('table selection understands all rows, and sorting reverses only the same column', () => {
  const rows = ['a', 'b', 'c'];
  assert.ok(isRowSelected('all', 'a'));
  assert.deepEqual([...toggleRow('all', 'b', 'multiple', rows)], ['a', 'c']);
  assert.deepEqual([...toggleRow(new Set(['a']), 'b', 'single', rows)], ['b']);
  assert.deepEqual(selectAllState(new Set(['a']), rows), {
    isSelected: false,
    isIndeterminate: true,
  });
  assert.deepEqual(selectAllState('all', rows), { isSelected: true, isIndeterminate: false });
  assert.deepEqual(selectAllState('all', []), { isSelected: false, isIndeterminate: false });
  const ascending = nextSort(undefined, 'name');
  assert.equal(ascending.direction, 'ascending');
  assert.equal(nextSort(ascending, 'name').direction, 'descending');
  assert.equal(nextSort(nextSort(ascending, 'name'), 'role').direction, 'ascending');
});

test('choices map between values, keys, and labels', () => {
  const items = [
    { value: 'a', label: 'Apple' },
    { value: 'b', label: 'Banana' },
  ];
  assert.deepEqual([...choiceKeys(undefined)], []);
  assert.deepEqual([...choiceKeys('a')], ['a']);
  assert.deepEqual(choiceLabels(items, choiceKeys(['b', 'other'])), ['Banana', 'other']);
  assert.ok(containsText('Crème brûlée', 'BRULEE'));
  assert.ok(!containsText('Cat', 'dog'));
});

test('avatars past the limit are counted', () => {
  assert.deepEqual(visibleAvatars(['a', 'b', 'c'], 2), { visible: ['a', 'b'], remaining: 1 });
  assert.deepEqual(visibleAvatars(['a'], undefined), { visible: ['a'], remaining: 0 });
});

test('progress clamps its value and formats it', () => {
  const half = resolveProgress({ value: 15, minValue: 10, maxValue: 20 });
  assert.equal(half.percentage, 50);
  assert.equal(resolveProgress({ value: 500 }).value, 100);
  assert.equal(resolveProgress({ value: 5, minValue: 5, maxValue: 5 }).percentage, 0);
  assert.equal(resolveProgress({ isIndeterminate: true, value: 20 }).valueText, undefined);
  assert.equal(resolveProgress({ value: 1, valueLabel: 'One' }).valueText, 'One');
});

test('number fields step, snap, format, and read localized numbers', () => {
  assert.equal(stepNumber(0.1, 1, { step: 0.1 }), 0.2);
  assert.equal(stepNumber(0.2, 1, { step: 0.1 }), 0.3);
  assert.equal(stepNumber(0.1, 1, { step: 0.2 }), 0.2);
  assert.equal(stepNumber(0.1, -1, { step: 0.2 }), -0.2);
  assert.equal(stepNumber(2.5, 1, {}), 3);
  assert.equal(normalizeNumber(11, { minValue: 0, maxValue: 10, step: 3 }), 9);
  assert.equal(stepNumber(NaN, 1, { minValue: 4 }), 4);
  assert.equal(canStep(10, 1, { maxValue: 10 }), false);
  assert.equal(formatNumber(NaN, {}), '');
  assert.equal(parseNumber('1.234,5', { locale: 'de-DE' }), 1234.5);
  assert.equal(parseNumber('25%', { locale: 'en-US', formatOptions: { style: 'percent' } }), 0.25);
  assert.ok(Number.isNaN(parseNumber('abc', { locale: 'en-US' })));
});

test('joined controls keep only their outer corners and borders', () => {
  assert.deepEqual(segmentCorners(segmentAt(0, 1, 'horizontal')), {});
  assert.deepEqual(segmentCorners(segmentAt(0, 2, 'horizontal')), {
    borderBottomEndRadius: 0,
    borderTopEndRadius: 0,
  });
  assert.deepEqual(segmentBorders(segmentAt(1, 2, 'vertical')), { borderTopWidth: 0 });
});

test('panels dismiss toward their own edge, mirrored in right-to-left layouts', () => {
  assert.deepEqual(panelDirection('bottom', true), { isVertical: true, sign: 1 });
  assert.deepEqual(panelDirection('right', false), { isVertical: false, sign: 1 });
  assert.deepEqual(panelDirection('right', true), { isVertical: false, sign: -1 });
  assert.ok(shouldDismissPanel(40, 0, 100));
  assert.ok(shouldDismissPanel(5, 900, 100));
  assert.ok(!shouldDismissPanel(5, 0, 100));
  assert.ok(!shouldDismissPanel(-5, 900, 100));
});

test('anchored panels flip above the field when the keyboard covers the space below', () => {
  const container = { pageX: 0, pageY: 0, width: 400, height: 800 };
  const anchor = { pageX: 20, pageY: 400, width: 300, height: 40 };
  const below = placePanel(anchor, container, 800);
  assert.equal(below.top, 448);
  assert.equal(below.bottom, undefined);
  const above = placePanel(anchor, container, 500);
  assert.equal(above.bottom, 408);
  assert.equal(above.maxHeight, 380);
  const covered = placePanel(anchor, container, 300);
  assert.equal(covered.bottom, 508);
  assert.equal(covered.maxHeight, 280);
  const insets = { top: 60, bottom: 34 };
  assert.equal(placePanel(anchor, container, 500, insets).maxHeight, 320);
  assert.equal(placePanel(anchor, container, 800, insets).maxHeight, 306);
});

test('a month is shown as whole weeks from the requested first day', () => {
  const weeks = monthWeeks(new CalendarDate(2026, 2, 10), 'en-US');
  assert.equal(weeks.length, 4);
  assert.equal(weeks[0][0].toString(), '2026-02-01');
  const monday = monthWeeks(new CalendarDate(2026, 2, 10), 'en-US', 'mon');
  assert.equal(monday[0][0].toString(), '2026-01-26');
  assert.ok(monday.every((week) => week.length === 7));
});

test('date limits include their own day and keep a time untouched', () => {
  const min = new CalendarDate(2026, 1, 10);
  const max = new CalendarDate(2026, 1, 20);
  assert.ok(!isOutOfRange(new CalendarDateTime(2026, 1, 20, 23), min, max));
  assert.ok(isOutOfRange(new CalendarDate(2026, 1, 21), min, max));
  assert.equal(clampDate(new CalendarDate(2025, 1, 1), min, max).toString(), '2026-01-10');
  const moved = replaceDay(new CalendarDateTime(2026, 1, 1, 9, 30), new CalendarDate(2026, 3, 4));
  assert.equal(moved.toString(), '2026-03-04T09:30:00');
  assert.deepEqual(yearsBetween(min, new CalendarDate(2028, 1, 1)), [2026, 2027, 2028]);
});

test('ranges are ordered, stop at unavailable days, and round off at row ends', () => {
  const early = new CalendarDate(2026, 1, 5);
  const late = new CalendarDate(2026, 1, 9);
  assert.deepEqual(orderRange(late, early), { start: early, end: late });
  const accepts = createContiguousRangeValidator(early, (date) => date.day === 3 || date.day === 8);
  assert.ok(accepts(new CalendarDate(2026, 1, 4)));
  assert.ok(accepts(new CalendarDate(2026, 1, 7)));
  assert.ok(!accepts(new CalendarDate(2026, 1, 3)));
  assert.ok(!accepts(new CalendarDate(2026, 1, 9)));
  const middle = rangePosition(new CalendarDate(2026, 1, 7), 6, { start: early, end: late });
  assert.deepEqual(middle, {
    isSelected: true,
    isStart: false,
    isEnd: false,
    isBandStart: false,
    isBandEnd: true,
  });
  assert.equal(rangePosition(early, 0, null).isSelected, false);
});

test('date segments follow the locale and wait for impossible dates', () => {
  const order = (locale) =>
    segments
      .segmentLayout(new DateFormatter(locale, segments.segmentOptions('date', 'day')))
      .filter(({ type }) => type !== 'literal')
      .map(({ type }) => type);
  assert.deepEqual(order('en-US'), ['month', 'day', 'year']);
  assert.deepEqual(order('en-GB'), ['day', 'month', 'year']);

  const draft = { year: 2026, month: 2, day: 30 };
  const corrected = segments.valueFromDraft(draft, 'date', 'day', null);
  assert.equal(corrected.toString(), '2026-02-28');
  assert.equal(segments.matchesDraft(corrected, draft), false);
  assert.ok(segments.isDraftEmpty({}, ['year', 'month']));
  assert.ok(!segments.isDraftComplete({ year: 2026 }, ['year', 'month']));
});

test('twelve-hour times survive a round trip through their segments', () => {
  for (const hour of [0, 1, 11, 12, 13, 23]) {
    const time = new Time(hour, 5);
    const draft = segments.draftFromValue(time, true);
    assert.equal(segments.valueFromDraft(draft, 'time', 'minute', null).compare(time), 0);
  }
});

test('typed digits finish a segment only when no other digit fits', () => {
  assert.deepEqual(segments.readDigits('month', '1', true), { value: 1, isFinished: false });
  assert.deepEqual(segments.readDigits('month', '4', true), { value: 4, isFinished: true });
  assert.deepEqual(segments.readDigits('month', '13', true), { value: 3, isFinished: true });
  assert.deepEqual(segments.readDigits('day', '0', true), { value: undefined, isFinished: false });
  assert.deepEqual(segments.readDigits('minute', '', true), {
    value: undefined,
    isFinished: false,
  });
  assert.equal(segments.stepSegment(12, 'month', 1, true, {}), 1);
  assert.equal(segments.stepSegment(0, 'minute', -1, true, {}), 59);
  assert.equal(segments.stepSegment(undefined, 'year', 1, true, { year: 2026 }), 2026);
  const picked = segments.withTimeFor(new CalendarDate(2026, 1, 2), 'minute');
  assert.equal(picked.toString(), '2026-01-02T00:00:00');
});

test('colors convert between formats without drifting', () => {
  for (const hex of ['#0485F7', '#F43F5E', '#000000', '#FFFFFF', '#84CC16']) {
    for (const format of ['hex', 'rgb', 'hsl', 'hsb']) {
      assert.equal(formatColor(formatColor(hex, format)), hex, `${hex} through ${format}`);
    }
  }
  assert.equal(formatColor('#f00', 'hsl'), 'hsl(0, 100%, 50%)');
  assert.equal(formatColor('rgba(0, 0, 255, 0.5)', 'hexa'), '#0000FF80');
  assert.equal(formatColor('hsl(120 100% 50% / 50%)', 'rgba'), 'rgba(0, 255, 0, 0.5)');
  for (const text of ['', 'red', '#12', 'rgb(1, 2)', 'hsl(a, b, c)']) {
    assert.equal(tryParseColor(text), null, text);
  }
  assert.throws(() => parseColor('red'), /Invalid color/);
  assert.ok(isSameColor(parseColor('#FF0000'), parseColor('rgb(255, 0, 0)')));
  assert.ok(isLightColor(parseColor('#FFFF00')));
  assert.ok(!isLightColor(parseColor('#0000FF')));
});

test('changing a channel keeps the hue of colors that no longer show one', () => {
  const blue = parseColor('hsb(220, 80%, 90%)');
  const black = withChannel(blue, 'brightness', 0);
  assert.equal(formatColor(black), '#000000');
  assert.equal(formatColor(withChannel(black, 'brightness', 90), 'hsb'), 'hsb(220, 80%, 90%)');
  assert.equal(withChannel(withChannel(blue, 'red', 0), 'red', 999).alpha, 1);
  const pale = withChannel(blue, 'saturation', 40, 'hsl');
  assert.equal(Math.round(channelValue(pale, 'saturation', 'hsl')), 40);
  assert.equal(channelSpace('lightness', 'hsb'), 'hsl');
  assert.equal(channelSpace('saturation', 'rgb'), 'hsb');
  assert.equal(snapChannel('alpha', 0.333), 0.33);
  assert.equal(channelLabel(parseColor('#0000FF80'), 'alpha'), '50%');
});

test('color fields commit valid text, keep old colors, and report cleared text', () => {
  const blue = parseColor('#0485F7');
  assert.equal(colorFieldText(blue), '#0485F7');
  assert.equal(colorFieldText(null), '');
  assert.equal(formatColor(readColorField('f00', blue)), '#FF0000');
  assert.equal(readColorField('nope', blue), undefined);
  assert.equal(readColorField('  ', blue), null);
  assert.equal(channelValue(readColorField('45', blue, 'hue'), 'hue'), 45);
  assert.equal(readColorField('50%', blue, 'alpha').alpha, 0.5);
});
