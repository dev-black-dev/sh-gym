import { type ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  Shared editorial building blocks                                   */
/* ------------------------------------------------------------------ */

export function SectionHeader({
  index,
  kicker,
  title1,
  title2,
  copy,
  align = "start",
}: {
  index: string;
  kicker: string;
  title1: string;
  title2?: string;
  copy?: string;
  align?: "start" | "center";
}) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "text-center items-center" : "items-start"} flex flex-col gap-5`}>
      <div className={`reveal flex items-center gap-4 ${centered ? "justify-center" : ""}`}>
        <span className="font-display text-gold-metal text-sm tracking-[0.35em]">{index}</span>
        <span className="h-px w-14 bg-gold/60" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.4em] text-ash">
          {kicker}
        </span>
      </div>
      <h2 className="reveal font-display uppercase leading-[0.95] text-[clamp(2.6rem,6vw,4.8rem)]">
        <span className="block text-white">{title1}</span>
        {title2 && (
          <span className="block text-outline-gold">{title2}</span>
        )}
      </h2>
      {copy && (
        <p className={`reveal max-w-xl text-[15px] leading-relaxed text-ash ${centered ? "mx-auto" : ""}`}>
          {copy}
        </p>
      )}
    </div>
  );
}

export function GoldButton({
  children,
  href,
  onClick,
  variant = "solid",
  className = "",
  ariaLabel,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "ghost";
  className?: string;
  ariaLabel?: string;
}) {
  const base =
    "sheen group/btn inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.22em] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0";
  const styles =
    variant === "solid"
      ? "bg-gold-metal text-black shadow-[0_10px_30px_rgba(212,175,55,0.22)]"
      : "border border-gold/45 text-gold hover:bg-gold/10";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={`${base} ${styles} ${className}`}
      >
        {children}
      </a>
    );
  }
  return (
    <button onClick={onClick} aria-label={ariaLabel} className={`${base} ${styles} ${className}`}>
      {children}
    </button>
  );
}

/** Thin animated hairline used between major blocks. */
export function GoldRule({ className = "" }: { className?: string }) {
  return <div className={`gold-rule reveal w-full ${className}`} />;
}
