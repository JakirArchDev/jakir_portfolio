import type { Project } from './types';

export const browserConstructionTakeoff: Project = {
  id: 'browser-construction-takeoff',
  category: 'Construction Takeoff Software',
  capabilities: ['pdf'],
  title:
    'PlanForge – Browser-Based Construction Takeoff with Sheet Indexing, Revision Compare and Assisted Symbol Counting',
  shortTitle: 'Browser Construction Takeoff & PDF Drawing Workbench',
  summary:
    'A browser-based takeoff workbench for estimators: sheet sets are indexed from their title blocks, quantities are measured by CSI code on calibrated drawings, revisions are compared side by side, repeated symbols are counted with assistance, and approved quantities flow to the estimating software.',
  stack: 'Web application, PDF plan viewer, CSI-coded takeoff',
  problem:
    'Takeoff for a bid means working through hundreds of PDF sheets: finding the right ones, measuring lengths, areas and counts at the correct scale, redoing the affected quantities when an addendum arrives, and re-keying totals into the estimating system. Desktop takeoff tools are expensive, single-user and disconnected from review.',
  approach:
    'Built PlanForge as a web workbench. Projects hold plan sets whose sheet index is read from the title blocks and published to the team. The takeoff canvas measures length, area, perimeter and counts by CSI code, with waste and assemblies, and scale regions allow a second scale on one sheet. Revisions are compared as an overlay or side by side, with earlier marks carried forward. Assist finds symbols like a boxed example or counts types from a legend or schedule — without auto-committing. Quantities are reviewed and approved before the cost bridge exports them.',
  technology:
    'Web application, PDF sheet viewer with calibration, title-block sheet indexing, CSI MasterFormat item library, length, area, perimeter and count measurement, scale regions, revision overlay and side-by-side compare, symbol search, legend and schedule counting, review workflow, activity timeline, CSV, JSON and TSV export',
  outcome:
    'A complete takeoff workflow in the browser, demonstrated end to end on sample tender sets: indexing, measuring, revision carry-forward, assisted counting (18 matching symbols found across the 7 sheets searched) and export to the estimating software as CSV, JSON or TSV.',
  metrics: [
    { value: '18', label: 'Symbols found (7 sheets searched)' },
    { value: '2', label: 'Revision views: overlay, side by side' },
    { value: '3', label: 'Export formats: CSV, JSON, TSV' },
  ],
  diagram: {
    nodes: ['Plan Sets', 'Sheet Index', 'Takeoff Canvas', 'Revision Compare', 'Review & Approve', 'Cost Bridge'],
    caption: 'From uploaded plan sets to approved quantities in the estimating system',
  },
  designConsiderations: [
    'Sheet numbers, titles and revisions read from title blocks, then confirmed and published as one index for the team',
    'Calibrated scale per sheet, plus scale regions for enlarged plans drawn at a different scale',
    'Quantities organised by CSI code, with waste, assemblies and material and labour rates',
    'Revisions compared as an overlay or side by side, with earlier takeoff marks carried forward to the new issue',
    'Assist suggestions never auto-commit: counts are created only after an explicit decision',
    'Review and approval before export — the estimate takes approved quantities only',
  ],
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/browser-construction-takeoff/01.webp',
      alt: 'PlanForge takeoff workbench with an area measurement on a floor plan',
      caption:
        'Takeoff workbench — an acoustic ceiling area measured on the ground floor plan, with items and quantities grouped by CSI code',
    },
    {
      src: '/images/projects/browser-construction-takeoff/02.webp',
      alt: 'Sheet index dialog with titles read from title blocks',
      caption:
        'Sheet index read from the title blocks — number, title, discipline, revision and issue date — confirmed and published to the team',
    },
    {
      src: '/images/projects/browser-construction-takeoff/03.webp',
      alt: 'Enlarged plan with its own scale region',
      caption: 'A second scale on one sheet — the enlarged plan at 1/4" = 1′-0″ gets its own scale region',
    },
    {
      src: '/images/projects/browser-construction-takeoff/04.webp',
      alt: 'Tender set and addendum compared side by side',
      caption: 'Revisions side by side — the tender set and Addendum 1 pan and zoom together, with carry-forward candidates listed',
    },
    {
      src: '/images/projects/browser-construction-takeoff/05.webp',
      alt: 'Assist panel finding symbols similar to a boxed example',
      caption: 'Find symbols like the one you box — Assist finds every similar diffuser on the sheet or across the set',
    },
    {
      src: '/images/projects/browser-construction-takeoff/06.webp',
      alt: 'Luminaire schedule boxed for counting by type',
      caption: 'Count a schedule’s types by their tags — Assist reads the luminaire schedule and counts each type on the plan',
    },
    {
      src: '/images/projects/browser-construction-takeoff/07.webp',
      alt: 'Cost bridge with assemblies and export options',
      caption: 'The cost bridge — assemblies and totals with markup, handed to the estimating software as CSV, JSON or TSV',
    },
  ],
  videoSrc: '/videos/browser-construction-takeoff/demo.mp4',
  videoNarration:
    'An 11-minute walkthrough of PlanForge: creating projects and publishing the sheet index, zooming, calibrating and measuring, a second scale on one sheet, reviewing and approving quantities, comparing an addendum as an overlay and side by side, assisted symbol and schedule counting, the cost bridge, and the team activity timeline.',
};
