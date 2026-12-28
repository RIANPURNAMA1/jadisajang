import type { Config } from "tailwindcss";
import flowbite from "flowbite/plugin";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    // Kelas warna juga didefinisikan di lib/ (mis. status peserta, hasil BP).
    "./lib/**/*.{ts,tsx}",
    "./node_modules/flowbite/**/*.js",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      colors: {
        deep: "#00275a",
        ocean: "#004ca9",
        sky: "#2f80ed",
        soft: "#f5f7fb",
        navy: "#00275a",
        brand: "#004ca9",
      },
      boxShadow: {
        float: "0 18px 50px -12px rgba(0, 39, 90,.28)",
        card: "0 12px 36px -10px rgba(0, 39, 90,.16)",
      },
    },
  },
  plugins: [flowbite],
};
export default config;
