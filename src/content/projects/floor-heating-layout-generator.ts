import type { Project } from './types';

export const floorHeatingLayoutGenerator: Project = {
  id: 'floor-heating-layout-generator',
  category: 'MEP Design Automation',
  capabilities: ['python', 'cad', 'validation'],
  status: 'Client proof of concept',
  title:
    'Automated Floor-Heating Layout Generator – Room Detection, Circuit Routing and Manifold Sizing from Architectural DXF Drawings',
  shortTitle: 'Computational Geometry & Automated Floor-Heating Layout Generator',
  summary:
    'A CAD-independent engine and workflow UI that reads a real Norwegian architectural DXF, detects the rooms and generates a validated underfloor-heating layout — circuits, manifolds, quantities and drawings — ready for client review.',
  stack: 'Python geometry engine, web workflow UI, DXF/PDF export',
  problem:
    'Underfloor-heating layouts are drawn room by room on the architect’s plans: designers trace the heated areas, route each circuit, size and place the manifolds, and add up pipe lengths for the quantities. On a residential block with dozens of rooms this takes days, and the quantities rarely match the drawing exactly.',
  approach:
    'Built an engine that imports the architectural DXF, maps its layers, detects rooms and doors and compares each room’s measured area with the architect’s annotation, then generates serpentine and spiral circuits, clusters them onto manifolds and validates the result against coverage and spacing rules. Each circuit reports its geometry length plus a fixed allowance — the same split used in the PDF, the DXF labels and the quantity files.',
  technology:
    'Python, DXF import and layer mapping, room and door detection, area validation against annotations, circuit routing (serpentine and spiral), manifold clustering and port reconciliation, rule-based validation, quantities (CSV, JSON), DXF and PDF export, web workflow UI',
  outcome:
    'On a real architectural floor plan, the proof of concept detected 37 rooms, generated 32 circuits on 4 manifolds with about 1,955 m of pipe, passed all 7 gated metrics in its scorecard against the reference plan, and exported DXF, PDF and quantity files for client review.',
  metrics: [
    { value: '37', label: 'Rooms detected from the DXF' },
    { value: '32', label: 'Circuits on 4 manifolds' },
    { value: '7/7', label: 'Gated metrics passed' },
  ],
  diagram: {
    nodes: ['Architectural DXF', 'Layer Mapping', 'Room Detection', 'Circuit Routing', 'Manifolds', 'Validation & Export'],
    caption: 'From the architect’s DXF to a validated floor-heating layout and quantities',
  },
  designConsiderations: [
    'Rooms detected honestly: measured areas are compared with the architect’s annotations, and outliers such as balconies and terraces are excluded from heating with a stated reason',
    'Detected rooms drawn over the architect’s walls in the same coordinate frame, so reviewers can check them directly',
    'Door openings constrain room detection and act as portals for transport routing',
    'Manifolds clustered by location and port-reconciled: products, port numbers and cabinet models match the circuits actually assigned',
    'Reported pipe length = geometry + a fixed allowance, consistent across the PDF, DXF labels and quantity files',
    'A scorecard of gated metrics with measured values rehearses the acceptance check against the reference plan',
  ],
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/floor-heating-layout-generator/01.webp',
      alt: 'Floor-heating layout on the architectural plan with validation results',
      caption: 'Validation — coverage measured against the required minimum for each room, with the generated layout on the CAD underlay',
    },
    {
      src: '/images/projects/floor-heating-layout-generator/02.webp',
      alt: 'Rooms detected on the architectural CAD plan',
      caption:
        '37 rooms detected on the real CAD underlay — the architect’s walls in grey, detected rooms in colour, and the area check against the annotations',
    },
    {
      src: '/images/projects/floor-heating-layout-generator/03.webp',
      alt: 'Generated heating circuits and manifolds on the floor plan',
      caption:
        '32 circuits on 4 manifolds with about 1,955 m of pipe — serpentine and spiral patterns, dashed transport runs to the manifold cabinets, and a live validation summary',
    },
    {
      src: '/images/projects/floor-heating-layout-generator/04.webp',
      alt: 'Manifold list with products, ports and cabinets',
      caption: 'Manifolds clustered by location and port-reconciled — products, port numbers and cabinet models agree with the circuits assigned',
    },
    {
      src: '/images/projects/floor-heating-layout-generator/05.webp',
      alt: 'Circuit list with pattern, spacing and lengths',
      caption: 'Circuits — pattern, centre-to-centre spacing, geometry length plus a 2.00 m allowance, and the reported length',
    },
    {
      src: '/images/projects/floor-heating-layout-generator/06.webp',
      alt: 'Comparison scorecard of gated metrics',
      caption: 'Scorecard against the reference plan — 7 of 7 gated metrics pass, each with its measured value',
    },
  ],
  videoSrc: '/videos/floor-heating-layout-generator/demo.mp4',
  videoNarration:
    'Client demo of the proof of concept: a real Norwegian architectural DXF is imported, rooms and doors are detected and checked against the architect’s annotations, circuits and manifolds are generated and validated, and the DXF, PDF and quantity pack is exported with a scorecard against the reference plan.',
};
