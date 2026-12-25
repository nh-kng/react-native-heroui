/** Source for previews in avatar-group.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const avatarGroupCode: Partial<Record<string, string>> = {
  'avatar-group-basic': `import { Avatar, AvatarGroup } from '@nh-kng/react-native-heroui';

const users = [
  {
    id: 1,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg',
    name: 'John Doe',
  },
  {
    id: 2,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg',
    name: 'Kate Wilson',
  },
  {
    id: 3,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg',
    name: 'Emily Chen',
  },
  {
    id: 4,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg',
    name: 'Michael Brown',
  },
  {
    id: 5,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg',
    name: 'Olivia Davis',
  },
];

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('');

function userAvatars(count = users.length) {
  return users.slice(0, count).map((user) => (
    <Avatar key={user.id}>
      <Avatar.Image alt={user.name} src={user.image} />
      <Avatar.Fallback>{initials(user.name)}</Avatar.Fallback>
    </Avatar>
  ));
}

export function AvatarGroupBasic() {
  return <AvatarGroup>{userAvatars(4)}</AvatarGroup>;
}`,
  'avatar-group-max': `import { Avatar, AvatarGroup } from '@nh-kng/react-native-heroui';

const users = [
  {
    id: 1,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg',
    name: 'John Doe',
  },
  {
    id: 2,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg',
    name: 'Kate Wilson',
  },
  {
    id: 3,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg',
    name: 'Emily Chen',
  },
  {
    id: 4,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg',
    name: 'Michael Brown',
  },
  {
    id: 5,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg',
    name: 'Olivia Davis',
  },
];

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('');

function userAvatars(count = users.length) {
  return users.slice(0, count).map((user) => (
    <Avatar key={user.id}>
      <Avatar.Image alt={user.name} src={user.image} />
      <Avatar.Fallback>{initials(user.name)}</Avatar.Fallback>
    </Avatar>
  ));
}

export function AvatarGroupMax() {
  return <AvatarGroup max={3}>{userAvatars()}</AvatarGroup>;
}`,
  'avatar-group-count': `import { Avatar, AvatarGroup } from '@nh-kng/react-native-heroui';

const users = [
  {
    id: 1,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg',
    name: 'John Doe',
  },
  {
    id: 2,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg',
    name: 'Kate Wilson',
  },
  {
    id: 3,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg',
    name: 'Emily Chen',
  },
  {
    id: 4,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg',
    name: 'Michael Brown',
  },
  {
    id: 5,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg',
    name: 'Olivia Davis',
  },
];

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('');

function userAvatars(count = users.length) {
  return users.slice(0, count).map((user) => (
    <Avatar key={user.id}>
      <Avatar.Image alt={user.name} src={user.image} />
      <Avatar.Fallback>{initials(user.name)}</Avatar.Fallback>
    </Avatar>
  ));
}

export function AvatarGroupCount() {
  const total = 12;
  return (
    <AvatarGroup size="sm">
      {userAvatars(3)}
      <AvatarGroup.Count>{\`+\${total - 3}\`}</AvatarGroup.Count>
    </AvatarGroup>
  );
}`,
  'avatar-group-sizes': `import { Avatar, AvatarGroup } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const users = [
  {
    id: 1,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg',
    name: 'John Doe',
  },
  {
    id: 2,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg',
    name: 'Kate Wilson',
  },
  {
    id: 3,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg',
    name: 'Emily Chen',
  },
  {
    id: 4,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg',
    name: 'Michael Brown',
  },
  {
    id: 5,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg',
    name: 'Olivia Davis',
  },
];

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('');

function userAvatars(count = users.length) {
  return users.slice(0, count).map((user) => (
    <Avatar key={user.id}>
      <Avatar.Image alt={user.name} src={user.image} />
      <Avatar.Fallback>{initials(user.name)}</Avatar.Fallback>
    </Avatar>
  ));
}

export function AvatarGroupSizes() {
  return (
    <View className="items-center gap-6">
      {(
        [
          ['Small', 'sm'],
          ['Medium (default)', 'md'],
          ['Large', 'lg'],
        ] as const
      ).map(([label, size]) => (
        <View key={size} className="items-center gap-2">
          <Text className="text-sm text-muted">{label}</Text>
          <AvatarGroup size={size}>{userAvatars(4)}</AvatarGroup>
        </View>
      ))}
    </View>
  );
}`,
  'avatar-group-grid': `import { Avatar, AvatarGroup } from '@nh-kng/react-native-heroui';

const users = [
  {
    id: 1,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg',
    name: 'John Doe',
  },
  {
    id: 2,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg',
    name: 'Kate Wilson',
  },
  {
    id: 3,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg',
    name: 'Emily Chen',
  },
  {
    id: 4,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg',
    name: 'Michael Brown',
  },
  {
    id: 5,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg',
    name: 'Olivia Davis',
  },
];

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('');

function userAvatars(count = users.length) {
  return users.slice(0, count).map((user) => (
    <Avatar key={user.id}>
      <Avatar.Image alt={user.name} src={user.image} />
      <Avatar.Fallback>{initials(user.name)}</Avatar.Fallback>
    </Avatar>
  ));
}

export function AvatarGroupGrid() {
  return (
    <AvatarGroup isGrid max={5}>
      {userAvatars()}
    </AvatarGroup>
  );
}`,
  'avatar-group-overlap': `import { Avatar, AvatarGroup } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const users = [
  {
    id: 1,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg',
    name: 'John Doe',
  },
  {
    id: 2,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg',
    name: 'Kate Wilson',
  },
  {
    id: 3,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg',
    name: 'Emily Chen',
  },
  {
    id: 4,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg',
    name: 'Michael Brown',
  },
  {
    id: 5,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg',
    name: 'Olivia Davis',
  },
];

function DemoGroup({ overlap }: { overlap: 'clip' | 'ring' }) {
  return (
    <AvatarGroup overlap={overlap} size="lg">
      <Avatar>
        <Avatar.Image alt="John" src={users[0]?.image} />
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Fallback>AB</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Image alt="Emily" src={users[2]?.image} />
        <Avatar.Fallback>EC</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Fallback>SM</Avatar.Fallback>
      </Avatar>
      <AvatarGroup.Count>+2</AvatarGroup.Count>
    </AvatarGroup>
  );
}

export function AvatarGroupOverlap() {
  return (
    <View className="items-start gap-6">
      {(['clip', 'ring'] as const).map((overlap) => (
        <View key={overlap} className="gap-2">
          <Text className="text-sm text-muted">{overlap}</Text>
          <View className="rounded-xl border border-danger/30 bg-danger/5 p-6">
            <DemoGroup overlap={overlap} />
          </View>
        </View>
      ))}
    </View>
  );
}`,
  'avatar-group-custom-styles': `import { Avatar, AvatarGroup, Icon } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const users = [
  {
    id: 1,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg',
    name: 'John Doe',
  },
  {
    id: 2,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg',
    name: 'Kate Wilson',
  },
  {
    id: 3,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg',
    name: 'Emily Chen',
  },
  {
    id: 4,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg',
    name: 'Michael Brown',
  },
  {
    id: 5,
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg',
    name: 'Olivia Davis',
  },
];

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('');

function userAvatars(count = users.length) {
  return users.slice(0, count).map((user) => (
    <Avatar key={user.id}>
      <Avatar.Image alt={user.name} src={user.image} />
      <Avatar.Fallback>{initials(user.name)}</Avatar.Fallback>
    </Avatar>
  ));
}

export function AvatarGroupCustomStyles() {
  return (
    <View className="flex-row items-center gap-2.5 self-start rounded-full border border-border/70 bg-surface/95 py-1 pr-3 pl-1 shadow-sm">
      <AvatarGroup
        className="[--avatar-group-overlap:0.7rem] [--avatar-group-seam:2px]"
        overlap="clip"
        size="sm"
        webProps={{ 'aria-label': 'Assignees', role: 'group' }}>
        {userAvatars(3)}
        <Avatar>
          <Avatar.Fallback>
            <Icon name="person" />
          </Avatar.Fallback>
        </Avatar>
        <AvatarGroup.Count>+3</AvatarGroup.Count>
      </AvatarGroup>
      <Text className="text-sm font-medium text-foreground">Assignees</Text>
    </View>
  );
}`,
};
