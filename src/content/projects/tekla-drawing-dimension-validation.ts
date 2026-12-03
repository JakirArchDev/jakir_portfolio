import type { Project } from './types';

export const teklaDrawingDimensionValidation: Project = {
  id: 'tekla-drawing-dimension-validation',
  category: 'Tekla Drawing QA',
  capabilities: ['validation'],
  title:
    'Absolute Dimension Checking – Batch Validation of Missing Dimensions in Tekla Assembly Drawings with CSV Reports',
  shortTitle: 'Tekla Engineering Drawing Dimension Validation Tool',
  summary:
    'A Tekla drawing validation tool that checks the drawings selected in Document Manager for missing dimensions — on parts, on holes and at dimension start points — and writes the findings to CSV reports for correction.',
  stack: 'Tekla Open API (.NET), CSV reporting',
  problem:
    'Missing dimensions in steel assembly drawings are usually found by a checker reading each sheet, or later by the fabricator. Checking hundreds of drawings by eye before issue is slow, and every missed dimension risks an RFI or a shop error.',
  approach:
    'Developed a validation tool that runs on the drawings selected in Tekla’s Document Manager, checks each one for missing dimensions, and exports the findings as CSV reports — missing part dimensions, missing hole dimensions and dimension start-point errors — so the detailer can open each listed drawing and fix it.',
  technology:
    'Tekla Structures Open API (.NET), Document Manager selection, drawing dimension analysis, CSV report export',
  outcome:
    'Drawings are checked as a batch before issue, and every missing dimension is listed by drawing and part mark in a report instead of being found by eye.',
  metrics: [
    { value: '6', label: 'Drawings checked in one run' },
    { value: '3', label: 'Checks: parts, holes, start points' },
    { value: 'CSV', label: 'Reports for correction' },
  ],
  diagram: {
    nodes: ['Document Manager', 'Selected Drawings', 'Dimension Checks', 'CSV Reports', 'Fix & Re-check'],
    caption: 'Batch dimension validation for Tekla drawings before issue',
  },
  designConsiderations: [
    'Works on the drawings selected in Tekla’s Document Manager, so checking fits the existing issue workflow',
    'Separate checks for missing part dimensions, missing hole dimensions and dimension start-point errors',
    'Findings written to CSV reports that open directly in Excel',
    'Each finding identified by its part mark, so it can be located and fixed in the drawing editor',
  ],
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/tekla-drawing-dimension-validation/01.webp',
      alt: 'Tekla assembly drawing with dimension strings',
      caption: 'An assembly drawing with the dimension strings the tool checks',
    },
    {
      src: '/images/projects/tekla-drawing-dimension-validation/02.webp',
      alt: 'Absolute Dimension Checking dialog over Tekla Document Manager',
      caption: 'Absolute Dimension Checking — choose the checks and run them on the drawings selected in Document Manager',
    },
    {
      src: '/images/projects/tekla-drawing-dimension-validation/03.webp',
      alt: 'Tekla Document Manager listing assembly drawings',
      caption: 'Document Manager — the assembly drawings selected for validation',
    },
    {
      src: '/images/projects/tekla-drawing-dimension-validation/04.webp',
      alt: 'Assembly drawing open in the Tekla drawing editor',
      caption: 'An assembly drawing opened in the drawing editor to review and fix the reported dimensions',
    },
  ],
};
