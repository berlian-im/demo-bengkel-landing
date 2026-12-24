"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { site } from "@/config/site";
import { waLink, wa } from "@/lib/wa";
import { CtaButton, Container } from "@/components/ui";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { WaIcon } from "@/components/wa-icon";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Kunci scroll body saat menu mobile terbuka
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Bar pengumuman */}
      <div className="border-b border-line bg-panel">
        <Container className="flex h-9 items-center justify-center gap-2">
          <span className="relative flex size-2" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-ok" />
          </span>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted sm:text-[11px]">
            {site.hours[0].day}: {site.hours[0].time} · Booking via WhatsApp
            dibuka setiap hari
          </p>
        </Container>
      </div>

      {/* Navbar utama */}
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-colors duration-300",
          scrolled
            ? "border-line bg-bg/85 backdrop-blur-md"
            : "border-transparent bg-bg"
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <Logo />

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi utama">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13.5px] font-medium text-ink-soft transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle className="hidden sm:grid" />
            {/* WA penuh di desktop, ikon-saja di mobile (span mengatur visibilitas) */}
            <span className="hidden sm:block">
              <CtaButton href={waLink(wa.general())} external variant="wa" size="sm" className="h-10 px-4">
                <WaIcon className="size-4" />
                Booking WA
              </CtaButton>
            </span>
            <a
              href={waLink(wa.general())}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Booking via WhatsApp"
              className="grid size-10 place-items-center rounded-lg bg-wa text-white sm:hidden"
            >
              <WaIcon className="size-5" />
            </a>

            {/* Tombol menu mobile */}
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label={open ? "Tutup menu" : "Buka menu"}
              className="grid size-10 place-items-center rounded-lg border border-line-strong text-ink lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </Container>

        {/* Panel menu mobile */}
        <div
          className={cn(
            "overflow-hidden border-line bg-bg/95 backdrop-blur-md transition-all duration-300 lg:hidden",
            open ? "max-h-[480px] border-t" : "max-h-0"
          )}
        >
          <Container className="flex flex-col gap-1 py-4">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-[15px] font-medium text-ink-soft transition-colors hover:bg-panel hover:text-accent"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2.5">
              <CtaButton href={waLink(wa.general())} external variant="wa" size="lg">
                <WaIcon className="size-5" />
                {site.hero.ctaBooking}
              </CtaButton>
              <CtaButton href={waLink(wa.home())} external variant="outline" size="lg">
                {site.hero.ctaHome}
              </CtaButton>
              <div className="mt-2 flex items-center gap-2 px-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                <Phone className="size-3.5" aria-hidden />
                {site.contact.phone}
              </div>
            </div>
          </Container>
        </div>
      </header>
    </>
  );
}
