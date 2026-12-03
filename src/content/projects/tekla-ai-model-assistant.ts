import type { Project } from './types';

export const teklaAiModelAssistant: Project = {
  id: 'tekla-ai-model-assistant',
  category: 'AI + Tekla Open API',
  capabilities: ['ai'],
  title: 'DetailerX-BOT – Conversational Assistant for Live Tekla Structures Models via the Tekla Open API',
  shortTitle: 'Tekla AI Model Assistant',
  summary:
    'A chat assistant docked in Tekla Structures that answers plain-language requests with live Tekla Open API calls — checking the model connection and reporting the properties of the selected parts.',
  stack: 'Tekla Open API (.NET), AI tool calling',
  problem:
    'Getting information out of a Tekla model — whether it is connected, what a selected member is, its profile, material, length and weight — means navigating property dialogs and reports. Engineers and coordinators who are not Tekla power users need a quicker, plain-language way to query the model.',
  approach:
    'Built DetailerX-BOT, a chat panel inside Tekla Structures that connects an AI model to a fixed set of Tekla Open API functions: model connection status, properties of the selected parts, assembly information and model reports. The assistant chooses the function to call, reads the live model and answers in plain language.',
  technology:
    'Tekla Structures Open API (.NET), dockable chat panel, AI model with tool calling, selection-aware part and assembly queries, model reports',
  outcome:
    'Questions about the live model are answered in the chat — for example, the selected beam identified as a W16X40 in A992 steel, 6,096 mm long and 364 kg — without opening property dialogs. The demonstration shows read-only queries.',
  metrics: [
    { value: '5', label: 'Tekla functions exposed to the AI' },
    { value: '2', label: 'Queries demonstrated' },
    { value: 'Live', label: 'Answers from the open model' },
  ],
  diagram: {
    nodes: ['Chat Request', 'AI Model', 'Function Choice', 'Tekla Open API', 'Live Model', 'Answer'],
    caption: 'Plain-language requests answered with live Tekla Open API calls',
  },
  designConsiderations: [
    'The AI acts only through a fixed set of Tekla Open API functions',
    'Selection-aware: questions about “the selected part” read the parts currently selected in the model',
    'The model connection is checked before model operations',
    'Answers cover identification and specifications: name, marks, profile, material, length and weight',
    'Demonstrated with read-only queries; model-changing functions such as creating beams are listed but not shown',
  ],
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/tekla-ai-model-assistant/01.webp',
      alt: 'DetailerX-BOT overview card with a selected beam and the assistant’s answer',
      caption:
        'Overview — a selected W16X40 beam in the live Tekla model (left) and the assistant’s plain-language answer (right)',
    },
    {
      src: '/images/projects/tekla-ai-model-assistant/02.webp',
      alt: 'DetailerX-BOT chat panel docked in Tekla Structures',
      caption: 'DetailerX-BOT docked in Tekla Structures, listing what it can do and checking the model connection',
    },
    {
      src: '/images/projects/tekla-ai-model-assistant/03.webp',
      alt: 'Tekla properties panel for the selected steel beam',
      caption: 'The selected beam’s properties in Tekla — profile W16X40, material A992',
    },
    {
      src: '/images/projects/tekla-ai-model-assistant/04.webp',
      alt: 'Assistant reply listing the selected part’s properties',
      caption:
        'The assistant’s answer for the selected part — identification and specifications, including profile, material, length and weight',
    },
  ],
  videoSrc: '/videos/tekla-ai-model-assistant/demo.mp4',
  videoNarration:
    'Shows the assistant inside Tekla Structures: checking the model connection, selecting a beam, and asking for the selected part’s properties, which it reads from the live model and explains in plain language.',
};
