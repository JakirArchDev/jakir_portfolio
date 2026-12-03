import type { Capability, ProjectStatus } from './capabilities';

/** A screenshot or diagram shown on a project page. */
export interface ProjectImage {
  /** Path under `public/`, e.g. `/images/projects/<id>/01.png`. */
  src: string;
  alt: string;
  caption: string;
}

/** A headline figure shown on the project card and the project page header. */
export interface Metric {
  value: string;
  label: string;
}

/**
 * One portfolio case study.
 *
 * The `id` is the URL slug (`/projects/<id>`), the content file name
 * (`src/content/projects/<id>.ts`), and the media folder name
 * (`public/images/projects/<id>/`, `public/videos/<id>/`).
 */
export interface Project {
  id: string;
  category: string;
  /** Capability filters this project appears under on the home page (see capabilities.ts). */
  capabilities: Capability[];
  /** Proof of concept, product demonstration, client deployment… Leave unset when unconfirmed. */
  status?: ProjectStatus;
  /** Full descriptive title, shown under the heading on the project page. */
  title: string;
  /** Short title used on cards, in page titles, and in previous/next links. */
  shortTitle: string;
  /** One-sentence pitch, used in the generated docs. */
  summary: string;
  /** Primary technology stack, used in the generated docs. */
  stack: string;
  problem: string;
  approach: string;
  technology: string;
  outcome: string;
  metrics: Metric[];
  diagram: { nodes: string[]; caption: string };
  designConsiderations: string[];
  /** Card thumbnail override; defaults to the first image. */
  cardImage?: string;
  cardImageAlt?: string;
  images?: ProjectImage[];
  /** Show `images` in a carousel instead of a grid (for many screenshots). */
  imageCarousel?: boolean;
  /** Before/after pair shown below the main images. */
  comparePair?: [ProjectImage, ProjectImage];
  /** Path under `public/`, e.g. `/videos/<id>/demo.mp4`. */
  videoSrc?: string;
  /** Spoken-style walkthrough shown below the demo video. */
  videoNarration?: string;
  codeSnippet?: { language: string; lines: string[] };
}
