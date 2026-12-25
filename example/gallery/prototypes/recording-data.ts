export interface TranscriptLine {
  /** Second of the recording at which the line is spoken. */
  at: number;
  speaker: 1 | 2;
  text: string;
}

export const speakerNames: Record<TranscriptLine['speaker'], string> = {
  1: 'Alex Lee',
  2: 'Jordan Kim',
};

export const transcript: readonly TranscriptLine[] = [
  { at: 0, speaker: 1, text: 'Hi, thanks for joining.' },
  { at: 2, speaker: 2, text: 'Of course. What would you like to cover today?' },
  { at: 5, speaker: 1, text: 'I’d like to go through the launch plan for version 2.0.' },
  {
    at: 8,
    speaker: 2,
    text: 'Then let’s start with what matters most. The core features come first, especially the user experience and performance, and we should clear the feedback still open from the last version.',
  },
  {
    at: 13,
    speaker: 2,
    text: 'We also need design, engineering, and marketing to agree on one message, finish the product page, and prepare the demo before launch day.',
  },
  { at: 18, speaker: 1, text: 'Can you list the next steps for me?' },
  {
    at: 21,
    speaker: 2,
    text: 'Finish the demo, prepare the marketing material, and book a review for next week.',
  },
];

/** The templates offered before recording, and the summary each one produces. */
export const summaryTemplates = {
  General: {
    icon: 'file-text',
    description: 'A short overview with key points and next steps.',
    summary: `**Version 2.0 launch**

The team discussed the version 2.0 launch, including feature improvements, marketing, and the rollout. Everyone agreed to put the user experience first and release in the first quarter.

**Key points**

- Version 2.0 focuses on the user experience and performance
- Core features are finished before anything new is added
- Marketing starts in January

**To do**

- Finish the demo of the main features
- Prepare the marketing material
- Book a review for next week`,
  },
  Meeting: {
    icon: 'persons',
    description: 'Decisions, owners, and open questions.',
    summary: `**Decisions**

- Release version 2.0 in the first quarter
- Finish core features before adding new ones

**Action items**

- **Engineering:** finish the demo of the main features
- **Marketing:** prepare the launch material
- **Product:** book a review for next week

**Open questions**

- Which feedback from the last version is still blocking?`,
  },
  Interview: {
    icon: 'comment',
    description: 'Questions and answers with notable quotes.',
    summary: `**What should come first?**

The core features, especially the user experience and performance.

**What has to happen before launch day?**

One shared message across teams, a finished product page, and a demo.

> Let’s start with what matters most.`,
  },
  'Personal Note': {
    icon: 'pencil',
    description: 'A few plain sentences and a reminder list.',
    summary: `Version 2.0 is about a better experience, not more features. The launch is in the first quarter, and marketing starts in January.

**Remember**

- Finish the demo
- Prepare the marketing material
- Book the review`,
  },
} as const;

export type SummaryTemplate = keyof typeof summaryTemplates;
export const templateNames = Object.keys(summaryTemplates) as SummaryTemplate[];

export interface SavedRecording {
  id: string;
  title: string;
  elapsedMs: number;
  /** Seconds marked while recording. */
  marks: readonly number[];
  template: SummaryTemplate;
}

export const sampleRecordings: readonly SavedRecording[] = [
  {
    id: 'sample',
    title: 'Product 2.0 planning',
    elapsedMs: 32_000,
    marks: [9],
    template: 'Meeting',
  },
];
