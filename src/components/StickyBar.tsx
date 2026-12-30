import { Phone, Layers, MessageCircle } from "lucide-react";
import type { Dict } from "../i18n";
import { PHONE_TEL, waLink } from "../config";

/**
 * Fixed mobile action bar — Call / Plans / WhatsApp.
 * Rendered below `md` only; pairs with the hero & nav CTAs.
 */
export default function StickyBar({ t }: { t: Dict }) {
  const goPricing = () =>
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-gold/25 bg-black/90 backdrop-blur-md md:hidden"
      aria-label="Quick actions"
    >
      <a
        href={`tel:${PHONE_TEL}`}
        className="flex flex-col items-center justify-center gap-1 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/85 transition-colors active:text-gold"
      >
        <Phone size={16} className="text-gold" strokeWidth={1.8} />
        {t.mobile.call}
      </a>
      <button
        onClick={goPricing}
        className="flex flex-col items-center justify-center gap-1 border-x border-gold/20 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/85 transition-colors active:text-gold"
      >
        <Layers size={16} className="text-gold" strokeWidth={1.8} />
        {t.nav.pricing}
      </button>
      <a
        href={waLink("Hello SH.FITNESS, I would like to join the club.")}
        target="_blank"
        rel="noopener noreferrer"
        className="sheen flex flex-col items-center justify-center gap-1 bg-gold-metal py-3 text-[10px] font-black uppercase tracking-[0.18em] text-black"
      >
        <MessageCircle size={16} strokeWidth={2} />
        {t.nav.join}
      </a>
    </nav>
  );
}
