import { PressableFeedback, Typography, type ColorScheme } from '@nh-kng/react-native-heroui';
import { Platform, ScrollView, View } from 'react-native';

import type { ExpandedName } from './expanded/pages';
import { isSamePage, pageKey, pageTitle, sidebar, type PageId } from './sidebar';

const navigationItemHeight = Platform.OS === 'web' ? 'h-9 md:h-8' : 'h-11';

export const components = [
  'Accordion',
  'Alert',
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
  'Checkbox',
  'CheckboxGroup',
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
  'Description',
  'Disclosure',
  'DisclosureGroup',
  'Drawer',
  'Dropdown',
  'ErrorMessage',
  'FieldError',
  'Fieldset',
  'Form',
  'Input',
  'InputGroup',
  'InputOTP',
  'Kbd',
  'Label',
  'ListBox',
  'LoadingText',
  'Markdown',
  'Meter',
  'Modal',
  'NumberField',
  'Pagination',
  'Popover',
  'PressableFeedback',
  'ProgressBar',
  'ProgressCircle',
  'RadioGroup',
  'RangeCalendar',
  'ScrollShadow',
  'SearchField',
  'SegmentedControl',
  'Select',
  'Separator',
  'Sheet',
  'Skeleton',
  'Slider',
  'Spinner',
  'Surface',
  'Switch',
  'Table',
  'Tabs',
  'TagGroup',
  'TextArea',
  'TextField',
  'TimeField',
  'Toast',
  'ToggleButton',
  'ToggleButtonGroup',
  'Toolbar',
  'Tooltip',
  'Typography',
] as const;
export type ComponentName = (typeof components)[number] | ExpandedName;

export interface ThemeControlsProps {
  colorScheme: ColorScheme;
  onColorSchemeChange: (scheme: ColorScheme) => void;
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <View className="flex-row items-center gap-2">
      <Typography.Paragraph weight="semibold">HeroUI</Typography.Paragraph>
      {!compact && (
        <View className="rounded-full bg-background-secondary px-2 py-0.5">
          <Typography.Paragraph type="body-xs" color="muted">
            React Native adapter
          </Typography.Paragraph>
        </View>
      )}
    </View>
  );
}

interface NavigationProps {
  selected: PageId;
  onSelect: (page: PageId) => void;
}

export function Navigation({ selected, onSelect }: NavigationProps) {
  return (
    <ScrollView
      className="heroui-scrollbar"
      style={{ flex: 1, minHeight: 0 }}
      contentContainerStyle={{ paddingHorizontal: 12, paddingTop: 4, paddingBottom: 56 }}>
      {sidebar.map((section) => (
        <View key={section.title} className="gap-0.5 pb-4">
          <View className="h-9 justify-center px-2">
            <Typography.Paragraph type="body-sm" color="muted" weight="medium">
              {section.title}
            </Typography.Paragraph>
          </View>
          {section.groups.map((group) => (
            <View key={group.title} className="gap-0.5">
              <View className="px-2 pb-1 pt-4">
                <Typography.Paragraph type="body-sm" color="muted">
                  {group.title}
                </Typography.Paragraph>
              </View>
              {group.pages.map((page) => {
                const active = isSamePage(page, selected);
                return (
                  <PressableFeedback
                    key={pageKey(page)}
                    nativeProps={{ 'aria-selected': active }}
                    webProps={{ 'aria-current': active ? 'page' : undefined }}
                    onPress={() => onSelect(page)}
                    className={`w-full ${navigationItemHeight} justify-center rounded-lg px-2 ${
                      active ? 'bg-default' : ''
                    }`}>
                    <PressableFeedback.Highlight />
                    <Typography.Paragraph
                      type="body-sm"
                      weight={active ? 'medium' : 'normal'}>
                      {pageTitle(page)}
                    </Typography.Paragraph>
                  </PressableFeedback>
                );
              })}
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}
