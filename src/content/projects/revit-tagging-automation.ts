import type { Project } from './types';

export const revitTaggingAutomation: Project = {
  id: 'revit-tagging-automation',
  category: 'Revit API & BIM Documentation',
  capabilities: ['revit'],
  title:
    'Revit API Documentation Automation Add-In – Intelligent Multi-View Tagging & Overlap-Aware Annotation Engine',
  shortTitle: 'Revit Multi-View Tagging & Annotation Automation',
  summary:
    'A Revit API add-in that batch-tags walls, doors, windows, rooms, and family instances across many floor-plan views using configurable rules and overlap-aware spatial placement.',
  stack: 'Revit API (C#), .NET Framework, WPF',
  problem:
    'Documentation teams manually place wall, door, window, room, and family instance tags across dozens or hundreds of floor plan views and thousands of elements — consuming production time, producing overlapping unreadable tags, inconsistent layouts, and repeated QA cycles. Even minor plan changes force re-tagging or manual repositioning.',
  approach:
    'Designed and developed a Revit API add-in (C#/.NET) with a configurable rule-based tagging engine and batch view processor. The system places tags by category with filters and thresholds, processes multiple ViewPlans in grouped transactions, and applies bounding-box intersection checks with offset recalculation and leader repositioning to reduce overlap, leader crossing, and text stacking.',
  technology:
    'Revit API (C#), .NET Framework, WPF UI, FilteredElementCollector, IndependentTag API, BoundingBoxXYZ spatial analysis, transaction management, ViewPlan traversal',
  outcome:
    'Reduced manual tagging time by 70–90%, improved sheet readability via overlap management, standardized documentation across views, reduced QA cleanup effort, and increased scalability for large residential and multifamily projects.',
  metrics: [
    { value: '70–90%', label: 'Tagging time saved' },
    { value: '5', label: 'Tag categories' },
    { value: '100+', label: 'Views per batch' },
  ],
  diagram: {
    nodes: [
      'Views',
      'Element Collector',
      'Rule Evaluator',
      'Collision Detector',
      'Tag Placement',
      'Logging',
    ],
    caption: 'Batch floor-plan tagging with rule evaluation and overlap-aware placement',
  },
  designConsiderations: [
    'Intelligent placement for walls, doors, windows, rooms, and family instances with category and length filters',
    'Multi-view batch processing with FilteredElementCollector, transaction grouping, and rollback safety',
    'Overlap avoidance: BoundingBoxXYZ checks, offset recalculation, leader repositioning, orientation rules',
    'WPF rule UI: minimum wall length, orientation, leader visibility, offsets, priority, category inclusion',
    'Modular separation: UI configuration, rule evaluation, spatial collision logic, batch execution engine',
    'Ideal for architecture firms, BIM production teams, and documentation-heavy multifamily workflows',
  ],
  codeSnippet: {
    language: 'csharp',
    lines: [
      'using (var tx = new Transaction(doc, "Batch Tag Views"))',
      '{',
      '  tx.Start();',
      '  foreach (var view in selectedViews)',
      '  {',
      '    var elements = new FilteredElementCollector(doc, view.Id)',
      '      .WherePasses(categoryFilter).ToElements();',
      '    foreach (var el in elements)',
      '    {',
      '      if (!TagRules.ShouldTag(el, rules)) continue;',
      '      var tag = TagFactory.Create(doc, view, el, rules);',
      '      TagPlacementResolver.AvoidOverlap(tag, view, placedTags);',
      '    }',
      '  }',
      '  tx.Commit();',
      '}',
    ],
  },
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/revit-tagging-automation/01.jpg',
      alt: 'Revit add-in ribbon tab',
      caption: 'Custom Revit ribbon — batch tagging and rule configuration entry point',
    },
    {
      src: '/images/projects/revit-tagging-automation/02.jpg',
      alt: 'WPF rule configuration dialog',
      caption: 'WPF UI — category filters, thresholds, offsets, and tagging preferences',
    },
    {
      src: '/images/projects/revit-tagging-automation/03.jpg',
      alt: 'Floor plan before automated tagging',
      caption: 'Before — floor plan with no automated tags placed',
    },
    {
      src: '/images/projects/revit-tagging-automation/04.jpg',
      alt: 'Floor plan after automated tagging',
      caption: 'After — overlap-aware tags placed across wall, door, and window categories',
    },
    {
      src: '/images/projects/revit-tagging-automation/05.jpg',
      alt: 'Tag overlap resolution example',
      caption: 'Spatial logic — bounding-box checks and leader repositioning to reduce collisions',
    },
    {
      src: '/images/projects/revit-tagging-automation/06.jpg',
      alt: 'Multi-view batch selection',
      caption: 'Batch processor — multiple floor plan views selected for single-run execution',
    },
    {
      src: '/images/projects/revit-tagging-automation/07.jpg',
      alt: 'Tagging execution log and results',
      caption: 'Execution log — per-view tag counts, skipped elements, and completion status',
    },
  ],
  videoSrc: '/videos/revit-tagging-automation/demo.mp4',
  videoNarration:
    'This add-in iterates through selected floor plan views, evaluates element categories, applies rule-based filtering, and places overlap-aware tags using bounding box spatial logic.',
};
