import { ControlField, Description, Label, Switch, SwitchGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function SwitchGroupUsage() {
  return (
    <SwitchGroup accessibilityLabel="Notifications">
      <Switch defaultSelected>
        <Label>Email</Label>
      </Switch>
      <Switch>
        <Label>Push</Label>
      </Switch>
    </SwitchGroup>
  );
}
export function ControlFieldUsage() {
  const [isSelected, setSelected] = useState(true);
  return (
    <ControlField control="switch" isSelected={isSelected} onSelectedChange={setSelected}>
      <Label>Weekly summary</Label>
      <Description>Sent every Monday morning.</Description>
      <ControlField.Indicator />
    </ControlField>
  );
}
