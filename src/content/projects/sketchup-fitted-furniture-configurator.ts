import type { Project } from './types';

export const sketchupFittedFurnitureConfigurator: Project = {
  id: 'sketchup-fitted-furniture-configurator',
  category: 'SketchUp & Parametric Design Automation',
  capabilities: ['fabrication'],
  title:
    'Parametric Fitted Furniture Configurator — SketchUp Ruby Extension for Bespoke Cabinet & Kitchen Workflows',
  shortTitle: 'SketchUp Fitted Furniture Configurator',
  summary:
    'A SketchUp Ruby extension that generates parametric fitted furniture from an HtmlDialog UI and exports CSV bills of materials for workshop production.',
  stack: 'SketchUp Ruby API, HtmlDialog, JSON libraries',
  problem:
    'Bespoke furniture design required repeated manual modelling for every size, door style, internal layout, and material variation. This slowed design iteration and made it harder to produce consistent cutting lists and part data for production.',
  approach:
    'Built a modular SketchUp Ruby extension with an HtmlDialog configuration UI, a parametric geometry engine that generates structured cabinet assemblies from millimetre-based inputs, JSON-driven material and preset libraries, BOM attribute tagging on every generated part, and CSV export for workshop and procurement workflows.',
  technology:
    'SketchUp Ruby API, UI::HtmlDialog, HTML/CSS/JavaScript, JSON configuration (materials.json, presets.json), parametric geometry (FFC::CabinetBuilder), material assignment (FFC::MaterialManager), CSV BOM export (FFC::BomExporter), Ruby dialog bridge (FFC::DialogController)',
  outcome:
    'Delivered a scalable foundation for a bespoke furniture asset library inside SketchUp — suitable for design visualisation, internal configuration workflows, and future expansion into component libraries, supplier catalogues, and advanced manufacturing outputs.',
  metrics: [
    { value: '4+', label: 'Cabinet preset types' },
    { value: 'CSV', label: 'Manufacturing BOM export' },
    { value: '0', label: 'External Ruby gems' },
  ],
  diagram: {
    nodes: [
      'HtmlDialog UI',
      'Dialog Controller',
      'Cabinet Builder',
      'Material Manager',
      'BOM Metadata',
      'CSV Export',
    ],
    caption:
      'Configurator UI through parametric generation, material assignment, and manufacturing BOM export',
  },
  designConsiderations: [
    'FFC namespace modules: dialog_controller, cabinet_builder, material_manager, bom_exporter — expandable without rewriting core logic',
    'Millimetre inputs converted via SketchUp length helpers; regeneration wrapped in model operations for undo support',
    'Cabinet presets: wardrobe, media unit, base unit, wall unit — with slab, shaker, and handleless door systems',
    'Internal fittings: drawer stacks, hanging rails, LED strip zones; hardware options for bar handles and knobs',
    'Structured part naming and BOM attributes on carcass panels, shelves, doors, drawers, and accessories',
    'JSON-driven material library with colour and optional texture support; presets.json for standard type defaults',
    'Regenerate workflow updates the active configured cabinet in the model from latest settings',
  ],
  codeSnippet: {
    language: 'ruby',
    lines: [
      'config = FFC::DialogController.read_config_from_ui',
      'model.start_operation("Generate Cabinet", true)',
      '',
      'assembly = FFC::CabinetBuilder.build(config)',
      'FFC::MaterialManager.apply(assembly, config.material_id)',
      'FFC::BomExporter.tag_parts(assembly, config)',
      '',
      'model.commit_operation',
      'FFC::BomExporter.export_csv(model, config.output_path)',
    ],
  },
  images: [
    {
      src: '/images/projects/sketchup-fitted-furniture-configurator/01.png',
      alt: 'Parametric cabinet settings dialog with presets and material options',
      caption:
        'Configuration UI — parametric cabinet settings dialog with presets and material options',
    },
    {
      src: '/images/projects/sketchup-fitted-furniture-configurator/02.png',
      alt: 'Generated shaker-door wardrobe with hanging rail and internal shelving',
      caption:
        'Generated wardrobe — shaker-door wardrobe with hanging rail and internal shelving',
    },
  ],
  videoNarration:
    'SketchUp extension that generates parametric fitted furniture from a configuration UI — cabinet dimensions, door styles, materials, internal fittings, and hardware — with structured 3D geometry and CSV bill of materials export for manufacturing workflows.',
};
