// Curated evidence for the portfolio PDF: which figures each case study shows, in order.
// The first figure is the lead figure; at most four more fit on the evidence page.
// Case studies without an entry here are printed as text-only summaries.
//
// Figure sources (all paths are inside public/):
//   { at: 0.56 }                  frame from videos/<id>/demo.mp4 at 56% of its length
//   { still: '01.png' }           images/projects/<id>/01.png, a screenshot
//   { still: '03.webp', frameAt } a site image that is itself a demo-video frame (labelled with its time)
//   { still: '01.webp', card }    a designed overview card assembled from the captures
// Options:
//   crop: [x, y, w, h] in source pixels, or 'auto' to remove black letterboxing
//   title, text: the caption; when omitted, the site caption is split at " — "
//   callouts: [[x%, y%, text], …] numbered markers on the lead figure
//
// Curation rules: only images that clearly show the project's own tool or deliverable are used.
// Window title bars, operating-system overlays, letterbox bars, burned-in subtitles and personal
// details are cropped away; nothing inside the work itself is altered.

const C = {
  revit: [0, 28, 1920, 1012], // drop the window title bar
  revitNoSubs: [0, 28, 1920, 832], // + drop burned-in subtitles (up to two lines)
  panelJoint: [0, 28, 1920, 902], // + drop overlay text
  aiFrame: [0, 28, 1920, 912], // + drop the "Activate Windows" overlay
  autocad: [0, 30, 1920, 890], // drop title bar, subtitles and "Activate Windows"
  metwall: [0, 122, 1920, 803], // drop letterbox, subtitles, overlay and baked caption strip
  parametric: [0, 44, 1920, 996], // drop letterbox bars
  aiStill: [0, 19, 1280, 611], // 1280×720 stills: title bar, overlay and baked caption
  split: [0, 40, 1920, 1000], // split-screen frames: browser and Revit title rows
};

