import { useMemo, useState } from "react";
import { Stamp, RotateCcw, Smartphone, Sparkles, Check } from "lucide-react";
import type { Dict } from "../i18n";
import { useReveal } from "../hooks/useReveal";
import { SectionHeader } from "./ui";
import logoBlack from "../assets/logo-black.jpg";

export default function Loyalty({ t }: { t: Dict }) {
  const ref = useReveal<HTMLElement>();
  const [stamps, setStamps] = useState(0);
  const unlocked = stamps === 5;

  const toggle = (i: number) => {
    // clicking a slot stamps everything up to it (preview of a real pass)
    setStamps((cur) => (i + 1 === cur ? i : i + 1));
  };

  const slots = useMemo(() => [0, 1, 2, 3, 4], []);

  return (
    <section id="loyalty" ref={ref} className="relative bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHeader
          index={t.loyalty.index}
          kicker={t.loyalty.kicker}
          title1={t.loyalty.title1}
          title2={t.loyalty.title2}
          copy={t.loyalty.copy}
        />

        <div className="mt-14 grid grid-cols-1 items-center gap-12 md:mt-20 lg:grid-cols-[1.1fr_0.9fr]">
          {/* ---------------- the pass ---------------- */}
          <div className="reveal relative">
            {/* gold halo when unlocked */}
            <div
              className={`pointer-events-none absolute -inset-6 transition-opacity duration-1000 ${
                unlocked ? "opacity-100" : "opacity-0"
              }`}
              style={{
                background:
                  "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(212,175,55,0.16) 0%, transparent 70%)",
              }}
            />
            <div className="relative border border-gold/35 bg-obsidian p-7 shadow-[0_40px_90px_rgba(0,0,0,0.8)] md:p-9">
              {/* card header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <span className="hairline flex h-12 w-12 items-center justify-center overflow-hidden bg-black">
                    <img src={logoBlack} alt="" className="h-full w-full object-contain p-1" />
                  </span>
                  <div className="leading-tight">
                    <p className="font-display text-xl tracking-wide text-white">
                      SH<span className="text-gold-metal">.FITNESS</span>
                    </p>
                    <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.45em] text-ash">
                      {t.loyalty.cardSub}
                    </p>
                  </div>
                </div>
                <Smartphone size={18} className="text-gold/70" strokeWidth={1.5} />
              </div>

              {/* member line */}
              <div className="mt-6 flex items-center justify-between border-y border-gold/15 py-3">
                <span className="text-[10px] uppercase tracking-[0.4em] text-ash">
                  {t.loyalty.cardMember}
                </span>
                <span className="text-[12px] font-bold tracking-[0.2em] text-gold">
                  SH · 001
                </span>
              </div>

              {/* stamp grid */}
              <div className="mt-7 grid grid-cols-5 gap-3 md:gap-4">
                {slots.map((i) => {
                  const filled = i < stamps;
                  return (
                    <button
                      key={i}
                      onClick={() => toggle(i)}
                      aria-pressed={filled}
                      className={`group relative flex aspect-square flex-col items-center justify-center border transition-all duration-300 ${
                        filled
                          ? "border-gold/70 bg-gold-metal shadow-[0_6px_24px_rgba(212,175,55,0.35)]"
                          : "hairline bg-black hover:border-gold/50"
                      }`}
                    >
                      {filled ? (
                        <span className="animate-[stamp-pop_0.45s_cubic-bezier(0.22,1,0.36,1)] flex flex-col items-center">
                          <Check size={18} className="text-black" strokeWidth={3} />
                          <span className="mt-1 text-[8px] font-black uppercase tracking-widest text-black/80">
                            M{i + 1}
                          </span>
                        </span>
                      ) : (
                        <>
                          <Stamp
                            size={16}
                            className="text-gold/40 transition-colors group-hover:text-gold"
                            strokeWidth={1.5}
                          />
                          <span className="mt-1 text-[8px] font-bold uppercase tracking-widest text-ash/70">
                            {t.loyalty.stamp} {i + 1}
                          </span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* progress hairline */}
              <div className="mt-7">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-ash">
                  <span>{t.loyalty.progress}</span>
                  <span className="text-gold">
                    {stamps} / 5 {t.loyalty.stamps}
                  </span>
                </div>
                <div className="mt-2 h-px w-full bg-gold/15">
                  <div
                    className="h-full bg-gold-metal transition-all duration-700 ease-luxe"
                    style={{ width: `${(stamps / 5) * 100}%` }}
                  />
                </div>
              </div>

              {/* reward rule */}
              <p className="mt-6 text-center text-[13px] font-semibold tracking-wide text-white">
                {t.loyalty.rule}
              </p>
            </div>
          </div>

          {/* ---------------- reward panel ---------------- */}
          <div className="reveal flex flex-col gap-6" style={{ ["--reveal-delay" as string]: "150ms" }}>
            <div
              className={`relative flex flex-col items-center border p-8 text-center transition-all duration-700 md:p-10 ${
                unlocked
                  ? "border-gold/60 bg-gradient-to-b from-gold/[0.1] to-transparent"
                  : "hairline bg-obsidian opacity-80"
              }`}
            >
              <Sparkles
                size={22}
                className={`mb-4 ${unlocked ? "animate-badge-glow text-gold" : "text-ash/50"}`}
              />
              <p
                className={`font-display uppercase leading-none transition-all duration-700 ${
                  unlocked
                    ? "text-gold-metal text-[clamp(2rem,4vw,3rem)]"
                    : "text-outline-silver text-[clamp(1.6rem,3vw,2.4rem)] select-none blur-[1.5px] opacity-50"
                }`}
              >
                {t.loyalty.badge}
              </p>
              <p className="mt-4 text-[11px] uppercase tracking-[0.3em] text-ash">
                {unlocked ? t.loyalty.badgeNote : t.loyalty.tapHint}
              </p>
            </div>

            <button
              onClick={() => setStamps(0)}
              className="inline-flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-ash transition-colors hover:text-gold"
            >
              <RotateCcw size={13} />
              {t.loyalty.reset}
            </button>

            <div className="flex items-start gap-3 border-t border-gold/15 pt-6">
              <span className="hairline mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center bg-black">
                <span className="text-[9px] font-black tracking-widest text-gold">G</span>
              </span>
              <p className="text-[12px] leading-relaxed text-ash">{t.loyalty.wallet}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
