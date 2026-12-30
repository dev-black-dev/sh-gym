import { useEffect, useRef, useState } from "react";
import { MessageCircle, Star, ChevronDown, Instagram, ArrowUpRight } from "lucide-react";
import type { Dict } from "../i18n";
import { PLANS } from "../i18n";
import { INSTAGRAM_URL, waLink, isOpenNow } from "../config";
import planGold from "../assets/plan-gold.jpg";
import heroMarwan from "../assets/hero-marwan-cut.png";
import heroWalid from "../assets/hero-walid-cut.png";

/**
 * The signature landing screen — an asymmetric split-screen poster:
 * editorial text column on one side, full-height moody athlete portrait
 * on the other. Two clean AI-cut coach PNGs crossfade via the corner toggle.
 */
type Athlete = 0 | 1;

export default function Hero({ t }: { t: Dict }) {
  const [athlete, setAthlete] = useState<Athlete>(0);
  const open = isOpenNow();

  /* ------- subtle mouse-parallax depth (desktop pointers only) ------- */
  const wmRef = useRef<HTMLDivElement>(null);
  const coachRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;

    const tick = () => {
      raf = 0;
      cx += (tx - cx) * 0.085;
      cy += (ty - cy) * 0.085;
      wmRef.current?.style.setProperty("transform", `translate3d(${cx * 10}px, ${cy * 7}px, 0)`);
      coachRef.current?.style.setProperty("transform", `translate3d(${cx * -18}px, ${cy * -12}px, 0)`);
      if (Math.abs(tx - cx) > 0.0008 || Math.abs(ty - cy) > 0.0008) {
        raf = requestAnimationFrame(tick);
      }
    };
    const onMove = (e: MouseEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* ------- preload both cutouts so the crossfade never pops ------- */
  useEffect(() => {
    [heroMarwan, heroWalid].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const goPricing = () =>
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });

  /* quick-price tiles — verified plans only */
  const quickPlans = [
    { plan: PLANS[3], label: t.hero.planYear, featured: true },
    { plan: PLANS[0], label: t.hero.planMonth, featured: false },
  ];

  return (
    <section
      id="home"
      className="relative grid min-h-[100svh] grid-cols-1 overflow-hidden bg-obsidian lg:grid-cols-2"
    >
      {/* ======= razor-thin outer gold frame ======= */}
      <div className="pointer-events-none absolute inset-2 z-40 border border-gold/[0.22] lg:inset-3" />

      {/* ======= studio grid + blueprint watermark — text half only ======= */}
      <div className="pointer-events-none absolute inset-y-0 start-0 z-0 w-full overflow-hidden lg:w-1/2">
        <div className="studio-grid absolute inset-0" />
        <div ref={wmRef} className="absolute inset-0 flex items-center justify-center will-change-transform">
          <img
            src={planGold}
            alt=""
            aria-hidden
            className="wm-fade h-[78%] max-w-none opacity-[0.055]"
          />
        </div>
      </div>

      {/* ================= LEFT — editorial stack ================= */}
      <div className="relative z-10 order-1 flex flex-col justify-center px-6 pb-14 pt-24 sm:px-10 lg:px-14 lg:pb-28 lg:pt-24">
        {/* eyebrow metadata — live open state */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="flex items-center gap-2">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                open ? "bg-gold animate-badge-glow" : "bg-ash"
              }`}
            />
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-white">
              {open ? t.hero.openNow : t.hero.closedNow}
            </span>
          </span>
          <span className="text-[11px] uppercase tracking-[0.3em] text-ash">
            · {t.hero.hours}
          </span>
          <span className="text-[11px] uppercase tracking-[0.3em] text-ash">
            · {t.hero.ratingNote}
          </span>
        </div>

        {/* monumental italic display title */}
        <div className="hero-skew mt-7 origin-left rtl:origin-right">
          <h1 className="select-none font-display uppercase leading-[0.94]">
            <span className="block text-[clamp(3rem,6.8vw,6.6rem)] text-white drop-shadow-[0_16px_50px_rgba(0,0,0,0.9)]">
              SH<span className="text-gold-metal">.FITNESS</span>
            </span>
            <span className="block text-[clamp(1.7rem,3.6vw,3.4rem)] text-outline-gold">
              {t.hero.line2}
            </span>
          </h1>
        </div>

        {/* concise description — zero overlap with the athlete half */}
        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#9A9A9A]">
          {t.hero.sub}
        </p>

        {/* horizontal sharp-cornered primary CTA */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={waLink("Hello SH.FITNESS, I would like to join the club.")}
            target="_blank"
            rel="noopener noreferrer"
            className="sheen inline-flex items-center gap-3 bg-gold-metal px-7 py-4 text-[12px] font-bold uppercase tracking-[0.18em] text-black shadow-[0_14px_44px_rgba(212,175,55,0.28)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            <MessageCircle size={15} strokeWidth={2} />
            {t.hero.cta}
          </a>
          <button
            onClick={goPricing}
            className="group inline-flex items-center gap-1.5 border-b border-gold/40 pb-1 text-[11px] font-bold uppercase tracking-[0.22em] text-ash transition-colors hover:border-gold hover:text-gold"
          >
            {t.hero.viewPlans}
            <ArrowUpRight
              size={13}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100"
            />
          </button>
        </div>

        {/* bottom quick-price bar — two hairline dark-gold tiles */}
        <div className="mt-10 grid max-w-xl grid-cols-2 gap-3">
          {quickPlans.map(({ plan, label, featured }, i) => (
            <div
              key={i}
              className={`group relative flex transition-colors duration-300 ${
                featured
                  ? "border border-gold/40 bg-gradient-to-b from-gold/[0.08] to-transparent"
                  : "hairline bg-white/[0.025] hover:border-gold/40"
              }`}
            >
              <button
                onClick={goPricing}
                className="flex flex-1 flex-col items-start gap-1.5 px-4 py-3.5 text-start"
                aria-label={`${label} — ${plan.price} ${t.pricing.per}`}
              >
                <span className="text-[9.5px] font-bold uppercase tracking-[0.26em] text-ash">
                  {label}
                </span>
                <span className="font-display text-[26px] leading-none text-white">
                  {plan.price}
                  <span className="ms-1.5 text-sm text-gold-metal">{t.pricing.per}</span>
                </span>
                <span className="text-[10.5px] font-semibold tracking-wide text-gold">
                  {plan.save > 0 ? `${t.pricing.save} ${plan.save} DH` : "—"}
                </span>
              </button>
              <a
                href={waLink(t.pricing.ctaMsg(t.pricing.planName(plan.months)))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp — ${label}`}
                className="flex w-11 items-center justify-center border-s border-gold/15 text-gold/75 transition-colors hover:bg-gold/10 hover:text-gold"
              >
                <MessageCircle size={15} />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* ================= RIGHT — full-height moody athlete ================= */}
      <div className="relative order-2 h-[44svh] w-full lg:order-2 lg:h-auto lg:w-full">
        <div ref={coachRef} className="athlete-melt absolute inset-0 will-change-transform">
          <img
            src={heroMarwan}
            alt="Coach Marwan"
            loading="eager"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-contain object-bottom [filter:brightness(0.96)_contrast(1.05)] drop-shadow-[0_24px_70px_rgba(0,0,0,0.92)] transition-opacity duration-700 ease-luxe ${
              athlete === 0 ? "opacity-100" : "opacity-0"
            }`}
          />
          <img
            src={heroWalid}
            alt="Coach Walid"
            className={`absolute inset-0 h-full w-full object-contain object-bottom [filter:brightness(0.94)_contrast(1.06)] drop-shadow-[0_24px_70px_rgba(0,0,0,0.92)] transition-opacity duration-700 ease-luxe ${
              athlete === 1 ? "opacity-100" : "opacity-0"
            }`}
          />
          {/* subtle bottom melt so the athlete sinks organically into pure black */}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>
      </div>

      {/* ======= corner athlete toggle — bottom-right of the athlete half ======= */}
      <div className="absolute bottom-[84px] end-5 z-30 lg:bottom-8 lg:end-10">
        <div className="hairline flex overflow-hidden bg-black/75 backdrop-blur-sm">
          {[0, 1].map((i) => (
            <button
              key={i}
              onClick={() => setAthlete(i as Athlete)}
              aria-pressed={athlete === i}
              className={`px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.22em] transition-all duration-300 ${
                athlete === i ? "bg-gold-metal text-black" : "text-ash hover:text-white"
              }`}
            >
              <span className="opacity-70">0{i + 1}</span>
              &nbsp;{i === 0 ? t.hero.athlete1 : t.hero.athlete2}
            </button>
          ))}
        </div>
        <p className="mt-2 text-end text-[10px] uppercase tracking-[0.3em] text-ash/70">
          {t.hero.featured}
        </p>
      </div>

      {/* ======= edge micro-UI — circular hairline socials + proof ======= */}
      <div className="absolute bottom-8 start-14 z-30 hidden items-center gap-3 lg:flex">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram @shfitness.ma"
          className="hairline flex h-10 w-10 items-center justify-center rounded-full text-ash transition-colors hover:border-gold/50 hover:text-gold"
        >
          <Instagram size={15} strokeWidth={1.6} />
        </a>
        <a
          href={waLink("Hello SH.FITNESS, I would like to join the club.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="hairline flex h-10 w-10 items-center justify-center rounded-full text-ash transition-colors hover:border-gold/50 hover:text-gold"
        >
          <MessageCircle size={15} strokeWidth={1.6} />
        </a>
        <span className="mx-1.5 h-5 w-px bg-white/15" />
        <Star size={13} className="fill-gold text-gold" />
        <span className="text-[12px] font-bold tracking-wide text-white">{t.hero.rating}</span>
        <span className="text-[11px] tracking-widest text-ash">({t.hero.ratingNote})</span>
      </div>

      {/* ======= scroll cue — geometric center, RTL-safe ======= */}
      <div className="absolute bottom-6 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="text-[10px] uppercase tracking-[0.4em] text-ash/70">
          {t.hero.scroll}
        </span>
        <ChevronDown size={15} className="animate-scroll-cue text-gold" />
      </div>
    </section>
  );
}
