/**
 * "Technical problem solving & error resolution": real errors found in the owner's own tools'
 * output, and how they were found and fixed. Shown on the home page above the full project list,
 * and in the portfolio PDF, once at least one case is added.
 *
 * Only add genuine cases, written from the owner's own account; never reconstruct one from the
 * demo videos. Every field is a short paragraph.
 */
export interface ProblemSolvingCase {
  title: string;
  /** Id of the related case study (see src/content/projects), if any. */
  projectId?: string;
  /** What the tool produced that was wrong. */
  incorrectOutput: string;
  /** How the error was noticed: a check, a review, a user report… */
  howIdentified: string;
  rootCause: string;
  /** The change that fixed it. */
  correction: string;
  /** How the corrected output was checked independently. */
  verification: string;
  /** Tests or checks added so it cannot come back. */
  regressionTests?: string;
  /** Screenshots, reports or files that support the account. */
  evidence?: string;
}

export const problemSolvingContent = {
  title: 'Technical Problem Solving & Error Resolution',
  intro:
    'Errors found in my own tools’ output: what was wrong, how it was found, the root cause, the fix, and how the result was verified.',
};

export const problemSolvingCases: ProblemSolvingCase[] = [];
