import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#2563eb",
          dark: "#111827",
          ink: "#1f2937",
          soft: "#eff6ff"
        }
      },
      boxShadow: {
        soft: "0 20px 60px rgba(15, 23, 42, 0.10)",
        lift: "0 18px 45px rgba(37, 99, 235, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
