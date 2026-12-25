import { DateFormatter, getLocalTimeZone, now } from '@internationalized/date';
import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import {
  draftFromValue,
  isDraftComplete,
  isDraftEmpty,
  matchesDraft,
  readDigits,
  SEGMENT_PLACEHOLDERS,
  segmentLayout,
  segmentOptions,
  segmentText,
  stepSegment,
  valueFromDraft,
  type FieldValue,
  type Granularity,
  type SegmentDraft,
  type SegmentType,
} from './date-segments.js';
import { fieldClasses } from './field-classes.js';
import type { FieldVariant } from './field-variant.js';
import { wrapNativeText } from './native-parts.js';
import type { ViewOptions } from './platform-options.js';
import { useControllableValue } from './use-controllable-value.js';
import { useNativeLocale } from './use-native-locale.js';
import { useThemeColor } from '../../primitives/native/helpers/external/hooks/use-theme-color.js';
import { cn } from '../../primitives/native/helpers/external/utils/cn.js';
import { HeroTextInput } from '../../primitives/native/helpers/internal/components/hero-text-input.js';
import { HeroText } from '../../primitives/native/helpers/internal/components/hero-text.js';
import { FormFieldProvider } from '../../primitives/native/helpers/internal/contexts/index.js';
import type {
  TextInputRef as RNTextInputRef,
  ViewRef as RNViewRef,
} from '../../primitives/native/helpers/internal/types/index.js';

interface FieldStyle {
  variant: FieldVariant;
  isDisabled: boolean;
  isInvalid: boolean;
}
export const SegmentStyleContext = createContext<FieldStyle | null>(null);

export interface SegmentInputState {
  kind: 'date' | 'time';
  value: FieldValue | null;
  onValueChange: (value: FieldValue | null) => void;
  granularity?: Granularity;
  hourCycle?: 12 | 24;
  shouldForceLeadingZeros?: boolean;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isReadOnly?: boolean;
  accessibilityLabel?: string;
}
const SegmentContext = createContext<SegmentInputState | null>(null);

interface SegmentProviderProps extends Omit<SegmentInputState, 'value'> {
  children?: ReactNode;
  className?: string;
  value?: FieldValue | null;
  defaultValue?: FieldValue | null;
  minValue?: FieldValue;
  maxValue?: FieldValue;
  isRequired?: boolean;
  fullWidth?: boolean;
  variant?: FieldVariant;
  nativeProps?: ViewOptions<'accessibilityLabel' | 'aria-label'>;
  forwardedRef: React.Ref<RNViewRef>;
}

/** Compares two values of the same kind; values of different kinds cannot be ordered. */
function compareValues(a: FieldValue, b: FieldValue) {
  if ('year' in a && 'year' in b) return a.compare(b);
  if ('year' in a || 'year' in b) {
    const [left, right] = [a, b].map((value) =>
      'hour' in value ? value.hour * 3600 + value.minute * 60 + value.second : 0
    );
    return left! - right!;
  }
  return a.compare(b);
}

export function isFieldOutOfRange(
  value: FieldValue | null,
  minValue?: FieldValue,
  maxValue?: FieldValue
) {
  if (!value) return false;
  return (
    (minValue !== undefined && compareValues(value, minValue) < 0) ||
    (maxValue !== undefined && compareValues(value, maxValue) > 0)
  );
}

export function SegmentProvider({
  children,
  className,
  kind,
  value: valueProp,
  defaultValue = null,
  onValueChange,
  minValue,
  maxValue,
  granularity,
  hourCycle,
  shouldForceLeadingZeros,
  isDisabled = false,
  isInvalid: isInvalidProp = false,
  isRequired = false,
  isReadOnly,
  fullWidth = false,
  variant = 'primary',
  accessibilityLabel,
  nativeProps,
  forwardedRef,
}: SegmentProviderProps) {
  const [value, setValue] = useControllableValue<FieldValue | null>(
    valueProp,
    defaultValue,
    onValueChange
  );
  const isInvalid = isInvalidProp || isFieldOutOfRange(value, minValue, maxValue);
  return (
    <FormFieldProvider value={{ isDisabled, isInvalid, isRequired, hasFieldPadding: false }}>
      <SegmentStyleContext value={{ variant, isDisabled, isInvalid }}>
        <SegmentContext
          value={{
            kind,
            value,
            onValueChange: setValue,
            granularity,
            hourCycle,
            shouldForceLeadingZeros,
            isDisabled,
            isInvalid,
            isReadOnly,
            accessibilityLabel,
          }}>
          <View
            {...nativeProps}
            ref={forwardedRef}
            className={cn('gap-1', fullWidth && 'w-full', className)}>
            {children}
          </View>
        </SegmentContext>
      </SegmentStyleContext>
    </FormFieldProvider>
  );
}

