"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { site } from "@/config/site";
import { waLink, wa } from "@/lib/wa";
import { Container, SectionHead } from "@/components/ui";
import { WaIcon } from "@/components/wa-icon";
import { cn } from "@/lib/cn";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-line py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHead
            index="07"
            eyebrow="FAQ"
            title={
              <>
                Pertanyaan yang <span className="text-accent">Sering Masuk.</span>
              </>
            }
            description="Belum terjawab di sini? Chat CS kami — dijawab manusia, bukan bot, pada jam operasional."
          />
          <a
            href={waLink(wa.general())}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-wa px-5 text-sm font-semibold text-white transition-all hover:brightness-110"
          >
            <WaIcon className="size-4" />
            Tanya via WhatsApp
          </a>
        </div>

        <div className="divide-y divide-line rounded-2xl border border-line bg-panel">
          {site.faqs.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span
                    className={cn(
                      "text-[14.5px] font-semibold leading-snug transition-colors",
                      open ? "text-accent" : "text-ink"
                    )}
                  >
                    {faq.question}
                  </span>
                  <Plus
                    className={cn(
                      "size-4 shrink-0 transition-transform duration-300",
                      open ? "rotate-45 text-accent" : "text-muted"
                    )}
                    aria-hidden
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-out",
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-[13.5px] leading-relaxed text-muted">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
