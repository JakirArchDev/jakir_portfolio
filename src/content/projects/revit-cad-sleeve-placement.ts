import type { Project } from './types';

export const revitCadSleevePlacement: Project = {
  id: 'revit-cad-sleeve-placement',
  category: 'Revit API & MEP Coordination',
  capabilities: ['revit'],
  title:
    'CAD-to-Revit Sleeve Placement Add-In – Layer-Based Sleeve Extraction from Linked CAD Files with Level and Family-Type Mapping',
  shortTitle: 'CAD-to-Revit Sleeve Placement Automation',
  summary:
    'A Revit add-in that reads sleeve geometry from a chosen layer of a linked CAD file and places the matching Revit sleeve families at the right level, so coordinated sleeve layouts no longer have to be redrawn by hand.',
  stack: 'Revit API (C#/.NET), WPF',
  problem:
    'Sleeve and penetration layouts often arrive as CAD drawings, with every sleeve drawn as a block on a dedicated layer. Recreating hundreds of them in Revit means placing each family by hand, choosing the right size and elevation every time, and re-checking the result against the drawing whenever it is revised.',
  approach:
    'Built a Revit add-in in C#/.NET that takes the linked CAD file, the sleeve layer and the placement level, reads the sleeve geometry on that layer, converts it to Revit internal units, and places the selected sleeve family types at each position. Sizes are mapped to family types, so a single run can place several sleeve sizes (for example 80 to 200 mm electrical sleeves).',
  technology:
    'Autodesk Revit 2024 API (C#/.NET), WPF dialog, linked CAD geometry extraction, layer filtering, unit conversion to Revit internal units, family type mapping, transaction management',
  outcome:
    'Sleeve layouts drawn in CAD become placed Revit families in one run per layer and level, ready to verify in 3D and coordinate with the rest of the model.',
  metrics: [
    { value: '1 run', label: 'Per CAD layer and level' },
    { value: '4 sizes', label: 'Placed in one run (80–200 mm)' },
    { value: 'CAD → Revit', label: 'Linked layer to placed families' },
  ],
  diagram: {
    nodes: ['Linked CAD', 'Layer Filter', 'Sleeve Geometry', 'Level & Elevation', 'Family Types', 'Placed Sleeves'],
    caption: 'Layer-based CAD sleeve geometry converted into placed Revit sleeve families',
  },
  designConsiderations: [
    'Only the chosen sleeve layer is read, so other content in the linked CAD file is ignored',
    'Placement level and elevation are set per run, matching how sleeves are coordinated floor by floor',
    'Sleeve sizes are mapped to Revit family types, so several sizes are placed in one run',
    'Units are converted explicitly from millimetres to Revit internal units',
    'Placed sleeves are verified in the Revit 3D view against the CAD underlay',
  ],
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/revit-cad-sleeve-placement/01.webp',
      alt: 'CAD-to-Revit Sleeve Placement overview card',
      caption:
        'Overview — choose the CAD source, layer, level and family types, then verify the placed sleeves in Revit',
    },
    {
      src: '/images/projects/revit-cad-sleeve-placement/02.webp',
      alt: 'Revit Import Instance Query dialog over a linked CAD file',
      caption: 'Revit’s Import Instance Query confirming the layer of the sleeve blocks in the linked CAD file',
    },
    {
      src: '/images/projects/revit-cad-sleeve-placement/03.webp',
      alt: 'Sleeve Placement dialog with layer, level and family type selection',
      caption:
        'The add-in’s Sleeve Placement dialog — CAD file, sleeve layer, level and the sleeve family types to place, with the C# source open in Visual Studio alongside',
    },
    {
      src: '/images/projects/revit-cad-sleeve-placement/04.webp',
      alt: 'Sleeve families placed in a Revit view',
      caption: 'Sleeve families placed in Revit at the positions of the CAD sleeve geometry',
    },
  ],
  videoSrc: '/videos/revit-cad-sleeve-placement/demo.mp4',
  videoNarration:
    'Shows the add-in running in Revit 2024 next to its C# source in Visual Studio: the linked CAD file is queried for its sleeve layer, the Sleeve Placement dialog is filled in with the layer, level and sleeve family types, and the placed sleeves are checked in 3D.',
};
