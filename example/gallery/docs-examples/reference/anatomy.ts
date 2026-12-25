import type { DocsComponentName } from '../catalog';

const pkg = `'@nh-kng/react-native-heroui'`;

/** Builds an anatomy snippet that imports the named public exports and renders the given tree. */
function anatomy(imports: string[], tree: string) {
  return `import { ${imports.join(', ')} } from ${pkg};\n\nexport default () => (\n${tree
    .trim()
    .split('\n')
    .map((line) => `  ${line}`)
    .join('\n')}\n);`;
}

const field = (name: string, body: string, extra: string[] = []) =>
  anatomy(
    [name, 'Label', 'Description', 'FieldError', ...extra],
    `<${name}>
  <Label />
${body
  .trim()
  .split('\n')
  .map((line) => `  ${line}`)
  .join('\n')}
  <Description />
  <FieldError />
</${name}>`
  );

const calendar = (name: string) =>
  anatomy(
    [name],
    `<${name}>
  <${name}.Header>
    <${name}.Heading />
    <${name}.YearPickerTrigger />
    <${name}.PreviousButton />
    <${name}.NextButton />
  </${name}.Header>
  <${name}.Grid>
    {(date) => (
      <${name}.Cell date={date}>
        <${name}.CellIndicator />
      </${name}.Cell>
    )}
  </${name}.Grid>
  <${name}.YearPickerGrid />
</${name}>`
  );

const overlay = (name: string, extra: string) =>
  anatomy(
    [name, 'Button'],
    `<${name}>
  <${name}.Trigger>
    <Button />
  </${name}.Trigger>
  <${name}.Content>
${extra}    <${name}.CloseTrigger />
    <${name}.Header>
      <${name}.Title />
      <${name}.Description />
    </${name}.Header>
    <${name}.Body />
    <${name}.Footer>
      <${name}.Close>
        <Button />
      </${name}.Close>
    </${name}.Footer>
  </${name}.Content>
</${name}>`
  );

const collectionItems = (name: string) => `<${name}.Section>
    <${name}.SectionLabel />
    <${name}.Item>
      <${name}.ItemTitle />
      <${name}.ItemDescription />
      <${name}.ItemIndicator />
    </${name}.Item>
  </${name}.Section>`;

/**
 * Part structure for each component, composed only from this package's public exports.
 * Upstream anatomy blocks are not reused directly because several parts differ between HeroUI React and this adapter.
 */
