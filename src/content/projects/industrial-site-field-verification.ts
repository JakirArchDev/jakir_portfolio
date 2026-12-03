import type { Project } from './types';

export const industrialSiteFieldVerification: Project = {
  id: 'industrial-site-field-verification',
  category: 'Industrial Asset Verification & AI',
  capabilities: ['civil-gis', 'ai'],
  status: 'Product demonstration',
  title:
    'PROVUS – AI-Assisted Field Verification of Industrial Sites Against Drawings, P&IDs and Asset Registers',
  shortTitle: 'Industrial Site Field Verification Platform',
  summary:
    'A field verification platform for industrial sites such as tank terminals: a phone app checks every photo before it is sent, a person keeps, corrects or rejects each AI detection, photos are checked against the P&IDs, and every asset, finding and approved value stays traceable to its evidence.',
  stack: 'Web platform, mobile field app, computer vision, sourced AI chat',
  problem:
    'On a large industrial site, verifying that the plant matches its drawings, P&IDs and asset register is manual field work: inspectors photograph equipment, someone compares the photos with the documentation, and findings are tracked in spreadsheets. Poor photos, wrong tags and unreviewed AI results all undermine trust in the outcome.',
  approach:
    'Built PROVUS around a human-in-the-loop workflow. The site is mapped from the plot plan and aerial imagery; a field app checks photo quality and identifies equipment by its tag before upload; AI detections are reviewed by a person; photos are checked against the P&IDs; findings, assets, maintenance and value are tracked with their evidence; an AI chat answers questions with named sources; and a retrained detection model is used only when it beats the current one and a person approves.',
  technology:
    'Web platform, mobile field app with on-device photo checks, computer-vision detection with human review, P&ID cross-checks, asset register and maintenance tracking, site map with aerial imagery, AI chat with cited sources, model registry with approval gates',
  outcome:
    'Demonstrated on a 45-tank terminal with 720 assets in 11 areas: areas prioritized for verification, findings reviewed with the AI’s evidence, P&ID mismatches surfaced, and every result traceable to its photo and to the person who approved it.',
  metrics: [
    { value: '720', label: 'Assets tracked (demo site)' },
    { value: '11', label: 'Site areas prioritized' },
    { value: '45', label: 'Tanks mapped from the plot plan' },
  ],
  diagram: {
    nodes: ['Plot Plan & Map', 'Field App', 'AI Detection', 'Human Review', 'P&ID Checks', 'Findings & Value'],
    caption: 'Human-in-the-loop verification from field photo to approved finding',
  },
  designConsiderations: [
    'Photos checked on the phone before upload: sharp, well lit, and the right equipment, found by its tag',
    'AI detections are suggestions — a person keeps, corrects or rejects each one',
    'Findings show the whole photo, with the AI’s box on what it found',
    'Photos cross-checked against the P&ID to surface equipment the drawing shows but the field does not have',
    'Value counted, caught, modelled and approved separately — never added up into one number',
    'AI chat answers name their sources and are checked against them',
    'A retrained model is used only when it beats the current one and a person approves it',
  ],
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/industrial-site-field-verification/01.webp',
      alt: 'Site overview dashboard for a demo tank terminal',
      caption:
        'Site overview — capacity, assets and areas, open findings, items waiting for review, and where to look first',
    },
    {
      src: '/images/projects/industrial-site-field-verification/02.webp',
      alt: 'Site map with tanks, photos and camera directions',
      caption: 'The whole site on one map — tanks from the plot plan, field photos, and where the camera looked',
    },
    {
      src: '/images/projects/industrial-site-field-verification/03.webp',
      alt: 'Field app screens checking a photo before upload',
      caption: 'The field app checks every photo before it is sent — sharp, well lit and the right equipment, found by its tag',
    },
    {
      src: '/images/projects/industrial-site-field-verification/04.webp',
      alt: 'Detection review with an AI result awaiting a decision',
      caption: 'Detection review — the AI looks at every photo; a person keeps, corrects or rejects each result',
    },
    {
      src: '/images/projects/industrial-site-field-verification/05.webp',
      alt: 'P&ID check comparing a field photo with the drawing',
      caption: 'P&ID check — the drawing shows a valve the field does not have',
    },
    {
      src: '/images/projects/industrial-site-field-verification/06.webp',
      alt: 'AI chat answer with its sources',
      caption: 'Ask your site in plain words — every answer names its source and is checked against it',
    },
    {
      src: '/images/projects/industrial-site-field-verification/07.webp',
      alt: 'Model registry with evaluation and approval status',
      caption: 'Models — a retrained detector is used only when it beats the current one and a person approves it',
    },
  ],
  videoSrc: '/videos/industrial-site-field-verification/demo.mp4',
  videoNarration:
    'A three-minute tour on a demo tank terminal: the site overview and map, the field app’s photo checks, AI detection review, findings, P&ID checks, asset and maintenance views, the value ledger, the sourced AI chat, and the model registry.',
};
