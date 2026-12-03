import { problemSolvingCases } from './problemSolving';

const specializations = ['Python', 'Computational Geometry', 'CAD/GIS Automation', 'AI-Assisted Engineering', 'BIM'];

/** Site owner identity, shown in the header, hero, footer, page titles and the portfolio PDF. */
export const owner = {
  name: 'Md Jakir Ali',
  /** Headline. */
  role: 'Senior CAD & Engineering Automation Developer',
  specializations,
  /** The specializations as one line. */
  specialty: specializations.join(' | '),
};

/** Default document title. Keep in sync with the <title> in index.html. */
export const defaultTitle = 'Md Jakir Ali | Senior CAD & Engineering Automation Developer';

const allHomeSections = [
  { id: 'overview', label: 'Overview' },
  { id: 'featured', label: 'Featured' },
  { id: 'problem-solving', label: 'Problem Solving' },
  { id: 'projects', label: 'All Projects' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
] as const;

export type HomeSectionId = (typeof allHomeSections)[number]['id'];

/**
 * Home page sections in page order. Each id is the section's anchor (#overview, …) and drives the
 * ribbon navigation. The problem-solving section appears only once it has content.
 */
export const homeSections: readonly { id: HomeSectionId; label: string }[] = allHomeSections.filter(
  (section) => section.id !== 'problem-solving' || problemSolvingCases.length > 0,
);
