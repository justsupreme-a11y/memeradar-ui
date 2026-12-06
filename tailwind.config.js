/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ["var(--font-mono)"],
        display: ["var(--font-display)"],
        sans: ["'Pretendard Variable'", "Pretendard", "sans-serif"],
      },
      colors: {
        // 색은 CSS 변수(globals.css)로 정의 — 라우트별 테마 전환용. 기본값은 기존 다크 팔레트와 동일.
        bg:      "rgb(var(--c-bg) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        border:  "rgb(var(--c-border) / <alpha-value>)",
        muted:   "rgb(var(--c-muted) / <alpha-value>)",
        dim:     "rgb(var(--c-dim) / <alpha-value>)",
        soft:    "rgb(var(--c-soft) / <alpha-value>)",
        primary: "rgb(var(--c-primary) / <alpha-value>)",
        accent:  "rgb(var(--c-accent) / <alpha-value>)",
        inflow:  "#3b82f6",
        indep:   "#10b981",
        export:  "#f97316",
      },
    },
  },
  plugins: [],
};
