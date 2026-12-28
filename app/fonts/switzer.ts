import localFont from "next/font/local";

/** Huruf beranda dan halaman pendaftaran. */
export const switzer = localFont({
  src: [
    { path: "./Switzer-400.woff2", weight: "400" },
    { path: "./Switzer-600.woff2", weight: "600" },
    { path: "./Switzer-700.woff2", weight: "700" },
    { path: "./Switzer-800.woff2", weight: "800" },
  ],
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});
