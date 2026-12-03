import type { Project } from './types';

export const aiRevitWallPanelization: Project = {
  id: 'ai-revit-wall-panelization',
  category: 'BIM-to-Fabrication Automation',
  capabilities: ['ai', 'revit', 'fabrication'],
  title:
    'AI-Assisted Revit Wall Panelization System – Automated Façade Segmentation & Prefabrication Parameter Engine',
  shortTitle: 'AI-Assisted Revit Wall Panelization',
  summary:
    'A Revit add-in that segment walls into fabrication-friendly panels with opening-aware logic and AI-assisted bulk metadata for prefab readiness.',
  stack: 'Revit API (C#), WPF, AI-assisted metadata',
  problem:
    'Prefab and modular workflows require wall systems to be segmented into fabrication-friendly panels, aligned around doors/windows, constrained to standard dimensions, and assigned consistent fabrication metadata. Doing this manually across large residential or commercial projects is slow, error-prone, and difficult to standardize—especially with variable lengths, opening interruptions, corners, and edge conditions.',
  approach:
    'Developed a Revit API add-in (C#/.NET) that performs boundary-aware wall segmentation with opening-aware logic, then applies rule-driven and AI-assisted bulk metadata assignment. A configuration UI selects panel templates, dimensional rules, naming conventions, and thresholds; batch processing with transaction grouping generates standardized, production-ready panelized assemblies directly from BIM walls.',
  technology:
    'Autodesk Revit API (C#/.NET), WPF UI, wall splitting & family replacement, geometry boundary extraction, door/window detection, parametric family manipulation, rule-based configuration engine, AI-assisted metadata assignment, transaction/regeneration management',
  outcome:
    'Reduced manual wall segmentation time by 70–85%, standardized façade panel dimensions, eliminated inconsistent parameter assignments, improved prefabrication readiness, and reduced QA/QC time related to panel inconsistencies.',
  metrics: [
    { value: '70–85%', label: 'Segmentation time saved' },
    { value: 'Opening-aware', label: 'Panel logic' },
    { value: 'Batch', label: 'Multi-wall processing' },
  ],
  diagram: {
    nodes: [
      'Wall Selection',
      'Geometry Analyzer',
      'Segmentation Engine',
      'Opening Handler',
      'AI Param Engine',
      'Panel Placement',
    ],
    caption: 'Façade panelization from wall selection to fabrication-ready panel placement',
  },
  designConsiderations: [
    'Boundary-aware segmentation normalizes lengths to fabrication panel constraints',
    'Opening-aware logic adapts panel splits around doors/windows to prevent conflicts',
    'Corner transitions and edge conditions handled to maintain consistent panel joins',
    'Rule-based configuration for templates, widths/heights, naming, and thresholds',
    'AI-assisted bulk parameter assignment for consistent metadata across all generated panels',
    'Batch processing with transaction grouping and progress feedback for stability at scale',
  ],
  codeSnippet: {
    language: 'csharp',
    lines: [
      'var walls = WallSelection.GetExterior(doc, selection);',
      'var rules = PanelizationRules.Load(config);',
      '',
      'using (var tx = new TransactionGroup(doc, \"Panelize Façade\"))',
      '{',
      '  tx.Start();',
      '  var panels = SegmentationEngine.SplitWalls(walls, rules);',
      '  AiMetadataEngine.Apply(panels, rules.MetadataSchema);',
      '  PanelPlacer.ReplaceOrPlaceFamilies(doc, panels, rules.FamilyMap);',
      '  tx.Assimilate();',
      '}',
    ],
  },
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/ai-revit-wall-panelization/01.png',
      alt: 'BIM wall model prepared for automated panel processing',
      caption: 'BIM wall model prepared for automated panel processing',
    },
    {
      src: '/images/projects/ai-revit-wall-panelization/02.png',
      alt: 'AI-assisted wall panel splitting and parameter assignment',
      caption: 'AI-assisted wall panel splitting and parameter assignment',
    },
    {
      src: '/images/projects/ai-revit-wall-panelization/03.png',
      alt: 'Final modular wall panel layout generated automatically',
      caption: 'Final modular wall panel layout generated automatically',
    },
  ],
  videoSrc: '/videos/ai-revit-wall-panelization/demo.mp4',
  videoNarration:
    'This add-in applies boundary-aware segmentation logic, handles opening constraints, and uses AI-assisted metadata assignment to generate fabrication-ready panels.',
};
