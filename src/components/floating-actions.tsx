import { Home } from "lucide-react";
import { waLink, wa } from "@/lib/wa";
import { WaIcon } from "@/components/wa-icon";

/**
 * CTA melayang konversi:
 * - Desktop: gelembung WhatsApp di kanan bawah
 * - Mobile: sticky bar bawah dengan dua aksi utama
 */
export function FloatingActions() {
  return (
    <>
      {/* Desktop bubble */}
      <a
        href={waLink(wa.general())}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp"
        className="group fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full bg-wa py-3 pl-3 pr-5 text-sm font-semibold text-white shadow-xl shadow-wa/30 transition-all duration-200 hover:brightness-110 md:inline-flex"
      >
        <span className="relative grid size-8 place-items-center rounded-full bg-white/15">
          <WaIcon className="size-[18px]" />
          <span
            className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-wa bg-ok"
            aria-hidden
          />
        </span>
        <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:max-w-[140px] group-hover:opacity-100">
          Chat sekarang
        </span>
      </a>

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
        <div className="grid grid-cols-2 gap-2.5 p-3">
          <a
            href={waLink(wa.general())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-wa text-[14px] font-semibold text-white"
          >
            <WaIcon className="size-[18px]" />
            Booking WA
          </a>
          <a
            href={waLink(wa.home())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-line-strong bg-panel text-[14px] font-semibold text-ink"
          >
            <Home className="size-[18px] text-accent" aria-hidden />
            Servis at Home
          </a>
        </div>
      </div>
    </>
  );
}
