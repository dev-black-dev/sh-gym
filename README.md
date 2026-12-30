# SH.FITNESS CLUB — Official Website

Luxury obsidian & liquid-gold single-page site for **SH.FITNESS CLUB** (Salé, Morocco).
React + TypeScript + Tailwind CSS + Vite, with Lucide icons. Fully trilingual
(EN / FR / AR with automatic RTL flip) and self-hosted fonts — zero external requests.

## Quick start

```bash
npm install
npm run dev        # local dev  → http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Run on Windows (no terminal knowledge needed)

1. Install **Node.js LTS** once from [nodejs.org](https://nodejs.org).
2. Copy the whole `shfitness` folder to the PC.
3. Double-click **`run.bat`** → installs everything on first run, starts the site,
   and opens `http://localhost:5173` in your browser automatically.
   Keep the black window open while browsing; close it to stop the site.
4. To build the ready-to-upload production folder (`dist/`), double-click
   **`build.bat`** instead.

## Edit-at-a-glance

| What | Where |
|---|---|
| WhatsApp number | `src/config.ts` → `WHATSAPP_NUMBER` (local format, e.g. `0619653918`) |
| Instagram handle / URL | `src/config.ts` |
| Opening hours | `src/config.ts` → `HOURS` |
| All copy (EN / FR / AR) | `src/i18n.ts` → `TRANSLATIONS` |
| Prices & plans | `src/i18n.ts` → `PLANS` (verified: 250 / 650 / 1200 / 2200 DH) |
| Photos & brand assets | `src/assets/` |

## Structure

```
src/
  config.ts            ← club constants + WhatsApp/tel link builders + live open/closed check
  i18n.ts              ← single TRANSLATIONS dictionary (en / fr / ar)
  App.tsx              ← language state, RTL, intro orchestration, scroll-progress bar
  components/
    Preloader.tsx      ← cinematic once-per-session intro (scan bar → logo sheen → curtain split)
    Navbar.tsx         ← sticky transparent→solid nav, EN|FR|AR, claw-mark brand, mobile menu
    Hero.tsx           ← split-depth hero: clean PNG cutouts above monumental type + mouse parallax
    Space.tsx          ← editorial gallery + lightbox (keyboard: ← → Esc)
    Coaches.tsx        ← Marwan & Walid cards, monochrome→color, prefilled WhatsApp booking
    Pricing.tsx        ← 4 verified plans (price, ≈/month, savings, loyalty badge) + benefits strip
    Loyalty.tsx        ← interactive 5-stamp Loyalty Pass → +7 FREE days badge
    Register.tsx       ← live WhatsApp message preview + copy + send
    FAQ.tsx            ← 5-question accordion (registration, trial, payment, freezing, loyalty)
    StickyBar.tsx      ← mobile fixed action bar: Call / Plans / WhatsApp
    Footer.tsx         ← verified hours, Google Maps directions, seasonal note, Replay intro
```

## Notes

- **Coaches:** only Marwan & Walid are displayed — the Instagram arrow was cropped
  from Marwan's photo; both hero images are AI-matted transparent cutouts
  (`hero-marwan-cut.png`, `hero-walid-cut.png`).
- **Loyalty rule:** 5 consecutive paid months = +7 free days (Google Wallet note included).
- The live "Open now" indicator runs on Africa/Casablanca time against the real hours.
- The intro plays once per browser session (sessionStorage); `Skip intro` and the
  footer `Replay intro` are always available; disabled entirely for
  `prefers-reduced-motion` users.

## Security hardening

The site ships with defense-in-depth out of the box:

- **Strict Content-Security-Policy** — `default-src 'none'`, scripts/styles/fonts/images
  self-only, no iframes, no objects, no form-actions. Blocks injected inline scripts,
  XSS payloads and third-party trackers. Verified in a real browser: zero violations.
- **Security headers** — `X-Frame-Options: DENY` (no clickjacking), `nosniff`,
  `Referrer-Policy`, `Permissions-Policy` (camera/mic/location locked), HSTS preload,
  COOP. Configured for every host: `public/_headers` (Netlify/Cloudflare Pages),
  `public/.htaccess` (Apache/cPanel), `vercel.json` (Vercel).
- **No source maps** in production (`sourcemap: false`) — original sources stay private.
- **`robots.txt`** blocks AI-training scrapers (GPTBot, CCBot, Google-Extended).
- **Apache**: HTTPS forced, directory listing off, dot/config/ts/log files blocked.
- **No inbound data**: fully static — nothing to inject, no backend, no user input stored.
  All outbound WhatsApp links use `encodeURIComponent` and all external links carry
  `rel="noopener noreferrer"`.
- **Dependencies**: `npm audit` clean (0 vulnerabilities).

> The CSP/headers only activate once deployed to real hosting (they are served as
> response headers). On Netlify/Cloudflare/Vercel drop `dist/` in — no config needed.
> On cPanel upload the contents of `dist/` — `.htaccess` does the rest.
