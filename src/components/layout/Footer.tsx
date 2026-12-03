import { owner } from '@/content/site';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--adsk-panel)] px-4 py-5 md:px-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
        <div>
          <p className="mb-0 text-[13px] font-semibold text-[var(--text-dark)]">{owner.name}</p>
          <p className="mb-0 text-[12px] text-[var(--text-muted)]">
            {owner.role} | {owner.specialty}
          </p>
        </div>
        <p className="mb-0 text-[12px] text-[var(--text-muted)]">
          Portfolio content &copy; {owner.name}
        </p>
      </div>
    </footer>
  );
}
