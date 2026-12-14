import assert from 'node:assert/strict';
import test from 'node:test';

import {
  CalendarDate,
  CalendarDateTime,
  HebrewCalendar,
  JapaneseCalendar,
} from '@internationalized/date';

import { formatColor, parseColor } from '../build/native/components/shared/color.js';
import {
  createContiguousRangeValidator,
  rangeValueKey,
} from '../build/native/components/shared/calendar-state.js';
import { withTimeFor } from '../build/native/components/shared/date-segments.js';

test('adding a time preserves the selected calendar, era, and day', () => {
  const dates = [
    new CalendarDate(2026, 1, 2),
    new CalendarDate('BC', 2, 1, 2),
    new CalendarDate(new JapaneseCalendar(), 'reiwa', 8, 1, 2),
    new CalendarDate(new HebrewCalendar(), 5786, 4, 13),
  ];
  for (const date of dates) {
    const timed = withTimeFor(date, 'minute');
    assert.equal(timed.calendar.identifier, date.calendar.identifier);
    assert.equal(timed.era, date.era);
    assert.equal(timed.year, date.year);
    assert.equal(timed.month, date.month);
    assert.equal(timed.day, date.day);
    assert.equal(timed.toString(), `${date.toString()}T00:00:00`);
    assert.equal(withTimeFor(date, 'day'), date);
    assert.equal(withTimeFor(date, undefined), date);
  }
  const timed = new CalendarDateTime(2026, 1, 2, 9, 30);
  assert.equal(withTimeFor(timed, 'second'), timed);
});

test('every hex alpha byte survives parsing and color-control format conversion', () => {
  for (let byte = 0; byte <= 255; byte += 1) {
    const hex = `#0485F7${byte.toString(16).padStart(2, '0').toUpperCase()}`;
    const color = parseColor(hex);
    assert.equal(color.alpha, byte / 255);
    assert.equal(formatColor(color, 'hexa'), hex);
    for (const format of ['rgba', 'hsla', 'hsba']) {
      assert.equal(formatColor(formatColor(color, format), 'hexa'), hex, `${hex} via ${format}`);
    }
  }
});

test('contiguous ranges reject distant unavailable days and cache previously visited days', () => {
  const anchor = new CalendarDate(2026, 1, 1);
  const blockedAfter = anchor.add({ days: 900 });
  const blockedBefore = anchor.subtract({ days: 900 });
  const visits = new Map();
  const accepts = createContiguousRangeValidator(anchor, (date) => {
    const key = date.toString();
    visits.set(key, (visits.get(key) ?? 0) + 1);
    return date.compare(blockedAfter) === 0 || date.compare(blockedBefore) === 0;
  });
  assert.ok(accepts(anchor));
  assert.equal(visits.size, 0);
  for (const direction of [-1, 1]) {
    assert.ok(accepts(anchor.add({ days: direction * 800 })));
    assert.ok(!accepts(anchor.add({ days: direction * 1000 })));
    assert.ok(accepts(anchor.add({ days: direction * 899 })));
    assert.ok(!accepts(anchor.add({ days: direction * 900 })));
  }
  assert.equal(visits.size, 1800);
  assert.ok([...visits.values()].every((count) => count === 1));
});

test('range draft keys survive equivalent controlled values and distinguish resets and calendars', () => {
  const range = { start: new CalendarDate(2026, 1, 2), end: new CalendarDate(2026, 1, 3) };
  const equivalent = { start: range.start.copy(), end: range.end.copy() };
  assert.equal(rangeValueKey(equivalent), rangeValueKey(range));
  assert.notEqual(rangeValueKey(null), rangeValueKey(range));
  assert.notEqual(rangeValueKey({ ...range, end: range.end.add({ days: 1 }) }), rangeValueKey(range));
  const japanese = new CalendarDate(new JapaneseCalendar(), 'reiwa', 8, 1, 2);
  assert.equal(japanese.toString(), range.start.toString());
  assert.notEqual(rangeValueKey({ ...range, start: japanese }), rangeValueKey(range));
});
