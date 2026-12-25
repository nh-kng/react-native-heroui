import { parseChatResponse, trimPartialTag } from './chat-response';

export interface ChatEntry {
  id: string;
  role: 'user' | 'assistant';
  /** Assistant entries hold the thinking and answer as one Markdown string; see `parseChatResponse`. */
  text: string;
  attachments?: readonly string[];
}

export interface Conversation {
  id: string;
  title: string;
  messages: readonly ChatEntry[];
}

export interface QueuedPrompt {
  id: string;
  text: string;
  attachments: readonly string[];
  hasReasoning: boolean;
}

export interface ChatState {
  conversations: readonly Conversation[];
  /** Undefined while composing the first message of a new chat. */
  activeId?: string;
  /** The reply being revealed. A negative count is the simulated thinking delay. */
  stream?: { conversationId: string; messageId: string; shown: number };
  queue: readonly QueuedPrompt[];
  nextId: number;
}

type Prompt = Omit<QueuedPrompt, 'id'>;

export type ChatAction =
  | { type: 'tick' }
  | { type: 'send'; prompt: Prompt; editingId?: string }
  | { type: 'queue'; prompt: Prompt }
  | { type: 'unqueue'; id: string }
  | { type: 'stop' }
  | { type: 'open'; id?: string }
  | { type: 'rename'; id: string; title: string }
  | { type: 'delete'; id: string }
  | { type: 'branch'; messageId: string };

const thinkingTicks = 25;
const charactersPerTick = 3;

const replies = [
  `<details>
<summary>Worked for 8s</summary>

I’ll look for the open questions first, then see who can answer each one.

<details>
<summary>Read notes</summary>

Opened your last three notes

Found five open questions

</details>

Two people can answer all five, so grouping them saves messages.

</details>

Here is a short plan:

1. **Collect** the open questions from your last note.
2. **Group** them by who can answer.
3. **Send** one message per person instead of five.

Want me to draft those messages?`,
  `<details>
<summary>Worked for 12s</summary>

I’ll check how recording length affects transcription before comparing the options.

<details>
<summary>Search finished</summary>

Search started working

Sent message to Search

Sent message to Search

Search finished

</details>

Length changes both the waiting time and the quality of the summary, so that is the comparison to lead with.

</details>

The main trade-off is **speed against accuracy**. A shorter recording is transcribed sooner, while a longer one gives the summary more context.

> Most people start with notes under ten minutes.`,
  `<details>
<summary>Worked for 5s</summary>

The request is buried in the second paragraph. I’ll move it up and leave the rest of the wording alone.

</details>

Done. I kept the original wording and only tightened the opening:

- One clear request per paragraph
- The deadline moved to the first line
- A friendlier sign-off`,
];

export const initialChatState: ChatState = {
  activeId: 'launch',
  queue: [],
  nextId: 1,
  conversations: [
    {
      id: 'launch',
      title: 'Launch checklist',
      messages: [
        { id: 'launch-1', role: 'user', text: 'What is left before the launch on Friday?' },
        {
          id: 'launch-2',
          role: 'assistant',
          text: `<details>
<summary>Worked for 14s</summary>

I’ll compare the open items in your notes with the launch date.

<details>
<summary>Read notes</summary>

Opened Launch checklist

Opened Pricing review

</details>

Three items are open. I’ll check whether the store needs extra review time before Friday.

<details>
<summary>Search finished</summary>

Search started working

Sent message to Search

Sent message to Search

Search finished

</details>

The store review fits. The pricing page is what the other two are waiting for.

</details>

Three items are still open in your notes:

- **Store screenshots** need the new onboarding screen
- **Pricing page** is waiting for a final review
- **Support macros** are not translated yet

The pricing review blocks the other two, so I would start there.`,
        },
      ],
    },
    {
      id: 'interview',
      title: 'Interview questions for the design role',
      messages: [
        { id: 'interview-1', role: 'user', text: 'Suggest two opening questions.' },
        {
          id: 'interview-2',
          role: 'assistant',
          text: '1. Which project changed how you work, and why?\n2. Tell me about a design you removed after launch.',
        },
      ],
    },
    {
      id: 'trip',
      title: 'Weekend in Da Lat',
      messages: [
        { id: 'trip-1', role: 'user', text: 'Is two days enough for Da Lat?' },
        {
          id: 'trip-2',
          role: 'assistant',
          text: 'Yes, if you stay near the center. Keep one day for the lake and market, and one for the waterfalls.',
        },
      ],
    },
  ],
};

