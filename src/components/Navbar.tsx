import { useEffect, useState } from "react";
import { MessageCircle, Menu, X } from "lucide-react";
import type { Dict, Lang } from "../i18n";
import { LANGS, LANG_LABEL } from "../i18n";
import { waLink } from "../config";
import logo from "../assets/logo-black.jpg";

const LINKS: { id: string; key: keyof Dict["nav"] }[] = [
  { id: "home", key: "home" },
  { id: "club", key: "club" },
  { id: "coaches", key: "coaches" },
  { id: "pricing", key: "pricing" },
  { id: "loyalty", key: "loyalty" },
];

export default function Navbar({
  lang,
  setLang,
  t,
}: {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-gold/15 bg-black/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:px-10">
          {/* Brand — gold panther mark, cleanly fitted (no over-zoom clipping) */}
          <button
            onClick={() => go("home")}
            className="group flex items-center gap-3"
            aria-label="SH.FITNESS CLUB"
          >
            <span className="hairline flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden bg-black">
              <img
                src={logo}
                alt="SH.FITNESS CLUB logo"
                className="h-full w-full object-contain p-[3px] transition-transform duration-500 group-hover:scale-105"
              />
            </span>
            <span className="flex flex-col items-start leading-none">
              <span className="font-display text-[19px] tracking-wide text-white">
                SH<span className="text-gold-metal">.FITNESS</span>
              </span>
              <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.5em] text-ash">
                Club · Salé
              </span>
            </span>
          </button>

          {/* Center links */}
          <nav className="hidden items-center gap-9 lg:flex">
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="group relative text-[12px] font-semibold uppercase tracking-[0.22em] text-ash transition-colors hover:text-white"
              >
                {t.nav[l.key] as string}
                <span className="absolute -bottom-2 left-0 h-px w-0 bg-gold-metal transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-3 md:gap-5">
            <div
              className="hidden items-center gap-1 sm:flex"
              role="group"
              aria-label="Language"
            >
              {LANGS.map((l, i) => (
                <span key={l} className="flex items-center">
                  {i > 0 && <span className="mx-1.5 h-3 w-px bg-white/15" />}
                  <button
                    onClick={() => setLang(l)}
                    className={`px-1 text-[12px] font-bold tracking-widest transition-colors ${
                      lang === l ? "text-gold" : "text-ash hover:text-white"
                    }`}
                  >
                    {LANG_LABEL[l]}
                  </button>
                </span>
              ))}
            </div>

            <a
              href={waLink("Hello SH.FITNESS, I would like to join the club.")}
              target="_blank"
              rel="noopener noreferrer"
              className="sheen hidden items-center gap-2 border border-gold/50 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold/10 md:inline-flex"
            >
              <MessageCircle size={14} strokeWidth={1.8} />
              {t.nav.join}
            </a>

            <button
              className="hairline flex h-10 w-10 items-center justify-center text-white lg:hidden"
              onClick={() => setOpen(true)}
              aria-label={t.nav.openMenu}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={`fixed inset-0 z-[80] flex flex-col bg-black transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-[72px] items-center justify-between px-5">
          <span className="font-display text-lg tracking-wide">
            SH<span className="text-gold-metal">.FITNESS</span>
          </span>
          <button
            className="hairline flex h-10 w-10 items-center justify-center"
            onClick={() => setOpen(false)}
            aria-label={t.nav.closeMenu}
          >
            <X size={18} />
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-2 px-8">
          {LINKS.map((l, i) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className={`group flex items-baseline gap-4 py-3 text-start transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: `${120 + i * 70}ms` }}
            >
              <span className="font-display text-xs text-gold/70">0{i + 1}</span>
              <span className="font-display text-4xl uppercase text-white transition-colors group-active:text-gold">
                {t.nav[l.key] as string}
              </span>
            </button>
          ))}
        </nav>
        <div className="flex items-center justify-between border-t border-gold/15 px-8 py-6">
          <div className="flex items-center gap-1">
            {LANGS.map((l, i) => (
              <span key={l} className="flex items-center">
                {i > 0 && <span className="mx-2 h-3 w-px bg-white/15" />}
                <button
                  onClick={() => {
                    setLang(l);
                    setOpen(false);
                  }}
                  className={`px-1 text-[13px] font-bold tracking-widest ${
                    lang === l ? "text-gold" : "text-ash"
                  }`}
                >
                  {LANG_LABEL[l]}
                </button>
              </span>
            ))}
          </div>
          <a
            href={waLink("Hello SH.FITNESS, I would like to join the club.")}
            target="_blank"
            rel="noopener noreferrer"
            className="sheen inline-flex items-center gap-2 bg-gold-metal px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-black"
          >
            <MessageCircle size={14} />
            {t.nav.join}
          </a>
        </div>
      </div>
    </>
  );
}
