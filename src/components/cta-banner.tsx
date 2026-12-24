import { Clock3, PhoneCall } from "lucide-react";
import { site } from "@/config/site";
import { waLink, wa } from "@/lib/wa";
import { CtaButton, Container } from "@/components/ui";
import { WaIcon } from "@/components/wa-icon";

export function CtaBanner() {
  return (
    <section id="kontak" className="relative overflow-hidden py-20 lg:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-line bg-panel">
          <div className="hazard h-2" aria-hidden />
          <div
            className="blueprint pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_80%_at_50%_100%,black,transparent)]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-32 left-1/2 h-[320px] w-[640px] -translate-x-1/2 rounded-full bg-accent/15 blur-[100px]"
            aria-hidden
          />

          <div className="relative flex flex-col items-center px-6 py-14 text-center sm:px-12 lg:py-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
              Slot pengerjaan hari ini masih tersedia
            </p>
            <h2 className="mt-4 max-w-2xl display-title text-3xl sm:text-4xl lg:text-[2.9rem]">
              Kirim Mobilmu Hari Ini,{" "}
              <span className="text-accent">Pulang Senja Ini.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
              Booking 30 detik lewat WhatsApp — estimasi, jadwal, dan garansi
              semuanya tertulis. Mobil sehat tanpa harus bolos kerja.
            </p>

            <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <CtaButton href={waLink(wa.general())} external variant="wa" size="lg">
                <WaIcon className="size-5" />
                {site.hero.ctaBooking}
              </CtaButton>
              <CtaButton href={waLink(wa.home())} external variant="outline" size="lg">
                {site.hero.ctaHome}
              </CtaButton>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              <span className="inline-flex items-center gap-2">
                <Clock3 className="size-3.5 text-accent" aria-hidden />
                {site.hours[0].day}: {site.hours[0].time}
              </span>
              <a
                href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-accent"
              >
                <PhoneCall className="size-3.5 text-accent" aria-hidden />
                {site.contact.phone}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
