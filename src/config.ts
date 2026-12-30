/**
 * ============================================================
 *  SH.FITNESS CLUB — club constants
 *  Everything the owner might want to change lives here.
 *  No need to touch any component file.
 * ============================================================
 */

/** Local WhatsApp number — edit here only. */
export const WHATSAPP_NUMBER = "0619653918";

/** wa.me needs the full international form (Morocco = 212, drop the leading 0). */
export const WA_NUMBER_INTL = "212" + WHATSAPP_NUMBER.replace(/^0+/, "");

/** Build a prefilled WhatsApp chat link. */
export const waLink = (message: string): string =>
  `https://wa.me/${WA_NUMBER_INTL}?text=${encodeURIComponent(message.slice(0, 800))}`;

/** Dialable international number for tel: links. */
export const PHONE_TEL = `+${WA_NUMBER_INTL}`;

export const INSTAGRAM_HANDLE = "@shfitness.ma";
export const INSTAGRAM_URL = "https://instagram.com/shfitness.ma";

/** Verified opening hours (Africa/Casablanca). Mon–Sat 08:00–00:00 · Sun 08:00–18:00 */
export const HOURS = {
  week: { open: 8, close: 24 }, // close 24:00 == midnight (00:00 next day)
  sunday: { open: 8, close: 18 },
} as const;

/** Live "Open now" check against the club's real timezone. */
export function isOpenNow(date: Date = new Date()): boolean {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Casablanca",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  });
  const parts = fmt.formatToParts(date);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const sunday = weekday === "Sun";
  const { open, close } = sunday ? HOURS.sunday : HOURS.week;
  return hour >= open && hour < close;
}
