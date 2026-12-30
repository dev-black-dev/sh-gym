import { MessageCircle, Stamp, Zap, Award, Flame, TrendingUp } from "lucide-react";
import type { Dict } from "../i18n";
import { PLANS } from "../i18n";
import { useReveal } from "../hooks/useReveal";
import { SectionHeader } from "./ui";
import { waLink } from "../config";

const BENEFIT_ICONS = [Zap, Flame, TrendingUp, Award];

export default function Pricing({ t }: { t: Dict }) {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="pricing" ref={ref} className="relative bg-obsidian py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHeader
          index={t.pricing.index}
          kicker={t.pricing.kicker}
          title1={t.pricing.title1}
          title2={t.pricing.title2}
          copy={t.pricing.copy}
          align="center"
        />

        {/* plan cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-20 xl:grid-cols-4">
          {PLANS.map((plan, i) => {
            const label = t.pricing.planName(plan.months);
            const featured = plan.tag === "recommended";
            return (
              <article
                key={plan.months}
                className={`reveal relative flex flex-col p-7 transition-colors duration-500 ${
                  featured
                    ? "border border-gold/50 bg-gradient-to-b from-gold/[0.07] to-transparent"
                    : "hairline bg-ink hover:border-gold/35"
                }`}
                style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}
              >
                {plan.tag !== "none" && (
                  <span
                    className={`absolute -top-3 start-6 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.25em] ${
                      featured ? "bg-gold-metal text-black" : "border border-gold/50 bg-black text-gold"
                    }`}
                  >
                    {featured ? t.pricing.recommended : t.pricing.best}
                  </span>
                )}

                <p className="text-[12px] font-bold uppercase tracking-[0.35em] text-ash">
                  {label}
                </p>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-6xl text-white">{plan.price}</span>
                  <span className="font-display text-xl text-gold-metal">{t.pricing.per}</span>
                </div>
                <div className="mt-3 h-px w-full bg-gold/15" />
                <p className="mt-3 text-[12px] font-semibold tracking-wide text-gold">
                  {plan.save > 0 ? `${t.pricing.save} ${plan.save} DH` : "—"}
                </p>
                <p className="mt-1.5 text-[11.5px] tracking-wide text-ash">
                  {t.pricing.monthly(Math.round(plan.price / plan.months))}
                </p>

                <div className="mt-auto pt-6">
                  <span className="mb-5 inline-flex items-center gap-2 border border-gold/30 px-3 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.2em] text-gold/90">
                    <Stamp size={11} strokeWidth={1.8} />
                    {t.pricing.loyaltyEligible}
                  </span>
                  <a
                    href={waLink(t.pricing.ctaMsg(label))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`sheen flex w-full items-center justify-center gap-2.5 px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] transition-transform duration-300 hover:-translate-y-0.5 ${
                      featured
                        ? "bg-gold-metal text-black shadow-[0_10px_30px_rgba(212,175,55,0.22)]"
                        : "border border-gold/45 text-gold hover:bg-gold/10"
                    }`}
                  >
                    <MessageCircle size={14} />
                    {t.pricing.cta}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* benefits strip */}
        <div className="mt-16 grid grid-cols-2 gap-px bg-gold/15 md:mt-24 lg:grid-cols-4">
          {t.pricing.benefits.map((b, i) => {
            const Icon = BENEFIT_ICONS[i];
            return (
              <div
                key={i}
                className="reveal flex flex-col gap-3 bg-obsidian p-6 md:p-8"
                style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}
              >
                <Icon size={20} className="text-gold" strokeWidth={1.5} />
                <h4 className="text-[13px] font-bold uppercase tracking-[0.2em] text-white">
                  {b.title}
                </h4>
                <p className="text-[12px] leading-relaxed text-ash">{b.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
