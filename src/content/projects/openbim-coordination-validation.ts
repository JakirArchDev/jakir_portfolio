import type { Project } from './types';

export const openbimCoordinationValidation: Project = {
  id: 'openbim-coordination-validation',
  category: 'OpenBIM Coordination & QA',
  capabilities: ['validation', 'openbim'],
  title:
    'OpenBIM Coordination Platform – Federated IFC Viewing, Model Health, Rule-Based Validation and Clash Detection in the Browser',
  shortTitle: 'OpenBIM Coordination & Model Validation Platform',
  summary:
    'A browser-based openBIM coordination workspace that federates discipline IFC models, reports model health, validates IFC data against rules, runs clash detection by model and IFC class, and exports coordination and validation reports.',
  stack: 'Web application, IFC4, 3D web viewer',
  problem:
    'Coordination reviews depend on federating discipline models, checking that each model is healthy and carries the required data, and finding clashes — usually across several desktop tools and licences. Project members who only need to review are left out.',
  approach:
    'Built a web workspace for openBIM coordination. Discipline IFC models are uploaded per project with versions, and each one gets a health report (IFC schema, authoring application, element counts and warnings). The federated models load into a 3D viewer with model and storey filters, element properties and plan cuts. Validation rules check required properties and turn failures into issues, clash runs are set up by model and IFC class, and reports export as Markdown, CSV or HTML for PDF.',
  technology:
    'Web application, IFC4 parsing, federated 3D viewer, IFC attributes and property sets, plan and section cuts, rule-based property validation, clash detection by IFC class, issue tracking, Markdown, CSV and HTML report export',
  outcome:
    'Architecture, structure and electrical models federated and reviewed in the browser. A validation run flagged 19 doors without a fire rating, each listed with its element and ready to become an issue, alongside clash runs and exportable reports.',
  metrics: [
    { value: '3', label: 'Discipline models federated' },
    { value: '19', label: 'Doors flagged without a fire rating' },
    { value: 'IFC4', label: 'Open coordination format' },
  ],
  diagram: {
    nodes: ['Discipline IFCs', 'Model Health', 'Federated Viewer', 'Validation Rules', 'Clash Detection', 'Reports & Issues'],
    caption: 'Browser-based openBIM coordination from IFC upload to issues and reports',
  },
  designConsiderations: [
    'Model health checked on upload: IFC schema, authoring application, element counts and warnings for each model',
    'Versioned discipline models federated in one viewer with model, storey and class filters',
    'Element selection shows IFC attributes and property sets, with X-ray and plan cuts',
    'Validation rules check required IFC properties; each failure links to its element and can become an issue',
    'Clash runs configured by model and IFC class pairs',
    'Reports export as Markdown, CSV for Excel, or HTML for PDF',
  ],
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/openbim-coordination-validation/01.webp',
      alt: 'Federated IFC model in the browser-based coordination viewer',
      caption: 'Federated workspace — architecture, structure and electrical models in one 3D viewer, with model and storey filters',
    },
    {
      src: '/images/projects/openbim-coordination-validation/02.webp',
      alt: 'Project overview with model versions and model health',
      caption: 'Project overview — current model versions, IFC upload by discipline, and a health report for each model',
    },
    {
      src: '/images/projects/openbim-coordination-validation/03.webp',
      alt: 'Selected exterior wall with its IFC properties in an X-ray view',
      caption: 'Element properties — a selected exterior wall with its IFC attributes and property sets, in an X-ray view',
    },
    {
      src: '/images/projects/openbim-coordination-validation/04.webp',
      alt: 'Plan cut through the federated model at one level',
      caption: 'A plan cut at a chosen level to review the model floor by floor',
    },
    {
      src: '/images/projects/openbim-coordination-validation/05.webp',
      alt: 'Validation rules with failing door elements listed',
      caption: 'Validation — 4 rules run against the IFC data; 19 doors fail the fire-rating rule, each listed with its element',
    },
    {
      src: '/images/projects/openbim-coordination-validation/06.webp',
      alt: 'Clash detection set up by model and IFC class',
      caption: 'Clash detection set up by model and IFC class pair',
    },
    {
      src: '/images/projects/openbim-coordination-validation/07.webp',
      alt: 'Project overview with report export options',
      caption: 'Coordination and validation reports exported as Markdown, CSV (Excel) or HTML for PDF',
    },
  ],
  videoSrc: '/videos/openbim-coordination-validation/demo.mp4',
  videoNarration:
    'Walks through a coordination project: the project list and model health overview, loading the federated IFC models, browsing the model and element properties, cutting plans, running validation rules and a clash check, and exporting reports.',
};
