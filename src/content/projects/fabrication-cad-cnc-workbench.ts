import type { Project } from './types';

export const fabricationCadCncWorkbench: Project = {
  id: 'fabrication-cad-cnc-workbench',
  category: 'Fabrication CAD/CAM Automation',
  capabilities: ['python', 'cad', 'validation', 'fabrication'],
  status: 'Proof of concept',
  title:
    'fabgen – From an Excel Order to Validated Production Drawings and CNC Files for Stone Vanity Tops',
  shortTitle: 'Parametric Fabrication Workbench (Excel-to-CAD/CNC)',
  summary:
    'A proof-of-concept workbench that turns an Excel order for quartz vanity tops into validated, dimensioned production drawings, a 3D view and per-part CNC files for a stone router or waterjet — blocking anything that would fail in production.',
  stack: 'Python CAD/CNC generation engine, web workbench, Excel integration',
  problem:
    'Fabricators of stone vanity tops redraw every order: each top, sink cut-out, tap hole and backsplash is drawn and dimensioned, checked against fabrication rules and programmed for the CNC machine. Mistakes such as a tap hole too close to a sink are often found only at the machine.',
  approach:
    'Built a workbench that reads the Excel order and validates every item against configurable fabrication rules, naming the rule and the exact order row — for example a tap hole 7.5 mm from the sink cut-out where 35 mm is required. One-click fixes are verified before they are offered, and edits update the drawing, 3D view and CNC preview live. Valid items generate dimensioned drawings from the fabrication datums with a completed title block, plus one CNC DXF per machined part, coloured by machining layer, for the selected machine profile.',
  technology:
    'Python, Excel order import and export, rule-based geometric validation, parametric vanity-top geometry, dimensioned production drawings (PDF), 3D preview, CNC DXF per part with machining layers, machine profiles (router, waterjet), run manifest, command line, automated tests',
  outcome:
    'One run generated the drawings and CNC files for every valid item — 16 files in the demo, one item with warnings — after an order line that would have drilled through a sink rim was blocked and fixed before production. The proof of concept is backed by 49 automated tests.',
  metrics: [
    { value: '16', label: 'Files generated in one run' },
    { value: '2', label: 'Machine profiles: router, waterjet' },
    { value: '49', label: 'Automated tests' },
  ],
  diagram: {
    nodes: ['Excel Order', 'Rule Validation', 'One-Click Fixes', 'Drawings & 3D', 'CNC DXF', 'ZIP Package'],
    caption: 'From an Excel order to validated drawings and machine-ready CNC files',
  },
  designConsiderations: [
    'Each finding names the rule and the exact order row, and explains why the item is blocked',
    'One-click fixes are verified before they are offered',
    'Blocked items produce no drawing or CNC file until they are fixed',
    'Dimensions come from the fabrication datums: sizes, sink positions, tap offsets, hole spacing and edge finishes',
    'One CNC DXF per machined part, coloured by machining layer: outer cut, sink cut-outs and drill holes',
    'Products, rules and machine profiles held as configuration; inch and millimetre input supported',
    'Run manifest with versions, source hash and ruleset; the edited order can be downloaded back to Excel',
  ],
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/fabrication-cad-cnc-workbench/01.webp',
      alt: 'Production drawing for a double vanity top with a title block',
      caption: 'Production drawing for a double vanity top, generated from the order with a completed title block',
    },
    {
      src: '/images/projects/fabrication-cad-cnc-workbench/02.webp',
      alt: 'Validation finding blocking an item for production',
      caption: 'Validation — VAN-02 is blocked: its tap hole is 7.5 mm from the sink cut-out where 35 mm is required',
    },
    {
      src: '/images/projects/fabrication-cad-cnc-workbench/03.webp',
      alt: '3D view with the offending tap hole highlighted',
      caption: 'In 3D the offending tap is red — it would be drilled through the sink rim',
    },
    {
      src: '/images/projects/fabrication-cad-cnc-workbench/04.webp',
      alt: 'Production drawing after the one-click fix',
      caption: 'After the one-click fix, VAN-02 is ready and its full production drawing appears',
    },
    {
      src: '/images/projects/fabrication-cad-cnc-workbench/05.webp',
      alt: 'CNC DXF previews coloured by machining layer',
      caption: 'One CNC DXF per machined part — top and backsplash — coloured by machining layer',
    },
    {
      src: '/images/projects/fabrication-cad-cnc-workbench/06.webp',
      alt: 'Machine profile switched for the same order',
      caption: 'Switching the machine profile — the same order can feed a stone router or a waterjet',
    },
    {
      src: '/images/projects/fabrication-cad-cnc-workbench/07.webp',
      alt: 'Run complete dialog listing generated files',
      caption: 'Run complete — drawings, CNC files and reports for all valid items, downloadable as one ZIP',
    },
  ],
  videoSrc: '/videos/fabrication-cad-cnc-workbench/demo.mp4',
  videoNarration:
    'A five-minute walkthrough of the proof of concept: uploading an Excel order, the validation that blocks an unsafe tap hole, the one-click fix and live editing, dimensioned drawings, the 3D view and CNC previews, switching machine profiles, and generating the full package for all valid items.',
};
