// Copy that appears only in the portfolio PDF (profile page and cover).
// Case studies are referenced by id, so their numbers follow the site order automatically.

export const profile = {
  summary: [
    'Senior CAD and engineering automation developer. I build software that produces real drawings and checks its own output: Python drawing and geometry engines that generate DXF, DWG and PDF sheet sets, computational-geometry tools for layouts and fabrication, and CAD/GIS automation — alongside Revit, Tekla and AutoCAD add-ins.',
    'My background combines hands-on BIM/CAD drafting with software development, so the tools follow real drafting standards — layers, sheet scales, title blocks — and report what they could not verify instead of hiding it. Where AI is involved, it proposes and a validator or a person decides.',
  ],
  focus: [
    ['Specializations', 'Python · Computational Geometry · CAD/GIS Automation · AI-Assisted Engineering · BIM'],
    ['Languages', 'Python · C# / .NET · TypeScript · Ruby'],
    ['Outputs', 'DXF · DWG · PDF sheet sets · CNC files · IFC · validation reports'],
  ],
  // One short description per site capability filter (src/content/projects/capabilities.ts).
  // The case studies listed under each are taken from the site content.
  capabilities: {
    python: 'Python engines that generate drawing sets, layouts, CNC files and assembly procedures from CAD, Excel and STEP data.',
    cad: 'Programmatic DXF, DWG and PDF drawing output, AutoCAD .NET drafting tools, and Tekla drawing automation.',
    'civil-gis': 'Site and lot geometry, utility duct banks, shared coordinates and GIS exchange, and site verification against drawings.',
    validation: 'Tools that check their own output: rule-based QA, scorecards against reference plans, drawing-versus-model cross-checks, clash detection.',
    pdf: 'Reading drawing sets and tender documents: title-block indexing, revision comparison, scanned drawings and OCR.',
    ai: 'Natural-language model changes, AI detection and local AI wording — always validated, or approved by a person.',
    revit: 'Revit API add-ins in C#/.NET: tagging, clash review, penetrations, sleeves, panelization and coordinates.',
    fabrication: 'Configurators and fabrication output — precast, stone, cabinetry and wall panels — with drawings, BOMs and CNC files.',
    openbim: 'IFC authoring and parsing, browser-based coordination and validation, digital twins and virtual tours.',
  },
  // [case study id, metric index] — specific, evidenced results shown on the profile page
  results: [
    ['permit-drawing-workbench', 1],
    ['floor-heating-layout-generator', 2],
    ['fabrication-cad-cnc-workbench', 2],
    ['drawing-step-work-instructions', 0],
    ['assembly-procedure-workbench', 0],
    ['trade-preconstruction-estimating', 0],
  ],
};
