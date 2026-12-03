import type { Project } from './types';

export const revitClashCoordination: Project = {
  id: 'revit-clash-coordination',
  category: 'BIM Coordination & VDC',
  capabilities: ['validation', 'revit'],
  title:
    'Revit BIM Coordination Automation Add-In – Intelligent Clash Detection & Structured Review Workflow System',
  shortTitle: 'Revit Clash Detection & Engineering Validation Add-In',
  summary:
    'A Revit API add-in that automates geometry-based clash detection and structured in-Revit review with status tracking, batch multi-floor runs, and 3D zoom-to-clash navigation.',
  stack: 'Revit API (C#), WPF, solid intersection',
  problem:
    'Coordination teams on large BIM projects manually navigate 3D models floor-by-floor to find pipe-vs-beam, duct-vs-structure, and equipment clearance conflicts — or rely on external Navisworks exports with repeated back-and-forth cycles. Handling hundreds or thousands of clashes across multi-floor high-rise, hospital, or industrial buildings is time-consuming, error-prone, and difficult to scale under tight deadlines.',
  approach:
    'Developed a Revit API add-in (C#/.NET) that automates geometry-based clash detection and provides a structured WPF review interface inside Revit. The system scans selected discipline categories using bounding boxes and solid intersection checks, stores clashes in a structured dataset, and enables filtered review with status tracking, batch multi-floor processing, and automated 3D navigation with isolation, highlighting, and zoom-to-clash.',
  technology:
    'Revit API (C#), .NET Framework, WPF, FilteredElementCollector, GeometryElement & Solid intersection, BoundingBoxXYZ filtering, transaction/sub-transaction handling, view-specific element isolation',
  outcome:
    'Reduced manual coordination time by 50–70%, accelerated clash review cycles, improved multi-discipline clarity, reduced downstream RFIs and field conflicts, and enabled scalable clash management for large coordinated models.',
  metrics: [
    { value: '50–70%', label: 'Coordination time saved' },
    { value: '4', label: 'Workflow modules' },
    { value: '1000+', label: 'Clashes per model' },
  ],
  diagram: {
    nodes: [
      'Model',
      'Category Filter',
      'Intersection',
      'Clash Dataset',
      'Review UI',
      '3D Navigation',
    ],
    caption: 'Automated clash detection with structured in-Revit review and 3D navigation',
  },
  designConsiderations: [
    'Clash engine: solid intersection, bounding-box pre-filter, category pairs, and clearance tolerance rules',
    'Review UI: sortable tables, search, discipline grouping, Open / Reviewed / Resolved status tracking',
    'Navigation: zoom-to-element, temporary isolation, section box focus, and color highlighting',
    'Batch coordination: multi-floor runs, issue grouping by discipline, and systematic QA/QC workflows',
    'Modular architecture: detection engine, rule evaluator, review UI, navigation controller, data persistence',
    'Ideal for high-rise, healthcare, industrial, infrastructure, and enterprise VDC coordination teams',
  ],
  codeSnippet: {
    language: 'csharp',
    lines: [
      'var pairs = ClashRuleSet.GetEnabledPairs(rules);',
      'var clashes = ClashEngine.Detect(doc, pairs, toleranceMm);',
      '',
      'ClashRepository.Save(sessionId, clashes);',
      'NavigationController.ZoomToClash(doc, uidoc, clashes[0]);',
      'HighlightController.IsolateConflicts(doc, view, clashes[0]);',
    ],
  },
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/revit-clash-coordination/01.jpg',
      alt: 'Revit clash coordination ribbon and tools',
      caption: 'Custom Revit ribbon — clash detection and structured review entry point',
    },
    {
      src: '/images/projects/revit-clash-coordination/02.jpg',
      alt: 'Discipline category and clash pair configuration',
      caption: 'Category filters — structural vs MEP and custom rule-defined conflict pairs',
    },
    {
      src: '/images/projects/revit-clash-coordination/03.jpg',
      alt: 'Clash detection tolerance and scan settings',
      caption: 'Detection settings — clearance tolerances and geometry intersection options',
    },
    {
      src: '/images/projects/revit-clash-coordination/04.jpg',
      alt: 'Clash results table in WPF UI',
      caption: 'Structured clash dataset — sortable results table with discipline metadata',
    },
    {
      src: '/images/projects/revit-clash-coordination/05.jpg',
      alt: 'Clash filtering and status tracking',
      caption: 'Review workflow — filtering, search, and Open / Reviewed / Resolved status',
    },
    {
      src: '/images/projects/revit-clash-coordination/06.jpg',
      alt: '3D view with clash highlighting',
      caption: 'Visual highlighting — conflicting elements isolated in dense BIM environments',
    },
    {
      src: '/images/projects/revit-clash-coordination/07.jpg',
      alt: 'Zoom to clash with section box focus',
      caption: '3D navigation — zoom-to-element, section box, and camera focus on conflict',
    },
    {
      src: '/images/projects/revit-clash-coordination/08.jpg',
      alt: 'Batch multi-floor clash processing',
      caption: 'Batch coordination — multi-floor clash generation and discipline grouping',
    },
    {
      src: '/images/projects/revit-clash-coordination/09.jpg',
      alt: 'Clash review summary and coordination report',
      caption: 'Coordination summary — reviewed clashes and QA/QC progress tracking',
    },
  ],
  videoSrc: '/videos/revit-clash-coordination/demo.mp4',
  videoNarration:
    'This add-in scans selected discipline categories using solid intersection checks and stores clash objects in a structured dataset with navigable 3D highlighting.',
};
