import type { ProjectStatus } from '@/content/projects';

/** Small label saying what kind of work a case study shows (proof of concept, demonstration…). */
export function ProjectStatusLabel({ status, className = '' }: { status: ProjectStatus; className?: string }) {
  return (
    <span
      className={`inline-flex w-fit items-center rounded-[2px] border border-[var(--adsk-border-strong)] bg-[var(--adsk-panel-alt)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--text-dark)] ${className}`}
    >
      {status}
    </span>
  );
}
