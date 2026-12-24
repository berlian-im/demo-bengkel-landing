import { Award, FileText, MessageCircle, Timer, type LucideIcon } from "lucide-react";
import { site } from "@/config/site";
import { waLink, wa } from "@/lib/wa";
import { Container, SectionHead, CtaButton } from "@/components/ui";
import { WaIcon } from "@/components/wa-icon";

const stepIcons: Record<string, LucideIcon> = {
  MessageCircle,
  FileText,
  Timer,
  Award,
};

export function Process() {
  return (
    <section id="cara-booking" className="border-b border-line py-20 lg:py-28">
      <Container>
        <SectionHead
          index="03"
          eyebrow="Cara Booking"
          title={
            <>
              Empat Langkah, <span className="text-accent">Nol Drama.</span>
            </>
          }
          description="Semua komunikasi tersibak di satu chat WhatsApp — estimasi, persetujuan, progres, sampai kartu garansi. Anda selalu tahu mobil sedang apa."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {site.steps.map((step, i) => {
            const Icon = stepIcons[step.icon] ?? MessageCircle;
            return (
              <article
                key={step.num}
                className="group relative flex flex-col rounded-2xl border border-line bg-panel p-6 transition-colors duration-300 hover:border-accent/60"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-black text-line-strong transition-colors duration-300 group-hover:text-accent">
                    {step.num}
                  </span>
                  <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="size-5" aria-hidden />
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[15px] font-extrabold uppercase tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
                  {step.description}
                </p>
                {i < site.steps.length - 1 && (
                  <span
                    className="absolute -right-[13px] top-[52px] hidden h-px w-6 bg-line-strong lg:block"
                    aria-hidden
                  />
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <CtaButton href={waLink(wa.general())} external variant="wa" size="lg">
            <WaIcon className="size-5" />
            Mulai Langkah 01 Sekarang
          </CtaButton>
        </div>
      </Container>
    </section>
  );
}
