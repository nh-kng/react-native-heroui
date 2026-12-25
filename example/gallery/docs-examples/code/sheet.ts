/** Source for previews in sheet.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const sheetCode: Partial<Record<string, string>> = {
  'sheet-basic': `import { Button, Sheet, Typography } from '@nh-kng/react-native-heroui';

export function SheetBasic() {
  return (
    <Sheet>
      <Sheet.Trigger>
        <Button variant="secondary">Open Sheet</Button>
      </Sheet.Trigger>
      <Sheet.Content className="mx-auto max-h-[95vh] max-w-[420px]">
        <Sheet.Handle />
        <Sheet.CloseTrigger />
        <Sheet.Header>
          <Sheet.Title>Sheet Title</Sheet.Title>
        </Sheet.Header>
        <Sheet.Body>
          <Typography.Paragraph type="body-sm" color="muted">
            This is a bottom sheet built with smooth drag-to-dismiss animations. Try dragging the
            handle down to close, or use the close button.
          </Typography.Paragraph>
        </Sheet.Body>
        <Sheet.Footer>
          <Sheet.Close>
            <Button variant="secondary">Cancel</Button>
          </Sheet.Close>
          <Sheet.Close>
            <Button variant="secondary">Confirm</Button>
          </Sheet.Close>
        </Sheet.Footer>
      </Sheet.Content>
    </Sheet>
  );
}`,
  'sheet-placements': `import { Button, Sheet } from '@nh-kng/react-native-heroui';
import { Text, View } from 'react-native';

const sheetPlacements = ['bottom', 'top', 'left', 'right'] as const;

export function SheetPlacements() {
  return (
    <View className="flex-row flex-wrap gap-4">
      {sheetPlacements.map((p) => {
        const name = p.charAt(0).toUpperCase() + p.slice(1);
        return (
          <Sheet key={p} placement={p}>
            <Sheet.Trigger>
              <Button variant="secondary">{name}</Button>
            </Sheet.Trigger>
            <Sheet.Content
              variant="blur"
              className={p === 'left' || p === 'right' ? 'w-[400px] max-w-full' : undefined}>
              <Sheet.CloseTrigger />
              {p === 'bottom' && <Sheet.Handle />}
              <Sheet.Header>
                <Sheet.Title>{\`\${name} Sheet\`}</Sheet.Title>
              </Sheet.Header>
              <Sheet.Body>
                <Text className="text-sm text-muted">
                  This sheet slides in from the{' '}
                  <Text className="font-semibold text-foreground">{p}</Text>{' '}
                  edge of the screen with a smooth spring-like animation.
                </Text>
              </Sheet.Body>
              <Sheet.Footer>
                <Sheet.Close>
                  <Button variant="secondary">Cancel</Button>
                </Sheet.Close>
                <Sheet.Close>
                  <Button variant="secondary">Done</Button>
                </Sheet.Close>
              </Sheet.Footer>
              {p === 'top' && <Sheet.Handle />}
            </Sheet.Content>
          </Sheet>
        );
      })}
    </View>
  );
}`,
  'sheet-snap-points': `import { Button, Sheet, Typography } from '@nh-kng/react-native-heroui';

const snapPointValues = [148, 355];

export function SheetSnapPoints() {
  return (
    <Sheet snapPoints={snapPointValues}>
      <Sheet.Trigger>
        <Button variant="secondary">Snap Points</Button>
      </Sheet.Trigger>
      <Sheet.Content>
        <Sheet.Handle />
        <Sheet.Header>
          <Sheet.Title>Snap Points</Sheet.Title>
        </Sheet.Header>
        <Sheet.Body className="flex flex-col gap-4">
          <Typography.Paragraph type="body-sm" color="muted">
            This sheet opens at 148px and snaps again at 355px. Dragging past the last detent
            reveals the full sheet, and the backdrop fades in after that point.
          </Typography.Paragraph>
          {Array.from({ length: 6 }, (_, i) => (
            <Typography.Paragraph key={i} type="body-sm" color="muted">
              {i === 0
                ? 'Swipe up to reveal more content and fade the backdrop in.'
                : \`More content at this level (\${i + 1}).\`}
            </Typography.Paragraph>
          ))}
        </Sheet.Body>
      </Sheet.Content>
    </Sheet>
  );
}`,
  'sheet-snap-points-sequential': `import { Button, Sheet, Typography } from '@nh-kng/react-native-heroui';

const sequentialSnapPoints = [148, 355];

export function SheetSnapPointsSequential() {
  return (
    <Sheet snapPoints={sequentialSnapPoints}>
      <Sheet.Trigger>
        <Button variant="secondary">Sequential Snap Points</Button>
      </Sheet.Trigger>
      <Sheet.Content>
        <Sheet.Handle />
        <Sheet.Header>
          <Sheet.Title>Snap points</Sheet.Title>
        </Sheet.Header>
        <Sheet.Body>
          <Typography.Paragraph type="body-sm" color="muted">
            A swipe can move across several detents. Full height is the end of the gesture, so it is
            not listed as its own snap point.
          </Typography.Paragraph>
        </Sheet.Body>
      </Sheet.Content>
    </Sheet>
  );
}`,
  'sheet-snap-points-custom-fade': `import { Button, Sheet, Typography } from '@nh-kng/react-native-heroui';

const fadeSnapPoints = [150, 300, 450];

export function SheetSnapPointsCustomFade() {
  return (
    <Sheet snapPoints={fadeSnapPoints}>
      <Sheet.Trigger>
        <Button variant="secondary">Custom Fade Index</Button>
      </Sheet.Trigger>
      <Sheet.Content>
        <Sheet.Handle />
        <Sheet.Header>
          <Sheet.Title>Backdrop fade</Sheet.Title>
        </Sheet.Header>
        <Sheet.Body>
          <Typography.Paragraph type="body-sm" color="muted">
            The backdrop stays clear through the snap points and fades in only after the last
            detent, as the sheet opens to its full height.
          </Typography.Paragraph>
        </Sheet.Body>
      </Sheet.Content>
    </Sheet>
  );
}`,
  'sheet-backdrop-variants': `import { Button, Sheet, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const sheetBackdrops = ['opaque', 'blur', 'transparent'] as const;

export function SheetBackdropVariants() {
  return (
    <View className="flex-row flex-wrap gap-4">
      {sheetBackdrops.map((v) => {
        const name = v.charAt(0).toUpperCase() + v.slice(1);
        return (
          <Sheet key={v}>
            <Sheet.Trigger>
              <Button variant="secondary">{name}</Button>
            </Sheet.Trigger>
            <Sheet.Content variant={v} className="mx-auto max-h-[95vh] max-w-[420px]">
              <Sheet.Handle />
              <Sheet.CloseTrigger />
              <Sheet.Header>
                <Sheet.Title>{\`Backdrop: \${name}\`}</Sheet.Title>
              </Sheet.Header>
              <Sheet.Body>
                <Typography.Paragraph type="body-sm" color="muted">
                  This sheet uses the <Typography.Code>{v}</Typography.Code> backdrop variant.
                </Typography.Paragraph>
              </Sheet.Body>
              <Sheet.Footer>
                <Sheet.Close>
                  <Button className="w-full">Close</Button>
                </Sheet.Close>
              </Sheet.Footer>
            </Sheet.Content>
          </Sheet>
        );
      })}
    </View>
  );
}`,
  'sheet-non-dismissable': `import { Button, Sheet, Typography } from '@nh-kng/react-native-heroui';

export function SheetNonDismissable() {
  return (
    <Sheet isDismissable={false}>
      <Sheet.Trigger>
        <Button variant="secondary">Important Action</Button>
      </Sheet.Trigger>
      <Sheet.Content className="mx-auto max-w-[420px]">
        <Sheet.Header>
          <Sheet.Title>Confirm Action</Sheet.Title>
        </Sheet.Header>
        <Sheet.Body>
          <Typography.Paragraph type="body-sm" color="muted">
            This sheet cannot be dismissed by pressing outside or dragging. You must use one of the
            buttons below.
          </Typography.Paragraph>
        </Sheet.Body>
        <Sheet.Footer>
          <Sheet.Close>
            <Button variant="secondary">Cancel</Button>
          </Sheet.Close>
          <Sheet.Close>
            <Button variant="secondary">Confirm</Button>
          </Sheet.Close>
        </Sheet.Footer>
      </Sheet.Content>
    </Sheet>
  );
}`,
  'sheet-scrollable-content': `import { Button, Sheet, Typography } from '@nh-kng/react-native-heroui';

export function SheetScrollableContent() {
  return (
    <Sheet>
      <Sheet.Trigger>
        <Button variant="secondary">Terms & Conditions</Button>
      </Sheet.Trigger>
      <Sheet.Content className="mx-auto max-h-[95vh] max-w-[420px]">
        <Sheet.Handle />
        <Sheet.CloseTrigger />
        <Sheet.Header>
          <Sheet.Title>Terms & Conditions</Sheet.Title>
        </Sheet.Header>
        <Sheet.Body>
          {Array.from({ length: 20 }, (_, i) => (
            <Typography.Paragraph key={i} type="body-sm" color="muted" className="mb-3">
              {\`Paragraph \${i + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus, sed porttitor quam. Donec nec vestibulum libero.\`}
            </Typography.Paragraph>
          ))}
        </Sheet.Body>
        <Sheet.Footer>
          <Sheet.Close>
            <Button variant="secondary">Decline</Button>
          </Sheet.Close>
          <Sheet.Close>
            <Button variant="secondary">Accept</Button>
          </Sheet.Close>
        </Sheet.Footer>
      </Sheet.Content>
    </Sheet>
  );
}`,
  'sheet-with-form': `import { Button, Form, Input, Label, Sheet, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const sheetProfileFields = [
  { label: 'Name', placeholder: 'Enter your name', keyboardType: 'default' },
  { label: 'Email', placeholder: 'Enter your email', keyboardType: 'email-address' },
  { label: 'Bio', placeholder: 'Tell us about yourself', keyboardType: 'default' },
] as const;

export function SheetWithForm() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Sheet isOpen={isOpen} placement="right" onOpenChange={setIsOpen}>
      <Sheet.Trigger>
        <Button variant="secondary">Edit Profile</Button>
      </Sheet.Trigger>
      <Sheet.Content className="w-[400px] max-w-full">
        <Sheet.CloseTrigger />
        <Sheet.Header>
          <Sheet.Title>Edit Profile</Sheet.Title>
        </Sheet.Header>
        <Form accessibilityLabel="Profile" onSubmit={() => setIsOpen(false)} className="flex flex-1 flex-col">
          <Sheet.Body className="flex flex-col gap-4">
            {sheetProfileFields.map(({ label, placeholder, keyboardType }) => (
              <TextField key={label} className="w-full">
                <Label>{label}</Label>
                <Input variant="secondary" placeholder={placeholder} keyboardType={keyboardType} />
              </TextField>
            ))}
          </Sheet.Body>
          <Sheet.Footer>
            <Sheet.Close>
              <Button variant="secondary">Cancel</Button>
            </Sheet.Close>
            <Form.Submit>
              <Button>Save Changes</Button>
            </Form.Submit>
          </Sheet.Footer>
        </Form>
      </Sheet.Content>
    </Sheet>
  );
}`,
  'sheet-detached': `import { Button, Sheet, Typography } from '@nh-kng/react-native-heroui';
import { View } from 'react-native';

const detachedPlacements = ['bottom', 'top', 'left', 'right'] as const;

export function SheetDetached() {
  return (
    <View className="flex-row flex-wrap gap-4">
      {detachedPlacements.map((p) => (
        <Sheet key={p} isDetached placement={p}>
          <Sheet.Trigger>
            <Button variant="secondary">{p.charAt(0).toUpperCase() + p.slice(1)}</Button>
          </Sheet.Trigger>
          <Sheet.Content
            className={
              p === 'left' || p === 'right' ? 'h-full w-[310px]' : 'mx-auto max-w-[420px]'
            }>
            {p === 'bottom' && <Sheet.Handle />}
            <Sheet.Body className="flex flex-col gap-4 py-5">
              <Sheet.Title>{\`Detached \${p}\`}</Sheet.Title>
              <Typography.Paragraph type="body-sm" color="muted">
                The sheet floats away from the viewport edge with rounded corners on all sides.
              </Typography.Paragraph>
            </Sheet.Body>
            {p === 'top' && <Sheet.Handle />}
          </Sheet.Content>
        </Sheet>
      ))}
    </View>
  );
}`,
  'sheet-controlled': `import { Button, Sheet, Typography } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

export function SheetControlled() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <View className="items-center gap-3">
      <View className="flex-row gap-2">
        <Button size="sm" variant="secondary" onPress={() => setIsOpen(true)}>
          Open Sheet
        </Button>
        <Button size="sm" variant="secondary" onPress={() => setIsOpen(!isOpen)}>
          Toggle Sheet
        </Button>
      </View>
      <Text className="text-xs text-muted">
        Sheet is{' '}
        <Text className="font-medium text-foreground">{isOpen ? 'open' : 'closed'}</Text>
      </Text>
      <Sheet isOpen={isOpen} onOpenChange={setIsOpen}>
        <Sheet.Content className="mx-auto max-w-[420px]">
          <Sheet.Handle />
          <Sheet.CloseTrigger />
          <Sheet.Header>
            <Sheet.Title>Controlled Sheet</Sheet.Title>
          </Sheet.Header>
          <Sheet.Body>
            <Typography.Paragraph type="body-sm" color="muted">
              This sheet is controlled via <Typography.Code>isOpen</Typography.Code> and{' '}
              <Typography.Code>onOpenChange</Typography.Code> props. The parent manages the state
              externally.
            </Typography.Paragraph>
          </Sheet.Body>
          <Sheet.Footer>
            <Sheet.Close>
              <Button>Close</Button>
            </Sheet.Close>
          </Sheet.Footer>
        </Sheet.Content>
      </Sheet>
    </View>
  );
}`,
  'sheet-handle-only': `import { Button, Sheet, Typography } from '@nh-kng/react-native-heroui';

export function SheetHandleOnly() {
  return (
    <Sheet>
      <Sheet.Trigger>
        <Button variant="secondary">Handle Only</Button>
      </Sheet.Trigger>
      <Sheet.Content className="mx-auto max-w-[420px]">
        <Sheet.Handle />
        <Sheet.CloseTrigger />
        <Sheet.Header>
          <Sheet.Title>Swipe the sheet</Sheet.Title>
        </Sheet.Header>
        <Sheet.Body>
          <Typography.Paragraph type="body-sm" color="muted">
            The handle is a visual grip. Swipe anywhere on the sheet until it is fully expanded.
            After that, the body scrolls instead of moving the sheet.
          </Typography.Paragraph>
        </Sheet.Body>
        <Sheet.Footer>
          <Sheet.Close>
            <Button variant="secondary">Done</Button>
          </Sheet.Close>
        </Sheet.Footer>
      </Sheet.Content>
    </Sheet>
  );
}`,
  'sheet-professions-picker': `import {
  Button,
  EmptyState,
  Icon,
  Input,
  Label,
  ListBox,
  SearchField,
  Sheet,
  Typography,
} from '@nh-kng/react-native-heroui';
import { useMemo, useState } from 'react';
import { Text, View } from 'react-native';

const professions = [
  'Accountants and Auditors',
  'Actors',
  'Actuaries',
  'Administrative Services Managers',
  'Advertising and Promotions Managers',
  'Aerospace Engineers',
  'Air Traffic Controllers',
  'Animators',
  'Architects, Except Landscape and Naval',
  'Archivists',
  'Art Directors',
  'Athletic Trainers',
  'Audiologists',
  'Bakers',
  'Barbers',
  'Bartenders',
  'Biomedical Engineers',
  'Budget Analysts',
  'Bus Drivers',
  'Carpenters',
  'Chefs and Head Cooks',
  'Chemists',
  'Civil Engineers',
  'Commercial Pilots',
  'Computer Programmers',
  'Curators',
  'Data Scientists',
  'Database Administrators',
  'Dentists',
  'Economists',
  'Editors',
  'Electricians',
  'Event Planners',
  'Fashion Designers',
  'Financial Analysts',
  'Firefighters',
  'Flight Attendants',
  'Graphic Designers',
  'Historians',
  'Industrial Designers',
  'Interior Designers',
  'Journalists',
  'Landscape Architects',
  'Lawyers',
  'Librarians and Media Collections Specialists',
  'Machine Learning Engineers',
  'Marketing Managers',
  'Mathematicians',
  'Musicians and Singers',
  'Nurse Practitioners',
  'Pharmacists',
  'Photographers',
  'Physicists',
  'Plumbers',
  'Product Managers',
  'Psychologists',
  'Registered Nurses',
  'Software Developers',
  'Statisticians',
  'Technical Writers',
  'Translators',
  'UX Designers',
  'Veterinarians',
  'Web Developers',
  'Writers and Authors',
  'Zoologists and Wildlife Biologists',
];

const professionSnapPoints = [355];

export function SheetProfessionsPicker() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return q ? professions.filter((name) => name.toLowerCase().includes(q)) : professions;
  }, [search]);
  return (
    <View className="items-center gap-3">
      <Sheet
        isOpen={isOpen}
        snapPoints={professionSnapPoints}
        onOpenChange={(open) => {
          setIsOpen(open);
          if (!open) setSearch('');
        }}>
        <Sheet.Trigger>
          <Button variant="secondary">Choose Occupation</Button>
        </Sheet.Trigger>
        <Sheet.Content
          accessibilityLabel="Choose Occupation"
          className="mx-auto max-h-[95vh] max-w-[420px]">
          <Sheet.Handle />
          <View className="px-4 pb-2 pt-1">
            <SearchField
              value={search}
              onChangeText={setSearch}
              variant="secondary"
              webProps={{ 'aria-label': 'Search occupations' }}>
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder="Search" />
                <SearchField.ClearButton />
              </SearchField.Group>
            </SearchField>
          </View>
          <Sheet.Body className="p-0">
            {filtered.length === 0 ? (
              <EmptyState className="min-h-32 flex-1 items-center justify-center gap-2">
                <Icon name="magnifier" className="text-muted" />
                <Typography.Paragraph type="body-sm" color="muted">
                  No occupations found.
                </Typography.Paragraph>
              </EmptyState>
            ) : (
              <ListBox
                accessibilityLabel="Occupations"
                className="p-3"
                onAction={(key) => {
                  setSelected(key);
                  setIsOpen(false);
                }}>
                {filtered.map((name) => (
                  <ListBox.Item key={name} id={name} textValue={name}>
                    <Label>{name}</Label>
                  </ListBox.Item>
                ))}
              </ListBox>
            )}
          </Sheet.Body>
        </Sheet.Content>
      </Sheet>
      <Text className="text-sm text-muted">
        Selected:{' '}
        <Text className="font-medium text-foreground">{selected}</Text>
      </Text>
    </View>
  );
}`,
};
