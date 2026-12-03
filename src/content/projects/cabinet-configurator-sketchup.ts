import type { Project } from './types';

export const cabinetConfiguratorSketchup: Project = {
  id: 'cabinet-configurator-sketchup',
  category: 'SketchUp & Kitchen Manufacturing Automation',
  capabilities: ['fabrication'],
  title:
    'Cabinet Configurator — SketchUp Ruby Extension for Code-Driven Kitchen Cabinet Generation & Bespoke Sizing',
  shortTitle: 'Cabinet Configurator (SketchUp)',
  summary:
    'A code-driven SketchUp extension that turns kitchen cabinet product codes into scaled parametric assemblies with bespoke sizing and workshop CSV part lists.',
  stack: 'SketchUp Ruby API, HtmlDialog, JSON library pipeline',
  problem:
    'Bespoke kitchen manufacturers work from large Excel catalogs of cabinet codes (BU, DU, WU, TU, etc.) and physical SketchUp libraries. Pulling units manually from pre-built models is slow, error-prone, and hard to scale when codes change width, height, hinge side, or drawer configuration, site-specific bespoke dimensions are needed, and part sizes and cutting lists must stay workshop-accurate across multiple kitchen systems.',
  approach:
    'Built a Ruby API–driven SketchUp extension with a code-to-geometry pipeline: cabinet code → parser → library lookup → scale/adapt → rebuild geometry → tagged parts → CSV export. Reference geometry is captured once from client SKP samples (extract → JSON library), then scaled and adapted when codes or bespoke overrides change — keeping fidelity to real construction rules while avoiding hundreds of hand-maintained models.',
  technology:
    'SketchUp Ruby API, UI::HtmlDialog, JSON library pipeline, CodeParser, ReferenceAdapter, ReferenceBuilder, ModelStore, MaterialHelper, DimensionCalculator, BOM CSV export, selection observers, .rbz packaging',
  outcome:
    'Delivered a code-as-source-of-truth workflow suitable for scaling to hundreds of catalog rows — type BU 40 72 L to generate a 400 × 720 × 560 mm base unit, change codes or bespoke dimensions to rebuild in place, and export workshop-ready cutting lists with structured part metadata.',
  metrics: [
    { value: 'BU/DU/WU/TU', label: 'Cabinet code grammar' },
    { value: 'CSV', label: 'Workshop part export' },
    { value: '.rbz', label: 'One-click install' },
  ],
  diagram: {
    nodes: [
      'Cabinet Code',
      'Code Parser',
      'Library Lookup',
      'Scale & Adapt',
      'Rebuild Geometry',
      'CSV Export',
    ],
    caption:
      'Product code through library lookup, bespoke scaling, structured geometry rebuild, and part export',
  },
  designConsiderations: [
    'CodeParser tokenises Kontour-style codes — BU/DU/WU/TU, hinge L/R, M2C1 drawer stacks, TBX/LBX',
    'ReferenceAdapter scales reference JSON to target dimensions without corrupting fixed construction rules',
    'ModelStore: library index, filename rules, exact match, name variants, similar-sample fallback',
    'Bespoke Modify panel (Ctrl+1) edits width, height, depth on placed units with proportional part rebuild',
    'Reference workflow: extract geometry from reference SKP → save JSON to library/ → generate from catalog',
    'Structured output: named part groups (sides, top, door, shelf) with cabinet_configurator metadata',
    'Axis convention: width X · depth Y · height Z — SketchUp-native, mm-accurate',
    'Ruby core engine with path to SKP sub-components for hardware and accessories at scale',
  ],
  codeSnippet: {
    language: 'ruby',
    lines: [
      'parsed = CodeParser.parse("BU 40 72 L")',
      'library = ModelStore.find(parsed.code) || ModelStore.similar(parsed)',
      '',
      'spec = ReferenceAdapter.adapt(library, parsed, bespoke_overrides)',
      'model.start_operation("Generate Cabinet", true)',
      'ReferenceBuilder.rebuild(model, spec)',
      'BomExporter.tag_parts(model, spec)',
      'model.commit_operation',
    ],
  },
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/cabinet-configurator-sketchup/01.png',
      alt: 'SketchUp Extensions menu showing Cabinet Configurator commands',
      caption:
        'Extension menu — generate from code, export part list, bespoke modify, and reference library tools',
    },
    {
      src: '/images/projects/cabinet-configurator-sketchup/02.png',
      alt: 'Cabinet Configurator HtmlDialog with code input and resolved dimensions',
      caption:
        'Configurator panel — cabinet code input, sample chips, bespoke overrides, and resolved dimensions',
    },
    {
      src: '/images/projects/cabinet-configurator-sketchup/03.png',
      alt: 'Reference model extraction workflow from SKP to JSON library',
      caption:
        'Reference library workflow — extract geometry from SKP, save JSON to library, generate from catalog',
    },
    {
      src: '/images/projects/cabinet-configurator-sketchup/04.png',
      alt: 'Bespoke Modify panel for custom cabinet dimensions on placed unit',
      caption:
        'Bespoke Modify — resize placed cabinet (e.g. 600 × 720 × 560 mm) with proportional part rebuild',
    },
  ],
  videoSrc: '/videos/cabinet-configurator-sketchup/demo.mp4',
  videoNarration:
    'SketchUp Ruby extension for a kitchen manufacturer — type a cabinet product code to generate or update parametric assemblies, apply bespoke sizing on placed units, and export workshop-ready CSV cutting lists from structured part metadata.',
};
