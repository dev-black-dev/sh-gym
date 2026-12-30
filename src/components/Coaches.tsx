import { MessageCircle, Dumbbell } from "lucide-react";
import type { Dict } from "../i18n";
import { useReveal } from "../hooks/useReveal";
import { SectionHeader } from "./ui";
import { waLink } from "../config";
import marwan from "../assets/coach-marwan.png";
import walid from "../assets/coach-walid.jpg";

export default function Coaches({ t }: { t: Dict }) {
  const ref = useReveal<HTMLElement>();

  const coaches = [
    {
      img: marwan,
      name: t.coaches.marwan.name,
      role: t.coaches.marwan.role,
      specialties: t.coaches.marwan.specialties,
      png: true,
      msg: t.coaches.bookMsg("Marwan"),
    },
    {
      img: walid,
      name: t.coaches.walid.name,
      role: t.coaches.walid.role,
      specialties: t.coaches.walid.specialties,
      png: false,
      msg: t.coaches.bookMsg("Walid"),
    },
  ];

  return (
    <section id="coaches" ref={ref} className="relative bg-ink py-24 md:py-36">
      {/* fluted brand texture band at top */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(212,175,55,0.4) 50%, transparent)",
        }}
      />
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHeader
          index={t.coaches.index}
          kicker={t.coaches.kicker}
          title1={t.coaches.title1}
          copy={t.coaches.copy}
        />

        <div className="mt-14 grid grid-cols-1 gap-8 md:mt-20 lg:grid-cols-2 lg:gap-12">
          {coaches.map((c, i) => (
            <article
              key={i}
              className="reveal group relative overflow-hidden bg-obsidian hairline transition-colors duration-500 hover:border-gold/40"
              style={{ ["--reveal-delay" as string]: `${i * 140}ms` }}
            >
              {/* portrait — monochrome to color, equal editorial ratio */}
              <div className="relative overflow-hidden aspect-[4/4.2]">
                <img
                  src={c.img}
                  alt={`Coach ${c.name}`}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-all duration-700 ease-luxe group-hover:scale-[1.03] ${
                    c.png
                      ? "object-[50%_18%] grayscale group-hover:grayscale-0"
                      : "object-[50%_28%] grayscale group-hover:grayscale-0"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                {/* index watermark */}
                <span className="absolute top-4 end-5 font-display text-5xl text-white/10 transition-colors duration-500 group-hover:text-gold/25">
                  0{i + 1}
                </span>
              </div>

              <div className="relative -mt-20 p-6 md:p-8">
                <h3 className="font-display text-4xl uppercase tracking-wide text-white md:text-5xl">
                  {c.name}
                </h3>
                <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.3em] text-gold">
                  {c.role}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {c.specialties.map((s, j) => (
                    <li key={j} className="flex items-center gap-3 text-[13px] text-ash">
                      <Dumbbell size={13} className="shrink-0 text-gold/80" strokeWidth={1.8} />
                      {s}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink(c.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sheen mt-7 inline-flex w-full items-center justify-center gap-2.5 border border-gold/45 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-gold transition-all duration-300 hover:bg-gold/10 sm:w-auto"
                >
                  <MessageCircle size={14} />
                  {t.coaches.book}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
