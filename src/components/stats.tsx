import { site } from "@/config/site";
import { Container } from "@/components/ui";

export function Stats() {
  return (
    <section className="border-b border-line bg-bg-soft" aria-label="Statistik bengkel">
      <Container className="grid grid-cols-2 lg:grid-cols-4">
        {site.stats.map((stat, i) => (
          <div
            key={stat.label}
            className={
              "flex flex-col gap-1.5 px-6 py-8 sm:px-8 " +
              (i > 0 ? "border-l border-line " : "") +
              (i >= 2 ? "border-t border-line lg:border-t-0 " : "") +
              (i === 2 ? "lg:border-l border-l-0 " : i > 0 && i < 2 ? "" : "")
            }
          >
            <span className="font-display text-3xl font-extrabold tracking-tight text-accent sm:text-4xl">
              {stat.value}
            </span>
            <span className="text-[12.5px] leading-snug text-muted">{stat.label}</span>
          </div>
        ))}
      </Container>
    </section>
  );
}
