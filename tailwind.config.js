/** @type {import('tailwindcss').Config} */
const shared = {
  "--rounded-box": "1.25rem",
  "--rounded-btn": "0.85rem",
  "--rounded-badge": "1.9rem",
  "--btn-text-case": "none",
  "--btn-focus-scale": "0.97",
  "--animation-btn": "0.2s",
  "--tab-radius": "0.7rem",
};

module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  daisyui: {
    themes: [
      {
        vendlight: {
          ...shared,
          primary: "#6D5DFC",
          "primary-content": "#FFFFFF",
          secondary: "#F5A524",
          "secondary-content": "#231500",
          accent: "#12B886",
          "accent-content": "#FFFFFF",
          neutral: "#1E1B3A",
          "neutral-content": "#F4F3FF",
          "base-100": "#FFFFFF",
          "base-200": "#F6F5FB",
          "base-300": "#E9E7F5",
          "base-content": "#1A1833",
          info: "#3B82F6",
          success: "#16A34A",
          warning: "#F59E0B",
          error: "#E5484D",
        },
      },
      {
        venddark: {
          ...shared,
          primary: "#8E82FF",
          "primary-content": "#0E0B24",
          secondary: "#FBBF24",
          "secondary-content": "#231500",
          accent: "#34D399",
          "accent-content": "#04261A",
          neutral: "#2A2747",
          "neutral-content": "#EDEBFF",
          "base-100": "#161427",
          "base-200": "#0E0C1B",
          "base-300": "#252240",
          "base-content": "#E8E6F7",
          info: "#60A5FA",
          success: "#4ADE80",
          warning: "#FBBF24",
          error: "#FB7185",
        },
      },
    ],
    darkTheme: "venddark",
  },
  theme: {
    extend: {
      // extra steps used for subtle tints (Tailwind 3.2 only ships multiples of 5/10 up to 25, then 10s)
      opacity: { 15: '0.15', 35: '0.35', 45: '0.45', 55: '0.55', 65: '0.65', 85: '0.85' },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgb(16 12 48 / 0.04), 0 8px 24px -8px rgb(16 12 48 / 0.10)',
        lift: '0 2px 4px rgb(16 12 48 / 0.06), 0 22px 44px -16px rgb(76 60 220 / 0.28)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        'fade-up': { '0%': { opacity: 0, transform: 'translateY(12px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'fade-up': 'fade-up 0.5s ease-out both',
      },
    },
  },
  plugins: [require("daisyui")],
}
