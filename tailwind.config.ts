import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1440px",
      },
    },
    extend: {
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-sans)"],
        cond: ["var(--font-cond)"],
        mono: ["var(--font-mono)"],
      },
      colors: {
        // Ambi tokens — bound to CSS variables, light/dark switch via data-theme
        paper: "var(--paper)",
        "paper-2": "var(--paper-2)",
        bg: "var(--bg)",
        "bg-elevated": "var(--bg-elevated)",
        "bg-sunken": "var(--bg-sunken)",
        "bg-inverse": "var(--bg-inverse)",
        fg: "var(--fg)",
        "fg-muted": "var(--fg-muted)",
        "fg-subtle": "var(--fg-subtle)",
        "fg-faint": "var(--fg-faint)",
        "fg-inverse": "var(--fg-inverse)",
        border: "var(--border)",
        "border-strong": "var(--border-strong)",
        "border-faint": "var(--border-faint)",
        rule: "var(--rule)",
        accent: "var(--accent)",
        "accent-hover": "var(--accent-hover)",
        "accent-fg": "var(--accent-fg)",
        // ramps — for ad-hoc use
        ink: {
          50: "var(--ink-50)",
          100: "var(--ink-100)",
          150: "var(--ink-150)",
          200: "var(--ink-200)",
          300: "var(--ink-300)",
          400: "var(--ink-400)",
          500: "var(--ink-500)",
          600: "var(--ink-600)",
          700: "var(--ink-700)",
          800: "var(--ink-800)",
          900: "var(--ink-900)",
          1000: "var(--ink-1000)",
        },
        ferro: {
          50: "var(--ferro-50)",
          100: "var(--ferro-100)",
          200: "var(--ferro-200)",
          300: "var(--ferro-300)",
          400: "var(--ferro-400)",
          500: "var(--ferro-500)",
          600: "var(--ferro-600)",
          700: "var(--ferro-700)",
        },
        sage: {
          50: "var(--sage-50)",
          100: "var(--sage-100)",
          300: "var(--sage-300)",
          500: "var(--sage-500)",
          700: "var(--sage-700)",
        },
        ochre: {
          100: "var(--ochre-100)",
          300: "var(--ochre-300)",
          500: "var(--ochre-500)",
          700: "var(--ochre-700)",
        },
        rust: {
          100: "var(--rust-100)",
          300: "var(--rust-300)",
          500: "var(--rust-500)",
          700: "var(--rust-700)",
        },
        slate: {
          100: "var(--slate-100)",
          300: "var(--slate-300)",
          500: "var(--slate-500)",
          700: "var(--slate-700)",
        },
      },
      borderRadius: {
        "ambi-0": "0",
        "ambi-1": "2px",
        "ambi-2": "4px",
        "ambi-3": "6px",
        "ambi-4": "10px",
      },
      boxShadow: {
        "ambi-xs": "var(--shadow-xs)",
        "ambi-sm": "var(--shadow-sm)",
        "ambi-md": "var(--shadow-md)",
        "ambi-lg": "var(--shadow-lg)",
        "ambi-xl": "var(--shadow-xl)",
      },
      letterSpacing: {
        tightest: "-0.04em",
        widest: "0.18em",
      },
    },
  },
  plugins: [],
};

export default config;
