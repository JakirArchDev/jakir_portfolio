import type { Project } from './types';

export const bim360VirtualTour: Project = {
  id: 'bim-360-virtual-tour',
  category: 'Archviz & BIM-to-Web Automation',
  capabilities: ['openbim'],
  title:
    'BIM-to-360 Virtual Tour Automation — Revit Room Data to Interactive Web Tour with Floor Plans & QC',
  shortTitle: 'BIM-to-360 Virtual Tour Automation',
  summary:
    'A BIM → Render → Build → Deliver pipeline that exports Revit room/camera data into a validated 360° web tour with live plan sync and automated QC.',
  stack: 'Revit API, Node CLI, React, Pannellum',
  problem:
    'Residential teams need virtual tours for sales and design review, but production is typically manual — hotspots and room links built by hand, finishes and camera logic disconnected from BIM, inconsistent quality between vendors, and no scalable bridge from authoritative Revit data to immersive web delivery.',
  approach:
    'Built a modular BIM → Render → Build → Deliver pipeline centered on a shared tour-data.json contract: Revit 2024 C# add-in exports rooms, cameras, and door topology; Node.js tour-builder CLI validates schema, prepares 4096×2048 panoramas, and emits deployable config; React web tour delivers Pannellum 360° viewing with navigation hotspots, BIM asset hotspots, dual floor plans (Navigation Map + Blueprint View), live view-direction cone sync, and automated Validation dashboard.',
  technology:
    'React 18, TypeScript, Vite, Pannellum, Node.js CLI, JSON Schema, Sharp image pipeline, Revit 2024 API (C#), SVG floor plans, npm workspaces, static deploy (Netlify/Vercel/Azure/S3)',
  outcome:
    'Demonstrated a repeatable residential archviz pipeline — 8-space Lakeside Residence demo with 100% validation pass, live panorama-to-plan sync, BIM asset inspector with finishes and digital-twin notes, and estimated tour assembly reduced from 1–2 hours manual to ~5 minutes automated.',
  metrics: [
    { value: '8', label: 'Tour spaces (demo)' },
    { value: '100%', label: 'Validation pass rate' },
    { value: '~5 min', label: 'Tour assembly (vs 1–2 hr)' },
  ],
  diagram: {
    nodes: [
      'Revit Add-in',
      'tour-data.json',
      'Render Engine',
      'Tour Builder CLI',
      'React Web Tour',
      'Deploy',
    ],
    caption:
      'Revit room export through render, CLI validation, and client-ready 360° web delivery',
  },
  designConsiderations: [
    'JSON Schema contract for project, levels, rooms, connections, assets — shared across Revit, CLI, and web app',
    'Revit API: room collector, door connection topology, ~1.6 m camera height, metric unit conversion, JSON export',
    'Pannellum equirectangular viewer with room-to-room navigation hotspots and BIM info hotspots',
    'Dual floor plan modes: Navigation Map (paths, cones, markers) and Blueprint View (CAD-style sheet)',
    'Live view sync — panorama yaw + FOV updates view-direction cone on both plan modes in real time',
    'Editor-style UI: resizable Outliner, Details, and Validation panels with finish schedules and asset inspector',
    'CLI QC: schema validation, panorama prep (4096×2048), tour-config.json emit, terminal + in-app validation',
    'Integrates with Enscape, Twinmotion, Unreal, Lumion render outputs at exported camera positions',
  ],
  codeSnippet: {
    language: 'typescript',
    lines: [
      'const tourData = await loadAndValidate("tour-data.json", tourSchema);',
      'await preparePanoramas(tourData.rooms, { width: 4096, height: 2048 });',
      '',
      'const config = buildTourConfig(tourData);',
      'writeFileSync("apps/web-tour/public/tour-config.json",',
      '  JSON.stringify(config, null, 2));',
      '',
      'const report = runQcChecks(tourData);',
      'console.log(report.summary); // 8 rooms · 8 ready · 0 issues',
    ],
  },
  images: [
    {
      src: '/images/projects/bim-360-virtual-tour/01.png',
      alt: '360 virtual tour with navigation map, BIM asset panel, and validation dashboard',
      caption:
        'Lakeside Residence demo — 360° master bedroom view, live navigation map cone sync, BIM asset inspector, and validation pass',
    },
  ],
  videoNarration:
    'BIM-to-360 virtual tour pipeline — navigate rooms via sidebar and hotspots, rotate the panorama to sync the view cone on the floor plan, switch between Navigation Map and Blueprint View, inspect BIM assets and finishes, and review automated QC before client delivery.',
};
