import type { Project } from './types';

export const bimAssetManagementDigitalTwin: Project = {
  id: 'bim-asset-management-digital-twin',
  category: 'BIM-to-FM & Digital Twin',
  capabilities: ['openbim'],
  title:
    'BIM Asset Management Digital Twin — Browser-Based 3D Facility Management from Revit/IFC Building Data',
  shortTitle: 'BIM Asset Management Digital Twin',
  summary:
    'A client-side digital twin that turns uploaded IFC/GLB facility models into a searchable 3D asset register with BMS/CMMS-style operations and COBie export.',
  stack: 'React, Three.js, web-ifc, COBie export',
  problem:
    'Facility and property teams receive BIM models from design and construction but lack a practical way to operate them day-to-day — asset registers live in spreadsheets disconnected from 3D, equipment metadata is hard to search, operators cannot quickly locate assets in context, BMS telemetry and CMMS work orders sit in separate systems with no spatial link, and heavy IFC files are impractical for web-based FM dashboards.',
  approach:
    'Built a full-stack client-side web application with an Autodesk-style dashboard that turns uploaded IFC or GLB models into an interactive digital twin. The pipeline uses web-ifc WASM parsing, Three.js geometry rendering, automatic MEP equipment extraction into a searchable asset register, simulated BMS telemetry, CMMS-style work orders, and COBie-aligned CSV/JSON export — all without a backend for demo-ready deployment.',
  technology:
    'React 18, TypeScript, Vite, Three.js, React Three Fiber, Drei, web-ifc, Zustand, Tailwind CSS, Recharts, Lucide React, COBie export, multi-threaded WASM IFC parsing',
  outcome:
    'Delivered a client-demo-ready BIM asset management MVP with end-to-end IFC → 3D viewer → asset register pipeline, COBie-aligned data model for FM handover, optimized load performance for heavy real-world Revit IFC exports, and documented BIM-to-FM integration path for BMS, CMMS, and APS.',
  metrics: [
    { value: 'IFC/GLB', label: 'Browser upload formats' },
    { value: '50+', label: 'Assets per facility IFC' },
    { value: '0', label: 'Backend required (MVP)' },
  ],
  diagram: {
    nodes: [
      'IFC Upload',
      'web-ifc Parser',
      'Three.js Viewer',
      'Asset Register',
      'BMS / CMMS',
      'COBie Export',
    ],
    caption:
      'IFC ingestion through 3D visualization, asset operations, and FM handover export',
  },
  designConsiderations: [
    'Progressive loading — geometry visible before asset extraction completes; UI stays responsive on heavy IFC files',
    'Multi-threaded web-ifc WASM, mesh merging by material, deferred property-set reads for performance',
    'IFC asset extraction: MEP equipment, terminals, sensors, doors, windows — GlobalId, Tag, ObjectType mapping',
    'ViewCube navigation, camera presets, discipline visibility toggles, distance measurement, Fit Model',
    'Searchable asset register with category, system, room, and operational status filters',
    'Asset detail panel: COBie identity, equipment record, PM dates, warranty, simulated BMS telemetry',
    'CMMS-style work orders per asset; KPI dashboard with Recharts sensor trends and maintenance charts',
    'Export: COBie CSV, full BIM JSON, single-asset JSON for audits or CMMS sync',
  ],
  codeSnippet: {
    language: 'typescript',
    lines: [
      'const ifcApi = await initWebIfc({ useMT: true });',
      'const modelId = await ifcApi.OpenModel(ifcBuffer);',
      '',
      'await buildThreeGeometry(scene, ifcApi, modelId);',
      'const assets = await extractIfcAssets(ifcApi, modelId);',
      'useAssetStore.getState().setAssets(assets);',
      '',
      'exportCobieCsv(filteredAssets, "asset-register.csv");',
    ],
  },
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/bim-asset-management-digital-twin/01.png',
      alt: 'IFC upload dialog for facility model ingestion',
      caption:
        'Model upload — drag-and-drop IFC or GLB to parse geometry, extract equipment, and populate the asset register',
    },
    {
      src: '/images/projects/bim-asset-management-digital-twin/02.png',
      alt: '3D viewer with asset register sidebar and asset detail panel',
      caption:
        'Digital twin dashboard — 3D structural model, searchable asset register, and COBie-aligned asset detail panel',
    },
    {
      src: '/images/projects/bim-asset-management-digital-twin/03.png',
      alt: 'Analytics dashboard with BMS telemetry trends and maintenance KPIs',
      caption:
        'Operations analytics — BMS telemetry trends, work order priorities, facility load, and asset operational status',
    },
  ],
  videoNarration:
    'Browser-based BIM asset management digital twin — upload Revit/IFC facility models, explore equipment in 3D, inspect COBie metadata and simulated BMS readings, manage work orders, and export handover-ready asset registers.',
};
