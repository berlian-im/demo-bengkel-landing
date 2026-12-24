import {
  BadgeCheck,
  CalendarCheck,
  CircleDot,
  Cog,
  Droplets,
  LifeBuoy,
  ScanLine,
  Snowflake,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { site, type Service } from "@/config/site";
import { waLink, wa } from "@/lib/wa";
import { formatIDR } from "@/lib/format";
import { Container, SectionHead } from "@/components/ui";
import { WaIcon } from "@/components/wa-icon";

/** Peta string config -> ikon lucide, agar config tetap serializable */
const iconMap: Record<string, LucideIcon> = {
  Wrench,
  Droplets,
  Snowflake,
  CircleDot,
  Cog,
  LifeBuoy,
  ScanLine,
  CalendarCheck,
};

export function Services() {
  return (
    <section id="layanan" className="border-b border-line py-20 lg:py-28">
      <Container>
        <SectionHead
          index="01"
          eyebrow="Layanan Bengkel"
          title={
            <>
              Semua Kebutuhan Servis, <span className="text-accent">Satu Atap.</span>
            </>
          }
          description="Dari ganti oli ekspres sampai tune up besar — semua dikerjakan mengikuti SOP pabrikan dengan laporan digital. Klik layanan untuk booking langsung via WhatsApp."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {site.services.map((svc) => (
            <ServiceCard key={svc.id} svc={svc} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function ServiceCard({ svc }: { svc: Service }) {
  const Icon = iconMap[svc.icon] ?? Wrench;
  return (
    <article
      className={
        "group relative flex flex-col rounded-2xl border bg-panel p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 " +
        (svc.popular ? "border-accent/50" : "border-line")
      }
    >
      {svc.popular && (
        <span className="absolute -top-2.5 right-5 rounded-full bg-accent px-2.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-accent-ink">
          Paling dipilih
        </span>
      )}

      <div className="flex items-start justify-between gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent transition-transform duration-300 group-hover:scale-105">
          <Icon className="size-[22px]" aria-hidden />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          {svc.duration}
        </span>
      </div>

      <h3 className="mt-4 font-display text-lg font-extrabold uppercase tracking-tight text-ink">
        {svc.name}
      </h3>
      <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
        {svc.tagline}
      </p>
      <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{svc.description}</p>

      <ul className="mt-4 grid gap-1.5 border-t border-line pt-4">
        {svc.includes.map((item) => (
          <li key={item} className="flex items-start gap-2 text-[12.5px] leading-snug text-ink-soft">
            <BadgeCheck className="mt-px size-3.5 shrink-0 text-accent" aria-hidden />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            {svc.priceFrom === 0 ? "Biaya" : "Mulai"}
          </span>
          <p className="font-display text-lg font-extrabold text-ink">
            {formatIDR(svc.priceFrom)}
          </p>
        </div>
        <a
          href={waLink(wa.booking(svc))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-wa px-3.5 py-2.5 text-[13px] font-semibold text-white transition-all duration-200 hover:brightness-110"
        >
          <WaIcon className="size-4" />
          Booking
        </a>
      </div>
    </article>
  );
}
