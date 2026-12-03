import type { Project } from './types';

export const cadMeasurementCloud: Project = {
  id: 'cad-measurement-cloud',
  category: 'Construction Tech & CAD Automation',
  capabilities: ['cad', 'pdf', 'ai'],
  title:
    'Cloud-Based CAD Measurement & Elevation Automation Platform – Wall System Quantification & AI-Integrated Documentation',
  shortTitle: 'CAD Measurement & Cloud Automation Platform',
  summary:
    'A hybrid CAD + cloud platform that parses floor plans for wall and storefront assemblies, extracts elevation measurements, syncs records for review, and exports structured PDFs with AI-assisted QA.',
  stack: 'AutoCAD API, cloud sync, PDF + AI review',
  problem:
    'Construction and facade engineering teams manually identified wall and storefront assemblies from floor plans, measured elevations by hand, transferred dimensions into spreadsheets or PDFs, validated via repeated manual review, and coordinated fabrication data across disconnected systems. The workflow was time-consuming, error-prone, difficult to scale on large projects, and hard to standardize between teams.',
  approach:
    'Contributed to the design and automation architecture of a hybrid CAD + cloud platform that converts architectural floor plans into structured wall/elevation documentation. The pipeline combines a CAD geometry parsing and wall detection engine (system IDs such as ST-100, ST-300, ST-410), rule-based elevation and measurement extraction with grid/laser alignment, cloud project synchronization with validation and approval workflows, and intelligent PDF export with AI-assisted summarization and Q&A for faster QA/QC.',
  technology:
    'AutoCAD API / Autodesk integration, rule-based spatial analysis, measurement automation logic, cloud database synchronization, PDF generation engine, AI-assisted document processing, web-based review and validation interface',
  outcome:
    'Reduced manual elevation measurement time by 60–80%, minimized dimension transfer errors, accelerated façade and shop drawing preparation, standardized wall system documentation, enabled centralized approval workflows, and improved fabrication readiness.',
  metrics: [
    { value: '60–80%', label: 'Measurement time saved' },
    { value: '4', label: 'Platform subsystems' },
    { value: '100%', label: 'Cloud-synced records' },
  ],
  diagram: {
    nodes: [
      'Floor Plan',
      'Geometry Parser',
      'Wall Classification',
      'Measurement Engine',
      'Cloud Database',
      'PDF Generator',
      'AI Review',
    ],
    caption:
      'Automated elevation extraction pipeline integrated with cloud validation and AI-assisted documentation',
  },
  designConsiderations: [
    'CAD wall detection: load floor plans, parse geometry boundaries, map assemblies to structured project records',
    'Automated elevation extraction: widths, heights, panel segmentation, and dimension fields per wall module',
    'Cloud sync: dashboards, element-level records, remote review, validation workflows, version history',
    'PDF + AI layer: structured exports with summarization, measurement Q&A, and semantic drawing interpretation',
    'Modular architecture scalable across curtain wall, storefront, prefab, BIM takeoff, and modular manufacturing',
  ],
  codeSnippet: {
    language: 'csharp',
    lines: [
      'var walls = WallDetector.FindBySystemId(',
      '  modelSpace, new[] { "ST-100", "ST-300", "ST-410" });',
      '',
      'var measurements = MeasurementEngine.ExtractElevations(',
      '  walls, project.GridRules);',
      '',
      'await CloudSync.PushRecordsAsync(projectId, measurements);',
      'var pdf = PdfExporter.BuildElevationPackage(measurements);',
    ],
  },
  images: [
    {
      src: '/images/projects/cad-measurement-cloud/01.png',
      alt: 'CAD floor plan with wall elements highlighted',
      caption: 'CAD floor plan with automated wall element detection and project synchronization',
    },
    {
      src: '/images/projects/cad-measurement-cloud/02.png',
      alt: 'Dashboard showing measured wall list',
      caption: 'Elevation measurement workflow showing dimension extraction and validation tools',
    },
    {
      src: '/images/projects/cad-measurement-cloud/03.png',
      alt: 'PDF export preview of elevation documentation',
      caption: 'AI-assisted PDF review interface for engineering documentation analysis',
    },
  ],
  videoSrc: '/videos/cad-measurement-cloud/demo.mp4',
  videoNarration:
    'What you’re seeing is an automated elevation extraction pipeline integrated with a cloud-based validation system. Architectural floor plans are parsed for wall and storefront assemblies, measurements are generated directly from drawing geometry, synced to a centralized project dashboard for review and approval, and exported as structured documentation—with AI-assisted QA on top of traditional engineering deliverables.',
};
