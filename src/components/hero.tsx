import { Check, Clock3, FileCheck2, Home, ShieldCheck } from "lucide-react";
import { site } from "@/config/site";
import { waLink, wa } from "@/lib/wa";
import { CtaButton, Container } from "@/components/ui";
import { WaIcon } from "@/components/wa-icon";
import { formatIDR } from "@/lib/format";

/* Kartu estimasi (work order) yang dirender dengan data nyata + total dihitung kode */
const workOrderItems = [
  { name: "Paket Reguler 20.000 km", price: 585000 },
  { name: "Filter udara original", price: 145000 },
  { name: "Fogging AC anti-bakteri", price: 95000 },
];
const workOrderTotal = workOrderItems.reduce((sum, item) => sum + item.price, 0);
// 585.000 + 145.000 + 95.000 = 825.000 (dihitung, bukan diketik manual)

const woSteps = ["Diterima", "Diagnosa", "Pengerjaan", "QC"];

export function Hero() {
  const { hero } = site;
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      {/* Latar blueprint + glow */}
      <div
        className="blueprint pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,black,transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden
      />

      <Container className="relative grid gap-14 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24 lg:pt-24">
        {/* Kolom kiri: pitch + CTA */}
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-panel px-3.5 py-1.5">
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-ok" />
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">
              {hero.eyebrow}
            </span>
          </div>

          <h1 className="mt-5 display-title text-[2.6rem] sm:text-6xl lg:text-[4.2rem]">
            {hero.titleLead}{" "}
            <span className="relative inline-block text-accent">
              {hero.titleAccent}
              <span
                className="hazard absolute -bottom-1.5 left-0 h-[7px] w-full opacity-90"
                aria-hidden
              />
            </span>
          </h1>

          <p className="mt-6 text-[15px] leading-relaxed text-muted sm:text-[17px]">
            {hero.subtitle}
          </p>

          {/* Poin kepercayaan */}
          <ul className="mt-7 grid gap-2.5">
            {hero.points.map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-sm text-ink-soft">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                  <Check className="size-3" strokeWidth={3} aria-hidden />
                </span>
                {point}
              </li>
            ))}
          </ul>

          {/* CTA konversi utama */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <CtaButton
              href={waLink(wa.general())}
              external
              variant="wa"
              size="lg"
              className="flex-1 sm:flex-none"
            >
              <WaIcon className="size-5" />
              {hero.ctaBooking}
            </CtaButton>
            <CtaButton
              href={waLink(wa.home())}
              external
              variant="outline"
              size="lg"
              className="flex-1 sm:flex-none"
            >
              <Home className="size-[18px]" aria-hidden />
              {hero.ctaHome}
            </CtaButton>
          </div>
          <p className="mt-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            Balasan CS &lt; 5 menit · {site.contact.whatsappDisplay}
          </p>

          {/* Merek yang ditangani */}
          <div className="mt-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
              Merek yang ditangani
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
              {hero.brands.map((brand) => (
                <span
                  key={brand}
                  className="font-display text-sm font-bold uppercase tracking-[0.14em] text-muted/70"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Kolom kanan: kartu work order */}
        <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
          {/* Kartu bayangan dekoratif */}
          <div
            className="absolute inset-0 translate-x-3 translate-y-4 rotate-[1.5deg] rounded-2xl border border-line bg-panel"
            aria-hidden
          />

          <article className="relative rounded-2xl border border-line bg-panel shadow-2xl shadow-black/10">
            <div className="hazard h-1.5 rounded-t-2xl" aria-hidden />
            <div className="p-5 sm:p-6">
              {/* Header */}
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    Work Order
                  </p>
                  <p className="font-mono text-sm font-semibold text-ink">#WO-2481</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ok/10 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ok">
                  <ShieldCheck className="size-3.5" aria-hidden />
                  Disetujui
                </span>
              </div>

              {/* Mobil */}
              <div className="mt-4 rounded-xl border border-line bg-bg-soft px-4 py-3">
                <p className="text-sm font-semibold text-ink">
                  Toyota Avanza 1.5 G — 2019
                </p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  B 1234 DEMO · 82.400 km
                </p>
              </div>

              {/* Rincian estimasi */}
              <div className="mt-4 divide-y divide-line">
                {workOrderItems.map((item) => (
                  <div key={item.name} className="flex items-center justify-between py-2.5">
                    <span className="pr-3 text-[13.5px] text-ink-soft">{item.name}</span>
                    <span className="font-mono text-[13px] font-medium text-ink">
                      {formatIDR(item.price)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="mt-2 flex items-center justify-between rounded-xl bg-accent-soft px-4 py-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                  Total estimasi
                </span>
                <span className="font-display text-lg font-extrabold text-ink">
                  {formatIDR(workOrderTotal)}
                </span>
              </div>

              {/* Progress */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  {woSteps.map((step, i) => (
                    <div key={step} className="flex flex-1 flex-col items-center gap-1.5">
                      <span
                        className={
                          i <= 2
                            ? "grid size-6 place-items-center rounded-full bg-accent font-mono text-[10px] font-bold text-accent-ink"
                            : "grid size-6 place-items-center rounded-full border border-line-strong font-mono text-[10px] text-muted"
                        }
                      >
                        {i + 1}
                      </span>
                      <span
                        className={
                          i <= 2
                            ? "font-mono text-[9.5px] uppercase tracking-wide text-ink"
                            : "font-mono text-[9.5px] uppercase tracking-wide text-muted"
                        }
                      >
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="relative mt-1.5 h-1">
                  <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-line" aria-hidden />
                  <div className="relative h-1 w-3/4 rounded-full bg-accent" aria-hidden />
                </div>
              </div>

              {/* Footer kartu */}
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
                  <Clock3 className="size-3.5 text-accent" aria-hidden />
                  Estimasi selesai 2j 14m
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
                  <FileCheck2 className="size-3.5 text-accent" aria-hidden />
                  QC 21/21 lolos
                </span>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