function updateConversation(
  state: ChatState,
  id: string,
  update: (conversation: Conversation) => Conversation
): ChatState {
  return {
    ...state,
    conversations: state.conversations.map((item) => (item.id === id ? update(item) : item)),
  };
}

function visibleText(source: string, shown: number): string {
  const text = trimPartialTag(source.slice(0, Math.max(0, shown)));
  const response = parseChatResponse(text);
  return response.text || response.thinking?.parts.length ? text : '_Stopped._';
}

/** Ends the current reply, keeping only the text that was already visible. */
function settle(state: ChatState): ChatState {
  const { stream } = state;
  if (!stream) return state;
  const next = updateConversation(state, stream.conversationId, (conversation) => ({
    ...conversation,
    messages: conversation.messages.map((message) =>
      message.id === stream.messageId
        ? { ...message, text: visibleText(message.text, stream.shown) }
        : message
    ),
  }));
  return { ...next, stream: undefined };
}

function send(current: ChatState, prompt: Prompt, editingId?: string): ChatState {
  const state = settle(current);
  const turn = state.nextId;
  const conversationId = state.activeId ?? `chat-${turn}`;
  const title = (prompt.text || prompt.attachments[0] || 'New Chat').slice(0, 48);
  const base = state.activeId
    ? state
    : {
        ...state,
        activeId: conversationId,
        conversations: [{ id: conversationId, title, messages: [] }, ...state.conversations],
      };
  const replyId = `reply-${turn}`;
  const reply = replies[turn % replies.length];
  const next = updateConversation(base, conversationId, (conversation) => {
    const editedAt = conversation.messages.findIndex((message) => message.id === editingId);
    const history = editedAt < 0 ? conversation.messages : conversation.messages.slice(0, editedAt);
    return {
      ...conversation,
      messages: [
        ...history,
        {
          id: `prompt-${turn}`,
          role: 'user',
          text: prompt.text,
          attachments: prompt.attachments,
        },
        {
          id: replyId,
          role: 'assistant',
          text: prompt.hasReasoning ? reply : parseChatResponse(reply).text,
        },
      ],
    };
  });
  return {
    ...next,
    nextId: turn + 1,
    stream: { conversationId, messageId: replyId, shown: -thinkingTicks },
  };
}

function tick(state: ChatState): ChatState {
  const { stream } = state;
  if (!stream) return state;
  const total =
    state.conversations
      .find((item) => item.id === stream.conversationId)
      ?.messages.find((message) => message.id === stream.messageId)?.text.length ?? 0;
  if (stream.shown < total) {
    const step = stream.shown < 0 ? 1 : charactersPerTick;
    return { ...state, stream: { ...stream, shown: stream.shown + step } };
  }
  const [prompt, ...queue] = state.queue;
  const finished = { ...state, stream: undefined };
  return prompt ? send({ ...finished, queue }, prompt) : finished;
}

export function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case 'tick':
      return tick(state);
    case 'send':
      return send(state, action.prompt, action.editingId);
    case 'queue':
      return {
        ...state,
        nextId: state.nextId + 1,
        queue: [...state.queue, { ...action.prompt, id: `queued-${state.nextId}` }],
      };
    case 'unqueue':
      return { ...state, queue: state.queue.filter((prompt) => prompt.id !== action.id) };
    case 'stop':
      return { ...settle(state), queue: [] };
    case 'open':
      return { ...settle(state), queue: [], activeId: action.id };
    case 'rename':
      return updateConversation(state, action.id, (item) => ({ ...item, title: action.title }));
    case 'delete': {
      const isActive = state.activeId === action.id;
      const base = isActive ? { ...settle(state), queue: [], activeId: undefined } : state;
      return {
        ...base,
        conversations: base.conversations.filter((item) => item.id !== action.id),
      };
    }
    case 'branch': {
      const source = state.conversations.find((item) => item.id === state.activeId);
      const end = source?.messages.findIndex((message) => message.id === action.messageId) ?? -1;
      if (!source || end < 0) return state;
      const id = `branch-${state.nextId}`;
      const copy = {
        id,
        title: `${source.title} (branch)`,
        messages: source.messages.slice(0, end + 1),
      };
      return {
        ...state,
        nextId: state.nextId + 1,
        activeId: id,
        conversations: [copy, ...state.conversations],
      };
    }
  }
}
