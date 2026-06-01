import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        // Devi brand palette — cosmic + warm gold
        // "goddess" energy: deep, warm, intentional
        ink: {
          DEFAULT: "#0E0B1F",          // near-black indigo (primary text, dark BG)
          50:  "#F7F5FB",
          100: "#ECE6F5",
          200: "#D6CAE8",
          300: "#B19FD2",
          400: "#8A72B8",
          500: "#5E468C",
          600: "#3F2E66",
          700: "#2A1F49",
          800: "#1A1335",
          900: "#0E0B1F",
        },
        cosmic: {
          DEFAULT: "#2D1B4E",          // deep purple — primary brand
          50:  "#F4F0F9",
          100: "#E5DBF0",
          200: "#CBB6E0",
          300: "#A88AC9",
          400: "#7E5BAE",
          500: "#5E3D8F",
          600: "#432D6B",
          700: "#2D1B4E",
          800: "#1F1238",
          900: "#150C26",
        },
        gold: {
          DEFAULT: "#D4A574",          // warm gold — accent
          50:  "#FBF6EE",
          100: "#F4E8D2",
          200: "#E9D0A4",
          300: "#DDB776",
          400: "#D4A574",
          500: "#B8884E",
          600: "#8E6A3A",
          700: "#664B27",
          800: "#3E2D18",
          900: "#1F160B",
        },
        cream: {
          DEFAULT: "#FAF6EE",          // warm cream — light BG
          50:  "#FDFBF6",
          100: "#FAF6EE",
          200: "#F0E9D8",
          300: "#E2D5B5",
          400: "#CDB98A",
        },
        // shadcn semantic aliases
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        // We'll wire this through next/font in layout.tsx
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.375rem",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        "breathe": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.85" },
          "50%": { transform: "scale(1.04)", opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "fade-in": "fade-in 0.8s ease-out both",
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
        "breathe": "breathe 4s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
      backgroundImage: {
        "cosmic-gradient":
          "radial-gradient(ellipse at top, rgba(126,91,174,0.18), transparent 60%), radial-gradient(ellipse at bottom right, rgba(212,165,116,0.12), transparent 55%)",
        "gold-gradient":
          "linear-gradient(135deg, #E9D0A4 0%, #D4A574 45%, #B8884E 100%)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