export const anatomies: Record<DocsComponentName, string> = {
  Accordion: anatomy(
    ['Accordion'],
    `<Accordion>
  <Accordion.Item value="item-1">
    <Accordion.Trigger>
      <Accordion.Indicator />
    </Accordion.Trigger>
    <Accordion.Content />
  </Accordion.Item>
</Accordion>`
  ),
  Alert: anatomy(
    ['Alert'],
    `<Alert>
  <Alert.Indicator />
  <Alert.Content>
    <Alert.Title />
    <Alert.Description />
  </Alert.Content>
</Alert>`
  ),
  AlertDialog: anatomy(
    ['AlertDialog', 'Button'],
    `<AlertDialog>
  <AlertDialog.Trigger>
    <Button />
  </AlertDialog.Trigger>
  <AlertDialog.Content>
    <AlertDialog.CloseTrigger />
    <AlertDialog.Header>
      <AlertDialog.Icon />
      <AlertDialog.Title />
      <AlertDialog.Description />
    </AlertDialog.Header>
    <AlertDialog.Body />
    <AlertDialog.Footer>
      <AlertDialog.Close>
        <Button />
      </AlertDialog.Close>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog>`
  ),
  Autocomplete: anatomy(
    ['Autocomplete', 'Label', 'Description'],
    `<Autocomplete items={items}>
  <Label />
  <Autocomplete.Trigger>
    <Autocomplete.Value />
    <Autocomplete.ClearButton />
  </Autocomplete.Trigger>
  <Autocomplete.Content>
    ${collectionItems('Autocomplete').replace(/\n {2}/g, '\n    ')}
  </Autocomplete.Content>
  <Description />
</Autocomplete>`
  ),
  Avatar: anatomy(
    ['Avatar'],
    `<Avatar>
  <Avatar.Image src={src} alt={alt} />
  <Avatar.Fallback />
</Avatar>`
  ),
  AvatarGroup: anatomy(
    ['AvatarGroup', 'Avatar'],
    `<AvatarGroup>
  <Avatar>
    <Avatar.Image src={src} alt={alt} />
    <Avatar.Fallback />
  </Avatar>
  <AvatarGroup.Count />
</AvatarGroup>`
  ),
  Badge: anatomy(
    ['Badge', 'Avatar'],
    `<Badge.Anchor>
  <Avatar />
  <Badge>
    <Badge.Label />
  </Badge>
</Badge.Anchor>`
  ),
  Breadcrumbs: anatomy(
    ['Breadcrumbs'],
    `<Breadcrumbs>
  <Breadcrumbs.Item href="/">Home</Breadcrumbs.Item>
  <Breadcrumbs.Item href="/category">Category</Breadcrumbs.Item>
  <Breadcrumbs.Item>Current Page</Breadcrumbs.Item>
</Breadcrumbs>`
  ),
  Button: anatomy(
    ['Button'],
    `<Button>
  <Button.Background />
  <Button.Label />
</Button>`
  ),
  ButtonGroup: anatomy(
    ['ButtonGroup', 'Button'],
    `<ButtonGroup>
  <Button />
  <Button>
    <ButtonGroup.Separator />
    <Button.Label />
  </Button>
</ButtonGroup>`
  ),
  Calendar: calendar('Calendar'),
  Card: anatomy(
    ['Card'],
    `<Card>
  <Card.Header>
    <Card.Title />
    <Card.Description />
  </Card.Header>
  <Card.Body />
  <Card.Footer />
</Card>`
  ),
  Checkbox: anatomy(
    ['Checkbox', 'Label'],
    `<>
  <Checkbox>
    <Checkbox.Indicator />
  </Checkbox>
  <Label />
</>`
  ),
  CheckboxGroup: anatomy(
    ['CheckboxGroup', 'Label', 'Description'],
    `<CheckboxGroup>
  <Label />
  <Description />
  <CheckboxGroup.Item value="option" />
</CheckboxGroup>`
  ),
  Chip: anatomy(
    ['Chip'],
    `<Chip>
  <Chip.Label />
</Chip>`
  ),
  CloseButton: anatomy(['CloseButton'], `<CloseButton />`),
  ColorArea: anatomy(
    ['ColorArea'],
    `<ColorArea>
  <ColorArea.Thumb />
</ColorArea>`
  ),
  ColorField: field(
    'ColorField',
    `<ColorField.Group>
  <ColorField.Prefix>
    <ColorSwatch />
  </ColorField.Prefix>
  <ColorField.Input />
  <ColorField.Suffix />
</ColorField.Group>`,
    ['ColorSwatch']
  ),
  ColorPicker: anatomy(
    ['ColorPicker', 'ColorSwatch', 'ColorArea', 'ColorSlider', 'Label'],
    `<ColorPicker>
  <ColorPicker.Trigger>
    <ColorSwatch />
    <Label />
  </ColorPicker.Trigger>
  <ColorPicker.Content>
    <ColorArea>
      <ColorArea.Thumb />
    </ColorArea>
    <ColorSlider channel="hue">
      <ColorSlider.Track>
        <ColorSlider.Thumb />
      </ColorSlider.Track>
    </ColorSlider>
  </ColorPicker.Content>
</ColorPicker>`
  ),
  ColorSlider: anatomy(
    ['ColorSlider', 'Label'],
    `<ColorSlider channel="hue">
  <Label />
  <ColorSlider.Output />
  <ColorSlider.Track>
    <ColorSlider.Thumb />
  </ColorSlider.Track>
</ColorSlider>`
  ),
  ColorSwatch: anatomy(['ColorSwatch'], `<ColorSwatch color="#0485F7" />`),
  ColorSwatchPicker: anatomy(
    ['ColorSwatchPicker'],
    `<ColorSwatchPicker>
  <ColorSwatchPicker.Item color="#F43F5E">
    <ColorSwatchPicker.Swatch />
    <ColorSwatchPicker.Indicator />
  </ColorSwatchPicker.Item>
</ColorSwatchPicker>`
  ),
  ComboBox: anatomy(
    ['ComboBox', 'Label', 'Description'],
    `<ComboBox items={items}>
  <Label />
  <ComboBox.InputGroup>
    <ComboBox.Input />
    <ComboBox.Trigger />
  </ComboBox.InputGroup>
  <ComboBox.Content>
    ${collectionItems('ComboBox').replace(/\n {2}/g, '\n    ')}
  </ComboBox.Content>
  <Description />
</ComboBox>`
  ),
  DateField: field(
    'DateField',
    `<DateField.Group>
  <DateField.Prefix />
  <DateField.Input />
  <DateField.Suffix />
</DateField.Group>`
  ),
  DatePicker: anatomy(
    ['DatePicker', 'Calendar', 'Label'],
    `<DatePicker>
  <Label />
  <DatePicker.Group>
    <DatePicker.Input />
    <DatePicker.Trigger />
  </DatePicker.Group>
  <DatePicker.Content>
    <Calendar>{/* Calendar parts */}</Calendar>
  </DatePicker.Content>
</DatePicker>`
  ),
  DateRangePicker: anatomy(
    ['DateRangePicker', 'RangeCalendar', 'Label'],
    `<DateRangePicker>
  <Label />
  <DateRangePicker.Group>
    <DateRangePicker.Input part="start" />
    <DateRangePicker.RangeSeparator />
    <DateRangePicker.Input part="end" />
    <DateRangePicker.Trigger />
  </DateRangePicker.Group>
  <DateRangePicker.Content>
    <RangeCalendar>{/* RangeCalendar parts */}</RangeCalendar>
  </DateRangePicker.Content>
</DateRangePicker>`
  ),
  Description: anatomy(
    ['TextField', 'Label', 'Input', 'Description'],
    `<TextField>
  <Label />
  <Input />
  <Description />
</TextField>`
  ),
  Disclosure: anatomy(
    ['Disclosure'],
    `<Disclosure>
  <Disclosure.Heading>
    <Disclosure.Trigger>
      <Disclosure.Indicator />
    </Disclosure.Trigger>
  </Disclosure.Heading>
  <Disclosure.Content>
    <Disclosure.Body />
  </Disclosure.Content>
</Disclosure>`
  ),
  DisclosureGroup: anatomy(
    ['DisclosureGroup', 'Disclosure'],
    `<DisclosureGroup>
  <Disclosure id="first">
    <Disclosure.Heading>
      <Disclosure.Trigger>
        <Disclosure.Indicator />
      </Disclosure.Trigger>
    </Disclosure.Heading>
    <Disclosure.Content>
      <Disclosure.Body />
    </Disclosure.Content>
  </Disclosure>
</DisclosureGroup>`
  ),
  Drawer: overlay('Drawer', '    <Drawer.Handle />\n'),
  Dropdown: anatomy(
    ['Dropdown', 'Button'],
    `<Dropdown>
  <Dropdown.Trigger>
    <Button />
  </Dropdown.Trigger>
  <Dropdown.Content>
    <Dropdown.Group>
      <Dropdown.GroupLabel />
      <Dropdown.Item>
        <Dropdown.ItemTitle />
        <Dropdown.ItemDescription />
        <Dropdown.ItemIndicator />
      </Dropdown.Item>
    </Dropdown.Group>
    <Dropdown.Separator />
    <Dropdown.Submenu>
      <Dropdown.SubmenuTrigger />
      <Dropdown.SubmenuContent>
        <Dropdown.Item />
      </Dropdown.SubmenuContent>
    </Dropdown.Submenu>
  </Dropdown.Content>
</Dropdown>`
  ),
  ErrorMessage: anatomy(
    ['TagGroup', 'Label', 'Description', 'ErrorMessage'],
    `<TagGroup>
  <Label />
  <TagGroup.List>
    <TagGroup.Item>
      <TagGroup.Label />
    </TagGroup.Item>
  </TagGroup.List>
  <Description />
  <ErrorMessage />
</TagGroup>`
  ),
  FieldError: anatomy(
    ['TextField', 'Label', 'Input', 'FieldError'],
    `<TextField isInvalid>
  <Label />
  <Input />
  <FieldError />
</TextField>`
  ),
  Fieldset: anatomy(
    ['Fieldset'],
    `<Fieldset>
  <Fieldset.Legend />
  <Fieldset.Group>{/* form fields */}</Fieldset.Group>
  <Fieldset.Actions>{/* action buttons */}</Fieldset.Actions>
</Fieldset>`
  ),
  Form: anatomy(
    ['Form', 'TextField', 'Label', 'Input', 'FieldError', 'Button'],
    `<Form>
  <TextField>
    <Label />
    <Input />
    <FieldError />
  </TextField>
  <Form.Submit>
    <Button />
  </Form.Submit>
</Form>`
  ),
  Input: anatomy(
    ['TextField', 'Label', 'Input'],
    `<TextField>
  <Label />
  <Input />
</TextField>`
  ),
  InputGroup: anatomy(
    ['TextField', 'Label', 'InputGroup'],
    `<TextField>
  <Label />
  <InputGroup>
    <InputGroup.Prefix />
    <InputGroup.Input />
    <InputGroup.Suffix />
  </InputGroup>
</TextField>`
  ),
  InputOTP: anatomy(
    ['InputOTP'],
    `<InputOTP maxLength={6}>
  <InputOTP.Group>
    <InputOTP.Slot index={0} />
    <InputOTP.Slot index={1} />
    <InputOTP.Slot index={2} />
  </InputOTP.Group>
  <InputOTP.Separator />
  <InputOTP.Group>
    <InputOTP.Slot index={3} />
    <InputOTP.Slot index={4} />
    <InputOTP.Slot index={5} />
  </InputOTP.Group>
</InputOTP>`
  ),
  Kbd: anatomy(
    ['Kbd'],
    `<Kbd>
  <Kbd.Abbr keyValue="command" />
  <Kbd.Content>K</Kbd.Content>
</Kbd>`
  ),
  Label: anatomy(
    ['TextField', 'Label', 'Input'],
    `<TextField>
  <Label />
  <Input />
</TextField>`
  ),
  Link: anatomy(
    ['Link'],
    `<Link href="/about">
  <Link.Label />
  <Link.Icon />
</Link>`
  ),
  ListBox: anatomy(
    ['ListBox'],
    `<ListBox>
  ${collectionItems('ListBox')}
</ListBox>`
  ),
  Meter: anatomy(
    ['Meter', 'Label'],
    `<Meter>
  <Label />
  <Meter.Output />
  <Meter.Track>
    <Meter.Fill />
  </Meter.Track>
</Meter>`
  ),
  Modal: anatomy(
    ['Modal', 'Button'],
    `<Modal>
  <Modal.Trigger>
    <Button />
  </Modal.Trigger>
  <Modal.Content>
    <Modal.CloseTrigger />
    <Modal.Header>
      <Modal.Icon />
      <Modal.Title />
      <Modal.Description />
    </Modal.Header>
    <Modal.Body />
    <Modal.Footer>
      <Modal.Close>
        <Button />
      </Modal.Close>
    </Modal.Footer>
  </Modal.Content>
</Modal>`
  ),
  NumberField: field(
    'NumberField',
    `<NumberField.Group>
  <NumberField.DecrementButton />
  <NumberField.Input />
  <NumberField.IncrementButton />
</NumberField.Group>`
  ),
  Pagination: anatomy(
    ['Pagination'],
    `<Pagination>
  <Pagination.Summary />
  <Pagination.Content>
    <Pagination.Item>
      <Pagination.Previous>
        <Pagination.PreviousIcon />
      </Pagination.Previous>
    </Pagination.Item>
    <Pagination.Item>
      <Pagination.Link isActive>1</Pagination.Link>
    </Pagination.Item>
    <Pagination.Item>
      <Pagination.Ellipsis />
    </Pagination.Item>
    <Pagination.Item>
      <Pagination.Next>
        <Pagination.NextIcon />
      </Pagination.Next>
    </Pagination.Item>
  </Pagination.Content>
</Pagination>`
  ),
  Popover: anatomy(
    ['Popover', 'Button'],
    `<Popover>
  <Popover.Trigger>
    <Button />
  </Popover.Trigger>
  <Popover.Content>
    <Popover.Arrow />
  </Popover.Content>
</Popover>`
  ),
  ProgressBar: anatomy(
    ['ProgressBar', 'Label'],
    `<ProgressBar>
  <Label />
  <ProgressBar.Output />
  <ProgressBar.Track>
    <ProgressBar.Fill />
  </ProgressBar.Track>
</ProgressBar>`
  ),
  ProgressCircle: anatomy(
    ['ProgressCircle'],
    `<ProgressCircle value={60}>
  <ProgressCircle.Track>
    <ProgressCircle.TrackCircle />
    <ProgressCircle.FillCircle />
  </ProgressCircle.Track>
</ProgressCircle>`
  ),
  RadioGroup: anatomy(
    ['RadioGroup', 'Label', 'Description', 'FieldError'],
    `<RadioGroup>
  <Label />
  <Description />
  <RadioGroup.Item value="option" />
  <FieldError />
</RadioGroup>`
  ),
  RangeCalendar: calendar('RangeCalendar'),
  ScrollShadow: anatomy(
    ['ScrollShadow'],
    `<ScrollShadow>{/* scrollable content */}</ScrollShadow>`
  ),
  SearchField: field(
    'SearchField',
    `<SearchField.Group>
  <SearchField.SearchIcon />
  <SearchField.Input />
  <SearchField.ClearButton />
</SearchField.Group>`
  ),
  Select: anatomy(
    ['Select', 'Label', 'Description'],
    `<Select items={items}>
  <Label />
  <Select.Trigger>
    <Select.Value />
  </Select.Trigger>
  <Select.Content>
    <Select.Item value="one" label="One" />
  </Select.Content>
  <Description />
</Select>`
  ),
  Separator: anatomy(['Separator'], `<Separator />`),
  Sheet: overlay('Sheet', '    <Sheet.Handle />\n'),
  Skeleton: anatomy(
    ['Skeleton'],
    `<Skeleton isLoading>{/* content shown after loading */}</Skeleton>`
  ),
  Slider: anatomy(
    ['Slider', 'Label'],
    `<Slider>
  <Label />
  <Slider.Output />
  <Slider.Track>
    <Slider.Fill />
    <Slider.Thumb />
  </Slider.Track>
</Slider>`
  ),
  Spinner: anatomy(['Spinner'], `<Spinner />`),
  Surface: anatomy(['Surface'], `<Surface>{/* content */}</Surface>`),
  Switch: anatomy(
    ['Switch', 'Label'],
    `<>
  <Switch>
    <Switch.Thumb />
  </Switch>
  <Label />
</>`
  ),
  Table: anatomy(
    ['Table'],
    `<Table>
  <Table.ScrollContainer>
    <Table.Content accessibilityLabel="Example table">
      <Table.Header>
        <Table.Column id="name">Name</Table.Column>
        <Table.Column id="role">Role</Table.Column>
      </Table.Header>
      <Table.Body>
        <Table.Row id="kate">
          <Table.Cell>Kate Moore</Table.Cell>
          <Table.Cell>CEO</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table.Content>
  </Table.ScrollContainer>
  <Table.Footer />
</Table>`
  ),
  Tabs: anatomy(
    ['Tabs'],
    `<Tabs>
  <Tabs.List>
    <Tabs.Indicator />
    <Tabs.Tab value="overview" />
  </Tabs.List>
  <Tabs.Panel value="overview" />
</Tabs>`
  ),
  TagGroup: anatomy(
    ['TagGroup', 'Label', 'Description', 'ErrorMessage'],
    `<TagGroup>
  <Label />
  <TagGroup.List>
    <TagGroup.Item>
      <TagGroup.Label />
      <TagGroup.RemoveButton />
    </TagGroup.Item>
  </TagGroup.List>
  <Description />
  <ErrorMessage />
</TagGroup>`
  ),
  TextArea: anatomy(
    ['TextField', 'Label', 'TextArea', 'Description', 'FieldError'],
    `<TextField>
  <Label />
  <TextArea />
  <Description />
  <FieldError />
</TextField>`
  ),
  TextField: anatomy(
    ['TextField', 'Label', 'Input', 'Description', 'FieldError'],
    `<TextField>
  <Label />
  <Input />
  <Description />
  <FieldError />
</TextField>`
  ),
  TimeField: field(
    'TimeField',
    `<TimeField.Group>
  <TimeField.Prefix />
  <TimeField.Input />
  <TimeField.Suffix />
</TimeField.Group>`
  ),
  Toast: `import { useToast } from ${pkg};

const toast = useToast();

toast.show({ title, description, variant });

// Platform toast renderers compose these parts:
// <Toast>
//   <Toast.Title />
//   <Toast.Description />
//   <Toast.Action />
//   <Toast.Close />
// </Toast>`,
  ToggleButton: anatomy(
    ['ToggleButton'],
    `<ToggleButton>
  <ToggleButton.Label />
</ToggleButton>`
  ),
  ToggleButtonGroup: anatomy(
    ['ToggleButtonGroup', 'ToggleButton'],
    `<ToggleButtonGroup>
  <ToggleButton id="bold">
    <ToggleButton.Label />
  </ToggleButton>
  <ToggleButton id="italic">
    <ToggleButtonGroup.Separator />
    <ToggleButton.Label />
  </ToggleButton>
</ToggleButtonGroup>`
  ),
  Toolbar: anatomy(
    ['Toolbar', 'ToggleButtonGroup', 'ButtonGroup', 'Separator'],
    `<Toolbar>
  <ToggleButtonGroup>{/* toggle buttons */}</ToggleButtonGroup>
  <Separator />
  <ButtonGroup>{/* buttons */}</ButtonGroup>
</Toolbar>`
  ),
  Tooltip: anatomy(
    ['Tooltip', 'Button'],
    `<Tooltip>
  <Tooltip.Trigger>
    <Button />
  </Tooltip.Trigger>
  <Tooltip.Content />
</Tooltip>`
  ),
  Typography: anatomy(
    ['Typography'],
    `<>
  <Typography.Heading type="h1" />
  <Typography.Paragraph />
  <Typography.Code />
</>`
  ),
};
