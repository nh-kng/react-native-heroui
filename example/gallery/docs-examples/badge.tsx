import { Avatar, Badge, Icon, Separator } from '@nh-kng/react-native-heroui';
import { Fragment } from 'react';
import { View } from 'react-native';
import { Text } from '../text';

const GREEN_AVATAR_URL = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg';
const ORANGE_AVATAR_URL =
  'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg';
const BLUE_AVATAR_URL = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg';

function UserAvatar({
  src = GREEN_AVATAR_URL,
  fallback = 'JD',
  size,
}: {
  src?: string;
  fallback?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  return (
    <Avatar size={size}>
      <Avatar.Image alt={fallback} src={src} />
      <Avatar.Fallback>{fallback}</Avatar.Fallback>
    </Avatar>
  );
}

export function BadgeBasic() {
  return (
    <View className="flex-row items-center gap-6">
      <Badge.Anchor>
        <UserAvatar />
        <Badge color="danger" size="sm">
          5
        </Badge>
      </Badge.Anchor>
      <Badge.Anchor>
        <UserAvatar fallback="AB" src={ORANGE_AVATAR_URL} />
        <Badge color="accent" size="sm">
          New
        </Badge>
      </Badge.Anchor>
      <Badge.Anchor>
        <UserAvatar fallback="CD" src={BLUE_AVATAR_URL} />
        <Badge color="success" placement="bottom-right" size="sm" />
      </Badge.Anchor>
    </View>
  );
}

const variants = ['primary', 'secondary', 'soft'] as const;
const colors = ['accent', 'default', 'success', 'warning', 'danger'] as const;

export function BadgeVariants() {
  return (
    <View className="gap-8">
      {variants.map((variant, index) => (
        <Fragment key={variant}>
          <View className="gap-4">
            <Text className="text-sm font-semibold capitalize text-muted">{variant}</Text>
            <View className="flex-row items-center gap-6">
              {colors.map((color) => (
                <Badge.Anchor key={color}>
                  <UserAvatar />
                  <Badge color={color} size="sm" variant={variant}>
                    5
                  </Badge>
                </Badge.Anchor>
              ))}
            </View>
          </View>
          {index < variants.length - 1 && <Separator />}
        </Fragment>
      ))}
    </View>
  );
}

export function BadgeSizes() {
  return (
    <View className="flex-row items-center gap-6">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Badge.Anchor key={size}>
          <UserAvatar size={size} />
          <Badge color="danger" size={size}>
            5
          </Badge>
        </Badge.Anchor>
      ))}
    </View>
  );
}

export function BadgeColors() {
  return (
    <View className="flex-row items-center gap-6">
      {(['default', 'accent', 'success', 'warning', 'danger'] as const).map((color) => (
        <Badge.Anchor key={color}>
          <UserAvatar />
          <Badge color={color} size="sm" />
        </Badge.Anchor>
      ))}
    </View>
  );
}

export function BadgePlacements() {
  return (
    <View className="flex-row items-center gap-8">
      {(['top-right', 'top-left', 'bottom-right', 'bottom-left'] as const).map((placement) => (
        <View key={placement} className="items-center gap-2">
          <Badge.Anchor>
            <UserAvatar />
            <Badge color="accent" placement={placement} size="sm" />
          </Badge.Anchor>
          <Text className="text-xs text-muted">{placement}</Text>
        </View>
      ))}
    </View>
  );
}

export function BadgeDot() {
  return (
    <View className="flex-row items-center gap-6">
      {(['accent', 'success', 'warning', 'danger'] as const).map((color) => (
        <Badge.Anchor key={color}>
          <UserAvatar />
          <Badge color={color} placement="bottom-right" size="sm" />
        </Badge.Anchor>
      ))}
    </View>
  );
}

export function BadgeWithContent() {
  return (
    <View className="flex-row items-center gap-6">
      {['5', 'New', '99+'].map((content) => (
        <Badge.Anchor key={content}>
          <UserAvatar />
          <Badge color="danger" size="sm">
            {content}
          </Badge>
        </Badge.Anchor>
      ))}
      <Badge.Anchor>
        <UserAvatar />
        <Badge color="accent" size="sm">
          <Icon name="bell" size="xs" className="text-accent-foreground" />
        </Badge>
      </Badge.Anchor>
    </View>
  );
}

export function BadgeCustomStyles() {
  return (
    <Badge.Anchor>
      <UserAvatar fallback="KW" src={BLUE_AVATAR_URL} />
      <Badge className="min-w-5 font-semibold tabular-nums" color="accent" size="sm" variant="soft">
        5
      </Badge>
    </Badge.Anchor>
  );
}

export const badgeDemos = {
  'badge-basic': BadgeBasic,
  'badge-variants': BadgeVariants,
  'badge-sizes': BadgeSizes,
  'badge-colors': BadgeColors,
  'badge-placements': BadgePlacements,
  'badge-dot': BadgeDot,
  'badge-with-content': BadgeWithContent,
  'badge-custom-styles': BadgeCustomStyles,
};
