import type { Project } from './types';

export const assemblyProcedureWorkbench: Project = {
  id: 'assembly-procedure-workbench',
  category: 'Assembly Engineering Software',
  capabilities: ['python', 'validation', 'pdf', 'ai'],
  status: 'Product demonstration',
  title:
    'Assembly Workbench – Offline Platform for Checked Assembly and Disassembly Procedures, with Four-Eyes Approval and Where-Used Tracking',
  shortTitle: 'Engineering Drawing & STEP Geometry Validation Workbench',
  summary:
    'A multi-project, offline workbench that checks assembly drawings against their 3D models, generates assembly and disassembly procedures from collision tests, and controls their release with findings, four-eyes approval and where-used tracking of every part.',
  stack: 'Python, web application on an offline server, STEP geometry, optional local AI',
  problem:
    'Teams that maintain assembly procedures for many products need more than generated steps: every drawing revision checked against the model, a controlled review and approval process, and a way to see which assemblies and approved procedures a changed part affects. Doing this across documents and spreadsheets is error-prone.',
  approach:
    'Built a workbench in which each project holds drawings, 3D models and runs. A run cross-checks the parts list against the geometry, counts parts and bolted joints, runs quality checks and generates disassembly and assembly procedures from collision tests on the solids, viewable in a 3D step player. Findings must be accepted, resolved or dismissed with a comment before approval, and the person who submits a procedure can never approve it. Where-used search finds a part across all projects and runs. Everything runs offline on the server, with optional local AI for scanned drawings and step wording.',
  technology:
    'Python, web application on an offline server with a network guard, STEP geometry and assembly tree, collision-tested procedure planning, 3D workspace and step player, findings workflow, four-eyes approval, where-used search, optional local vision model for scanned drawings, light and dark themes checked to WCAG 2.2 AA',
  outcome:
    'Demonstrated from a small shaft-support assembly up to a duty/standby pump skid with 316 parts and 30 part numbers, for which the workbench generated a 105-step procedure (52 disassembly and 53 assembly steps), with drawing revisions checked and approved under four-eyes control.',
  metrics: [
    { value: '316', label: 'Parts in the largest demo assembly' },
    { value: '105', label: 'Procedure steps generated' },
    { value: '4-eyes', label: 'Approval: submitter can’t approve' },
  ],
  diagram: {
    nodes: ['Projects', 'Drawing + STEP', 'Cross-Check Run', 'Procedures', 'Findings & Review', 'Approval & Where Used'],
    caption: 'Checked procedures with controlled review, approval and part traceability',
  },
  designConsiderations: [
    'Offline by design: every analysis runs on the server, and a network guard refuses outbound connections',
    'Parts list cross-checked against the geometry, with parts and bolted joints counted from the model',
    'The step player moves each part along its real removal direction, found by collision tests',
    'Nothing can be approved while a difference is open; each finding is accepted, resolved or dismissed with a comment',
    'Four-eyes rule: the person who submits a procedure can never approve it',
    'Where used: a changed part shows at once which assemblies and procedures use it, and whether they are approved',
    'Light and dark themes, both checked for accessibility (WCAG 2.2 AA)',
  ],
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/assembly-procedure-workbench/01.webp',
      alt: 'Assembly Workbench run overview with counts and checks',
      caption:
        'Run overview — the drawing and the model agree: part numbers, parts, bolted joints, procedure steps and quality checks',
    },
    {
      src: '/images/projects/assembly-procedure-workbench/02.webp',
      alt: '3D workspace with assembly tree, model and inspector',
      caption: '3D workspace — the assembly tree, the model and an inspector',
    },
    {
      src: '/images/projects/assembly-procedure-workbench/03.webp',
      alt: 'Step player moving a part along its removal direction',
      caption: 'Step player — each part moves along its real removal direction, found by collision tests on the solids',
    },
    {
      src: '/images/projects/assembly-procedure-workbench/04.webp',
      alt: 'Review panel with open findings blocking approval',
      caption: 'Review — nothing can be approved while a finding is open; each one is accepted, resolved or dismissed with a comment',
    },
    {
      src: '/images/projects/assembly-procedure-workbench/05.webp',
      alt: 'Run on a poor scan read by the local vision model',
      caption: 'A poor scan with no text layer — the local vision model reads the parts list from the pixels, and the run says so',
    },
    {
      src: '/images/projects/assembly-procedure-workbench/06.webp',
      alt: 'Pump skid run overview with part and step counts',
      caption: 'A duty/standby pump skid — 316 parts and 30 part numbers, with 52 disassembly and 53 assembly steps',
    },
    {
      src: '/images/projects/assembly-procedure-workbench/07.webp',
      alt: 'Where-used search results for a part number',
      caption: 'Where used — find a part in every project and run, and see whether the procedures that use it are approved',
    },
  ],
  videoSrc: '/videos/assembly-procedure-workbench/demo.mp4',
  videoNarration:
    'A ten-minute tour: offline operation, projects and runs, the 3D workspace and step player, a drawing revision with mistakes and its findings, review and four-eyes approval, a poor scan read by the local vision model, a large pump skid, where-used search, and accessible light and dark themes.',
};
