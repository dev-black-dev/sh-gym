import { useCallback, useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import type { Dict } from "../i18n";
import { useReveal } from "../hooks/useReveal";
import { SectionHeader } from "./ui";
import space1 from "../assets/space-1.jpg";
import space2 from "../assets/space-2.jpg";
import space3 from "../assets/space-3.jpg";

// Real photos of the club floor — the small vertical offsets (`shift`)
// create the asymmetrical editorial rhythm instead of a flat uniform grid.
const PHOTOS = [
  { src: space1, ratio: "849 / 1280", shift: "" },
  { src: space2, ratio: "708 / 1280", shift: "md:mt-16" },
  { src: space3, ratio: "860 / 1280", shift: "md:mt-6" },
];

export default function Space({ t }: { t: Dict }) {
  const ref = useReveal<HTMLElement>();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (d: number) =>
      setLightbox((cur) => (cur === null ? cur : (cur + d + PHOTOS.length) % PHOTOS.length)),
    []
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, step]);

  return (
    <section id="club" ref={ref} className="relative bg-obsidian py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHeader
          index={t.space.index}
          kicker={t.space.kicker}
          title1={t.space.title1}
          title2={t.space.title2}
          copy={t.space.copy}
        />

        {/* asymmetrical 3-column editorial gallery */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3 md:mt-20 md:gap-8">
          {PHOTOS.map((p, i) => (
            <figure
              key={i}
              className={`reveal group relative cursor-pointer overflow-hidden bg-ink hairline ${p.shift}`}
              style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}
              onClick={() => setLightbox(i)}
              aria-label={`${t.space.captions[i]} — ${t.space.lightboxHint}`}
            >
              <div style={{ aspectRatio: p.ratio }} className="overflow-hidden">
                <img
                  src={p.src}
                  alt={t.space.captions[i]}
                  loading="lazy"
                  className="grade h-full w-full object-cover group-hover:scale-[1.045]"
                />
              </div>
              {/* hairline frame + caption bar */}
              <div className="pointer-events-none absolute inset-0 border border-gold/0 transition-colors duration-500 group-hover:border-gold/30" />
              <figcaption className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-between bg-gradient-to-t from-black/95 via-black/60 to-transparent px-4 pb-3.5 pt-10 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-white">
                  {t.space.captions[i]}
                </span>
                <Expand size={13} className="text-gold" />
              </figcaption>
              <span className="absolute top-3 start-4 font-display text-[11px] tracking-[0.3em] text-white/60">
                0{i + 1}
              </span>
            </figure>
          ))}
        </div>
      </div>

      {/* ---------------- Lightbox ---------------- */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/95 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="hairline absolute end-5 top-5 z-10 flex h-11 w-11 items-center justify-center text-white transition-colors hover:text-gold"
            onClick={close}
            aria-label={t.space.close}
          >
            <X size={18} />
          </button>
          <button
            className="hairline absolute start-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-white transition-colors hover:text-gold md:start-8"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label={t.space.prev}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            className="hairline absolute end-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-white transition-colors hover:text-gold md:end-8"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label={t.space.next}
          >
            <ChevronRight size={18} />
          </button>

          <figure
            className="flex max-h-[86svh] max-w-[90vw] flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={PHOTOS[lightbox].src}
              alt={t.space.captions[lightbox]}
              className="max-h-[78svh] w-auto max-w-full border border-gold/25 object-contain"
            />
            <figcaption className="mt-4 flex items-center justify-between">
              <span className="text-[12px] font-bold uppercase tracking-[0.3em] text-gold">
                {t.space.captions[lightbox]}
              </span>
              <span className="font-display text-sm tracking-[0.3em] text-ash">
                0{lightbox + 1} / 0{PHOTOS.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
