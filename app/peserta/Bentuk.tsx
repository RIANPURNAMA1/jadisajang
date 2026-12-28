import { useId } from "react";

/** Hiasan bentuk 3D mengilap untuk kartu berwarna. Murni dekorasi. */
export type JenisBentuk = "kerucut" | "cincin" | "bola" | "koin";

const WARNA: Record<JenisBentuk, [string, string, string]> = {
  kerucut: ["#ffe58a", "#ffb31f", "#e06a00"],
  cincin: ["#ffffff", "#a9ccff", "#4d8fe6"],
  bola: ["#d6e8ff", "#4d9bff", "#004ca9"],
  koin: ["#fff1b0", "#ffc933", "#d88700"],
};

export default function Bentuk({ jenis, className = "" }: { jenis: JenisBentuk; className?: string }) {
  const [terang, sedang, gelap] = WARNA[jenis];
  // id unik: gradasi di salinan yang tersembunyi (display:none) tidak bisa dirujuk.
  const id = `bentuk${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={`pointer-events-none ${className}`}>
      <defs>
        <radialGradient id={id} cx="0.32" cy="0.26" r="0.95">
          <stop offset="0" stopColor={terang} />
          <stop offset="0.5" stopColor={sedang} />
          <stop offset="1" stopColor={gelap} />
        </radialGradient>
      </defs>
      {jenis === "kerucut" && (
        <path d="M46 8c4-6 11-5 13 1l31 72c3 12-82 17-76 0z" fill={`url(#${id})`} />
      )}
      {jenis === "cincin" && (
        <>
          <circle cx="50" cy="50" r="30" fill="none" stroke={`url(#${id})`} strokeWidth="26" />
          <path d="M26 42a26 26 0 0 1 20-18" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="6" strokeLinecap="round" />
        </>
      )}
      {jenis === "bola" && (
        <>
          <circle cx="50" cy="50" r="42" fill={`url(#${id})`} />
          <ellipse cx="36" cy="29" rx="12" ry="7" transform="rotate(-35 36 29)" fill="#fff" fillOpacity="0.75" />
        </>
      )}
      {jenis === "koin" && (
        <g transform="rotate(-18 50 50)">
          <ellipse cx="56" cy="52" rx="34" ry="40" fill={gelap} />
          <ellipse cx="46" cy="50" rx="34" ry="40" fill={`url(#${id})`} />
          <ellipse cx="46" cy="50" rx="22" ry="27" fill="none" stroke="#fff" strokeOpacity="0.65" strokeWidth="5" />
        </g>
      )}
    </svg>
  );
}
