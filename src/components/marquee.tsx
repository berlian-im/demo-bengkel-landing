import { site } from "@/config/site";

export function Marquee() {
  const items = [...site.marquee, ...site.marquee]; // duplikasi untuk loop mulus
  return (
    <div
      className="relative overflow-hidden border-b border-line bg-panel py-3.5"
      aria-label="Daftar layanan bengkel"
    >
      <div className="animate-marquee flex w-max items-center gap-8 pr-8">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-8 whitespace-nowrap"
            aria-hidden={i >= site.marquee.length}
          >
            <span className="font-mono text-[12px] uppercase tracking-[0.22em] text-muted">
              {item}
            </span>
            <span className="size-1.5 rotate-45 bg-accent/70" aria-hidden />
          </span>
        ))}
      </div>
      {/* fade tepi */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-bg to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-bg to-transparent" aria-hidden />
    </div>
  );
}
