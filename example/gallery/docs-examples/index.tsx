import { Description, Typography } from '@nh-kng/react-native-heroui';
import type { ComponentType } from 'react';
import { View } from 'react-native';

import { DocsHeading } from '../docs-page';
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
import type { DemoProps } from './shared';

const renderers = {
  Accordion: AccordionDemo,
  Alert: AlertDemo,
  Avatar: AvatarDemo,
  Button: ButtonDemo,
  Card: CardDemo,
  Checkbox: CheckboxDemo,
  Chip: ChipDemo,
  CloseButton: CloseButtonDemo,
  Description: TextDemo,
  FieldError: TextDemo,
  Input: TextDemo,
  InputGroup: InputGroupDemo,
  InputOTP: OTPDemo,
  Label: TextDemo,
  Popover: PopoverDemo,
  RadioGroup: RadioGroupDemo,
  ScrollShadow: ScrollShadowDemo,
  SearchField: SearchDemo,
  Select: SelectDemo,
  Separator: SeparatorDemo,
  Skeleton: SkeletonDemo,
  Slider: SliderDemo,
  Spinner: SpinnerDemo,
  Surface: SurfaceDemo,
  Switch: SwitchDemo,
  Tabs: TabsDemo,
  TagGroup: TagGroupDemo,
  TextArea: TextDemo,
  TextField: TextDemo,
  Toast: ToastDemo,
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
  'Avatar',
  'Button',
  'Card',
  'Chip',
  'CloseButton',
  'Popover',
  'Spinner',
  'Toast',
]);

export type DocsExamplesName = Exclude<
  ComponentName,
  'PressableFeedback' | 'Markdown' | 'LoadingText' | 'SegmentedControl'
>;

export function docsPageSlug(name: DocsExamplesName) {
  return docsExamples[name].slug;
}

export function DocsExamples({ name }: { name: DocsExamplesName }) {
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
  return (
    <>
      {usage.map((example) => renderPreview(example, 2))}
      {examples.length > 0 && (
        <View className="gap-8">
          <DocsHeading level={2}>Examples</DocsHeading>
          {examples.map((example) => renderPreview(example, 3))}
        </View>
      )}
      {customization.length > 0 && (
        <View className="gap-8">
          <DocsHeading level={2}>Customization</DocsHeading>
          {customization.map((example) => renderPreview(example, 3))}
        </View>
      )}
      {unavailable.length > 0 && (
        <View className="gap-4">
          <DocsHeading level={2}>Upstream API differences</DocsHeading>
          <Description>
            These HeroUI React previews rely on APIs this adapter does not expose on both platforms.
          </Description>
          {unavailable.map((example) => (
            <View key={example.id} className="gap-1 rounded-2xl bg-background-secondary p-4">
              <Typography.Paragraph weight="medium">{example.title}</Typography.Paragraph>
              <Description>{limitations[example.id]}</Description>
            </View>
          ))}
        </View>
      )}
    </>
  );
}
