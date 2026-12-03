/**
 * Capability filters on the home page, in display order. Each project lists the ones that apply
 * in its `capabilities` field. Tag `python` only where the implementation is confirmed to be Python.
 */
export const capabilities = [
  { id: 'python', label: 'Python & Computational Geometry' },
  { id: 'cad', label: 'CAD & Drawing Automation' },
  { id: 'civil-gis', label: 'Civil Engineering & GIS' },
  { id: 'validation', label: 'Engineering Validation & QA/QC' },
  { id: 'pdf', label: 'PDF & Engineering Document Processing' },
  { id: 'ai', label: 'AI-Assisted Engineering Automation' },
  { id: 'revit', label: 'Revit & BIM Automation' },
  { id: 'fabrication', label: 'Parametric Design & Fabrication' },
  { id: 'openbim', label: 'OpenBIM & Digital Twins' },
] as const;

export type Capability = (typeof capabilities)[number]['id'];

/**
 * What kind of work a case study shows. Set it only when the evidence or the owner confirms it;
 * case studies without a status show no label.
 */
export type ProjectStatus = 'Client deployment' | 'Client proof of concept' | 'Proof of concept' | 'Product demonstration';