interface PartProps {
  children?: ReactNode;
  className?: string;
  nativeProps?: ViewOptions;
  forwardedRef: React.Ref<RNViewRef>;
}

export function SegmentGroup({ children, className, nativeProps, forwardedRef }: PartProps) {
  const style = useContext(SegmentStyleContext);
  if (!style) throw new Error('A date or time group must be used within its field');
  return (
    <View {...nativeProps} ref={forwardedRef} className={cn(fieldClasses(style), className)}>
      {children}
    </View>
  );
}

export function SegmentPrefix({ children, className, nativeProps, forwardedRef }: PartProps) {
  return (
    <View
      {...nativeProps}
      ref={forwardedRef}
      className={cn('ms-3 shrink-0 flex-row items-center', className)}>
      {wrapNativeText(children, 'text-base text-field-placeholder')}
    </View>
  );
}

export function SegmentSuffix({ children, className, nativeProps, forwardedRef }: PartProps) {
  return (
    <View
      {...nativeProps}
      ref={forwardedRef}
      className={cn('me-3 shrink-0 flex-row items-center', className)}>
      {wrapNativeText(children, 'text-base text-field-placeholder')}
    </View>
  );
}

export function SegmentInput(props: Omit<PartProps, 'children'>) {
  const state = useContext(SegmentContext);
  if (!state) throw new Error('A date or time input must be used within its field');
  return <SegmentEditor {...props} {...state} />;
}

const valueKey = (value: FieldValue | null) => value?.toString() ?? '';

/** One editable box per unit, in the order and with the separators of the device locale. */
export function SegmentEditor({
  className,
  nativeProps,
  forwardedRef,
  kind,
  value,
  onValueChange,
  granularity: granularityProp,
  hourCycle,
  shouldForceLeadingZeros = false,
  isDisabled = false,
  isInvalid = false,
  isReadOnly = false,
  accessibilityLabel,
}: Omit<PartProps, 'children'> & SegmentInputState) {
  const locale = useNativeLocale();
  const granularity =
    granularityProp ?? (kind === 'time' || (value && 'hour' in value) ? 'minute' : 'day');
  const layout = useMemo(
    () => segmentLayout(new DateFormatter(locale, segmentOptions(kind, granularity, hourCycle))),
    [granularity, hourCycle, kind, locale]
  );
  const types = layout.flatMap(({ type }) => (type === 'literal' ? [] : [type]));
  const isTwelveHour = types.includes('dayPeriod');

  // Partly typed text belongs to the value it was typed over. A new value replaces it.
  const [typed, setTyped] = useState<{ key: string; draft: SegmentDraft } | null>(null);
  const key = valueKey(value);
  const draft = typed?.key === key ? typed.draft : draftFromValue(value, isTwelveHour);
  const [focused, setFocused] = useState<SegmentType | null>(null);
  const inputs = useRef(new Map<SegmentType, RNTextInputRef>());

  const commit = (next: SegmentDraft, isFinal = false) => {
    if (isDraftEmpty(next, types)) {
      setTyped(null);
      if (value !== null) onValueChange(null);
      return;
    }
    if (isDraftComplete(next, types)) {
      const result = valueFromDraft(next, kind, granularity, value);
      // February 30 and similar dates are corrected only once the field is left.
      if (isFinal || matchesDraft(result, next)) {
        setTyped(null);
        if (valueKey(result) !== key) onValueChange(result);
        return;
      }
    }
    setTyped({ key, draft: next });
  };
  const change = (type: SegmentType, next: number | undefined) =>
    commit({ ...draft, [type]: next });
  const step = (type: SegmentType, direction: 1 | -1) => {
    const today = draftFromValue(now(getLocalTimeZone()), isTwelveHour);
    change(type, stepSegment(draft[type], type, direction, isTwelveHour, today));
  };
  const focusNext = (type: SegmentType, direction: 1 | -1) => {
    const target = types[types.indexOf(type) + direction];
    if (target && target !== 'dayPeriod') inputs.current.get(target)?.focus();
    else if (direction === 1) inputs.current.get(type)?.blur();
  };

  return (
    <View
      {...nativeProps}
      ref={forwardedRef}
      accessibilityLabel={accessibilityLabel}
      className={cn('flex-1 flex-row items-center gap-px px-3', className)}
      // Date and time order comes from the formatter, which is left to right for digits.
      style={[{ direction: 'ltr' }, nativeProps?.style]}>
      {layout.map(({ type, text }, index) =>
        type === 'literal' ? (
          <HeroText key={index} className="text-base text-muted">
            {text}
          </HeroText>
        ) : (
          <Segment
            key={type}
            type={type}
            label={[accessibilityLabel, SEGMENT_NAMES[type]].filter(Boolean).join(', ')}
            value={draft[type]}
            isFocused={focused === type}
            isEditable={!isDisabled && !isReadOnly}
            isInvalid={isInvalid}
            isTwelveHour={isTwelveHour}
            hasLeadingZeros={shouldForceLeadingZeros}
            attach={(node) => {
              if (node) inputs.current.set(type, node);
              else inputs.current.delete(type);
            }}
            onFocus={() => setFocused(type)}
            onBlur={() => {
              setFocused((current) => (current === type ? null : current));
              if (typed) commit(draft, true);
            }}
            onChange={(next) => change(type, next)}
            onFinish={() => focusNext(type, 1)}
            onBack={() => focusNext(type, -1)}
            onStep={(direction) => step(type, direction)}
          />
        )
      )}
    </View>
  );
}

