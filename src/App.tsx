import { useEffect, useMemo, useState } from "react";
import type { Lang } from "./i18n";
import { TRANSLATIONS } from "./i18n";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Space from "./components/Space";
import Coaches from "./components/Coaches";
import Pricing from "./components/Pricing";
import Loyalty from "./components/Loyalty";
import Register from "./components/Register";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import StickyBar from "./components/StickyBar";

const STORAGE_KEY = "sh-lang";
const INTRO_KEY = "sh-intro-seen";

/** localStorage can throw in private-mode / locked-down browsers — always guard. */
function readLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "fr" || saved === "ar" || saved === "en" ? saved : "en";
  } catch {
    return "en";
  }
}

function readIntroSeen(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return false;
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readLang);
  const [showIntro, setShowIntro] = useState<boolean>(() => !readIntroSeen());
  const [introKey, setIntroKey] = useState(0);

  const t = useMemo(() => TRANSLATIONS[lang], [lang]);

  /* document direction + language + persistence on every switch */
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t.meta.title;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable — language simply won't persist */
    }
  }, [lang, t]);

  /* lock scroll while the intro plays */
  useEffect(() => {
    if (!showIntro) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showIntro]);

  /* gold scroll-progress hairline */
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="grain vignette relative min-h-screen bg-obsidian">
      {/* scroll progress */}
      <div
        className="fixed top-0 z-[100] h-[2px] origin-left bg-gold-metal rtl:origin-right"
        style={{ width: "100%", transform: `scaleX(${progress})` }}
      />

      {showIntro && (
        <Preloader
          key={introKey}
          t={t}
          onDone={() => {
            try {
              window.sessionStorage.setItem(INTRO_KEY, "1");
            } catch {
              /* ignore */
            }
            setShowIntro(false);
          }}
        />
      )}

      <Navbar lang={lang} setLang={setLang} t={t} />

      <main>
        <Hero t={t} />
        <Space t={t} />
        <Coaches t={t} />
        <Pricing t={t} />
        <Loyalty t={t} />
        <Register t={t} />
        <FAQ t={t} />
      </main>

      <Footer
        t={t}
        onReplay={() => {
          setIntroKey((k) => k + 1);
          setShowIntro(true);
          window.scrollTo({ top: 0 });
        }}
      />

      <StickyBar t={t} />
    </div>
  );
}
