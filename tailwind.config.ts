import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./data/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        coral: "var(--coral)", purple: "var(--purple)", green: "var(--green)",
        pink: "var(--pink)", blue: "var(--blue)", muted: "var(--muted)", ink: "var(--ink)", paper: "var(--paper)"
      },
      fontFamily: { sans: ["var(--font-inter)"], display: ["var(--font-montserrat)"] },
      boxShadow: { glow: "0 0 60px rgba(255,111,97,.16)", glass: "0 20px 70px rgba(8,7,24,.28)" }
    }
  },
  plugins: []
};
export default config;
