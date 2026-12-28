/**
 * Ilustrasi toko milik sang sajang. Tiga tahap memakai gambar yang sama:
 * denah (garis putus-putus) → rangka (garis penuh) → buka (berwarna).
 */
export type TahapToko = "denah" | "rangka" | "buka";

const KR = '"Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';

export default function Toko({
  nama = "",
  tahap = "buka",
  className = "",
}: {
  nama?: string;
  tahap?: TahapToko;
  className?: string;
}) {
  const buka = tahap === "buka";
  // Huruf mengecil supaya nama panjang tetap muat di papan.
  const ukuran = Math.min(52, 640 / Math.max(nama.length, 1));

  return (
    <svg
      viewBox="0 0 600 500"
      preserveAspectRatio="xMidYMax meet"
      className={`toko toko-${tahap} ${className}`}
      role="img"
      aria-label={buka ? `Ilustrasi toko dengan papan nama ${nama}` : `Ilustrasi toko, tahap ${tahap}`}
    >
      {/* Dinding */}
      <rect x="30" y="30" width="490" height="470" fill="#dbe8fa" />
      <rect x="30" y="16" width="490" height="18" fill="#b9d0f0" />

      {/* Papan nama */}
      <rect x="48" y="52" width="454" height="96" rx="6" fill="#ffd633" />
      {buka && (
        <text
          x="275"
          y="102"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={ukuran}
          fontWeight="800"
          letterSpacing="-0.02em"
          fill="#0b0f17"
        >
          {nama}
        </text>
      )}

      {/* Lampu sorot papan */}
      {[130, 275, 420].map((x) => (
        <path key={x} d={`M${x} 34v10m-10 0h20l-4 8h-12z`} fill="#0b0f17" stroke="#0b0f17" strokeWidth="2" />
      ))}

      {/* Etalase */}
      <rect x="56" y="226" width="272" height="196" fill="#fff3c4" />
      <path d="M130 226v34M192 226v22M254 226v34" stroke="#0b0f17" strokeWidth="2" fill="none" />
      <path d="M112 278a18 18 0 0 1 36 0zM174 266a18 18 0 0 1 36 0zM236 278a18 18 0 0 1 36 0z" fill="#ffffff" stroke="#0b0f17" strokeWidth="2" />
      {/* Rak dan barang */}
      <rect x="72" y="342" width="240" height="6" fill="#0b0f17" />
      <rect x="84" y="308" width="26" height="34" rx="4" fill="#004ca9" />
      <rect x="116" y="318" width="26" height="24" rx="4" fill="#ffffff" stroke="#0b0f17" strokeWidth="2" />
      <rect x="148" y="300" width="22" height="42" rx="4" fill="#ffd633" stroke="#0b0f17" strokeWidth="2" />
      <circle cx="198" cy="326" r="16" fill="#6ea8ff" />
      <rect x="224" y="312" width="34" height="30" rx="4" fill="#004ca9" />
      <path d="M268 342l6-34h20l6 34z" fill="#ffffff" stroke="#0b0f17" strokeWidth="2" />
      {/* Meja */}
      <rect x="72" y="376" width="240" height="46" fill="#004ca9" />
      <rect x="66" y="368" width="252" height="10" fill="#00275a" />
      <rect x="56" y="226" width="272" height="196" fill="none" stroke="#0b0f17" strokeWidth="6" />

      {/* Pintu */}
      <rect x="356" y="226" width="132" height="274" fill="#00275a" />
      <rect x="370" y="240" width="104" height="200" fill="#fff3c4" />
      <rect x="376" y="330" width="6" height="56" rx="3" fill="#0b0f17" />
      <g className="toko-plat">
        <path d="M400 270l22-14 22 14" fill="none" stroke="#0b0f17" strokeWidth="2" />
        <rect x="390" y="270" width="64" height="42" rx="5" fill="#ffffff" stroke="#0b0f17" strokeWidth="2" />
        {buka && (
          <text x="422" y="292" textAnchor="middle" dominantBaseline="central" fontSize="19" fontWeight="800" fill="#004ca9">
            BUKA
          </text>
        )}
      </g>

      {/* Tenda bergaris */}
      {Array.from({ length: 11 }, (_, i) => (
        <path
          key={i}
          d={`M${44 + i * 42} 160h42v44a21 18 0 0 1-42 0z`}
          fill={i % 2 ? "#ffffff" : "#004ca9"}
        />
      ))}

      {/* Papan gantung samping */}
      <path d="M520 190h20M520 300h20" stroke="#0b0f17" strokeWidth="5" />
      <rect x="536" y="172" width="54" height="150" rx="6" fill="#0b0f17" />
      {buka && (
        <g fill="#ffffff" fontSize="34" fontWeight="900" textAnchor="middle" style={{ fontFamily: KR }}>
          <text x="563" y="232">사</text>
          <text x="563" y="286">장</text>
        </g>
      )}

      {/* Pot tanaman */}
      <path d="M44 452c-16-20-10-40 0-50 4 14 6 22 6 30 4-12 12-20 22-22-2 18-8 32-16 42z" fill="#0f8a5f" />
      <path d="M30 450h48l-6 50H36z" fill="#ffffff" stroke="#0b0f17" strokeWidth="2" />
    </svg>
  );
}
