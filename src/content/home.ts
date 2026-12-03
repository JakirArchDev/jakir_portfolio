/**
 * Home page copy, one export per section (in page order).
 * Case studies live in ./projects; identity and navigation in ./site.
 */

export const overviewContent = {
  panelTitle: 'Profile Overview',
  intro:
    'I build engineering automation that produces real drawings and checks its own output — Python drawing and geometry engines, CAD/GIS automation, AI-assisted tools with people in control, and Revit, Tekla and AutoCAD add-ins.',
  primaryCta: { label: 'View featured work', href: '#featured' },
  secondaryCta: { label: 'Why work with me', href: '#about' },
};

/** The full catalogue, below the featured case studies. */
export const projectsContent = {
  title: 'All Case Studies',
  /** Shown when no filter or search is active (the featured case studies are listed above). */
  intro:
    'More engineering software and automation, then additional AEC capabilities. Search or filter by capability to see every matching case study, featured ones included.',
};

export const architectureContent = {
  title: 'End-to-End BIM Automation & Data Integration',
  intro:
    'How Revit API, AutoCAD automation, cloud platforms, databases, and GIS work together as a single connected workflow — not isolated tools.',
  diagram: {
    nodes: ['Revit / AutoCAD', 'API Layer', 'Cloud DB', 'GIS / Web', 'Stakeholders'],
    caption: 'Unified AEC data flow from authoring to decision-makers',
  },
  layers: [
    {
      title: 'Design Authoring Layer',
      detail:
        'Revit API add-ins and Dynamo scripts enforce BEP standards, extract parameters, and push validated data on schedule or on model publish.',
    },
    {
      title: 'CAD Production Layer',
      detail:
        'AutoCAD .NET tools maintain drawing standards, automate sheet output, and sync annotation data with the BIM source of truth.',
    },
    {
      title: 'Cloud & Data Layer',
      detail:
        'APS / Forge and ACC integrations centralize model derivatives, property sets, and issue data in PostgreSQL for downstream consumers.',
    },
    {
      title: 'Spatial & Analytics Layer',
      detail:
        'GIS pipelines and dashboards give site, planning, and leadership teams live access without Revit or AutoCAD licenses.',
    },
  ],
  workflow: {
    title: 'Example Integrated Workflow',
    steps: [
      'Architect publishes Revit model to ACC; Forge derivative triggers property extraction.',
      'Validation add-in runs BEP rules; issues logged to database with element IDs.',
      'Approved parameters sync to Excel config used by AutoCAD title block automation.',
      'Site footprint exports to PostGIS; ArcGIS dashboard updates for planning review.',
      'PM views web dashboard — no Revit license required for status and metrics.',
    ],
  },
};

export const processContent = {
  title: 'How I Approach Automation Projects',
  intro:
    'A structured delivery process designed for production BIM environments — not one-off scripts.',
  steps: [
    {
      step: '01',
      title: 'Workflow Analysis',
      description:
        'Map current manual steps, pain points, and stakeholders. Identify what data moves, who needs it, and where errors occur.',
    },
    {
      step: '02',
      title: 'Data Mapping',
      description:
        'Define parameter schemas, file formats, coordinate systems, and integration points between Revit, CAD, databases, and cloud APIs.',
    },
    {
      step: '03',
      title: 'Architecture Design',
      description:
        'Document system flow, transaction boundaries, error handling, and scalability requirements before writing production code.',
    },
    {
      step: '04',
      title: 'Implementation',
      description:
        'Build in iterative milestones with test models. Prioritize transaction safety, logging, and standards compliance from day one.',
    },
    {
      step: '05',
      title: 'Validation & Documentation',
      description:
        'Run against real project datasets. Deliver user guides, config templates, and validation reports for handover.',
    },
    {
      step: '06',
      title: 'Handover & Support',
      description:
        'Train teams, document maintenance paths, and provide post-deployment support for production rollout.',
    },
  ],
};

export const aboutContent = {
  title: 'Why Clients Choose Me',
  intro: 'Evidence from production deployments — not generic marketing claims.',
  reasons: [
    {
      title: 'Production-Ready Delivery',
      statement:
        'Tools are built for live BIM environments — with transaction safety, audit logging, and rollback paths, not demo scripts.',
    },
    {
      title: 'BEP & Standards Alignment',
      statement:
        'Automation is configured around project BEPs, LOD requirements, and internal parameter standards before any batch operation runs.',
    },
    {
      title: 'BIM + Backend Depth',
      statement:
        'I work across Revit API, AutoCAD .NET, cloud APIs, and databases — so integrations survive real multi-discipline project constraints.',
    },
    {
      title: 'Documented Handover',
      statement:
        'Every engagement includes config templates, validation reports, and user documentation so teams can operate tools independently.',
    },
    {
      title: 'Measurable Outcomes',
      statement:
        'Projects are scoped with clear metrics — sheets automated, elements processed, QA time saved — tracked and reported at delivery.',
    },
  ],
  closing:
    'Looking for a dependable developer who understands both software engineering and AEC workflows? I support projects with scalable, production-ready automation.',
};
