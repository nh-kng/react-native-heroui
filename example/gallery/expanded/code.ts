/** Source of each preview. Every snippet repeats its module's code, which a test checks. */
export const expandedCode: Record<string, string> = {
  EmptyStateUsage: `import { EmptyState, Typography } from '@nh-kng/react-native-heroui';

export function EmptyStateUsage() {
  return (
    <EmptyState>
      <Typography.Paragraph color="muted">No messages yet.</Typography.Paragraph>
    </EmptyState>
  );
}`,
  HeaderUsage: `import { Header } from '@nh-kng/react-native-heroui';

export function HeaderUsage() {
  return <Header>Recent searches</Header>;
}`,
  ListGroupUsage: `import { ListGroup, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const settings = [
  { id: 'Profile', description: 'Name, photo, and bio' },
  { id: 'Privacy', description: 'Who can see your posts' },
];

export function ListGroupUsage() {
  const [opened, setOpened] = useState('none');
  return (
    <>
      <ListGroup className="w-full">
        {settings.map(({ id, description }) => (
          <ListGroup.Item key={id} onPress={() => setOpened(id)}>
            <ListGroup.ItemContent>
              <ListGroup.ItemTitle>{id}</ListGroup.ItemTitle>
              <ListGroup.ItemDescription>{description}</ListGroup.ItemDescription>
            </ListGroup.ItemContent>
            <ListGroup.ItemSuffix />
          </ListGroup.Item>
        ))}
      </ListGroup>
      <Typography.Paragraph color="muted">{\`Opened: \${opened}\`}</Typography.Paragraph>
    </>
  );
}`,
  SwitchGroupUsage: `import { Label, Switch, SwitchGroup } from '@nh-kng/react-native-heroui';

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
}`,
  ControlFieldUsage: `import { ControlField, Description, Label } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function ControlFieldUsage() {
  const [isSelected, setSelected] = useState(true);
  return (
    <ControlField control="switch" isSelected={isSelected} onSelectedChange={setSelected}>
      <Label>Weekly summary</Label>
      <Description>Sent every Monday morning.</Description>
      <ControlField.Indicator />
    </ControlField>
  );
}`,
  BottomSheetUsage: `import { BottomSheet, Button, Description } from '@nh-kng/react-native-heroui';

export function BottomSheetUsage() {
  return (
    <BottomSheet>
      <BottomSheet.Trigger>
        <Button>Share</Button>
      </BottomSheet.Trigger>
      <BottomSheet.Content>
        <BottomSheet.Handle />
        <BottomSheet.Header>
          <BottomSheet.Title>Share this album</BottomSheet.Title>
          <BottomSheet.Description>Anyone with the link can view it.</BottomSheet.Description>
        </BottomSheet.Header>
        <BottomSheet.Footer>
          <BottomSheet.Close>
            <Button>Copy link</Button>
          </BottomSheet.Close>
        </BottomSheet.Footer>
      </BottomSheet.Content>
    </BottomSheet>
  );
}`,
};
