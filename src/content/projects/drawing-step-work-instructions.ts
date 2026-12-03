import type { Project } from './types';

export const drawingStepWorkInstructions: Project = {
  id: 'drawing-step-work-instructions',
  category: 'Manufacturing Work Instructions & AI',
  capabilities: ['python', 'validation', 'pdf', 'ai'],
  title:
    'asmgen – Step-by-Step Assembly Work Instructions from an Engineering Drawing and 3D Model, with Local AI and Offline Operation',
  shortTitle: 'Offline Drawing–STEP Work Instruction Platform',
  summary:
    'An offline application that cross-references an assembly drawing with its 3D model, plans the disassembly and assembly order from collision tests on the solids, words the steps with a local AI model that cannot invent facts, and releases signed PDF work instructions.',
  stack: 'Python, OpenCascade, local vision model (Qwen3-VL on llama.cpp), Tesseract OCR',
  problem:
    'Assembly and disassembly instructions for engineered equipment are written by hand from the drawing and the 3D model. Writers must reconcile the parts list with the model, work out a safe order of steps and keep the wording precise — and old or scanned drawings make it harder still. Errors reach the shop floor as unclear or wrong instructions.',
  approach:
    'Built asmgen to take a drawing (PDF, including scans) and a 3D model (STEP). It reads the parts list and notes, matches every item and quantity against the model and shows each disagreement with its evidence, and plans the disassembly order from the geometry — each part moves only along a direction tested free of collisions on the exact solids. A local AI model words the steps under a validator that rejects any invented fact, and drafts go through review and electronic signature before PDF work instructions are released.',
  technology:
    'Python, OpenCascade CAD kernel, STEP geometry, collision testing on exact solids, PDF text-layer reading (PyMuPDF), scan cleaning and OCR (Tesseract), local vision-language model (Qwen3-VL via llama.cpp), validated AI wording, review and e-signature, PDF, HTML and JSON output, offline installation bundle',
  outcome:
    'In the demo run, 9 parts-list rows were matched against 18 instances in the 3D model in 53 seconds; a quantity disagreement was caught and decided; 18 AI-worded steps passed the validator after one answer was rejected; and signed PDF instructions were produced — on a machine with no network connection.',
  metrics: [
    { value: '53 s', label: 'Drawing + 3D model to draft' },
    { value: '9/9', label: 'Parts-list rows matched in 3D' },
    { value: '58', label: 'Collision tests on the solids' },
  ],
  diagram: {
    nodes: ['Drawing PDF', '3D Model (STEP)', 'Cross-Check', 'Collision Planning', 'Local AI Wording', 'Signed PDF'],
    caption: 'From a drawing and 3D model to validated, signed work instructions',
  },
  designConsiderations: [
    'Drawing and 3D model cross-referenced; every disagreement is shown with its evidence, such as the parts-list row on the drawing',
    'Disassembly order from the geometry: each part moves only along a direction tested free of collisions',
    'AI wording runs locally under a validator, so the model cannot introduce facts that are not in the data',
    'Scanned drawings are straightened, cleaned and read — demonstrated on a 1909 public-domain textbook drawing',
    'Errors must be decided before a draft can go to review; release requires electronic sign-off',
    'Installs from an offline bundle, with a readiness check for the CAD kernel, local model, runtime and OCR data',
  ],
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/drawing-step-work-instructions/01.webp',
      alt: 'asmgen run results with parts list, 3D model, drawing and steps',
      caption: 'Run results — the parts list, 3D model, drawing and generated steps side by side',
    },
    {
      src: '/images/projects/drawing-step-work-instructions/02.webp',
      alt: 'Parts list with one item flagged in red',
      caption: 'Each part with its item number and quantity — item 8 is red because the drawing and the 3D model disagree',
    },
    {
      src: '/images/projects/drawing-step-work-instructions/03.webp',
      alt: 'Disassembly step with a part moving along its removal direction',
      caption: 'The disassembly order comes from the geometry — each part moves along a direction tested free of collisions',
    },
    {
      src: '/images/projects/drawing-step-work-instructions/04.webp',
      alt: 'Scanned drawing read by the local vision model',
      caption:
        'A scanned drawing — printed, scanned at 150 dpi, 1.2° askew, with noise and dust — read by the local vision model',
    },
    {
      src: '/images/projects/drawing-step-work-instructions/05.webp',
      alt: 'Bill of materials from a 1909 scan, as scanned and as cleaned',
      caption: 'A real scan from 1909 (public-domain textbook) — the bill of materials as scanned and as cleaned',
    },
    {
      src: '/images/projects/drawing-step-work-instructions/06.webp',
      alt: 'PDF work instructions cover and step pages',
      caption: 'PDF work instructions — a cover with the sign-offs and fingerprint, then each step with an image of the parts moving',
    },
    {
      src: '/images/projects/drawing-step-work-instructions/07.webp',
      alt: 'Offline readiness check in a terminal',
      caption: 'Installed and checked offline — the readiness check confirms the CAD kernel, local model, runtime and OCR data',
    },
  ],
  videoSrc: '/videos/drawing-step-work-instructions/demo.mp4',
  videoNarration:
    'A ten-minute walkthrough: projects and runs with live progress, the drawing and 3D model cross-check and its evidence, collision-tested procedures, AI-worded steps under validation, scanned and century-old drawings, review with electronic signature, the PDF work instructions, and the offline installation check.',
};
