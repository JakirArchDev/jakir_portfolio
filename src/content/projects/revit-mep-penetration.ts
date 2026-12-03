import type { Project } from './types';

export const revitMepPenetration: Project = {
  id: 'revit-mep-penetration',
  category: 'BIM Coordination & Constructability',
  capabilities: ['revit'],
  title:
    'Revit BIM Automation Add-In – Automated MEP Penetration & Opening Generation from Clash Detection',
  shortTitle: 'Revit MEP Penetration & Opening Automation',
  summary:
    'A Revit API add-in that interprets pipe-to-host clashes and generates parametric wall, slab, beam, and ceiling openings with clearance rules and a coordination dashboard.',
  stack: 'Revit API (C#), solid intersection, FamilyInstance placement',
  problem:
    'MEP systems intersect beams, slabs, walls, and ceilings across complex models. Engineers manually detect clashes, create opening families, align penetrations to pipe routing, adjust clearances, and repeat work on revisions — hundreds or thousands of times on large projects. This drives production delays, inconsistent opening sizes, missed penetrations, field rework, and coordination RFIs.',
  approach:
    'Designed and implemented a Revit API add-in (C#/.NET) that interprets pipe-to-host clashes via solid intersection and bounding-box pre-filtering, then generates parametric wall, slab, beam, and ceiling openings with configurable clearance rules. A WPF coordination dashboard supports clash review, batch opening placement, processed-clash tracking, and updates after model changes.',
  technology:
    'Revit API (C#), .NET Framework, solid intersection geometry, FilteredElementCollector, FamilyInstance placement automation, transaction management, WPF UI, view-specific clash navigation',
  outcome:
    'Reduced manual penetration modeling time by 70–90%, standardized opening dimensions, eliminated missed pipe penetrations, reduced coordination RFIs, and enabled scalable automation for large healthcare, industrial, and high-rise projects.',
  metrics: [
    { value: '70–90%', label: 'Penetration time saved' },
    { value: '4', label: 'Opening host types' },
    { value: '1000+', label: 'Openings per project' },
  ],
  diagram: {
    nodes: [
      'Clash Data',
      'Geometry Engine',
      'Rule Evaluator',
      'Host Detection',
      'Opening Placement',
      'Dashboard',
    ],
    caption: 'Clash interpretation through rule-driven parametric opening generation and tracking',
  },
  designConsiderations: [
    'Clash engine: internal intersection or imported datasets; pipe vs wall, slab, ceiling, and beam pairs',
    'Opening generation: host type detection, diameter/routing vector, thickness, clearance, aligned family placement',
    'Rule configuration: family selection, tolerances, host filters, linked models, naming, minimum pipe diameter',
    'Coordination UI: clash list, navigate-to-clash, individual/batch generation, processed-state tracking',
    'Modular architecture: clash detection, rule evaluation, placement logic, UI workflow — extensible to reporting',
    'Ideal for hospitals, towers, industrial plants, airports, data centers, and design-build VDC teams',
  ],
  codeSnippet: {
    language: 'csharp',
    lines: [
      'var clash = ClashIndex.Get(clashId);',
      'var host = HostResolver.FindPipeHost(doc, clash, rules);',
      'var spec = OpeningSpec.FromPipe(clash.MepElement, rules.ClearanceMm);',
      '',
      'using (var tx = new Transaction(doc, "Place Penetration"))',
      '{',
      '  tx.Start();',
      '  OpeningPlacer.PlaceAligned(doc, host, spec, rules.FamilyMap);',
      '  tx.Commit();',
      '}',
    ],
  },
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/revit-mep-penetration/01.jpg',
      alt: 'Revit MEP penetration add-in ribbon',
      caption: 'Custom Revit ribbon — penetration automation and coordination dashboard',
    },
    {
      src: '/images/projects/revit-mep-penetration/02.jpg',
      alt: 'Clash list and pipe-to-host intersections',
      caption: 'Clash interpretation — indexed pipe-to-wall, slab, ceiling, and beam intersections',
    },
    {
      src: '/images/projects/revit-mep-penetration/03.jpg',
      alt: 'Rule configuration for openings',
      caption: 'Rule configuration — clearance, families, host filters, and linked model handling',
    },
    {
      src: '/images/projects/revit-mep-penetration/04.jpg',
      alt: '3D clash visualization',
      caption: 'Clash visualization — solid geometry checks with bounding-box pre-filtering',
    },
    {
      src: '/images/projects/revit-mep-penetration/05.jpg',
      alt: 'Coordination dashboard WPF panel',
      caption: 'Coordination dashboard — review clashes and track processed penetrations',
    },
    {
      src: '/images/projects/revit-mep-penetration/06.jpg',
      alt: 'Automated circular wall opening',
      caption: 'Wall penetration — circular opening aligned to pipe diameter and routing vector',
    },
    {
      src: '/images/projects/revit-mep-penetration/07.jpg',
      alt: 'Slab and ceiling openings',
      caption: 'Slab and ceiling cutouts — parametric openings with configurable clearance offsets',
    },
    {
      src: '/images/projects/revit-mep-penetration/08.jpg',
      alt: 'Batch opening generation',
      caption: 'Batch generation — individual or bulk placement from validated clash list',
    },
    {
      src: '/images/projects/revit-mep-penetration/09.jpg',
      alt: 'Penetration coordination summary',
      caption: 'Workflow summary — processed clashes and updated penetrations after model changes',
    },
  ],
  videoSrc: '/videos/revit-mep-penetration/demo.mp4',
  videoNarration:
    'This add-in interprets pipe-to-host intersections using solid geometry checks, applies clearance rules, and generates parametric opening families aligned to routing direction.',
};
