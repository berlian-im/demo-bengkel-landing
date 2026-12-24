import { Check } from "lucide-react";
import { site, type Package } from "@/config/site";
import { waLink, wa } from "@/lib/wa";
import { formatIDR } from "@/lib/format";
import { Container, SectionHead } from "@/components/ui";
import { WaIcon } from "@/components/wa-icon";

export function Packages() {
  return (
    <section id="harga" className="border-b border-line bg-bg-soft py-20 lg:py-28">
      <Container>
        <SectionHead
          index="04"
          eyebrow="Harga & Paket"
          title={
            <>
              Harga Beneran Bisa <span className="text-accent">Dihitung Dulu.</span>
            </>
          }
          description="Tiga paket perawatan berkala dengan cakupan jelas. Angka final ditulis di estimasi WhatsApp sebelum pengerjaan — yang Anda setujui itulah yang dibayar."
        />

        <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-3">
          {site.packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>

        <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          * Harga mengikuti tipe mobil & kapasitas oli — dikonfirmasi di estimasi WA sebelum dikerjakan
        </p>
      </Container>
    </section>
  );
}

function PackageCard({ pkg }: { pkg: Package }) {
  return (
    <article
      className={
        "relative flex flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 " +
        (pkg.popular
          ? "border-accent bg-panel shadow-xl shadow-accent/10 lg:-my-3 lg:py-10"
          : "border-line bg-panel")
      }
    >
      {pkg.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent-ink">
          Paling laris
        </span>
      )}

      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-xl font-extrabold uppercase tracking-tight text-ink">
          {pkg.name}
        </h3>
        <span className="shrink-0 whitespace-nowrap font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
          {pkg.interval}
        </span>
      </div>
      <p className="mt-2 text-[13px] leading-relaxed text-muted">{pkg.description}</p>

      <div className="mt-5 flex items-end gap-1.5">
        <span className="font-display text-[2.1rem] font-black leading-none text-ink">
          {formatIDR(pkg.price)}
        </span>
        <span className="pb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          /paket
        </span>
      </div>

      <ul className="mt-6 grid flex-1 gap-2.5 border-t border-line pt-5">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-[13px] leading-snug text-ink-soft">
            <span
              className={
                "mt-px grid size-[18px] shrink-0 place-items-center rounded-full " +
                (pkg.popular ? "bg-accent text-accent-ink" : "bg-accent-soft text-accent")
              }
            >
              <Check className="size-3" strokeWidth={3} aria-hidden />
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <a
        href={waLink(wa.package(pkg))}
        target="_blank"
        rel="noopener noreferrer"
        className={
          "mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-lg text-[14px] font-semibold transition-all duration-200 " +
          (pkg.popular
            ? "bg-wa text-white hover:brightness-110"
            : "border border-line-strong text-ink hover:border-accent hover:text-accent")
        }
      >
        <WaIcon className="size-[18px]" />
        Pilih {pkg.name}
      </a>
    </article>
  );
}
