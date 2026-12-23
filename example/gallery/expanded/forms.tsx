import { ControlField, Description, Label, Switch, SwitchGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

export function SwitchGroupUsage() {
  return (
    <SwitchGroup accessibilityLabel="Notifications">
      <View className="flex-row items-center gap-3">
        <Switch
          defaultSelected
          webProps={{ 'aria-label': 'Email' }}
          nativeProps={{ accessibilityLabel: 'Email' }}>
          <Switch.Thumb />
        </Switch>
        <Label>Email</Label>
      </View>
      <View className="flex-row items-center gap-3">
        <Switch webProps={{ 'aria-label': 'Push' }} nativeProps={{ accessibilityLabel: 'Push' }}>
          <Switch.Thumb />
        </Switch>
        <Label>Push</Label>
      </View>
    </SwitchGroup>
  );
}
export function ControlFieldUsage() {
  const [isSelected, setSelected] = useState(true);
  return (
    <ControlField control="switch" isSelected={isSelected} onSelectedChange={setSelected}>
      <View className="shrink gap-0.5">
        <Label>Weekly summary</Label>
        <Description>Sent every Monday morning.</Description>
      </View>
      <ControlField.Indicator />
    </ControlField>
  );
}
