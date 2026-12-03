import type { Project } from './types';

export const ifcDamageExport: Project = {
  id: 'ifc-damage-export',
  category: 'OpenBIM & Infrastructure Inspection',
  capabilities: ['civil-gis', 'openbim'],
  title:
    'IFC4 Damage Export Module – 3D Infrastructure Inspection to OpenBIM Coordination Workflow',
  shortTitle: 'IFC Damage Export & Infrastructure Inspection Module',
  summary:
    'An export-only IFC4 module that turns 3D inspection damage markers into valid STEP files with geometry and Pset_DamageInspection metadata for Revit and Solibri.',
  stack: 'TypeScript, IFC4 STEP, web-ifc',
  problem:
    'A cloud-based 3D infrastructure inspection product relied on tiled digital-twin models where users place damage markers, draw 3D outlines, and attach classification and inspection metadata. Exports were limited to CSV, DXF, and SHP — with no IFC pathway — so damage findings could not be exchanged with Revit, Solibri, or coordination teams using OpenBIM workflows.',
  approach:
    'Delivered an export-only IFC4 module (TypeScript) that normalizes platform damage records and generates valid STEP files for BIM coordination. Each damage maps to an IfcBuildingElementProxy with 3D placement, outline geometry as IfcPolyline footprints, and inspection metadata in Pset_DamageInspection. Input adapters cover full JSON API payloads, minimal API contracts, and existing CSV flat exports; validation uses web-ifc parsing plus viewer checks on delivery.',
  technology:
    'TypeScript, IFC4 STEP authoring, web-ifc validation, IfcBuildingElementProxy / IfcAnnotation modes, IfcPolyline geometry, IfcPropertySet mapping, JSON and CSV input adapters, CLI export pipeline, local ENU coordinate handling',
  outcome:
    'Added IFC export alongside existing CSV/DXF/SHP workflows without disrupting the platform, enabled damage handoff to Revit and Solibri, preserved 3D positions and user-drawn outlines, and documented extension points for CRS and classification — export-only with no import or external model merge required.',
  metrics: [
    { value: 'IFC4', label: 'OpenBIM export' },
    { value: '3', label: 'Input adapters' },
    { value: '100%', label: 'Export-only pipeline' },
  ],
  diagram: {
    nodes: [
      'Damage API',
      'Normalize Records',
      'exportDamagesToIfc',
      'IFC4 STEP',
      'BIM Viewers',
    ],
    caption: 'Inspection damage data normalized and exported to IFC4 for coordination tools',
  },
  designConsiderations: [
    'One damage = one IfcBuildingElementProxy — selectable and reviewable in coordination tools',
    'Outlines as IfcPolyline — matches user-drawn footprints with broad viewer support',
    'Metadata in IfcPropertySet (Pset_DamageInspection) — portable across Revit, Solibri, and generic viewers',
    'Minimal spatial hierarchy — valid containment without implying a full architect BIM model',
    'Export-only scope — no IfcProject merge with third-party models; optional IfcAnnotation mode for documentary markup',
    'Adapters: full JSON (inspection API), minimal JSON (core contract), and CSV (existing flat export pipeline)',
  ],
  codeSnippet: {
    language: 'typescript',
    lines: [
      'const damages = loadDamagesFromJson(inputPath);',
      'const config = loadProjectConfig(projectConfigPath);',
      '',
      'const result = exportDamagesToIfc(config, damages, {',
      '  outputPath: "output/damages.ifc",',
      '  representation: "proxy",',
      '});',
      '',
      'await validateIfcFile(result.outputPath);',
    ],
  },
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/ifc-damage-export/01-damages-in-ifc.png',
      alt: 'Damages visible in IFC viewer',
      caption: 'Damages visible in IFC — exported markers and outlines in a BIM coordination viewer',
    },
    {
      src: '/images/projects/ifc-damage-export/02-damage-property.png',
      alt: 'Damage inspection property set in IFC',
      caption: 'Damage property mapping — Pset_DamageInspection metadata attached to each exported element',
    },
    {
      src: '/images/projects/ifc-damage-export/03-architecture.png',
      alt: 'IFC damage export architecture diagram',
      caption: 'Architecture diagram — platform damage service through normalization to IFC4 STEP export',
    },
    {
      src: '/images/projects/ifc-damage-export/04-entity-mapping.png',
      alt: 'IFC entity mapping for damage records',
      caption: 'IFC entity mapping — damage records mapped to IfcBuildingElementProxy, geometry, and property sets',
    },
  ],
};
