import { useState } from "react";
import { Plus } from "lucide-react";
import type { Dict } from "../i18n";
import { useReveal } from "../hooks/useReveal";
import { SectionHeader } from "./ui";

export default function FAQ({ t }: { t: Dict }) {
  const ref = useReveal<HTMLElement>();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" ref={ref} className="relative bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-[1000px] px-5 md:px-10">
        <SectionHeader
          index={t.faq.index}
          kicker={t.faq.kicker}
          title1={t.faq.title1}
          title2={t.faq.title2}
          align="center"
        />

        <div className="mt-12 border-t border-gold/15 md:mt-16">
          {t.faq.items.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={i} className="reveal border-b border-gold/15" style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}>
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-start"
                >
                  <span className="flex items-baseline gap-4 md:gap-5">
                    <span className="font-display text-[11px] tracking-[0.2em] text-gold/70">
                      0{i + 1}
                    </span>
                    <span className="text-[15px] font-semibold text-white transition-colors group-hover:text-gold md:text-[17px]">
                      {item.q}
                    </span>
                  </span>
                  <span
                    className={`hairline flex h-9 w-9 shrink-0 items-center justify-center transition-all duration-500 ${
                      isOpen ? "rotate-45 border-gold/60 text-gold" : "text-ash group-hover:border-gold/40"
                    }`}
                  >
                    <Plus size={15} />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-500 ease-luxe ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[72ch] pb-7 ps-9 pe-4 text-[13.5px] leading-relaxed text-ash md:ps-11 md:text-[14px]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
