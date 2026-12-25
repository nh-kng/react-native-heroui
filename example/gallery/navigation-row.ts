import { Platform } from 'react-native';

const height = Platform.OS === 'web' ? 'h-9 md:h-8' : 'h-11';

/** Row styling shared by the gallery sidebar and the sidebars inside prototypes. */
export const navigationRow = {
  root: (isActive: boolean) =>
    `w-full ${height} flex-row items-center gap-2 rounded-lg ${isActive ? 'bg-accent-soft' : ''}`,
  icon: (isActive: boolean) => (isActive ? 'text-accent-soft-foreground' : 'text-muted'),
  label: (isActive: boolean) => (isActive ? 'text-accent-soft-foreground' : 'text-foreground'),
};
