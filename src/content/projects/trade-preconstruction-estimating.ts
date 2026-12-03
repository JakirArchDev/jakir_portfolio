import type { Project } from './types';

export const tradePreconstructionEstimating: Project = {
  id: 'trade-preconstruction-estimating',
  category: 'Preconstruction & Estimating Software',
  capabilities: ['pdf'],
  title:
    'PreconIQ – Preconstruction and Estimating Platform for Drywall and Ceilings Contractors, from Tender Documents to an Approved Proposal',
  shortTitle: 'Trade Preconstruction Estimating Workbench',
  summary:
    'A preconstruction platform for drywall and ceilings contractors that reads tender packages, indexes hundreds of sheets from their title blocks, supports measuring on the drawings, compares addenda, drafts RFIs from rule-based findings, and carries the estimate and proposal through approval.',
  stack: 'Web application, document processing, estimating engine',
  problem:
    'Specialty contractors bid on many tenders at once. Each bid means downloading documents and addenda, finding the relevant sheets among hundreds, measuring quantities, spotting gaps that need RFIs, pricing with current rates and writing a proposal — across folders, PDF viewers and spreadsheets.',
  approach:
    'Built PreconIQ around the bid workflow. A dashboard shows the work waiting across all bids. Documents uploaded to a bid are processed in the background: pages counted, sheets identified from their title blocks and issues proposed. The drawing index and viewer support measurement at each sheet’s scale; addenda are compared side by side with the changes outlined; rule-based checks raise findings and draft RFIs that the estimator edits; the estimate applies assemblies, rates and commercial terms; and the proposal is written for the project and goes through approval.',
  technology:
    'Web application, tender document processing (page counting, title-block sheet identification), drawing index and viewer with measurement, addendum comparison, rule-based checks and RFI drafting, assemblies and rate library, estimate with commercial terms (discounts, retention, provisional and PC sums, dayworks), proposal templates, approvals, roles and single sign-on',
  outcome:
    'Demonstrated on public tender documents — including a 424-sheet set in four volumes, read into one searchable index — through to an approved estimate (for example £35,677 direct cost and a £51,035 set price at a 24.5% margin) and a project-specific proposal.',
  metrics: [
    { value: '424', label: 'Sheets read into one index' },
    { value: '17', label: 'Addendum changes outlined on a sheet' },
    { value: '41', label: 'Findings queued for review' },
  ],
  diagram: {
    nodes: ['Tender Package', 'Document Processing', 'Sheet Index', 'Takeoff & Addenda', 'Findings & RFIs', 'Estimate & Proposal'],
    caption: 'From tender documents to an approved estimate and proposal',
  },
  designConsiderations: [
    'Documents processed in the background on upload: pages counted, sheets identified from title blocks, issues proposed',
    'Hundreds of sheets — scanned pages included — read the same way into one searchable index',
    'Addenda compared side by side, with every changed region outlined on both versions',
    'RFIs drafted from rule-based findings and their sources; the estimator edits them before anything is sent',
    'Commercial terms built in: main contractor’s discount, retention, provisional and PC sums, options and dayworks',
    'Approving an estimate version freezes it; the proposal is written for the project from the approved figures',
    'Organisation library of rates, assemblies and supplier quotes, with roles and single sign-on',
  ],
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/trade-preconstruction-estimating/01.webp',
      alt: 'PreconIQ estimate with priced lines and totals',
      caption: 'Estimate — lines priced from assemblies and rates, with overhead, net margin, set price and recorded assumptions',
    },
    {
      src: '/images/projects/trade-preconstruction-estimating/02.webp',
      alt: 'Dashboard with work queues across all bids',
      caption: 'Dashboard — the work waiting across all bids: findings to review, RFIs to issue and quantities to recheck',
    },
    {
      src: '/images/projects/trade-preconstruction-estimating/03.webp',
      alt: 'Drawing index listing sheets read from title blocks',
      caption: 'Drawing index — hundreds of sheets read the same way from their title blocks, scanned pages included',
    },
    {
      src: '/images/projects/trade-preconstruction-estimating/04.webp',
      alt: 'Linear measurement on a sheet in the drawing viewer',
      caption: 'Measuring on the drawings — a linear measurement at the sheet’s scale',
    },
    {
      src: '/images/projects/trade-preconstruction-estimating/05.webp',
      alt: 'Previous and current sheet versions compared side by side',
      caption: 'Addenda side by side — the previous and current versions of a sheet, with every changed region outlined',
    },
    {
      src: '/images/projects/trade-preconstruction-estimating/06.webp',
      alt: 'RFI drafted from a finding',
      caption: 'An RFI drafted from a rule-based finding — the estimator edits it before it goes anywhere',
    },
    {
      src: '/images/projects/trade-preconstruction-estimating/07.webp',
      alt: 'Proposal editor with exclusions',
      caption: 'Proposal — the template’s wording replaced with this bid’s scope and exclusions, based on what was measured',
    },
  ],
  videoSrc: '/videos/trade-preconstruction-estimating/demo.mp4',
  videoNarration:
    'A twelve-minute walkthrough for drywall and ceilings contractors: the dashboard and bids, uploading and processing a tender package, the sheet index, measuring on drawings, comparing addenda, rule-based findings and RFIs, pricing and commercial terms, approval and the proposal, the rates library, and administration.',
};
