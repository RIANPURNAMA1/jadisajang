/**
 * Poster pembuka beranda. Satu gambar SVG supaya semua teks ikut mengecil
 * dengan rapi di layar HP.
 */
const KR = '"Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';

const CHIP = ["Meeting", "Training", "Coaching", "Mentoring"];

export default function Poster({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 1000"
      className={className}
      role="img"
      aria-label="Poster Pulang Jadi Sajang bersama Kang Gilar Budi Raharja: siapkan bisnisnya selagi di Korea, lewat meeting, training, coaching, dan mentoring."
    >
      <defs>
        <path id="poster-baris-1" d="M40 238 Q400 178 760 238" />
        <path id="poster-baris-2" d="M20 350 Q400 290 780 350" />
      </defs>

      <rect width="800" height="1000" fill="#004ca9" />
      {/* Panah logo */}
      <path d="M330 430H800V900L640 690Z" fill="#6ea8ff" />

      {/* Perbukitan */}
      <path d="M0 850Q130 760 290 820T560 830 800 780V1000H0Z" fill="#2a73cf" />
      <path d="M0 930Q170 860 380 905T800 890V1000H0Z" fill="#00275a" />

      <image href="/logo-gelap.png" x="290" y="44" width="220" height="60" preserveAspectRatio="xMidYMid meet" />

      {/* Judul melengkung, bayangan digambar lebih dulu */}
      <g fontWeight="800" textAnchor="middle" letterSpacing="-2">
        <g fill="#00275a" transform="translate(0 9)" aria-hidden>
          <text fontSize="112"><textPath href="#poster-baris-1" startOffset="50%">PULANG</textPath></text>
          <text fontSize="112"><textPath href="#poster-baris-2" startOffset="50%">JADI SAJANG</textPath></text>
        </g>
        <text fontSize="112" fill="#ffffff"><textPath href="#poster-baris-1" startOffset="50%">PULANG</textPath></text>
        <text fontSize="112" fill="#ffffff">
          <textPath href="#poster-baris-2" startOffset="50%">
            JADI <tspan fill="#ffd633">SAJANG</tspan>
          </textPath>
        </text>
      </g>

      <rect x="130" y="372" width="540" height="58" rx="29" fill="#ffd633" />
      <text x="400" y="411" textAnchor="middle" fontSize="30" fontWeight="700" fill="#0b0f17">
        Siapkan bisnisnya selagi di Korea
      </text>

      {CHIP.map((c, i) => {
        const x = 40 + (i % 2) * 196;
        const y = 466 + Math.floor(i / 2) * 64;
        return (
          <g key={c}>
            <rect x={x} y={y} width="184" height="52" rx="10" fill="#ffffff" />
            <circle cx={x + 28} cy={y + 26} r="13" fill="#004ca9" />
            <path d={`M${x + 22} ${y + 26}l5 5 8-10`} fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x={x + 50} y={y + 34} fontSize="23" fontWeight="700" fill="#0b0f17">{c}</text>
          </g>
        );
      })}

      {/* Papan penunjuk jalan */}
      <rect x="206" y="622" width="14" height="378" fill="#0b0f17" />
      <path d="M44 640a10 10 0 0 1 10-10H344L392 680 344 730H54a10 10 0 0 1-10-10Z" fill="#0a7d4f" />
      <path d="M54 642H339L376 680 339 718H54Z" fill="none" stroke="#ffffff" strokeWidth="3" />
      <text x="70" y="684" fontSize="40" fontWeight="800" fill="#ffffff">INDONESIA</text>
      <text x="70" y="708" fontSize="19" fontWeight="600" fill="#ffffff" fontFamily={KR}>인도네시아</text>
      <path d="M372 756a8 8 0 0 0-8-8H150L112 786 150 824H364a8 8 0 0 0 8-8Z" fill="#ffffff" />
      <text x="162" y="797" fontSize="28" fontWeight="800" fill="#0b0f17">
        KOREA <tspan fontFamily={KR} fontWeight="700" fontSize="24">한국</tspan>
      </text>

      <image href="/mentor/gilar.webp" x="392" y="446" width="379" height="554" />

      <rect x="378" y="898" width="396" height="78" rx="10" fill="#ffffff" />
      <text x="576" y="931" textAnchor="middle" fontSize="28" fontWeight="800" fill="#0b0f17">Kang Gilar Budi Raharja</text>
      <text x="576" y="960" textAnchor="middle" fontSize="20" fontWeight="500" fill="#334155">Business Mentor &amp; Founder</text>
    </svg>
  );
}
