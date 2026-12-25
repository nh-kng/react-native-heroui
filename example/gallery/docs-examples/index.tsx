import { Description, Typography } from '@nh-kng/react-native-heroui';
import type { ComponentType, ReactElement } from 'react';
import { View } from 'react-native';

import { DocsHeading } from '../docs-page';
import type { ExpandedName } from '../expanded/pages';
import type { ComponentName } from '../navigation';
import { PreviewSection } from '../preview-section';
import {
  ButtonDemo,
  CheckboxDemo,
  CloseButtonDemo,
  RadioGroupDemo,
  SliderDemo,
  SwitchDemo,
} from './actions';
import { alertDialogDemos } from './alert-dialog';
import { modalDemos } from './modal';
import { drawerDemos } from './drawer';
import { sheetDemos } from './sheet';
import { tooltipDemos } from './tooltip';
import { checkboxGroupDemos } from './checkbox-group';
import { errorMessageDemos } from './error-message';
import { fieldsetDemos } from './fieldset';
import { formDemos } from './form';
import { numberFieldDemos } from './number-field';
import { calendarDemos } from './calendar';
import { rangeCalendarDemos } from './range-calendar';
import { dateFieldDemos } from './date-field';
import { timeFieldDemos } from './time-field';
import { datePickerDemos } from './date-picker';
import { dateRangePickerDemos } from './date-range-picker';
import { colorAreaDemos } from './color-area';
import { colorFieldDemos } from './color-field';
import { colorPickerDemos } from './color-picker';
import { colorSliderDemos } from './color-slider';
import { colorSwatchDemos } from './color-swatch';
import { colorSwatchPickerDemos } from './color-swatch-picker';
import { linkDemos } from './link';
import { listBoxDemos } from './list-box';
import { tableDemos } from './table';
import { dropdownDemos } from './dropdown';
import { comboBoxDemos } from './combo-box';
import { autocompleteDemos } from './autocomplete';
import { breadcrumbsDemos } from './breadcrumbs';
import { disclosureDemos } from './disclosure';
import { disclosureGroupDemos } from './disclosure-group';
import { paginationDemos } from './pagination';
import { buttonGroupDemos } from './button-group';
import { toggleButtonDemos } from './toggle-button';
import { toggleButtonGroupDemos } from './toggle-button-group';
import { toolbarDemos } from './toolbar';
import { meterDemos } from './meter';
import { progressBarDemos } from './progress-bar';
import { progressCircleDemos } from './progress-circle';
import { avatarGroupDemos } from './avatar-group';
import { badgeDemos } from './badge';
import { kbdDemos } from './kbd';
import { docsExamples, type DocsComponentName } from './catalog';
import { exampleCode } from './code';
import {
  AccordionDemo,
  PopoverDemo,
  ScrollShadowDemo,
  SelectDemo,
  TabsDemo,
  TagGroupDemo,
  ToastDemo,
} from './collections';
import {
  AlertDemo,
  AvatarDemo,
  CardDemo,
  ChipDemo,
  SeparatorDemo,
  SkeletonDemo,
  SpinnerDemo,
  SurfaceDemo,
  TypographyDemo,
} from './content';
import { InputGroupDemo, OTPDemo, SearchDemo, TextDemo } from './fields';
import { limitations } from './limitations';
import { exampleNotes } from './notes';
import {
  AnatomyReference,
  ApiReferenceSection,
  GlobalStylingReference,
  StylingReferenceSection,
} from './reference/sections';
import { byId, type DemoProps } from './shared';

