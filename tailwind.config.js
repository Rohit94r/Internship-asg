import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: ["class"],
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1180px",
      },
    },
    extend: {
      colors: {
        background: "#F6F4EE",
        foreground: "#132F5C",
        navy: {
          DEFAULT: "#132F5C",
          50: "#EEF5FF",
          100: "#D7E7FA",
          500: "#1C5E91",
          700: "#17466F",
          900: "#132F5C",
        },
        teal: {
          DEFAULT: "#0F8B8D",
          50: "#E5FAF8",
          100: "#C9F0EC",
          500: "#0F8B8D",
          700: "#096C6F",
        },
        violet: {
          DEFAULT: "#7B61FF",
          50: "#F0EDFF",
          100: "#DFD8FF",
          500: "#7B61FF",
          700: "#573BD8",
        },
        border: "#E4E0D7",
        muted: "#6B778A",
        cream: "#FEFCF7",
        ink: "#0D2342",
        success: "#199A6A",
        warning: "#B98218",
        danger: "#C44949",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "ui-sans-serif", "system-ui"],
        serif: ["var(--font-serif)", "Georgia", "Cambria", "serif"],
      },
      boxShadow: {
        soft: "0 24px 80px rgba(19, 47, 92, 0.12)",
        glow: "0 0 45px rgba(15, 139, 141, 0.18)",
        "violet-glow": "0 0 55px rgba(123, 97, 255, 0.22)",
      },
      borderRadius: {
        xl: "0.75rem",
        "2xl": "1rem",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -14px, 0)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.35", transform: "scale(0.96)" },
          "50%": { opacity: "0.7", transform: "scale(1.04)" },
        },
        beam: {
          "0%": { strokeDashoffset: "260" },
          "100%": { strokeDashoffset: "0" },
        },
        blink: {
          "0%, 94%, 100%": { transform: "scaleY(1)" },
          "96%": { transform: "scaleY(0.12)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        float: "float 7s ease-in-out infinite",
        pulseGlow: "pulseGlow 4.5s ease-in-out infinite",
        beam: "beam 4s linear infinite",
        blink: "blink 5s ease-in-out infinite",
      },
    },
  },
  plugins: [animate],
};

export default config;
