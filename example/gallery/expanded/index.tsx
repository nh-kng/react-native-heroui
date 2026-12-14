import type { ComponentType } from 'react';
import { View } from 'react-native';

import { PreviewSection } from '../preview-section';
import * as display from './display';
import * as forms from './forms';
import * as overlays from './overlays';
import { expandedCode } from './code';
import type { ExpandedName } from './pages';

interface Preview {
  title: string;
  id: string;
  Demo: ComponentType;
}

const previews: Record<ExpandedName, readonly Preview[]> = {
  BottomSheet: [{ id: 'BottomSheetUsage', title: 'Usage', Demo: overlays.BottomSheetUsage }],
  ControlField: [{ id: 'ControlFieldUsage', title: 'Usage', Demo: forms.ControlFieldUsage }],
  EmptyState: [{ id: 'EmptyStateUsage', title: 'Usage', Demo: display.EmptyStateUsage }],
  Header: [{ id: 'HeaderUsage', title: 'Usage', Demo: display.HeaderUsage }],
  ListGroup: [{ id: 'ListGroupUsage', title: 'Usage', Demo: display.ListGroupUsage }],
  SwitchGroup: [{ id: 'SwitchGroupUsage', title: 'Usage', Demo: forms.SwitchGroupUsage }],
};

export function ExpandedExamples({ name }: { name: ExpandedName }) {
  return (
    <>
      {previews[name].map(({ id, title, Demo }) => (
        <PreviewSection key={id} title={title} code={expandedCode[id]}>
          <View className="w-full items-center gap-4">
            <Demo />
          </View>
        </PreviewSection>
      ))}
    </>
  );
}