const renderers = {
  Accordion: AccordionDemo,
  Alert: AlertDemo,
  AlertDialog: byId(alertDialogDemos),
  Autocomplete: byId(autocompleteDemos),
  Avatar: AvatarDemo,
  AvatarGroup: byId(avatarGroupDemos),
  Badge: byId(badgeDemos),
  Breadcrumbs: byId(breadcrumbsDemos),
  Button: ButtonDemo,
  ButtonGroup: byId(buttonGroupDemos),
  Calendar: byId(calendarDemos),
  Card: CardDemo,
  Checkbox: CheckboxDemo,
  CheckboxGroup: byId(checkboxGroupDemos),
  Chip: ChipDemo,
  CloseButton: CloseButtonDemo,
  ColorArea: byId(colorAreaDemos),
  ColorField: byId(colorFieldDemos),
  ColorPicker: byId(colorPickerDemos),
  ColorSlider: byId(colorSliderDemos),
  ColorSwatch: byId(colorSwatchDemos),
  ColorSwatchPicker: byId(colorSwatchPickerDemos),
  ComboBox: byId(comboBoxDemos),
  DateField: byId(dateFieldDemos),
  DatePicker: byId(datePickerDemos),
  DateRangePicker: byId(dateRangePickerDemos),
  Description: TextDemo,
  Disclosure: byId(disclosureDemos),
  DisclosureGroup: byId(disclosureGroupDemos),
  Drawer: byId(drawerDemos),
  Dropdown: byId(dropdownDemos),
  ErrorMessage: byId(errorMessageDemos),
  FieldError: TextDemo,
  Fieldset: byId(fieldsetDemos),
  Form: byId(formDemos),
  Input: TextDemo,
  InputGroup: InputGroupDemo,
  InputOTP: OTPDemo,
  Kbd: byId(kbdDemos),
  Label: TextDemo,
  Link: byId(linkDemos),
  ListBox: byId(listBoxDemos),
  Meter: byId(meterDemos),
  Modal: byId(modalDemos),
  NumberField: byId(numberFieldDemos),
  Pagination: byId(paginationDemos),
  Popover: PopoverDemo,
  ProgressBar: byId(progressBarDemos),
  ProgressCircle: byId(progressCircleDemos),
  RadioGroup: RadioGroupDemo,
  RangeCalendar: byId(rangeCalendarDemos),
  ScrollShadow: ScrollShadowDemo,
  SearchField: SearchDemo,
  Select: SelectDemo,
  Separator: SeparatorDemo,
  Sheet: byId(sheetDemos),
  Skeleton: SkeletonDemo,
  Slider: SliderDemo,
  Spinner: SpinnerDemo,
  Surface: SurfaceDemo,
  Switch: SwitchDemo,
  Table: byId(tableDemos),
  Tabs: TabsDemo,
  TagGroup: TagGroupDemo,
  TextArea: TextDemo,
  TextField: TextDemo,
  TimeField: byId(timeFieldDemos),
  Toast: ToastDemo,
  ToggleButton: byId(toggleButtonDemos),
  ToggleButtonGroup: byId(toggleButtonGroupDemos),
  Toolbar: byId(toolbarDemos),
  Tooltip: byId(tooltipDemos),
  Typography: TypographyDemo,
} satisfies Record<DocsComponentName, ComponentType<DemoProps>>;

const customizationTitles = new Set(['Tailwind CSS', 'Global CSS', 'Custom Image Component']);
const fieldComponents = new Set<string>([
  'Description',
  'FieldError',
  'Input',
  'InputGroup',
  'InputOTP',
  'Label',
  'SearchField',
  'Select',
  'TextArea',
  'TextField',
]);

/** Demos made of intrinsic-width controls are centered on the stage, as on the HeroUI site. */
const centeredComponents = new Set<string>([
  'AlertDialog',
  'Autocomplete',
  'Avatar',
  'AvatarGroup',
  'Badge',
  'Breadcrumbs',
  'Button',
  'ButtonGroup',
  'Calendar',
  'Card',
  'Chip',
  'CloseButton',
  'ColorArea',
  'ColorField',
  'ColorPicker',
  'ColorSlider',
  'ColorSwatch',
  'ColorSwatchPicker',
  'ComboBox',
  'DateField',
  'DatePicker',
  'DateRangePicker',
  'Disclosure',
  'DisclosureGroup',
  'Drawer',
  'Dropdown',
  'Kbd',
  'Link',
  'ListBox',
  'Meter',
  'Modal',
  'NumberField',
  'Pagination',
  'Popover',
  'ProgressBar',
  'ProgressCircle',
  'RangeCalendar',
  'Sheet',
  'Spinner',
  'TimeField',
  'Toast',
  'ToggleButton',
  'ToggleButtonGroup',
  'Toolbar',
  'Tooltip',
]);

