import type { Project } from './types';

export const bimAnalysis4dPlanning: Project = {
  id: 'bim-analysis-4d-planning',
  category: 'BIM Intelligence & 4D Planning',
  capabilities: ['python', 'ai', 'openbim'],
  title:
    'BIM Analysis & 4D Planning Platform with High-Performance IFC Extraction & Logistics Analytics',
  shortTitle: 'BIM Analysis & 4D Planning Platform',
  summary:
    'A full-stack BIM intelligence platform that extracts large MEP IFC models quickly, classifies elements with AI, maps BIM to schedules for 4D planning, and surfaces logistics analytics in an Autodesk-style UI.',
  stack: 'xBIM/.NET 8, React, Node.js, Groq AI',
  problem:
    'Large MEP IFC models — 100k+ elements, 200–280 MB per file — took 10+ minutes to extract across four discipline files. Construction teams needed all standard attributes, property sets, and volume data under five minutes per model set, meaningful volume coverage without sacrificing classification quality, and a production-grade UI for logistics and 4D scheduling workflows.',
  approach:
    'Contributed performance engineering on the xBIM/.NET 8 IFC extraction pipeline with tiered volume strategies (QSet → analytical extrusion → tessellation fallback), shape-volume deduplication, pre-indexed property sets, and configurable fast/balanced/accurate extraction modes. Rebuilt the React frontend with an Autodesk Construction Cloud–inspired design system and integrated the full pipeline: IFC upload, signature generation, AI classification, BIM–schedule mapping, analytics dashboards, and factor-based logistics planning.',
  technology:
    'C# / .NET 8, xBIM Toolkit, Node.js, Express, WebSocket progress streaming, React 18, Vite, Tailwind CSS, shadcn/ui, Python 3, Groq API, JSON/JSONL, DuckDB, Excel schedule import, Recharts, Framer Motion',
  outcome:
    'Cut single-file HVAC extraction from 10+ minutes to ~1 min 17 s on a 103,922-element model, achieved 99.1% volume coverage on physical elements, reframed misleading aggregate metrics for client reporting, and delivered a production-ready Autodesk-style UI across nine application pages.',
  metrics: [
    { value: '~1m 17s', label: '103k-element HVAC extract' },
    { value: '99.1%', label: 'Physical element volume' },
    { value: '73%', label: 'Geometry reuse (MEP cache)' },
  ],
  diagram: {
    nodes: [
      'React UI',
      'Node.js API',
      'xBIM Processor',
      'AI Pipeline',
      '4D Mapping',
      'Analytics',
    ],
    caption:
      'IFC ingestion through extraction, classification, schedule mapping, and logistics analytics',
  },
  designConsiderations: [
    'Tiered volume extraction: QSet → analytical extrusion → tessellation fallback with env-tunable modes',
    'Shape-volume deduplication cache — 73% geometry reuse on repeated MEP families',
    'Pre-indexed property sets — one model-level pass instead of per-element LINQ walks',
    'Server-side concurrency gate prevents CPU/RAM thrashing on parallel IFC uploads',
    'BIM signature generation deduplicates 100k+ objects into classifiable groups to reduce AI cost',
    'AI classification pipeline: Groq LLM stages for gewerk, taxonomy, and floor-zone mapping',
    'BIM ↔ schedule mapping connects building elements to construction tasks for 4D planning',
    'Factor-based planning derives logistics demand from project factors without a BIM model',
    'Autodesk-style UI: dark chrome shell, ribbon navigation, project browser sidebar, status bar',
  ],
  codeSnippet: {
    language: 'csharp',
    lines: [
      '// Tiered volume: QSet → extrusion → tessellation fallback',
      'var volume = VolumeExtractor.Extract(element, mode);',
      'if (volume == null && mode >= ExtractionMode.Balanced)',
      '  volume = AnalyticalExtrusion.TryCompute(element);',
      'if (volume == null && mode == ExtractionMode.Accurate)',
      '  volume = TessellationFallback.Compute(element);',
      '',
      'ShapeVolumeCache.Store(element.GlobalId, volume);',
      'PropertySetIndex.WriteAttributes(writer, element);',
    ],
  },
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/bim-analysis-4d-planning/01.png',
      alt: 'BIM Analysis home dashboard with IFC upload and factor-based planning',
      caption:
        'Home dashboard — IFC model analysis or factor-based logistics planning entry points',
    },
    {
      src: '/images/projects/bim-analysis-4d-planning/02.png',
      alt: 'IFC file upload interface for xBIM extraction',
      caption: 'BIM Processing — multi-file IFC upload with xBIM extraction or pre-processed JSON input',
    },
    {
      src: '/images/projects/bim-analysis-4d-planning/03.png',
      alt: 'Pipeline progress showing extraction, signature, and classification stages',
      caption:
        'Processing pipeline — 20,654 objects extracted with live signature and taxonomy classification progress',
    },
    {
      src: '/images/projects/bim-analysis-4d-planning/04.png',
      alt: 'Analytics and insights LKW configuration per trade',
      caption:
        'Analytics & Insights — LKW logistics configuration, material distribution, and trade-specific correction factors',
    },
    {
      src: '/images/projects/bim-analysis-4d-planning/05.png',
      alt: 'Full pipeline data processing with schedule and BIM file upload',
      caption:
        'Full Pipeline — combined Excel schedule and optional IFC upload for end-to-end 4D planning workflow',
    },
  ],
  videoNarration:
    'Full-stack BIM intelligence platform that ingests IFC models, extracts and classifies building elements via xBIM and AI pipelines, maps BIM data to construction schedules for 4D planning, and surfaces logistics analytics through an Autodesk-style web interface.',
};
