import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#ffffff",
          secondary: "#f8f9fa",
          tertiary: "#f1f3f5",
        },
        text: {
          primary: "#1a1a2e",
          secondary: "#4a4a68",
          tertiary: "#8a8aa3",
          muted: "#b0b0c8",
        },
        accent: {
          DEFAULT: "#6c63ff",
          light: "#8b83ff",
          dark: "#5a52e0",
          glow: "rgba(108, 99, 255, 0.15)",
          subtle: "rgba(108, 99, 255, 0.06)",
        },
        border: {
          light: "rgba(0, 0, 0, 0.06)",
          medium: "rgba(0, 0, 0, 0.1)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "20px",
        "2xl": "24px",
      },
      boxShadow: {
        xs: "0 1px 2px rgba(0, 0, 0, 0.04)",
        sm: "0 2px 8px rgba(0, 0, 0, 0.04)",
        md: "0 4px 16px rgba(0, 0, 0, 0.06)",
        lg: "0 8px 32px rgba(0, 0, 0, 0.08)",
        xl: "0 16px 48px rgba(0, 0, 0, 0.1)",
        glow: "0 0 40px rgba(108, 99, 255, 0.2)",
        "glow-sm": "0 0 20px rgba(108, 99, 255, 0.12)",
      },
      animation: {
        "spin-slow": "spin 25s linear infinite",
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out infinite 3s",
        "gradient-shift": "gradientShift 8s ease-in-out infinite",
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.8)", opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-quart": "cubic-bezier(0.25, 1, 0.5, 1)",
        "in-out-circ": "cubic-bezier(0.85, 0, 0.15, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
