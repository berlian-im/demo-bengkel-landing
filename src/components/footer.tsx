import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { waLink, wa } from "@/lib/wa";
import { Container } from "@/components/ui";
import { WaIcon } from "@/components/wa-icon";

/** Tahun copyright dihitung sekali saat build (kompatibel Cache Components) */
async function getCopyrightYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCopyrightYear();
  return (
    <footer className="border-t border-line bg-bg-soft">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_0.8fr] lg:gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-lg bg-accent font-display text-lg font-black text-accent-ink">
              M
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-extrabold uppercase tracking-wide text-ink">
                {site.legalName}
              </span>
              <span className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.22em] text-muted">
                {site.tagline} · est. {site.established}
              </span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted">
            {site.footerAbout}
          </p>
          <div className="mt-5 flex gap-2">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-line-strong px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-accent hover:text-accent"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Layanan */}
        <nav aria-label="Layanan">
          <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.22em] text-ink">
            Layanan
          </h3>
          <ul className="mt-4 grid gap-2.5">
            {site.services.slice(0, 6).map((svc) => (
              <li key={svc.id}>
                <a
                  href="#layanan"
                  className="text-[13px] text-muted transition-colors hover:text-accent"
                >
                  {svc.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Kontak */}
        <div>
          <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.22em] text-ink">
            Kontak & Bengkel
          </h3>
          <ul className="mt-4 grid gap-3 text-[13px] leading-relaxed text-muted">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <a href={site.contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">
                {site.contact.address}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <WaIcon className="size-4 shrink-0 text-wa" />
              <a href={waLink(wa.general())} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">
                WA {site.contact.whatsappDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-accent" aria-hidden />
              {site.contact.phone}
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-accent" aria-hidden />
              <a href={`mailto:${site.contact.email}`} className="transition-colors hover:text-accent">
                {site.contact.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Jam operasional */}
        <div>
          <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.22em] text-ink">
            Jam Operasional
          </h3>
          <ul className="mt-4 grid gap-2.5">
            {site.hours.map((h) => (
              <li key={h.day} className="flex items-start gap-2.5 text-[13px] leading-snug">
                <Clock3 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                <span>
                  <span className="block text-muted">{h.day}</span>
                  <span className="block font-medium text-ink-soft">{h.time}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 sm:flex-row">
          <p className="text-[12px] text-muted">
            © {year} {site.legalName}. Seluruh hak cipta dilindungi.
          </p>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
            {site.demoDisclaimer}
          </p>
        </Container>
      </div>
    </footer>
  );
}
