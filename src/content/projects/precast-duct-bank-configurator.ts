import type { Project } from './types';

export const precastDuctBankConfigurator: Project = {
  id: 'precast-duct-bank-configurator',
  category: 'Precast Concrete Product Configuration',
  capabilities: ['python', 'cad', 'civil-gis', 'ai', 'fabrication'],
  title:
    'Precast Duct Bank Configurator – Parametric 3D Design, Shop Drawings, Quotes and Bills of Materials for Precast Concrete Duct Banks',
  shortTitle: 'Precast Duct-Bank Configurator & Utility Infrastructure Automation',
  summary:
    'A web configurator for precast concrete duct banks: pieces are designed parametrically in 3D, edited directly on the drawing and assembled into multi-piece runs, then exported as customer-ready drawings, quotes and bills of materials — with an AI assistant that changes the design from plain-language requests.',
  stack: 'Python, web application, 3D viewer, drawing and BOM export, AI assistant',
  problem:
    'Precast producers configure duct banks for each order: conduit sizes and spacing, concrete covers, reinforcement and lifting hardware. Every variant needs a new shop drawing, a quote and a bill of materials, usually produced in separate tools and checked by hand.',
  approach:
    'Built a configurator in which the piece is defined by parameters — overall size, conduit rows and columns, conduit sizes, concrete cover on each side, reinforcement and lifting — and updates live in a 3D model and a 2D drawing. Conduits can also be dragged on the drawing, with the distances to their neighbours updating and snapping. Assembly mode combines pieces into multi-piece runs; notes and standard terms are added to the sheet and the quote; and a describe-a-job assistant changes the design or explains settings from plain-language requests.',
  technology:
    'Python, web application, parametric precast geometry, 3D model viewer, 2D drawing generation with direct editing and snapping, multi-piece assemblies, quotes with standard notes and terms, bill of materials, PDF, DXF and JSON drawing export, BOM export to PDF, Excel and ERP (CSV), AI assistant for plain-language design changes',
  outcome:
    'A complete configure-to-quote workflow: one click exports the drawing set as PDF, DXF and JSON, the customer-ready sheet comes straight out of the configurator, and the bill of materials — 103 pieces for a 1,000 LF run in the demo — exports to PDF, Excel or the ERP.',
  metrics: [
    { value: '1 click', label: 'Drawing set: PDF, DXF, JSON' },
    { value: '103', label: 'Pieces in the demo BOM (1,000 LF)' },
    { value: '3', label: 'BOM exports: PDF, Excel, ERP' },
  ],
  diagram: {
    nodes: ['Parameters', '3D Model', '2D Drawing', 'Assemblies', 'Quote & BOM', 'PDF / DXF / ERP'],
    caption: 'Configure-to-quote workflow for precast concrete duct banks',
  },
  designConsiderations: [
    'Conduits defined as rows by columns with sizes and spacing; the concrete cover can differ on each side',
    'Direct editing on the drawing: drag a conduit and the distances to its neighbours update and snap to their lines',
    'Assembly mode turns the current piece into one piece of a multi-piece run',
    'Notes placed on the sheet; standard notes and terms switched on, edited or added in quotes',
    'The AI assistant proposes changes in plain language — nothing changes until the user confirms',
    'Exports for each downstream user: drawing set (PDF, DXF, JSON) and BOM (PDF, Excel, ERP CSV)',
  ],
  // The cover's 3D render sits low in the frame, so the card uses the workspace view instead.
  cardImage: '/images/projects/precast-duct-bank-configurator/02.webp',
  cardImageAlt: 'Precast duct bank configurator workspace with the 3D model and drawing previews',
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/precast-duct-bank-configurator/01.webp',
      alt: '3D model of a precast concrete duct bank piece',
      caption: '3D model of a precast duct bank piece with its conduit stubs and overall dimensions',
    },
    {
      src: '/images/projects/precast-duct-bank-configurator/02.webp',
      alt: 'Configurator workspace with conduit rows and columns',
      caption: 'Parametric design — conduits set as rows by columns, with the 3D model and drawing updating live',
    },
    {
      src: '/images/projects/precast-duct-bank-configurator/03.webp',
      alt: 'Conduit dragged on the end-view drawing with live distances',
      caption: 'Exact positions — drag a conduit on the drawing and the distances to its neighbours update and snap',
    },
    {
      src: '/images/projects/precast-duct-bank-configurator/04.webp',
      alt: 'Assembly mode with the current piece as part of an assembly',
      caption: 'Assembly mode — the current piece becomes one piece of a multi-piece assembly',
    },
    {
      src: '/images/projects/precast-duct-bank-configurator/05.webp',
      alt: 'Exported PDF drawing sheet for the customer',
      caption: 'The exported drawing sheet (PDF), ready for the customer',
    },
    {
      src: '/images/projects/precast-duct-bank-configurator/06.webp',
      alt: 'Bill of materials with export options',
      caption: 'Bill of materials for a 1,000 LF run, exportable as PDF, Excel or an ERP file',
    },
    {
      src: '/images/projects/precast-duct-bank-configurator/07.webp',
      alt: 'Describe-a-job assistant panel',
      caption: 'Describe a job — ask in plain words to change the design or find a setting',
    },
  ],
  videoSrc: '/videos/precast-duct-bank-configurator/demo.mp4',
  videoNarration:
    'A ten-minute tour of the configurator: the workspace and one-click export, parametric conduit layout, the 3D view, advanced mode with per-side covers, exact positioning on the drawing, notes, multi-piece assemblies, the exported sheet, quotes with standard terms, the bill of materials, and the plain-language assistant.',
};
