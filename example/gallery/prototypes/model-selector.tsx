import {
  Button,
  Dropdown,
  Icon,
  Popover,
  PressableFeedback,
  Slider,
  ToggleButton,
  Typography,
} from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

import { BoltIcon } from './audio';

export const effortLevels = ['Low', 'Medium', 'High', 'Max'] as const;
const models = [
  'Studio 3 Pro',
  'Studio 3',
  'Studio 3 Light',
  'Studio 2 Pro',
  'Studio 2',
  'Studio 2 Light',
];

export interface ModelSettings {
  model: string;
  /** Index into `effortLevels`. */
  effort: number;
  isFast: boolean;
}

export const defaultModelSettings: ModelSettings = { model: 'Studio 3', effort: 1, isFast: false };

/** Opens on the effort slider; the model name opens the model menu on top of the popover. */
export function ModelSelector({
  value,
  onChange,
}: {
  value: ModelSettings;
  onChange: (value: ModelSettings) => void;
}) {
  const effort = effortLevels[value.effort];
  const label = `Model ${value.model}, effort ${effort}`;

  return (
    <Popover>
      <Popover.Trigger>
        <Button
          size="sm"
          variant="tertiary"
          className="rounded-full"
          webProps={{ 'aria-label': label }}
          nativeProps={{ accessibilityLabel: label }}>
          <Button.Label>{value.model}</Button.Label>
          <Button.Label className="font-normal text-muted">{effort}</Button.Label>
        </Button>
      </Popover.Trigger>
      <Popover.Content
        className="w-72"
        webProps={{ placement: 'top end' }}
        nativeProps={{ presentation: 'popover', placement: 'top', align: 'end', width: 288 }}>
        <View className="gap-3">
          <View className="flex-row items-start justify-between">
            <ToggleButton
              isIconOnly
              size="sm"
              variant="ghost"
              accessibilityLabel="Fast mode"
              isSelected={value.isFast}
              onSelectedChange={(isFast) => onChange({ ...value, isFast })}>
              <BoltIcon />
            </ToggleButton>
            <Dropdown>
              <Dropdown.Trigger>
                <PressableFeedback
                  className="items-center rounded-lg px-3 py-1"
                  webProps={{ 'aria-label': `${label}. Change model` }}
                  nativeProps={{
                    accessibilityRole: 'button',
                    accessibilityLabel: `${label}. Change model`,
                  }}>
                  <PressableFeedback.Highlight />
                  <Typography.Paragraph weight="medium">{effort}</Typography.Paragraph>
                  <View className="flex-row items-center gap-1">
                    <Typography.Paragraph type="body-xs" color="muted">
                      {value.model}
                    </Typography.Paragraph>
                    <Icon name="chevron-down" size={10} className="text-muted" />
                  </View>
                </PressableFeedback>
              </Dropdown.Trigger>
              <Dropdown.Content placement="top" align="center" accessibilityLabel="Select model">
                <Dropdown.Group
                  selectionMode="single"
                  disallowEmptySelection
                  selectedKeys={new Set([value.model])}
                  onSelectionChange={(keys) => {
                    const [model] = keys;
                    if (model) onChange({ ...value, model });
                  }}>
                  <Dropdown.GroupLabel>Select model</Dropdown.GroupLabel>
                  {models.map((model) => (
                    <Dropdown.Item key={model} id={model} textValue={model}>
                      <Dropdown.ItemTitle>{model}</Dropdown.ItemTitle>
                      <Dropdown.ItemIndicator />
                    </Dropdown.Item>
                  ))}
                </Dropdown.Group>
              </Dropdown.Content>
            </Dropdown>
            <View className="w-9" />
          </View>
          <Slider
            value={value.effort}
            onChange={(next) =>
              onChange({ ...value, effort: Array.isArray(next) ? next[0] : next })
            }
            minValue={0}
            maxValue={effortLevels.length - 1}
            step={1}
            webProps={{ 'aria-label': 'Effort' }}
            nativeProps={{ accessibilityLabel: 'Effort' }}>
            <Slider.Track>
              <Slider.Fill />
              <View
                aria-hidden
                pointerEvents="none"
                className="absolute inset-0 flex-row items-center justify-between px-3 web:-mx-0.5 web:px-0">
                {effortLevels.map((level) => (
                  <View key={level} className="size-1 rounded-full bg-muted" />
                ))}
              </View>
              <Slider.Thumb />
            </Slider.Track>
          </Slider>
        </View>
      </Popover.Content>
    </Popover>
  );
}
