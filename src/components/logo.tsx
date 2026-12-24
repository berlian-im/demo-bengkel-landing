import { site } from "@/config/site";

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      aria-label={`${site.name} — kembali ke atas`}
      className={`group flex items-center gap-2.5 ${className ?? ""}`}
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent font-display text-lg font-black text-accent-ink transition-transform duration-200 group-hover:-rotate-6">
        M
      </span>
      <span className="flex flex-col leading-none">
        <span className="flex items-center gap-1.5">
          <span className="whitespace-nowrap font-display text-[15px] font-extrabold uppercase tracking-wide text-ink">
            {site.name}
          </span>
          {site.demo && (
            <span className="rounded border border-accent/50 bg-accent-soft px-1 py-px font-mono text-[9px] font-bold tracking-[0.2em] text-accent">
              DEMO
            </span>
          )}
        </span>
        <span className="mt-1 hidden whitespace-nowrap font-mono text-[9.5px] uppercase tracking-[0.22em] text-muted min-[420px]:block">
          {site.tagline}
        </span>
      </span>
    </a>
  );
}
