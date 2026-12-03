import type { Project } from './types';

export const revitPanelJointController: Project = {
  id: 'revit-panel-joint-controller',
  category: 'Computational BIM & DFMA',
  capabilities: ['revit', 'fabrication'],
  title:
    'Parametric Wall Panel & Joint Controller System – Fabrication-Aware BIM Automation in Revit',
  shortTitle: 'Parametric Wall Panel & Joint Controller',
  summary:
    'A controller-driven Revit add-in that manages panel splits, half-lap joints, offsets, and regeneration for fabrication-aware modular wall systems.',
  stack: 'Revit API (C#), WPF/XAML, DFMA geometry',
  problem:
    'Modular and prefabricated wall systems must be segmented into production-ready panels, detailed with accurate interlocking joints, and updated quickly across multi-story buildings without geometric instability. Traditional Revit workflows rely on manual reference planes, nested family edits, void cuts, and join corrections—leading to misaligned joints, overlapping geometry, fabrication inconsistencies, and poor scalability on large projects.',
  approach:
    'Architected a controller-driven Revit API add-in (C#/.NET) where interactive wall controllers manage panel splits, joint orientation, offsets, and regeneration. The system automates half-lap and interlocking joint logic, rule-based segmentation with corner and multi-story continuity, fabrication-aware geometry (thickness, tolerances, CNC-ready detailing), and a WPF/XAML UI for diagram-based joint control—replacing repetitive manual detailing with DFMA-aligned parametric automation.',
  technology:
    'Autodesk Revit API (C#/.NET), WPF/XAML UI, parametric geometry manipulation, boolean/void control, event-driven regeneration, family instance manipulation, wall join override logic, controller object modeling',
  outcome:
    'Reduced wall joint detailing time by 70–85%, eliminated inconsistent half-lap geometry, improved modular modeling speed and iteration flexibility, increased fabrication consistency, and reduced geometry errors during design updates.',
  metrics: [
    { value: '70–85%', label: 'Joint detailing saved' },
    { value: '5', label: 'System layers' },
    { value: 'DFMA', label: 'Fabrication-aligned' },
  ],
  diagram: {
    nodes: [
      'Wall Element',
      'Controller',
      'Joint Rules',
      'Geometry Engine',
      'Regeneration',
    ],
    caption: 'Controller-driven panel segmentation and joint logic with Revit regeneration',
  },
  designConsiderations: [
    'Controllers drive split positions, joint orientation, offsets, and dynamic geometry without manual reference-plane edits',
    'Automated half-lap and interlocking joints with parametric lap depth and fabrication-aware detailing',
    'Rule-based segmentation with boundary-aware splits, corner intersections, and multi-story continuity',
    'Regeneration accounts for panel thickness, structural layers, intersection depth, and manufacturing tolerances',
    'WPF UI: diagram-based joint direction, spacing, offsets, orientation toggles, and panel presets',
    'Ideal for modular construction, timber/LGS framing, offsite manufacturing, and industrialized build systems',
  ],
  codeSnippet: {
    language: 'csharp',
    lines: [
      'var controller = WallController.Attach(doc, wall, preset);',
      'var joints = JointRuleEngine.BuildHalfLap(controller, rules);',
      '',
      'using (var tx = new Transaction(doc, "Regenerate Panels & Joints"))',
      '{',
      '  tx.Start();',
      '  GeometryProcessor.ApplySplits(controller, rules.Spacing);',
      '  JointPlacer.CreateInterlocks(doc, joints, rules.LapDepth);',
      '  tx.Commit();',
      '}',
    ],
  },
  
  videoSrc: '/videos/revit-panel-joint-controller/demo.mp4',
  videoNarration:
    'The system introduces controller objects that drive joint logic and panel segmentation through rule-based parametric regeneration using Revit API.',
  cardImage: '/images/projects/revit-panel-joint-controller/01.png',
  cardImageAlt: 'Wall panel and joint controller in Revit',
};
