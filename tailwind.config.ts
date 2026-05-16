import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
        "2xl": "3rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1200px",
        "2xl": "1320px",
      },
    },
    extend: {
      colors: {
        cream: {
          50: "#FBFAF5",
          100: "#F7F5EC",
          200: "#F1EEDF",
        },
        sage: {
          50: "#F2F7EE",
          100: "#E3EEDB",
          200: "#C9DEB9",
          300: "#A9C994",
          400: "#88B26F",
          500: "#6E9B57",
          600: "#577D44",
          700: "#456436",
        },
        mint: {
          50: "#EEF8F3",
          100: "#D8F0E4",
          200: "#B5E2CB",
          300: "#88CDA9",
          400: "#5DB58A",
          500: "#3F9B6F",
        },
        teal: {
          50: "#ECF6F6",
          100: "#D2EAEA",
          200: "#A6D6D6",
          300: "#74BCBC",
          400: "#4FA3A4",
          500: "#3A8889",
          600: "#2E6D6F",
          700: "#235455",
        },
        lavender: {
          50: "#F4F1FA",
          100: "#E5DEF1",
          200: "#CFC2E5",
          300: "#B3A1D5",
        },
        ink: {
          900: "#1F2A24",
          800: "#2A3830",
          700: "#374940",
          600: "#4B5C53",
          500: "#5F7068",
          400: "#7C8C84",
          300: "#A5B2AB",
          200: "#CCD4CF",
          100: "#E7ECEA",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      fontSize: {
        "display-2xl": ["clamp(3rem, 6vw, 5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-xl": ["clamp(2.5rem, 5vw, 4rem)", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2rem, 4vw, 3rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(1.75rem, 3vw, 2.25rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
      },
      borderRadius: {
        xl: "1.25rem",
        "2xl": "1.75rem",
        "3xl": "2.25rem",
        "4xl": "3rem",
        pill: "9999px",
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(46, 109, 111, 0.18)",
        glow: "0 24px 60px -18px rgba(63, 155, 111, 0.35)",
        ring: "0 0 0 6px rgba(168, 213, 186, 0.35)",
        card: "0 18px 40px -24px rgba(35, 84, 85, 0.25)",
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(60% 50% at 10% 10%, rgba(168, 213, 186, 0.45) 0%, rgba(168, 213, 186, 0) 60%), radial-gradient(50% 50% at 90% 20%, rgba(116, 188, 188, 0.35) 0%, rgba(116, 188, 188, 0) 60%), radial-gradient(45% 45% at 50% 90%, rgba(207, 194, 229, 0.25) 0%, rgba(207, 194, 229, 0) 60%)",
        "sage-fade":
          "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(238,248,243,1) 100%)",
        "warm-fade":
          "linear-gradient(180deg, rgba(251,250,245,1) 0%, rgba(247,245,236,1) 100%)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(2deg)" },
        },
        floatySlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
      animation: {
        floaty: "floaty 7s ease-in-out infinite",
        floatySlow: "floatySlow 11s ease-in-out infinite",
        shimmer: "shimmer 14s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
