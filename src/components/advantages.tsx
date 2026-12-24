import {
  BadgeCheck,
  FileText,
  Home,
  PackageCheck,
  ScanLine,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { site } from "@/config/site";
import { Container, SectionHead } from "@/components/ui";

const advantageIcons: Record<string, LucideIcon> = {
  BadgeCheck,
  FileText,
  ShieldCheck,
  PackageCheck,
  ScanLine,
  Home,
};

export function Advantages() {
  return (
    <section id="keunggulan" className="border-b border-line py-20 lg:py-28">
      <Container>
        <SectionHead
          index="05"
          eyebrow="Kenapa Mitra Otomotif"
          title={
            <>
              Standar Dealer, <span className="text-accent">Harga Tetap Waras.</span>
            </>
          }
          description="Kami membangun bengkel yang ingin kami pakai sendiri: sopan di estimasi, presisi di pengerjaan, dan tegas soal garansi."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.advantages.map((adv) => {
            const Icon = advantageIcons[adv.icon] ?? BadgeCheck;
            return (
              <article
                key={adv.title}
                className="group rounded-2xl border border-line bg-panel p-6 transition-colors duration-300 hover:border-accent/60"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent transition-transform duration-300 group-hover:scale-105">
                  <Icon className="size-[22px]" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-[15.5px] font-extrabold uppercase tracking-tight text-ink">
                  {adv.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  {adv.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
