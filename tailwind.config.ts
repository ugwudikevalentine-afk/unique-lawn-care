import type { Config } from "tailwindcss";

const config: Config = {
  // Light mode only per client requirement (dark mode disabled)
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1F3A8A", // Deep Blue matching client's blue tree logo
          dark: "#172554",    // High-contrast hover navy
          light: "#DBEAFE",   // Soft blue tint for badges/highlights
          lightest: "#EFF6FF",
        },
        accent: {
          DEFAULT: "#2E7D32", // Client Green accent
          dark: "#1B5E20",
          light: "#DCFCE7",
          warm: "#F1F5F9",
        },
        neutral: {
          900: "#0F172A", // Crisp Slate 900 for high readability
          700: "#334155", // Strong Slate 700 for body/secondary text
          400: "#64748B", // Accessible muted text
          200: "#E2E8F0", // Clean structural borders
          50: "#F8FAFC",  // Off-white background surface
          0: "#FFFFFF",   // Pure white surface
        },
        semantic: {
          success: "#2E7D32",
          error: "#DC2626",
          warning: "#D97706",
          info: "#1F3A8A",
        },
      },
      fontFamily: {
        heading: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "0.5rem",
      },
      boxShadow: {
        card: "0 1px 3px rgba(15, 23, 42, 0.08)",
        "card-hover": "0 6px 16px rgba(15, 23, 42, 0.12)",
        elevated: "0 10px 25px rgba(15, 23, 42, 0.14)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out-smooth": "cubic-bezier(0.45, 0, 0.55, 1)",
      },
      transitionDuration: {
        fast: "200ms",
        normal: "400ms",
        slow: "600ms",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
