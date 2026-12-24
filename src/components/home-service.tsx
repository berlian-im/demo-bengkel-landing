import { BadgeCheck, Clock, MapPin, Wallet } from "lucide-react";
import { site } from "@/config/site";
import { waLink, wa } from "@/lib/wa";
import { CtaButton, Container } from "@/components/ui";
import { WaIcon } from "@/components/wa-icon";

const factIcons = [MapPin, Wallet, Clock];

export function HomeService() {
  const hs = site.homeService;
  return (
    <section
      id="servis-at-home"
      className="relative overflow-hidden border-b border-line bg-bg-soft py-20 lg:py-28"
    >
      <div
        className="blueprint pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_80%_50%,black,transparent)]"
        aria-hidden
      />

      <Container className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Copy kiri */}
        <div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-accent">/02</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              {hs.eyebrow}
            </span>
            <span className="h-px w-14 bg-line-strong" aria-hidden />
          </div>

          <h2 className="mt-4 display-title text-3xl sm:text-4xl lg:text-[2.75rem]">
            {hs.title}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
            {hs.description}
          </p>

          <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
            {hs.includes.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-[13px] leading-snug text-ink-soft"
              >
                <BadgeCheck className="mt-px size-4 shrink-0 text-accent" aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          {/* Fakta layanan */}
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {hs.facts.map((fact, i) => {
              const Icon = factIcons[i] ?? MapPin;
              return (
                <div
                  key={fact.label}
                  className="rounded-xl border border-line bg-panel p-4"
                >
                  <Icon className="size-4 text-accent" aria-hidden />
                  <p className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-[12.5px] font-semibold leading-snug text-ink">
                    {fact.value}
                  </p>
                </div>
              );
            })}
          </div>

          <CtaButton href={waLink(wa.home())} external variant="wa" size="lg" className="mt-8">
            <WaIcon className="size-5" />
            {hs.cta}
          </CtaButton>
        </div>

        {/* Mockup percakapan WhatsApp */}
        <div className="relative mx-auto w-full max-w-md">
          <div
            className="absolute inset-0 -rotate-[1.2deg] rounded-[2rem] border border-line bg-panel"
            aria-hidden
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-panel shadow-2xl shadow-black/10">
            {/* Header WA */}
            <div className="flex items-center gap-3 bg-wa/95 px-5 py-3.5 text-white">
              <span className="grid size-9 place-items-center rounded-full bg-white/15 font-display text-sm font-black">
                MO
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold leading-tight">{site.name}</p>
                <p className="text-[11px] leading-tight text-white/80">
                  online · balas &lt; 5 mnt
                </p>
              </div>
              <WaIcon className="size-5 text-white/90" />
            </div>

            {/* Bubble chat */}
            <div className="flex flex-col gap-2.5 bg-bg px-4 py-5">
              <ChatBubble side="in" time="07.12">
                Pagi, mau booking <b>servis at home</b> besok jam 9 di Cakung ya. Mobil Avanza 2019.
              </ChatBubble>
              <ChatBubble side="out" time="07.14">
                Pagi, bisa. Tim teknisi Wawan & Dimas berangkat jam 08.30. Estimasi: <b>Paket Hemat Rp 285.000</b> + inspeksi 21 titik.
              </ChatBubble>
              <ChatBubble side="in" time="07.15">
                Oke disetuju. Bayar QRIS di tempat ya.
              </ChatBubble>
              <ChatBubble side="out" time="07.15">
                Siap, QRIS tersedia. Sore ini kami kirim ringkasan laporan + kartu garansi 90 hari ke chat ini.
              </ChatBubble>
              <div className="mt-1 self-center rounded-full border border-line px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                {site.homeService.note}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ChatBubble({
  side,
  time,
  children,
}: {
  side: "in" | "out";
  time: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={
        "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-sm " +
        (side === "in"
          ? "self-start rounded-bl-md bg-panel text-ink-soft"
          : "self-end rounded-br-md bg-wa-soft text-ink")
      }
    >
      <p>{children}</p>
      <p
        className={
          "mt-1 text-right font-mono text-[9px] " +
          (side === "in" ? "text-muted" : "text-wa")
        }
      >
        {time} {side === "out" && "\u2713\u2713"}
      </p>
    </div>
  );
}
