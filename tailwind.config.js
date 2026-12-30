/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#000000",
        ink: "#050505",
        ash: "#9E9E9E",
        gold: {
          DEFAULT: "#D4AF37",
          bright: "#F8E28C",
          mid: "#C5962C",
          deep: "#9C7218",
          dark: "#8A6112",
        },
      },
      fontFamily: {
        display: ["Anton", "Impact", "sans-serif"],
        sans: ["Archivo", "system-ui", "sans-serif"],
        arabic: ["Cairo", "Archivo", "sans-serif"],
      },
      backgroundImage: {
        "gold-metal":
          "linear-gradient(135deg, #9C7218 0%, #D4AF37 35%, #F8E28C 50%, #C5962C 70%, #8A6112 100%)",
        "gold-vertical":
          "linear-gradient(180deg, #F8E28C 0%, #D4AF37 45%, #9C7218 100%)",
        "gold-sheen":
          "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.55) 48%, rgba(248,226,140,0.35) 52%, transparent 70%)",
      },
      keyframes: {
        sheen: {
          "0%": { transform: "translateX(-160%) skewX(-18deg)" },
          "100%": { transform: "translateX(260%) skewX(-18deg)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "zoom-breath": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.045)" },
        },
        "stamp-pop": {
          "0%": { transform: "scale(0.4) rotate(-14deg)", opacity: "0" },
          "60%": { transform: "scale(1.15) rotate(3deg)", opacity: "1" },
          "100%": { transform: "scale(1) rotate(0deg)", opacity: "1" },
        },
        "scroll-cue": {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.9" },
          "50%": { transform: "translateY(7px)", opacity: "0.4" },
        },
        "line-grow": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
        "badge-glow": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        sheen: "sheen 0.9s ease-in-out",
        "zoom-breath": "zoom-breath 18s ease-in-out infinite",
        "scroll-cue": "scroll-cue 2.2s ease-in-out infinite",
        "badge-glow": "badge-glow 2.6s ease-in-out infinite",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
