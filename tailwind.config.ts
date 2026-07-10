import type { Config } from "tailwindcss";

/**
 * Musto Bistro Bodrum — Design token layer.
 *
 * The palette is drawn from the Bodrum peninsula: the deep Aegean at night,
 * sun-bleached stone houses, and the golden citrus light of a marina sunset.
 * Every colour is exposed as a Tailwind token so components never carry raw hex.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Aegean Midnight Blue — dark sections, deep scroll wells, rakı nights.
        aegean: {
          DEFAULT: "#040D21",
          950: "#020814",
          900: "#040D21",
          800: "#0A1B38",
          700: "#123055",
          600: "#1C4677",
        },
        // Bodrum Sand Cream — light editorial storytelling, menu cards.
        sand: {
          DEFAULT: "#F7F5F0",
          100: "#FBFAF6",
          200: "#F7F5F0",
          300: "#EDE8DD",
          400: "#DED6C5",
        },
        // Sun-Cured Citrus Gold — primary CTAs, active tabs, micro-detail.
        citrus: {
          DEFAULT: "#D4AF37",
          light: "#E4C65E",
          deep: "#B8942A",
        },
      },
      fontFamily: {
        // Playfair Display → editorial, Michelin-grade headline serif.
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        // Inter → maximum legibility for prices, buttons, reservation steps.
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Fluid typography: S_head = clamp(2.25rem, 1.5rem + 3.75vw, 6rem).
        // Compact on mobile, magazine-cover scale on ultra-wide desktops.
        "fluid-display": ["clamp(2.25rem, 1.5rem + 3.75vw, 6rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "fluid-h2": ["clamp(1.75rem, 1.15rem + 2.6vw, 3.75rem)", { lineHeight: "1.08", letterSpacing: "-0.015em" }],
        "fluid-h3": ["clamp(1.35rem, 1.05rem + 1.1vw, 2rem)", { lineHeight: "1.15" }],
        "fluid-lead": ["clamp(1.05rem, 0.95rem + 0.55vw, 1.375rem)", { lineHeight: "1.6" }],
      },
      letterSpacing: {
        overline: "0.32em",
      },
      transitionTimingFunction: {
        // Awwwards-grade "expo" curve used for premium slide/reveal sequences.
        premium: "cubic-bezier(0.76, 0, 0.24, 1)",
        "out-quint": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      screens: {
        xs: "420px",
        "3xl": "1728px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        shimmer: "shimmer 2.4s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
