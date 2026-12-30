import { useEffect, useRef, useState } from "react";
import type { Dict } from "../i18n";
import planGold from "../assets/plan-gold.jpg";
import logoBlack from "../assets/logo-black.jpg";

type Phase = "scan" | "logo" | "exit";

// Intro timing — kept tight on purpose (~1.2s end to end).
// It plays once per session and can be skipped at any moment.
const T_SCAN = 520; // golden wireframe + 00→100 counter
const T_LOGO = 230; // snap to the gold lockup + sheen sweep
const T_EXIT = 420; // vertical curtain split revealing the hero

/**
 * Cinematic once-per-session intro:
 * 1) golden panther wireframe with a scanning hairline + 00→100 counter
 * 2) snap to the gold lockup with a metallic sheen sweep
 * 3) vertical curtain split revealing the hero underneath
 */
export default function Preloader({ t, onDone }: { t: Dict; onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<Phase>("scan");
  const doneRef = useRef(false);

  const finish = () => {
    if (!doneRef.current) {
      doneRef.current = true;
      onDone();
    }
  };

  useEffect(() => {
    // respect reduced-motion users: no intro at all
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const timers: number[] = [];
    const iv = window.setInterval(() => {
      setCount((c) => Math.min(100, c + 2 + Math.floor(Math.random() * 6)));
    }, 26);
    timers.push(window.setTimeout(() => setPhase("logo"), T_SCAN));
    timers.push(window.setTimeout(() => setPhase("exit"), T_SCAN + T_LOGO));
    timers.push(window.setTimeout(finish, T_SCAN + T_LOGO + T_EXIT + 80));
    return () => {
      window.clearInterval(iv);
      timers.forEach((id) => window.clearTimeout(id));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const curtain = phase === "exit";

  return (
    <div className="fixed inset-0 z-[120] bg-black" role="dialog" aria-label="SH.FITNESS intro">
      {/* curtain panels — split apart on exit */}
      <div
        className={`absolute inset-x-0 top-0 z-20 h-[50.5%] bg-black transition-transform duration-[620ms] ease-luxe ${
          curtain ? "-translate-y-full" : "translate-y-0"
        }`}
      />
      <div
        className={`absolute inset-x-0 bottom-0 z-20 h-[50.5%] bg-black transition-transform duration-[620ms] ease-luxe ${
          curtain ? "translate-y-full" : "translate-y-0"
        }`}
      />

      {/* stage — above the curtain panels during scan/logo; fades as curtains split */}
      <div
        className={`absolute inset-0 z-30 flex flex-col items-center justify-center transition-opacity duration-300 ${
          curtain ? "opacity-0" : "opacity-100"
        }`}
      >
        {phase !== "logo" ? (
          <div className="flex flex-col items-center" style={{ animation: "intro-reveal 0.7s ease-out both" }}>
            <div className="relative overflow-hidden px-6 py-2">
              <img
                src={planGold}
                alt=""
                aria-hidden
                className="mask-spotlight h-[38svh] max-h-[420px] opacity-80"
              />
              {/* vertical hairline scan bar */}
              <div
                className="absolute inset-y-0 w-[2px] bg-gradient-to-b from-transparent via-gold-bright to-transparent shadow-[0_0_22px_rgba(248,226,140,0.85)]"
                style={{ animation: "scan-x 0.85s linear infinite" }}
              />
              <div
                className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-gold/[0.07] to-transparent"
                style={{ animation: "scan-x 0.85s linear infinite" }}
              />
            </div>
            <p className="mt-7 font-mono text-[15px] tracking-[0.35em] text-gold-bright tabular-nums">
              {String(count).padStart(2, "0")}
            </p>
            <div className="mt-3 h-px w-24 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.5em] text-ash">
              SH.FITNESS CLUB — SALÉ
            </p>
          </div>
        ) : (
          <div className="relative flex flex-col items-center overflow-hidden" style={{ animation: "logo-snap 0.4s cubic-bezier(0.22,1,0.36,1) both" }}>
            <img src={logoBlack} alt="SH.FITNESS CLUB" className="h-28 w-28 object-contain md:h-32 md:w-32" />
            {/* metallic sheen sweep */}
            <div
              className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent"
              style={{ animation: "sheen-sweep 0.5s ease-out 0.06s both" }}
            />
          </div>
        )}
      </div>

      {/* skip */}
      <button
        onClick={finish}
        className="absolute bottom-6 end-6 z-40 font-mono text-[11px] uppercase tracking-[0.3em] text-ash/80 transition-colors hover:text-gold"
      >
        {t.preloader.skip} →
      </button>
    </div>
  );
}
