import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        lift: "0 18px 50px rgba(28, 25, 23, 0.08)",
        card: "0 1px 0 rgba(28, 25, 23, 0.06), 0 22px 60px rgba(28, 25, 23, 0.07)",
      },
      keyframes: {
        "fade-up-soft": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "hero-blob-a": {
          "0%, 100%": { transform: "translate(0%, 0%) scale(1)" },
          "50%": { transform: "translate(12%, -6%) scale(1.06)" },
        },
        "hero-blob-b": {
          "0%, 100%": { transform: "translate(0%, 0%) scale(1)" },
          "50%": { transform: "translate(-10%, 8%) scale(1.04)" },
        },
        "hero-line": {
          "0%": { transform: "translateX(-100%)", opacity: "0" },
          "30%": { opacity: "0.45" },
          "100%": { transform: "translateX(100%)", opacity: "0" },
        },
        shine: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
      },
      animation: {
        "fade-up-soft": "fade-up-soft 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "hero-blob-a": "hero-blob-a 18s ease-in-out infinite",
        "hero-blob-b": "hero-blob-b 22s ease-in-out infinite",
        "hero-line": "hero-line 5.5s ease-in-out infinite",
        shine: "shine 2.8s ease-in-out infinite",
      },
      backgroundImage: {
        "mesh-hero":
          "radial-gradient(closest-side at 18% 22%, rgba(194, 65, 12, 0.16), transparent 58%), radial-gradient(closest-side at 82% 12%, rgba(120, 113, 108, 0.16), transparent 52%), radial-gradient(closest-side at 70% 78%, rgba(194, 65, 12, 0.1), transparent 55%)",
        "grid-fine":
          "linear-gradient(to right, rgba(120,113,108,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(120,113,108,0.07) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
