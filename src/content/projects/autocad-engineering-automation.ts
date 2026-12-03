import type { Project } from './types';

export const autocadEngineeringAutomation: Project = {
  id: 'autocad-engineering-automation',
  category: 'AutoCAD Engineering Automation',
  capabilities: ['cad'],
  title:
    'AutoCAD Engineering Automation Plugin – Automated MEP Configuration, Elevation Generation & Intelligent Dimensioning System',
  shortTitle: 'AutoCAD Engineering Drafting Automation Plugin',
  summary:
    'A rule-driven AutoCAD .NET plugin that applies MEP drafting standards, generates elevations from floor-plan geometry, and places revision-safe aligned dimensions — converting manual engineering drafting into a structured automation pipeline.',
  stack: 'AutoCAD .NET API (C#), Windows plugin UI',
  problem:
    'Engineering teams were manually assigning layers and standards, configuring MEP drafting properties, generating elevation views from 2D floor plans, and repeatedly placing dimensions during revisions. This consumed significant production time and introduced frequent drawing inconsistencies.',
  approach:
    'Built a rule-driven AutoCAD .NET plugin in C# with three core engines: an intelligent configuration engine for standards enforcement, an automated elevation generation engine from floor-plan geometry, and an intelligent dimensioning module that recalculates and updates aligned dimensions after geometry changes.',
  technology:
    'AutoCAD .NET API (C#), geometry analysis, metadata extraction, rule-based drafting logic, automated annotation algorithms, layer management engine, parametric dimension generation, Windows plugin UI',
  outcome:
    'Reduced drafting time by 60–75%, standardized engineering output across projects, reduced revision-related dimension errors, and improved production scalability for architecture and MEP teams.',
  metrics: [
    { value: '60–75%', label: 'Drafting time reduction' },
    { value: '3', label: 'Core automation engines' },
    { value: '100%', label: 'Standards-driven output' },
  ],
  diagram: {
    nodes: [
      'Floor Plan',
      'Geometry Parser',
      'Rule Engine',
      'Elevation Generator',
      'Dimension Module',
      'Output Drawing',
    ],
    caption: 'Rule-based drafting pipeline from floor plan to final engineering output',
  },
  designConsiderations: [
    'Centralized rule definitions for layer, color, style, and annotation compliance',
    'Geometry parser tuned for walls, openings, and extents used by both elevation and dimensions',
    'Dimension baseline and spacing strategy to preserve readability in dense layouts',
    'Revision-safe update flow so dimensioning remains reliable after plan changes',
    'Modular architecture allowing project-specific plugin extensions',
    'Applications: Architecture, MEP engineering, construction documentation, industrial drafting, and facility design',
  ],
  codeSnippet: {
    language: 'csharp',
    lines: [
      'var entities = GeometryScanner.Collect(planModelSpace);',
      'var config = ProjectRuleSet.Load(projectProfile);',
      'DraftConfigurator.Apply(entities, config.LayerRules);',
      '',
      'var elevations = ElevationEngine.Generate(entities, config.ElevationRules);',
      'DimensionEngine.PlaceAligned(elevations, config.DimensionRules);',
      '',
      'DrawingWriter.Commit(elevations);',
    ],
  },
  images: [
    {
      src: '/images/projects/autocad-engineering-automation/01.png',
      alt: 'AutoCAD ribbon and layer automation panel',
      caption: 'AutoCAD engineering setup automation',
    },
    {
      src: '/images/projects/autocad-engineering-automation/02.png',
      alt: 'Automated engineering output layout',
      caption: 'Automatic elevation and dimension generation',
    },
  ],
  videoSrc: '/videos/autocad-engineering-automation/demo.mp4',
  videoNarration:
    'Demonstrates an automated engineering workflow inside AutoCAD that accelerates drafting, elevation creation, and dimension generation. The system reduces manual work, improves accuracy, and helps engineering teams produce standardized drawings faster.',
};
