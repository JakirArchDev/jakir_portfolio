import type { Project } from './types';

export const geospatialBimIntegration: Project = {
  id: 'geospatial-bim-integration',
  category: 'GIS–BIM Coordination',
  capabilities: ['civil-gis', 'revit'],
  title:
    'Geospatial-to-BIM Integration Workflow – GIS-Referenced Site Alignment & Shared Coordinate Automation in Revit',
  shortTitle: 'Geospatial BIM Integration & Coordinate Transformation',
  summary:
    'A repeatable GIS-to-Revit shared-coordinate workflow that locks site location, survey/base points, and true north so linked disciplines stay aligned.',
  stack: 'Revit Shared Coordinates, GIS/map referencing',
  problem:
    'Large BIM programs often suffer from base-point errors, rotated links, survey mismatches, and GIS/BIM drift between civil and building teams. Without reliable georeferencing, linked models misalign, survey imports shift, clash detection becomes unreliable, and GPS-based field layout is compromised.',
  approach:
    'Designed a repeatable workflow that ties map/GIS site reference to Revit shared coordinates. The process establishes verified site location, configures survey/project base points and true north, integrates CAD survey and consultant references, and validates grid/model orientation propagation across linked files for consistent discipline alignment.',
  technology:
    'Autodesk Revit, Shared Coordinates, Survey Point & Project Base Point management, GIS/map referencing, CAD survey import workflows, multi-model linking alignment, True North vs Project North configuration',
  outcome:
    'Eliminated cross-discipline coordinate drift, reduced model shifting during linking, improved GIS–BIM integration reliability, enabled GPS-based construction layout checks, and increased clash detection consistency for site-scale coordination.',
  metrics: [
    { value: '100%', label: 'Shared-coordinate alignment' },
    { value: '0', label: 'Manual re-link shifts (target)' },
    { value: 'Multi', label: 'Disciplines aligned' },
  ],
  diagram: {
    nodes: [
      'Map/GIS',
      'Coord. Selection',
      'Shared Setup',
      'Survey Import',
      'Model Alignment',
      'Multi-Discipline',
    ],
    caption: 'Geospatial reference to shared-coordinate BIM alignment workflow',
  },
  designConsiderations: [
    'Verify project footprint and regional coordinate zone before model setup',
    'Configure geographic location, survey point, base point, and true north consistently',
    'Use mapped survey/CAD references to prevent translation and rotation drift in links',
    'Validate grid orientation and shared-coordinate propagation to consultant models',
    'Keep architecture, structure, MEP, and civil models aligned in one federated reference frame',
    'Document workflow as a reusable project-start standard for infrastructure and campus programs',
  ],
  codeSnippet: {
    language: 'text',
    lines: [
      'Map/GIS -> Coordinate Selection -> Shared Coordinate Setup',
      'Survey/CAD Import -> Grid Validation -> Linked Model Publish',
      'Federated Check -> Clash/Field Layout Verification',
    ],
  },
  images: [
    {
      src: '/images/projects/geospatial-bim-integration/01.png',
      alt: 'GIS map aligned with BIM site reference',
      caption: 'Selecting the real-world project location from satellite maps',
    },
    {
      src: '/images/projects/geospatial-bim-integration/02.png',
      alt: 'Geospatial schema and shared coordinate mapping',
      caption: 'Configuring geographic coordinates inside the BIM model',
    },
  ],
  videoSrc: '/videos/geospatial-bim-integration/demo.mp4',
  videoNarration:
    'This workflow ensures that BIM models inherit true geographic positioning, enabling accurate survey alignment and cross-discipline coordination.',
};
