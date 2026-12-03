import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/** Scroll distance (px) after which the button appears. */
const SCROLL_THRESHOLD = 200;

/** Floating "back to top" button, shown once the page has been scrolled. */
export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > SCROLL_THRESHOLD);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })}
      className={`fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-color)] bg-white text-[var(--primary-accent)] shadow-md hover:bg-[var(--section-bg)] hover:shadow-lg transition-all duration-300 cursor-pointer ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-2 opacity-0 pointer-events-none'
      }`}
      aria-label="Back to top"
      title="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp className="h-5 w-5" aria-hidden />
    </button>
  );
}
