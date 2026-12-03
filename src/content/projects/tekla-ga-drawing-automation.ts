import type { Project } from './types';

export const teklaGaDrawingAutomation: Project = {
  id: 'tekla-ga-drawing-automation',
  category: 'Tekla Open API & Steel Detailing',
  capabilities: ['cad', 'fabrication'],
  title:
    'Tekla GA Drawing Smart Section Automation – Connection Extraction, Automatic Section Views, View Layout and Weld-Mark Arrangement',
  shortTitle: 'Tekla GA Drawing Smart Sections & Weld Marks',
  summary:
    'A Tekla Structures drawing tool that extracts the connections in a general arrangement drawing, creates node-wise, along-line and typical section views automatically, arranges the views on the sheet, and positions weld marks in one click.',
  stack: 'Tekla Open API (.NET)',
  problem:
    'Section views in steel GA drawings are made by hand: detailers cut a section at each connection, drag every view into position on the sheet, and tidy the weld marks so they sit next to the welds they describe. On large frames with many repeated connections, this is hours of repetitive drawing work per sheet.',
  approach:
    'Developed a Tekla drawing utility that extracts the members and connections of the open GA drawing into a table (primary and secondary profile, connection type), then creates sections along lines, node by node, or as one typical section for repeated connections. Generated views are arranged at their correct location on the drawing, and weld marks are moved to the right positions with one click — also in sections the detailer created manually.',
  technology:
    'Tekla Structures Open API (.NET), drawing and model APIs, connection extraction, automatic section views (along lines, node-wise, typical), view arrangement, weld-mark placement',
  outcome:
    'Section views, view layout and weld-mark placement for GA drawings take a few clicks instead of manual drafting, and typical sections avoid drawing identical connections more than once.',
  metrics: [
    { value: '4', label: 'Drawing tasks automated' },
    { value: '3', label: 'Section modes' },
    { value: '1 click', label: 'To arrange weld marks' },
  ],
  diagram: {
    nodes: ['GA Drawing', 'Connection Extraction', 'Section Creation', 'View Arrangement', 'Weld Marks', 'Finished Sheet'],
    caption: 'Automated section views and annotation for Tekla general arrangement drawings',
  },
  designConsiderations: [
    'Connections are extracted into a reviewable table (primary and secondary profile, connection type) before any view is created',
    'Three ways to cut sections: along lines, node by node, or one typical section per repeated connection',
    'Generated views are arranged at their correct location on the sheet automatically',
    'Weld marks are repositioned next to their welds in one click, including in manually created sections',
    'Runs inside the Tekla drawing editor on the open drawing',
  ],
  imageCarousel: true,
  images: [
    {
      src: '/images/projects/tekla-ga-drawing-automation/01.webp',
      alt: 'Tekla GA drawing smart section automation overview card',
      caption:
        'Overview — the existing GA drawing with the utility (left) and the generated section views with weld annotations (right)',
    },
    {
      src: '/images/projects/tekla-ga-drawing-automation/02.webp',
      alt: 'Create Smart Sections dialog listing extracted connections over a GA drawing',
      caption:
        'Create Smart Sections — members and connections extracted from the GA drawing by primary and secondary profile and connection type',
    },
    {
      src: '/images/projects/tekla-ga-drawing-automation/03.webp',
      alt: 'Generated section views placed on a Tekla drawing',
      caption: 'Section views generated and arranged on the drawing',
    },
    {
      src: '/images/projects/tekla-ga-drawing-automation/04.webp',
      alt: 'Weld marks arranged around a steel connection section',
      caption: 'Weld marks arranged at the right positions with one click, even for manually selected sections',
    },
    {
      src: '/images/projects/tekla-ga-drawing-automation/05.webp',
      alt: 'Connection sections with arranged weld marks',
      caption: 'Generated connection sections with their weld marks arranged',
    },
  ],
  videoSrc: '/videos/tekla-ga-drawing-automation/demo.mp4',
  videoNarration:
    'Demonstrates the utility in the Tekla drawing editor: extracting the connections of an existing GA drawing, creating sections along lines, node by node and as typical sections, re-arranging the views at their correct locations, and placing the weld marks in one click.',
};