const SEGMENT_NAMES: Record<SegmentType, string> = {
  year: 'year',
  month: 'month',
  day: 'day',
  hour: 'hour',
  minute: 'minute',
  second: 'second',
  dayPeriod: 'AM/PM',
};

interface SegmentProps {
  type: SegmentType;
  label: string;
  value: number | undefined;
  isFocused: boolean;
  isEditable: boolean;
  isInvalid: boolean;
  isTwelveHour: boolean;
  hasLeadingZeros: boolean;
  attach: (node: RNTextInputRef | null) => void;
  onFocus: () => void;
  onBlur: () => void;
  onChange: (value: number | undefined) => void;
  onFinish: () => void;
  onBack: () => void;
  onStep: (direction: 1 | -1) => void;
}

function Segment({
  type,
  label,
  value,
  isFocused,
  isEditable,
  isInvalid,
  isTwelveHour,
  hasLeadingZeros,
  attach,
  onFocus,
  onBlur,
  onChange,
  onFinish,
  onBack,
  onStep,
}: SegmentProps) {
  const placeholderColor = useThemeColor('field-placeholder');
  // Digits typed since focus. The first one replaces the old value, as on web.
  const [typing, setTyping] = useState<string | null>(null);
  const shown = value === undefined ? '' : segmentText(type, value, hasLeadingZeros);
  const accessibility = {
    accessibilityLabel: label,
    accessibilityValue: { text: shown || 'Empty' },
    accessibilityState: { disabled: !isEditable },
    accessibilityActions: [{ name: 'increment' }, { name: 'decrement' }],
    onAccessibilityAction: ({ nativeEvent }: { nativeEvent: { actionName: string } }) => {
      if (isEditable) onStep(nativeEvent.actionName === 'increment' ? 1 : -1);
    },
  };
  const color = isInvalid
    ? isFocused
      ? 'text-danger-soft-foreground'
      : 'text-danger'
    : isFocused
      ? 'text-accent-soft-foreground'
      : 'text-field-foreground';
  const highlight = isFocused && (isInvalid ? 'bg-danger-soft' : 'bg-accent-soft');

  if (type === 'dayPeriod') {
    return (
      <Pressable
        {...accessibility}
        accessibilityRole="adjustable"
        accessibilityValue={{ text: value === undefined ? 'Empty' : value === 0 ? 'AM' : 'PM' }}
        disabled={!isEditable}
        hitSlop={8}
        onPress={() => onStep(1)}
        className="rounded-md px-0.5 active:bg-accent-soft">
        <HeroText
          className={cn('text-base', value === undefined ? 'text-field-placeholder' : color)}>
          {value === 1 ? 'PM' : 'AM'}
        </HeroText>
      </Pressable>
    );
  }
  return (
    // Android restores its default input padding when an input's background changes, which hides the
    // text, so the wrapper carries the highlight.
    <View collapsable={false} className={cn('rounded-md px-0.5', highlight || 'bg-transparent')}>
      <HeroTextInput
        {...accessibility}
        ref={attach}
        accessibilityRole="adjustable"
        editable={isEditable}
        keyboardType="number-pad"
        // Android selects again when the box first resizes, so the second digit would replace the first.
        selectTextOnFocus={!isFocused}
        caretHidden
        placeholder={SEGMENT_PLACEHOLDERS[type]}
        placeholderTextColor={placeholderColor}
        value={typing ?? shown}
        onFocus={() => {
          setTyping(null);
          onFocus();
        }}
        onBlur={() => {
          setTyping(null);
          onBlur();
        }}
        onKeyPress={({ nativeEvent }) => {
          if (nativeEvent.key === 'Backspace' && (typing ?? shown) === '') onBack();
        }}
        onChangeText={(text) => {
          // Text added beside the old value, when the platform did not select it, replaces it too.
          const isAppended =
            typing === null && text.length > shown.length && text.startsWith(shown);
          const digits = isAppended ? text.slice(shown.length) : text;
          const result = readDigits(type, digits, isTwelveHour);
          setTyping(digits);
          onChange(result.value);
          if (result.isFinished) onFinish();
        }}
        className={cn('p-0 text-center text-base tabular-nums', color)}
      />
    </View>
  );
}
