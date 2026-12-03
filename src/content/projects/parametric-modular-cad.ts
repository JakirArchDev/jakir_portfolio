import type { Project } from './types';

export const parametricModularCad: Project = {
  id: 'parametric-modular-cad',
  category: 'Parametric Engineering & CAD Automation',
  capabilities: ['cad', 'fabrication', 'ai'],
  title:
    'Parametric 3D Modular Configuration Platform with AutoCAD Integration & AI-Assisted Engineering Automation',
  shortTitle: 'Parametric Modular CAD Shop-Drawing Platform',
  summary:
    'A constraint-driven parametric platform for modular cabinetry and interior systems that regenerates assemblies from properties and exports production-ready shop drawings to AutoCAD.',
  stack: 'Parametric geometry engine, AutoCAD .NET export',
  problem:
    'Manufacturers and interior construction teams manually drafted cabinet and wall assemblies, redrew similar modules repeatedly, updated dimensions by hand, prepared shop drawings separately, and coordinated installation steps without a unified system — a time-intensive, error-prone process that was difficult to standardize and scale across projects.',
  approach:
    'Contributed to the architecture and automation design of a constraint-driven parametric platform for modular cabinetry and interior systems. The system combines a real-time parametric assembly engine, metadata-driven component libraries, property-based regeneration, AI-assisted configuration and BOM support, installation sequencing for fabrication prep, and AutoCAD .NET export of production-ready shop drawings.',
  technology:
    'Parametric geometry engine, modular component inheritance, real-time 3D rendering, metadata-driven asset management (JSON/database), AutoCAD .NET integration, DWG/DXF export automation, AI-assisted interface layer, structured project database',
  outcome:
    'Reduced manual drafting time by 60–80%, eliminated repetitive redrawing of modular systems, standardized component libraries across projects, improved manufacturing accuracy, accelerated shop drawing generation, and streamlined installation preparation — transforming manual cabinet drafting into a rule-driven engineering system.',
  metrics: [
    { value: '60–80%', label: 'Drafting time saved' },
    { value: '6', label: 'Platform subsystems' },
    { value: '100%', label: 'Constraint-driven output' },
  ],
  diagram: {
    nodes: [
      'User Input',
      'Parametric Engine',
      'Constraint Solver',
      'Metadata Layer',
      'CAD Export',
      'Installation',
    ],
    caption:
      'Rule-based modular configuration from user input to AutoCAD shop drawings and installation logic',
  },
  designConsiderations: [
    'Parametric assembly engine: templates, dimensional constraints, parent-child relationships, real-time dependent geometry',
    'Metadata-driven library: cabinet templates, panels, hardware, layout modules — JSON/database serialized for reuse',
    'Property editor: width, height, depth, quantity, offsets, materials — instant regeneration from rule definitions',
    'AI workflow: natural-language edits, rule validation, layout assistance, BOM prep, and conflict detection',
    'Installation sequencing: assembly grouping, step-by-step logic, and fabrication-ready documentation',
    'AutoCAD export: 2D layouts, tagged annotations, layer-structured DWG, dimensioned installation plans',
    'Applications: modular cabinetry, interior systems, prefab components, furniture engineering, CPQ/configurator platforms',
  ],
  codeSnippet: {
    language: 'csharp',
    lines: [
      'var assembly = ParametricEngine.BuildFromTemplate(',
      '  templateId, new { Width = 2400, Height = 720, Depth = 580 });',
      'ConstraintSolver.Resolve(assembly);',
      '',
      'var bom = BomGenerator.FromAssembly(assembly);',
      'CadExporter.WriteShopDrawing(dwg, assembly, project.LayerRules);',
    ],
  },
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/parametric-modular-cad/01.png',
      alt: 'Project dashboard and 3D workspace',
      caption: 'Project dashboard and 3D workspace',
    },
    {
      src: '/images/projects/parametric-modular-cad/02.png',
      alt: 'Parametric cabinet configuration',
      caption: 'Parametric cabinet configuration',
    },
    {
      src: '/images/projects/parametric-modular-cad/03.png',
      alt: 'Component resource library',
      caption: 'Component resource library',
    },
    {
      src: '/images/projects/parametric-modular-cad/04.png',
      alt: 'AI-assisted engineering interface',
      caption: 'AI-assisted engineering interface',
    },
    {
      src: '/images/projects/parametric-modular-cad/05.png',
      alt: 'Automated assembly generation',
      caption: 'Automated assembly generation',
    },
    {
      src: '/images/projects/parametric-modular-cad/06.png',
      alt: 'Installation and manufacturing workflow',
      caption: 'Installation and manufacturing workflow',
    },
    {
      src: '/images/projects/parametric-modular-cad/07.png',
      alt: 'AutoCAD drawing export',
      caption: 'AutoCAD drawing export',
    },
    {
      src: '/images/projects/parametric-modular-cad/08.png',
      alt: 'Real-time 3D visualization',
      caption: 'Real-time 3D visualization',
    },
  ],
  videoSrc: '/videos/parametric-modular-cad/demo.mp4',
  videoNarration:
    'This platform eliminates repetitive drafting of modular cabinetry by generating rule-based assemblies directly exportable to AutoCAD.',
};
