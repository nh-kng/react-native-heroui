/** Source for previews in error-message.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const errorMessageCode: Partial<Record<string, string>> = {
  'error-message-basic': `import { Description, ErrorMessage, Label, TagGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const categories = ['News', 'Travel', 'Gaming', 'Shopping'];

export function ErrorMessageBasic() {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const isInvalid = selected.size === 0;
  return (
    <TagGroup selectionMode="multiple" selectedKeys={selected} onSelectionChange={setSelected}>
      <Label>Required Categories</Label>
      <TagGroup.List>
        {categories.map((category) => (
          <TagGroup.Item key={category} id={category.toLowerCase()} textValue={category}>
            <TagGroup.Label>{category}</TagGroup.Label>
          </TagGroup.Item>
        ))}
      </TagGroup.List>
      <Description>Select at least one category</Description>
      <ErrorMessage>{isInvalid ? 'Please select at least one category' : null}</ErrorMessage>
    </TagGroup>
  );
}`,
  'error-message-custom-styles': `import { Description, ErrorMessage, Label, TagGroup } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const topics = ['API', 'Design', 'Docs'];

export function ErrorMessageCustomStyles() {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const isInvalid = selected.size === 0;
  return (
    <TagGroup
      className="w-full max-w-xs gap-1.5"
      selectionMode="multiple"
      selectedKeys={selected}
      onSelectionChange={setSelected}>
      <Label>Topics</Label>
      <TagGroup.List>
        {topics.map((topic) => (
          <TagGroup.Item key={topic} id={topic.toLowerCase()} textValue={topic}>
            <TagGroup.Label>{topic}</TagGroup.Label>
          </TagGroup.Item>
        ))}
      </TagGroup.List>
      <Description>Pick at least one topic</Description>
      <ErrorMessage className="font-medium text-danger">
        {isInvalid ? 'Choose at least one topic' : null}
      </ErrorMessage>
    </TagGroup>
  );
}`,
};
