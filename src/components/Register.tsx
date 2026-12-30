import { useMemo, useState } from "react";
import { MessageCircle, Copy, Check, Send } from "lucide-react";
import type { Dict } from "../i18n";
import { PLANS } from "../i18n";
import { useReveal } from "../hooks/useReveal";
import { SectionHeader } from "./ui";
import { waLink } from "../config";

type CoachChoice = "any" | "marwan" | "walid";

export default function Register({ t }: { t: Dict }) {
  const ref = useReveal<HTMLElement>();
  const [name, setName] = useState("");
  const [planIdx, setPlanIdx] = useState("1"); // default: 3 months
  const [goal, setGoal] = useState("");
  const [coach, setCoach] = useState<CoachChoice>("any");
  const [copied, setCopied] = useState(false);

  const planLabel = useMemo(() => {
    const p = PLANS[Number(planIdx)];
    return `${t.pricing.planName(p.months)} — ${p.price} ${t.pricing.per}`;
  }, [planIdx, t]);

  const coachLabel =
    coach === "any" ? t.register.coachAny : coach === "marwan" ? "Marwan" : "Walid";

  const message = t.register.msg(
    name.trim() || "—",
    planLabel,
    goal.trim() || "—",
    coachLabel
  );

  const link = waLink(message);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      // clipboard API can be unavailable — graceful fallback
      const ta = document.createElement("textarea");
      ta.value = message;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const coachOptions: { id: CoachChoice; label: string }[] = [
    { id: "any", label: t.register.coachAny },
    { id: "marwan", label: "Marwan" },
    { id: "walid", label: "Walid" },
  ];

  return (
    <section id="register" ref={ref} className="relative bg-obsidian py-24 md:py-36">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        <SectionHeader
          index={t.register.index}
          kicker={t.register.kicker}
          title1={t.register.title1}
          title2={t.register.title2}
          copy={t.register.copy}
        />

        <div className="mt-14 grid grid-cols-1 gap-10 md:mt-20 lg:grid-cols-2 lg:gap-16">
          {/* ---------------- form ---------------- */}
          <div className="reveal flex flex-col gap-6">
            <label className="flex flex-col gap-2.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-ash">
                {t.register.name}
              </span>
              <input
                className="field"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.register.namePh}
                maxLength={60}
              />
            </label>

            <label className="flex flex-col gap-2.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-ash">
                {t.register.plan}
              </span>
              <select
                className="field"
                value={planIdx}
                onChange={(e) => setPlanIdx(e.target.value)}
              >
                {PLANS.map((p, i) => (
                  <option key={p.months} value={i}>
                    {t.pricing.planName(p.months)} — {p.price} {t.pricing.per}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-ash">
                {t.register.goal}
              </span>
              <input
                className="field"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder={t.register.goalPh}
                maxLength={80}
              />
            </label>

            <div className="flex flex-col gap-2.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-ash">
                {t.register.coach}
              </span>
              <div className="grid grid-cols-3 gap-px bg-gold/20">
                {coachOptions.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setCoach(o.id)}
                    aria-pressed={coach === o.id}
                    className={`py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 ${
                      coach === o.id
                        ? "bg-gold-metal text-black"
                        : "bg-ink text-ash hover:text-white"
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ---------------- live preview + actions ---------------- */}
          <div className="reveal flex flex-col gap-6" style={{ ["--reveal-delay" as string]: "120ms" }}>
            <div className="border border-gold/30 bg-ink">
              <div className="flex items-center justify-between border-b border-gold/15 px-5 py-3.5">
                <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-gold">
                  {t.register.preview}
                </span>
                <MessageCircle size={14} className="text-gold/70" />
              </div>
              <pre className="whitespace-pre-wrap px-5 py-5 text-[13.5px] leading-relaxed text-white/90">
                {message}
              </pre>
            </div>

            <div className="flex flex-col gap-3.5 sm:flex-row">
              <button
                onClick={copy}
                className="sheen inline-flex flex-1 items-center justify-center gap-2.5 border border-gold/45 px-5 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold/10"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? t.register.copied : t.register.copyBtn}
              </button>
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="sheen inline-flex flex-1 items-center justify-center gap-2.5 bg-gold-metal px-5 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-black shadow-[0_12px_36px_rgba(212,175,55,0.25)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Send size={14} />
                {t.register.send}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