export const evidence = {
  // ---------------------------------------------------------------- 01–16
  'autocad-engineering-automation': [
    { at: 0.56, crop: C.autocad, title: 'Elevation generated from the plan', text: 'The plugin derives an engineering elevation from the floor-plan geometry and places it alongside the plan (left).' },
    { still: '01.png', crop: C.autocad, title: 'Project standards applied', text: 'The METWall ribbon tab and plugin palette configure every wall element to the project’s layer, drafting and annotation settings.' },
    { at: 0.34, crop: C.autocad, title: 'Engineering plan in one command', text: 'Wall assemblies are identified and highlighted on the engineering plan automatically.' },
    { at: 0.78, crop: C.autocad, title: 'One-click dimensioning', text: 'Aligned dimensions and numbered references are added to the selected walls automatically.' },
  ],
  'cad-measurement-cloud': [
    { at: 0.34, crop: C.metwall, title: 'Measurement entry per wall assembly', text: 'Selecting an assembly in the list (left) opens its elevation with the width and height fields to complete (right).' },
    { still: '01.png', crop: C.metwall, title: 'Assemblies detected on the floor plan', text: 'Wall and storefront assemblies are listed by system ID (ST-410, ST-100, ST-300); the measured elevations download as a PDF package (top right).' },
    { still: '02.png', crop: C.metwall, title: 'Review and submission', text: 'Assemblies are filtered as not measured, measured or submitted, and each set of measurements is submitted or declined.' },
    { still: '03.png', crop: C.metwall, title: 'Measured elevation', text: 'Elevation of assembly 11 (ST-100) with its width and height measurement fields.' },
  ],
  'parametric-modular-cad': [
    { at: 0.56, crop: C.parametric, title: 'Project workspace', text: 'Cabinet run (left), live 3D assembly, a 2D shop-drawing panel with export, and an AI prompt box in one web application.' },
    { still: '01.png', crop: C.parametric, title: 'Project dashboard', text: 'Projects, pending reviews and recent activity at a glance, with quick actions to create a project or upload resources.' },
    { still: '02.png', crop: C.parametric, title: 'Component library', text: 'Resource families (sets, modules, assemblies, parts, fixtures) that projects are built from.' },
    { still: '05.png', crop: C.parametric, title: 'Cabinet set assembled in 3D', text: 'A breakroom cabinet set assembled from its modules (element list, left) and shown in 3D.' },
    { still: '06.png', crop: C.parametric, title: 'Element properties', text: 'Selecting a module highlights it in 3D and exposes its parameters: position, extents and material.' },
  ],
  'revit-tagging-automation': [
    { at: 0.12, crop: C.revitNoSubs, title: 'Auto Tagging dialog', text: 'Choose the floor-plan views and the categories to tag (walls, doors, windows, rooms) with offsets, leaders and orientation, plus the elements tags must not overlap.' },
    { at: 0.45, crop: C.revitNoSubs, title: 'Overlap rules', text: 'Tags are kept clear of walls, stairs, family instances and existing tags, so architectural tags stay clear of MEP annotation.' },
    { at: 0.56, crop: C.revitNoSubs, title: 'Fine-tuning by wall function', text: 'Filters by wall function (interior, exterior, foundation, retaining, soffit) and per-category priority decide what gets tagged.' },
    { at: 0.67, crop: C.revitNoSubs, title: 'Project-wide run', text: 'One configuration is applied across all the selected floor-plan views with Generate Tags.' },
    { at: 0.78, crop: C.revitNoSubs, title: 'Tagged plan', text: 'Tags placed across the second-floor plan in a single run.' },
  ],
  'revit-clash-coordination': [
    { at: 0.56, crop: C.revit, title: 'Clash review inside Revit', text: 'Each clash is listed with both elements (here, ceilings against plumbing pipes), a status and a Resolve action; clashing elements are highlighted in the model.' },
    { at: 0.12, crop: C.revit, title: 'Detection scope and settings', text: 'A clash run is scoped by scope box, with separate clash-detection and advanced settings.' },
    { at: 0.45, crop: C.revit, title: 'The add-in’s own ribbon tab', text: 'Validation and resolution, ACC integration, settings and help commands grouped in a dedicated Revit tab.' },
    { at: 0.78, crop: C.revit, title: 'Zoom to a clash', text: 'A selected clash is isolated and highlighted in 3D while the issue list stays open alongside.' },
    { at: 0.9, crop: C.revit, title: 'Visual overrides', text: 'Clashing elements are shown in red in the model; a Reset button clears the overrides.' },
  ],
  'revit-mep-penetration': [
    { at: 0.12, crop: C.revit, title: 'Wall–pipe clashes found', text: 'Each clash is tagged in the model (Clash 1720, 1725, …) and listed with its status and a Resolve action.' },
    { at: 0.34, crop: C.revit, title: 'Floor–pipe clashes', text: 'Clashes between floors and pipes are resolved by placing openings.' },
    { at: 0.9, crop: C.revit, title: 'Beam–pipe clashes', text: 'The same workflow covers structural framing: beam–pipe clashes are labelled and resolved with openings.' },
    { at: 0.78, crop: C.revit, title: 'Opening rules', text: 'Resolution settings: vertical and horizontal opening rules, minimum size, round-to-rectangular threshold, angle limit and rounding of opening dimensions.' },
  ],
  'ai-revit-automation-platform': [
    { at: 0.78, crop: C.aiFrame, title: 'Request completed in the model', text: 'Rebar added to the selected column from a natural-language request (3×3 arrangement of 20 mm bars, 10 mm stirrups at 300 mm), with a summary of what was applied.' },
    { still: '01.png', crop: C.aiStill, title: 'Assistant connected to Revit', text: 'The AI assistant lists the modeling tools it can call, such as adding rebar to beams, columns, pile caps and slabs.' },
    { still: '02.png', crop: C.aiStill, title: 'Request in plain language', text: 'A modeling request (“Add rebar to the selected…”) typed into the AI assistant beside the Revit model.' },
    { still: '03.png', crop: C.aiStill, title: 'Rebar placed in the column', text: 'The reinforcement cage generated in the selected column, shown in the 3D view.' },
  ],
  'geospatial-bim-integration': [
    { at: 0.56, crop: C.split, title: 'Geolocated model exported to GIS', text: 'The model footprint is exported with longitude and latitude (Revit dialog, right) and displayed as GeoJSON on a web map (left).' },
    { still: '01.png', crop: 'auto', title: 'Location from satellite imagery and address', text: 'The real-world site is found on satellite imagery (left) and set as the Revit project location through the internet mapping service (Location and Site dialog).' },
    { at: 0.9, crop: [0, 40, 810, 1000], title: 'Room attributes on the map', text: 'Exported room features keep their BIM attributes; selecting one shows its name, ID and category.' },
  ],
  'ai-revit-wall-panelization': [
    { at: 0.78, crop: C.revit, title: 'Part Split – Walls', text: 'Walls queued for splitting (left), a split preview (centre) and parameters such as part length, lintel and sill bearing and opening rules (right), which can be suggested by AI.' },
    { still: '01.png', title: 'Wall selected for splitting', text: 'The selected wall, with its window opening, previewed in the Part Split dialog before splitting.' },
    { still: '02.png', title: 'Panels split by manual parameters', text: 'The building after its walls were split into panels (purple parts) using manually set parameters.' },
    { still: '03.png', title: 'AI split running in a batch', text: 'The original walls selected for AI splitting being processed in a batch (progress dialog).' },
  ],
  'revit-panel-joint-controller': [
    { at: 0.45, crop: C.panelJoint, title: 'Half-lap joint configuration', text: 'Joint parameters for the selected parts (lap depth and width, tolerance gaps, gap between panels), guided by an illustrated joint diagram (right).' },
    { at: 0.25, crop: C.panelJoint, title: 'Panelized walls', text: 'Walls split into parts (purple) around the stair, ready for joint placement.' },
    { at: 0.67, crop: C.panelJoint, title: 'Joint controller parameters', text: 'Each placed joint is a controller family (ATX_HalfLap_Marker) whose gap, lap length and width stay editable in the properties palette.' },
    { at: 0.78, crop: C.panelJoint, title: 'Joint controllers in place', text: 'Joint controllers (HL markers) placed on the panelized walls remain editable after placement.' },
  ],
  'ifc-damage-export': [
    { still: '01-damages-in-ifc.png' },
    { still: '02-damage-property.png' },
    { still: '03-architecture.png' },
    { still: '04-entity-mapping.png' },
  ],
  'sketchup-fitted-furniture-configurator': [{ still: '02.png' }, { still: '01.png' }],
  'bim-analysis-4d-planning': [
    { still: '03.png' },
    { still: '01.png' },
    { still: '02.png' },
    { still: '04.png' },
    { still: '05.png' },
  ],
  'cabinet-configurator-sketchup': [
    { at: 0.78, crop: 'auto', title: 'Configurator in SketchUp', text: 'Cabinets generated in the model from the Cabinet Configurator panel.' },
    { still: '01.png' },
    { still: '02.png' },
    { still: '03.png' },
    { still: '04.png' },
  ],
  'bim-asset-management-digital-twin': [{ still: '02.png' }, { still: '01.png' }, { still: '03.png' }],
  'bim-360-virtual-tour': [
    {
      still: '01.png',
      crop: 'auto',
      title: 'Tour viewer with sample data',
      text: 'Lakeside Residence demo: 360° view, navigation map, BIM asset inspector and validation in one viewer.',
      callouts: [
        [7.6, 9.1, 'Outliner: the eight tour spaces with their readiness status (ready, missing panorama, missing BIM).'],
        [14.9, 11.0, 'Space header: room number, name, level and area from the BIM data (space 6 of 8).'],
        [32.6, 47.4, '360° panorama of the master bedroom with an interactive hotspot.'],
        [35.0, 57.5, 'Active-view card listing the room’s tagged elements, such as the walk-in closet entry and bedroom window.'],
        [81.9, 31.2, 'Navigation map synchronized with the panorama: room zones, tour path and current view direction.'],
        [19.6, 84.1, 'Validation dashboard: 8 of 8 rooms ready, 100% complete, 0 issues — “All quality checks passed. Tour is delivery-ready.”'],
        [90.0, 81.7, 'BIM assets and digital-twin notes for the selected space.'],
      ],
    },
    { still: '01.png', crop: [2085, 86, 493, 740], title: 'Navigation map (detail of Fig. 16.1)', text: 'Room zones, the tour path and the current view cone, kept in sync with the panorama.' },
    { still: '01.png', crop: [0, 86, 335, 619], title: 'Outliner (detail of Fig. 16.1)', text: 'The eight tour spaces, each with its readiness indicator.' },
  ],

  // ---------------------------------------------------------------- 17–31
  'revit-cad-sleeve-placement': [
    { still: '03.webp', frameAt: '0:29', title: 'Sleeve Placement dialog', text: 'The linked CAD file, the sleeve layer (A-SLEEVE ELECTRICAL), the level and the sleeve family types to place — with the add-in’s C# source open in Visual Studio alongside.' },
    { still: '02.webp', frameAt: '0:12', title: 'Sleeve layer identified', text: 'Revit’s Import Instance Query confirms the layer of the sleeve blocks in the linked CAD file.' },
    { still: '04.webp', frameAt: '1:27', title: 'Sleeves placed in Revit', text: 'Sleeve families placed at the positions of the CAD sleeve geometry.' },
    { still: '01.webp', card: true, title: 'Workflow overview', text: 'Configure the CAD source, layer, level and family types, then verify the placed sleeves in Revit.' },
  ],
  'permit-drawing-workbench': [
    { still: '01.webp', title: 'Generated drawing set', text: 'Seven sheets generated from Hover’s sample export in 4.4 seconds, with the review status (warnings, checks passed, items not checked) and a screen preview.' },
    { still: '02.webp', frameAt: '0:33', title: 'Import and verify', text: 'Units are checked against plausible building sizes, and north is entered with its basis rather than guessed.' },
    { still: '03.webp', frameAt: '0:55', title: 'Site and proposed work', text: 'A lot boundary with permanent provenance and a parametric detached garage (size, wall height, roof pitch, overhang, clearance).' },
    { still: '05.webp', frameAt: '2:47', title: 'Outputs and QA', text: 'Findings to decide, automated checks, items not checked, and DXF, DWG, PDF and manifest downloads.' },
    { still: '06.webp', frameAt: '3:54', title: 'Same engine, no browser', text: 'One command generates the full drawing set and reports QA: 14 passed, 0 failed, 8 not checked.' },
  ],
  'floor-heating-layout-generator': [
    { still: '03.webp', frameAt: '0:30', title: 'Generated layout', text: '32 circuits on 4 manifolds with about 1,955 m of pipe — serpentine and spiral patterns, dashed transport runs to the manifold cabinets, and a live validation summary.' },
    { still: '02.webp', frameAt: '0:16', title: 'Rooms detected on the CAD underlay', text: '37 rooms detected over the architect’s walls (grey), with each measured area checked against the architect’s annotation.' },
    { still: '04.webp', frameAt: '0:36', title: 'Manifolds', text: 'Clustered by location and port-reconciled: products, port numbers and cabinet models match the circuits assigned.' },
    { still: '05.webp', frameAt: '0:43', title: 'Circuit lengths', text: 'Pattern, centre-to-centre spacing, geometry length plus a 2.00 m allowance, and the reported length for each circuit.' },
    { still: '06.webp', frameAt: '0:56', title: 'Scorecard', text: '7 of 7 gated metrics pass against the reference plan, each with its measured value.' },
  ],
  'browser-construction-takeoff': [
    { still: '01.webp', title: 'Takeoff workbench', text: 'An acoustic ceiling area measured on the ground-floor plan, with takeoff items and quantities grouped by CSI code.' },
    { still: '02.webp', frameAt: '1:30', title: 'Sheet index from title blocks', text: 'Sheet numbers, titles, disciplines, revisions and issue dates read from the title blocks, then confirmed and published to the team.' },
    { still: '04.webp', frameAt: '6:32', title: 'Revisions side by side', text: 'The tender set and Addendum 1 pan and zoom together, with earlier takeoff marks listed as carry-forward candidates.' },
    { still: '05.webp', frameAt: '7:33', title: 'Assisted symbol counting', text: 'Box one supply diffuser and Assist finds every similar symbol on the sheet or across the set — counted only after the estimator accepts.' },
    { still: '07.webp', frameAt: '9:34', title: 'Cost bridge', text: 'Assemblies and totals with markup, handed to the estimating software as CSV, JSON or TSV.' },
  ],
  'tekla-ga-drawing-automation': [
    { still: '02.webp', frameAt: '0:11', title: 'Create Smart Sections', text: 'Members and connections extracted from the open GA drawing by primary and secondary profile and connection type, with commands for node-wise, along-line and typical sections.' },
    { still: '03.webp', frameAt: '0:58', title: 'Generated section views', text: 'Section views created and arranged at their locations on the drawing.' },
    { still: '04.webp', frameAt: '1:06', title: 'Weld marks arranged', text: 'Weld marks moved to their correct positions in one click, even for manually selected sections.' },
    { still: '05.webp', frameAt: '1:22', title: 'Finished connection sections', text: 'Generated sections with their weld marks arranged.' },
    { still: '01.webp', card: true, title: 'Before and after', text: 'The existing GA drawing with the utility (left) and the generated views with weld annotations (right).' },
  ],
  'tekla-auto-dimension': [
    { still: '01.webp', card: true, title: 'Before and after one run', text: 'Original member views with limited dimension strings (left); after one run, added dimensions, section views and an arranged layout (right). From a 13-second drawing-editor recording; identifiers obscured.' },
  ],
  'tekla-drawing-dimension-validation': [
    { still: '02.webp', frameAt: '0:04', title: 'Absolute Dimension Checking', text: 'The validation tool runs on the drawings selected in Tekla’s Document Manager — here six assembly drawings.' },
    { still: '03.webp', frameAt: '1:02', title: 'Drawings selected for checking', text: 'Assembly drawings listed in Document Manager by mark, ready for validation.' },
    { still: '04.webp', frameAt: '0:43', title: 'Fixing a reported drawing', text: 'An assembly drawing opened in the drawing editor to review and fix the dimensions listed in the CSV reports.' },
    { still: '01.webp', title: 'Dimensioned assembly drawing', text: 'Dimension strings on an assembly drawing — the detail the tool checks for completeness.' },
  ],
  'tekla-ai-model-assistant': [
    { still: '04.webp', frameAt: '1:27', title: 'Answer from the live model', text: 'Asked about the selected part, the assistant returns its identification and specifications: profile W16X40, material A992, 6,096 mm long, 364 kg.' },
    { still: '02.webp', frameAt: '0:20', title: 'Assistant docked in Tekla', text: 'DetailerX-BOT lists the Tekla operations it can perform and checks the model connection.' },
    { still: '03.webp', frameAt: '0:54', title: 'The selected beam', text: 'The beam’s properties in Tekla — the part the assistant is asked about.' },
    { still: '01.webp', card: true, title: 'Question and answer side by side', text: 'The selected beam in the live model and the assistant’s plain-language result. Read-only queries are shown.' },
  ],
  'openbim-coordination-validation': [
    { still: '01.webp', title: 'Federated workspace', text: 'Architecture, structure and electrical IFC models in one browser viewer, with model, storey and class filters.' },
    { still: '02.webp', frameAt: '0:09', title: 'Model health', text: 'Current versions, IFC upload by discipline, and a health report per model: schema, authoring tool, element counts and warnings.' },
    { still: '03.webp', frameAt: '0:40', title: 'IFC properties', text: 'A selected exterior wall with its IFC attributes and property sets, in an X-ray view.' },
    { still: '05.webp', frameAt: '0:53', title: 'Rule-based validation', text: '4 rules run against the IFC data; 19 doors fail the fire-rating rule, each listed with its element.' },
    { still: '06.webp', frameAt: '0:59', title: 'Clash detection', text: 'Clash runs set up by model and IFC class pair.' },
  ],
  'industrial-site-field-verification': [
    { still: '04.webp', frameAt: '0:58', title: 'Detection review', text: 'The AI looks at every photo; a person keeps, corrects or rejects each result before it becomes a finding.' },
    { still: '02.webp', frameAt: '0:25', title: 'Whole site on one map', text: 'Tanks from the plot plan, field photos, and where the camera looked.' },
    { still: '03.webp', frameAt: '0:41', title: 'Photo checks in the field app', text: 'Every photo is checked on the phone before it is sent: sharp, well lit, and the right equipment, found by its tag.' },
    { still: '05.webp', frameAt: '1:32', title: 'P&ID check', text: 'The drawing shows a valve the field does not have.' },
    { still: '06.webp', frameAt: '2:39', title: 'Answers with sources', text: 'Questions in plain words; every answer names its sources and is checked against them.' },
  ],
  'fabrication-cad-cnc-workbench': [
    { still: '02.webp', frameAt: '0:41', title: 'Blocked before production', text: 'VAN-02’s tap hole is 7.5 mm from the sink cut-out where 35 mm is required. The finding names the rule and the order row, and no drawing or CNC file is produced.' },
    { still: '03.webp', frameAt: '1:08', title: 'The problem in 3D', text: 'The offending tap is red — it would be drilled through the sink rim.' },
    { still: '04.webp', frameAt: '1:36', title: 'One-click fix', text: 'After the verified fix, VAN-02 is ready and its full production drawing appears.' },
    { still: '05.webp', frameAt: '2:58', title: 'CNC files per part', text: 'One CNC DXF per machined part — top and backsplash — coloured by machining layer.' },
    { still: '07.webp', frameAt: '4:20', title: 'One run, every valid item', text: 'Drawings, CNC files and reports generated for all valid items (16 files), downloadable as one ZIP.' },
  ],
  'drawing-step-work-instructions': [
    { still: '01.webp', title: 'Run results', text: 'Parts list, 3D model, drawing and generated steps side by side: 9 of 9 parts-list rows matched, 18 AI-worded steps validated, run time 53 s.' },
    { still: '02.webp', frameAt: '2:13', title: 'Drawing and model disagree', text: 'Item 8 is red: its quantity on the drawing differs from the 3D model.' },
    { still: '03.webp', frameAt: '3:06', title: 'Collision-tested order', text: 'Each part moves only along a direction tested free of collisions on the exact solids.' },
    { still: '05.webp', frameAt: '5:46', title: 'A real scan from 1909', text: 'A public-domain textbook drawing’s bill of materials, as scanned and as cleaned.' },
    { still: '06.webp', frameAt: '8:27', title: 'PDF work instructions', text: 'A cover with the sign-offs and fingerprint, then every step with an image of the parts moving.' },
  ],
  'assembly-procedure-workbench': [
    { still: '06.webp', frameAt: '8:05', title: 'Pump skid run', text: 'A duty/standby pump skid with 316 parts and 30 part numbers: the drawing and the model agree, with 52 disassembly and 53 assembly steps generated.' },
    { still: '02.webp', frameAt: '2:22', title: '3D workspace', text: 'The assembly tree, the model and an inspector.' },
    { still: '03.webp', frameAt: '3:19', title: 'Step player', text: 'Each part moves along its real removal direction, found by collision tests on the solids.' },
    { still: '04.webp', frameAt: '5:13', title: 'Review before approval', text: 'Nothing can be approved while a finding is open; each one is accepted, resolved or dismissed with a comment.' },
    { still: '07.webp', frameAt: '9:02', title: 'Where used', text: 'Find a part in every project and run, and see whether the procedures that use it are approved.' },
  ],
  'precast-duct-bank-configurator': [
    { still: '02.webp', frameAt: '1:26', title: 'Parametric workspace', text: 'Conduits set as rows by columns; the 3D model, drawing preview, quote and export options update together.' },
    { still: '03.webp', frameAt: '4:18', title: 'Direct editing', text: 'Drag a conduit on the drawing and the distances to its neighbours update and snap.' },
    { still: '05.webp', frameAt: '7:10', title: 'Customer drawing sheet', text: 'The exported PDF sheet, ready for the customer.' },
    { still: '06.webp', frameAt: '9:05', title: 'Bill of materials', text: '103 pieces for a 1,000 LF run, exportable as PDF, Excel or an ERP file.' },
    { still: '07.webp', frameAt: '10:03', title: 'Describe a job', text: 'Plain-language requests change the design or find a setting; nothing changes until the user confirms.' },
  ],
  'trade-preconstruction-estimating': [
    { still: '01.webp', title: 'Estimate', text: 'Lines priced from assemblies and rates, with overhead, net margin (24.5%) and set price; approving a version freezes it for the proposal.' },
    { still: '03.webp', frameAt: '3:53', title: 'Drawing index', text: 'Sheets read from their title blocks the same way — a 424-sheet set in four volumes, scanned pages included.' },
    { still: '05.webp', frameAt: '6:06', title: 'Addenda side by side', text: 'Previous and current versions of a sheet, with all 17 changed regions outlined.' },
    { still: '06.webp', frameAt: '7:12', title: 'RFI from a finding', text: 'The question is drafted from a rule-based finding and its sources; the estimator edits it before it goes anywhere.' },
    { still: '07.webp', frameAt: '9:26', title: 'Project proposal', text: 'The template’s wording replaced with this bid’s scope and exclusions, based on what was measured.' },
  ],
};
