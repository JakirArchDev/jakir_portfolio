import { ChevronLeft, ChevronRight } from 'lucide-react';

const navButtonClassName =
  'inline-flex h-8 items-center gap-1 rounded-[2px] border border-[var(--border-color)] bg-white px-2.5 text-[13px] text-[var(--text-dark)] transition-colors hover:bg-[var(--adsk-panel-alt)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer';

const selectClassName =
  'h-8 rounded-[2px] border border-[var(--adsk-border-strong)] bg-white px-2 text-[13px] text-[var(--text-dark)] outline-none focus:border-[var(--primary-accent)] focus:ring-1 focus:ring-[var(--primary-accent)] cursor-pointer';

const pageButtonClassName = (active: boolean) =>
  `min-w-[2rem] h-8 px-2.5 rounded-[2px] text-[13px] font-medium transition-colors cursor-pointer ${
    active
      ? 'bg-[var(--primary-accent)] text-white border border-[var(--adsk-blue-active)]'
      : 'border border-[var(--border-color)] bg-white text-[var(--text-dark)] hover:bg-[var(--adsk-panel-alt)]'
  }`;

interface ProjectPaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  pageSizeOptions: readonly number[];
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

/** Page buttons (shown when there is more than one page) and the page-size selector. */
export function ProjectPagination({
  currentPage,
  totalPages,
  pageSize,
  pageSizeOptions,
  onPageChange,
  onPageSizeChange,
}: ProjectPaginationProps) {
  return (
    <nav
      className="mt-10 flex flex-wrap items-center justify-center gap-3"
      aria-label="Case studies pagination"
    >
      {totalPages > 1 && (
        <>
          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            className={navButtonClassName}
            aria-label="Previous page"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              className={pageButtonClassName(page === currentPage)}
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? 'page' : undefined}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
            className={navButtonClassName}
            aria-label="Next page"
          >
            Next
            <ChevronRight className="h-4 w-4" aria-hidden />
          </button>
        </>
      )}

      <div className="flex items-center gap-2 text-sm">
        <label
          htmlFor="case-study-page-size"
          className="text-[var(--text-dark)] font-medium whitespace-nowrap"
        >
          Per page
        </label>
        <select
          id="case-study-page-size"
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className={selectClassName}
          aria-label="Case studies per page"
        >
          {pageSizeOptions.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>
    </nav>
  );
}
