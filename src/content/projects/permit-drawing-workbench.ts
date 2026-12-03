import type { Project } from './types';

export const permitDrawingWorkbench: Project = {
  id: 'permit-drawing-workbench',
  category: 'Permit Drawing Automation',
  capabilities: ['python', 'cad', 'civil-gis', 'validation', 'ai'],
  status: 'Proof of concept',
  title:
    'Permit Drawing Workbench – Automated Residential Permit Drawing Sets from Hover CAD Exports, with Verified Inputs and Built-In QA',
  shortTitle: 'Automated CAD Drawing Generation & Permit Drawing Workbench',
  summary:
    'A proof-of-concept drawing engine and web workbench that turns a Hover CAD export (DXF or DWG) of an existing house into a seven-sheet permit drawing set for a proposed addition — with units and north verified up front and every QA result reported, not hidden.',
  stack: 'Python drawing engine and CLI, web workbench, DXF/DWG/PDF output',
  problem:
    'Permit drawings for small residential additions, such as a detached garage, are mostly redrawing: the existing plans and elevations are traced from a capture of the house, the proposed structure is added, and a sheet set is laid out to the company’s standard. It is slow, and a mistake in units, north orientation or the lot boundary carries through every sheet.',
  approach:
    'Built a drawing engine with a five-step web workbench: import and verify the Hover export (units checked against plausible building sizes; north entered with its basis rather than guessed); define the lot and the proposed garage parametrically; generate the set to a selectable company standard; review screen previews and the plotted sheets; and decide every QA finding before download. An optional AI assist proposes changes in plain language, which the engine validates before applying. The same engine runs from the command line.',
  technology:
    'Python drawing engine and CLI, DXF/DWG import, parametric proposed geometry, company drawing standards (sheet sizes, layers, title blocks), plotted PDF output, DXF, DWG, PDF and manifest export, automated QA checks, optional AI-assisted edits',
  outcome:
    'A complete seven-sheet drawing set in 4.4 seconds and the full package (DXF, DWG, PDF and manifest) in about 28 seconds, with 14 automated checks passed and 8 items explicitly reported as not checked for a professional to review. Built as a proof of concept on Hover’s public sample and synthetic site data; the output is not for permit submission.',
  metrics: [
    { value: '7', label: 'Sheets per permit set' },
    { value: '4.4 s', label: 'To generate the drawings' },
    { value: '14', label: 'Automated QA checks passed' },
  ],
  diagram: {
    nodes: ['Hover DXF/DWG', 'Import & Verify', 'Site & Design', 'Drawing Engine', 'Plotted Sheets', 'QA & Package'],
    caption: 'From a Hover export to a reviewed permit drawing package',
  },
  designConsiderations: [
    'Units detected from the file and checked against plausible building sizes before anything is drawn',
    'North orientation entered with its basis — never inferred silently',
    'Synthetic lot boundaries carry permanent provenance: distances to them are reported as clearances, never as setbacks',
    'Company drawing standards selectable per project, for example ARCH D or tabloid sheets with different layer conventions',
    'Plotted PDF reviewed at true sheet size with a 0.25 mm minimum line weight',
    'QA separates checks passed, findings to decide and items not checked, so nothing is implied to be verified',
    'The same engine runs from the command line for batch generation',
  ],
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/permit-drawing-workbench/01.webp',
      alt: 'Permit Workbench drawing set view with seven generated sheets',
      caption: 'Drawing set — seven sheets generated from the sample Hover export, with review status and screen preview',
    },
    {
      src: '/images/projects/permit-drawing-workbench/02.webp',
      alt: 'Import and verify step with unit plausibility and north reference',
      caption:
        'Import and verify — units checked against plausible building sizes, north entered with its basis, and the geometry found in the file',
    },
    {
      src: '/images/projects/permit-drawing-workbench/03.webp',
      alt: 'Site and proposed work step with lot boundary and garage parameters',
      caption:
        'Site and proposed work — a lot boundary with permanent provenance and a parametric detached garage (size, wall height, roof pitch, overhang, clearance)',
    },
    {
      src: '/images/projects/permit-drawing-workbench/04.webp',
      alt: 'Plotted permit sheet preview at ARCH D size',
      caption: 'Plotted sheet review — the monochrome PDF exactly as it prints at ARCH D size',
    },
    {
      src: '/images/projects/permit-drawing-workbench/05.webp',
      alt: 'Outputs and QA step with findings, checks and downloads',
      caption: 'Outputs and QA — findings to decide, automated checks, items not checked, and DXF, DWG, PDF and manifest downloads',
    },
    {
      src: '/images/projects/permit-drawing-workbench/06.webp',
      alt: 'Command-line run generating a full drawing set',
      caption: 'The same engine from the command line — one command generates the full drawing set and reports the QA results',
    },
  ],
  videoSrc: '/videos/permit-drawing-workbench/demo.mp4',
  videoNarration:
    'A walkthrough from a Hover sample export to a finished package: verifying units and north, defining the lot and the proposed garage, generating the seven-sheet set, reviewing screen and plotted sheets, deciding QA findings, switching to a second company standard, and running the same engine from the command line.',
};
