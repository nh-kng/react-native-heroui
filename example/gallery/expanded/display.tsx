import { EmptyState, Header, ListGroup, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function EmptyStateUsage() {
  return (
    <EmptyState>
      <Typography.Paragraph color="muted">No messages yet.</Typography.Paragraph>
    </EmptyState>
  );
}
export function HeaderUsage() {
  return <Header>Recent searches</Header>;
}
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
      <Typography.Paragraph color="muted">{`Opened: ${opened}`}</Typography.Paragraph>
    </>
  );
}
