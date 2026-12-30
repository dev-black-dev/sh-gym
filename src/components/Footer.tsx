import { MessageCircle, Instagram, MapPin, Navigation, Clock, ArrowUp, RotateCcw } from "lucide-react";
import type { Dict } from "../i18n";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, waLink, isOpenNow } from "../config";
import logoBlack from "../assets/logo-black.jpg";

const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "SH Fitness Salé Morocco"
)}`;

export default function Footer({ t, onReplay }: { t: Dict; onReplay?: () => void }) {
  const open = isOpenNow();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-gold/15 bg-black">
      <div className="mx-auto max-w-[1440px] px-5 pb-28 pt-16 md:px-10 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* brand */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <span className="hairline flex h-14 w-14 items-center justify-center overflow-hidden bg-black">
                <img src={logoBlack} alt="SH.FITNESS CLUB" className="h-full w-full object-contain p-1" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-2xl tracking-wide">
                  SH<span className="text-gold-metal">.FITNESS</span>
                </p>
                <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.5em] text-ash">
                  Club · Salé
                </p>
              </div>
            </div>
            <p className="max-w-xs text-[13px] leading-relaxed text-ash">{t.footer.tagline}</p>
            <div className="flex items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
                className="hairline flex h-10 w-10 items-center justify-center text-ash transition-colors hover:border-gold/50 hover:text-gold"
              >
                <Instagram size={16} strokeWidth={1.6} />
              </a>
              <a
                href={waLink("Hello SH.FITNESS, I would like to join the club.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="hairline flex h-10 w-10 items-center justify-center text-ash transition-colors hover:border-gold/50 hover:text-gold"
              >
                <MessageCircle size={16} strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* hours */}
          <div>
            <h4 className="mb-5 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.35em] text-white">
              <Clock size={13} className="text-gold" />
              {t.footer.hoursTitle}
            </h4>
            <ul className="space-y-3.5 text-[13px]">
              <li className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-ash">{t.footer.weekHours}</span>
                <span className="font-semibold tracking-wide text-white">{t.footer.weekTime}</span>
              </li>
              <li className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-ash">{t.footer.sunHours}</span>
                <span className="font-semibold tracking-wide text-white">{t.footer.sunTime}</span>
              </li>
            </ul>
            <div className="mt-4 inline-flex items-center gap-2.5 border border-gold/25 bg-ink px-3.5 py-2">
              <span
                className={`h-1.5 w-1.5 rounded-full ${open ? "bg-gold animate-badge-glow" : "bg-ash"}`}
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                {open ? t.hero.openNow : t.hero.closedNow}
              </span>
            </div>
            {/* seasonal schedule note */}
            <p className="mt-4 max-w-xs text-[11.5px] leading-relaxed text-ash/80">
              {t.footer.seasonal}
            </p>
          </div>

          {/* contact */}
          <div>
            <h4 className="mb-5 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.35em] text-white">
              <MapPin size={13} className="text-gold" />
              {t.nav.club}
            </h4>
            <ul className="space-y-3.5 text-[13px]">
              <li className="flex items-center gap-3 text-ash">
                <MapPin size={14} className="shrink-0 text-gold/70" />
                {t.footer.location}
              </li>
              <li>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-ash transition-colors hover:text-gold"
                >
                  <Navigation size={14} className="shrink-0 text-gold/70" />
                  {t.footer.directions}
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-ash transition-colors hover:text-gold"
                >
                  <Instagram size={14} className="shrink-0 text-gold/70" />
                  {INSTAGRAM_HANDLE}
                </a>
              </li>
              <li>
                <a
                  href={waLink("Hello SH.FITNESS, I would like to join the club.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-ash transition-colors hover:text-gold"
                >
                  <MessageCircle size={14} className="shrink-0 text-gold/70" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-14 flex items-center justify-between border-t border-gold/15 pt-7">
          <p className="text-[11px] tracking-wide text-ash/80">
            © {year} SH.FITNESS CLUB — {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            {onReplay && (
              <button
                onClick={onReplay}
                className="hidden items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-ash/70 transition-colors hover:text-gold md:flex"
              >
                <RotateCcw size={12} />
                {t.footer.replayIntro}
              </button>
            )}
            <span className="hidden text-[10px] uppercase tracking-[0.35em] text-ash/60 md:block">
              {t.footer.madeIn}
            </span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="hairline flex h-10 w-10 items-center justify-center text-gold transition-all hover:-translate-y-1 hover:bg-gold/10"
            >
              <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
