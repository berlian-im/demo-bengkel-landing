import { Star } from "lucide-react";
import { site } from "@/config/site";
import { initials } from "@/lib/format";
import { Container, SectionHead, Chip } from "@/components/ui";

export function Testimonials() {
  return (
    <section id="testimoni" className="border-b border-line bg-bg-soft py-20 lg:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            index="06"
            eyebrow="Testimoni Pelanggan"
            title={
              <>
                Kata Pemilik Mobil <span className="text-accent">yang Kembali.</span>
              </>
            }
          />
          <Chip className="border-ok/40 text-ok">
            <Star className="size-3.5 fill-current" aria-hidden />
            4,9/5 · 640+ ulasan Google
          </Chip>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {site.testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-line bg-panel p-6 transition-colors duration-300 hover:border-accent/50"
            >
              <div className="flex items-center gap-1" aria-label={`Rating ${t.rating} dari 5`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="size-4 fill-accent text-accent" aria-hidden />
                ))}
              </div>
              <blockquote className="mt-3.5 flex-1 text-[13.5px] leading-relaxed text-ink-soft">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft font-display text-[13px] font-black text-accent">
                  {initials(t.name)}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-ink">
                    {t.name}
                  </span>
                  <span className="block truncate font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                    {t.car}
                  </span>
                </span>
                <span className="ml-auto shrink-0 rounded-full border border-line px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                  {t.service}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