export type DocsExamplesName = Exclude<
  ComponentName,
  'PressableFeedback' | 'Icon' | 'Markdown' | 'LinkButton' | 'LoadingText' | 'SegmentedControl' | ExpandedName
>;

function getDocsExampleGroups(name: DocsExamplesName) {
  const page = docsExamples[name];
  const Demo = renderers[name];
  const available = page.examples.filter((example) => !limitations[example.id]);
  const unavailable = page.examples.filter((example) => limitations[example.id]);
  const usage = available.filter((example, index) => index === 0 && example.title === 'Usage');
  const customization = available.filter((example) => customizationTitles.has(example.title));
  const examples = available.filter(
    (example) => !usage.includes(example) && !customization.includes(example)
  );
  const renderPreview = (example: (typeof available)[number], level: 2 | 3) => (
    <PreviewSection
      key={example.id}
      title={example.title}
      level={level}
      code={exampleCode[example.id]}>
      <View
        className={
          fieldComponents.has(name) && !example.id.includes('full-width')
            ? 'w-full max-w-72 self-center gap-4'
            : centeredComponents.has(name)
              ? 'w-full items-center gap-4'
              : 'w-full gap-4'
        }>
        <Demo id={example.id} />
      </View>
      {exampleNotes[example.id] && <Description>{exampleNotes[example.id]}</Description>}
    </PreviewSection>
  );
  const usageRows = usage.length
    ? usage.map((example) => renderPreview(example, 2))
    : [<DocsHeading key="usage" level={2}>Usage</DocsHeading>];
  const exampleRows = examples.length ? [
    <DocsHeading key="examples" level={2}>Examples</DocsHeading>,
    ...examples.map((example) => renderPreview(example, 3)),
  ] : [];
  const customizationRows = [
    <DocsHeading key="customization" level={2}>Customization</DocsHeading>,
    ...(!customization.some((example) => example.title === 'Tailwind CSS')
      ? [<DocsHeading key="tailwind" level={3}>Tailwind CSS</DocsHeading>]
      : []),
    <Description key="customization-description">Apply Tailwind utilities through className on the public root or child part. Use typed webProps and nativeProps for platform-specific options.</Description>,
    ...customization.map((example) => renderPreview(example, 3)),
    <GlobalStylingReference key="global-styling" name={name} />,
  ];

  return {
    usage: [...usageRows, <AnatomyReference key="anatomy" name={name} />],
    examples: exampleRows,
    customization: customizationRows,
    references: [
      <StylingReferenceSection key="styling-reference" name={name} />,
      <ApiReferenceSection key="api-reference" name={name} />,
      <View key="upstream-differences" className="gap-4">
        <DocsHeading level={2}>Upstream API differences</DocsHeading>
        <Description>
          This page uses the adapter’s public names, props, and nesting shown above. Upstream React and Native APIs can differ; platform options belong in webProps or nativeProps.
        </Description>
        {!unavailable.length && <Description>No upstream previews on this page are currently excluded for a public API limitation. Platform adaptations are noted under the individual previews.</Description>}
        {unavailable.map((example) => (
          <View key={example.id} className="gap-1 rounded-2xl bg-background-secondary p-4">
            <Typography.Paragraph weight="medium">{example.title}</Typography.Paragraph>
            <Description>{limitations[example.id]}</Description>
          </View>
        ))}
      </View>,
    ],
  };
}

export function docsExampleSections(name: DocsExamplesName): ReactElement[] {
  const groups = getDocsExampleGroups(name);
  return [...groups.usage, ...groups.examples, ...groups.customization, ...groups.references];
}

export function DocsExamples({ name }: { name: DocsExamplesName }) {
  const groups = getDocsExampleGroups(name);
  return (
    <>
      <View className="gap-6">{groups.usage}</View>
      {groups.examples.length > 0 && <View className="gap-8">{groups.examples}</View>}
      <View className="gap-8">{groups.customization}</View>
      {groups.references}
    </>
  );
}
