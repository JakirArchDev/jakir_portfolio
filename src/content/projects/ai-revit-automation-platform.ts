import type { Project } from './types';

export const aiRevitAutomationPlatform: Project = {
  id: 'ai-revit-automation-platform',
  category: 'AI + BIM Automation',
  capabilities: ['ai', 'revit'],
  title:
    'AI-Assisted Revit Automation Platform – Natural Language–Driven Parametric Structural Generation System',
  shortTitle: 'AI-Assisted Revit Automation Platform',
  summary:
    'A hybrid Revit add-in with an AI backend that turns natural-language modeling requests into rule-governed parametric structural generation inside Revit.',
  stack: 'Revit API (C#), WPF, cloud AI/LLM',
  problem:
    'Industrial and modular BIM teams repeatedly generate framing systems, configure parametric families, populate members, and adjust spacing/material parameters while preserving standards. Traditional approaches depend on manual placement, repetitive copying, Dynamo graphs, or custom scripts, which slows design iteration, prefab readiness, and structural coordination.',
  approach:
    'Architected a hybrid Revit API add-in with an AI backend that translates natural-language modeling requests into structured API operations. The system combines an in-Revit AI command panel, a rule-governed parametric generation engine, and controlled regeneration workflows so users can generate and modify structural assemblies conversationally without losing engineering constraints.',
  technology:
    'Autodesk Revit API (C#/.NET), WPF panel, cloud AI/LLM integration, parametric family control, constraint-driven placement algorithms, transaction/regeneration management, geometry boundary detection',
  outcome:
    'Reduced repetitive structural modeling time by 60–85%, enabled natural-language modeling for non-programmers, improved layout consistency, accelerated modular system iteration, and scaled prefabricated structural design workflows.',
  metrics: [
    { value: '60–85%', label: 'Modeling time saved' },
    { value: '4', label: 'Core platform layers' },
    { value: '100%', label: 'Rule-governed generation' },
  ],
  diagram: {
    nodes: [
      'User Prompt',
      'AI Interpreter',
      'Rule Engine',
      'Parametric Generator',
      'Revit API',
      'Regeneration',
    ],
    caption: 'Natural-language BIM automation from user intent to controlled parametric generation',
  },
  designConsiderations: [
    'AI command interpretation maps user intent to safe, structured modeling operations',
    'Parametric generation enforces spacing, host constraints, and family standards',
    'Rule layer controls member thresholds, clearances, support placement, and type/material enforcement',
    'Regeneration updates connected members automatically after parameter or boundary changes',
    'Architecture separates interpreter, rules, generator, and transaction controller for extensibility',
    'Ideal for modular construction, steel framing, prefab systems, and AI-driven AEC automation teams',
  ],
  codeSnippet: {
    language: 'csharp',
    lines: [
      'var intent = AiCommandInterpreter.Parse(userPrompt);',
      'var command = RuleEngine.MapIntent(intent, projectRules);',
      '',
      'using (var tx = new Transaction(doc, "Generate Structural Assembly"))',
      '{',
      '  tx.Start();',
      '  ParametricGenerator.Execute(doc, command);',
      '  doc.Regenerate();',
      '  tx.Commit();',
      '}',
    ],
  },
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/ai-revit-automation-platform/01.png',
      alt: 'AI assistant integrated directly inside Revit workflow',
      caption: 'AI assistant integrated directly inside Revit workflow',
    },
    {
      src: '/images/projects/ai-revit-automation-platform/02.png',
      alt: 'Automated parameter and geometry configuration process',
      caption: 'Automated parameter and geometry configuration process',
    },
    {
      src: '/images/projects/ai-revit-automation-platform/03.png',
      alt: 'Generated structural framing created automatically by AI',
      caption: 'Generated structural framing created automatically by AI',
    },
  ],
  videoSrc: '/videos/ai-revit-automation-platform/demo.mp4',
  videoNarration:
    'The system interprets user intent through an AI layer, maps it to structured modeling commands, and executes controlled parametric generation via Revit API transactions.',
};
