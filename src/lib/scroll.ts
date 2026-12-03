/** Distance kept between the viewport top and a project card (title bar + ribbon). */
const PROJECT_CARD_SCROLL_OFFSET = 88;

/** Smooth-scrolls to the element a URL hash points at (e.g. "#projects"). Returns false if there is none. */
export function scrollToHashTarget(hash: string): boolean {
  const id = hash.replace(/^#/, '');
  if (!id) return false;

  const el = document.getElementById(id);
  if (!el) return false;

  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return true;
}

/** Jumps to a project card on the home page, leaving room for the sticky header. */
export function scrollToProjectCard(projectId: string) {
  const el = document.getElementById(`project-card-${projectId}`);
  if (!el) return;

  const top = el.getBoundingClientRect().top + window.scrollY - PROJECT_CARD_SCROLL_OFFSET;
  window.scrollTo({ top, left: 0, behavior: 'instant' });
}
