/** Bola dunia dari titik-titik dengan rute Korea ke Indonesia. */
const R = 230;
const PUSAT = { lat: 14, lon: 117 };
const rad = (d: number) => (d * Math.PI) / 180;

function proyeksi(lat: number, lon: number) {
  const a = rad(lat), b = rad(lon - PUSAT.lon), c = rad(PUSAT.lat);
  return {
    x: +(250 + R * Math.cos(a) * Math.sin(b)).toFixed(1),
    y: +(250 - R * (Math.cos(c) * Math.sin(a) - Math.sin(c) * Math.cos(a) * Math.cos(b))).toFixed(1),
    depan: Math.sin(c) * Math.sin(a) + Math.cos(c) * Math.cos(a) * Math.cos(b),
  };
}

const titik: { x: number; y: number; depan: number }[] = [];
for (let lat = -84; lat <= 84; lat += 6) {
  const n = Math.max(1, Math.round(60 * Math.cos(rad(lat))));
  for (let i = 0; i < n; i++) {
    const p = proyeksi(lat, (360 / n) * i);
    if (p.depan > 0.05) titik.push(p);
  }
}

const korea = proyeksi(37.5, 127);
const indonesia = proyeksi(-6.5, 107);

export default function BolaRute({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 500" className={className} role="img" aria-label="Bola dunia dengan rute dari Korea ke Indonesia">
      <circle cx="250" cy="250" r={R} fill="#0a3673" />
      {titik.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="1.9" fill="#8fbcff" opacity={(0.2 + 0.5 * p.depan).toFixed(2)} />
      ))}
      <path
        d={`M${korea.x} ${korea.y}Q${korea.x + 70} ${(korea.y + indonesia.y) / 2} ${indonesia.x} ${indonesia.y}`}
        fill="none" stroke="#ffd633" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 11"
      />
      {([[korea, "Korea", -16], [indonesia, "Indonesia", 36]] as const).map(([p, nama, dy]) => (
        <g key={nama}>
          <circle cx={p.x} cy={p.y} r="15" fill="#ffd633" opacity=".28" />
          <circle cx={p.x} cy={p.y} r="7" fill="#ffd633" />
          <text x={p.x} y={p.y + dy} textAnchor="middle" fontSize="23" fontWeight="700" fill="#ffffff" stroke="#0a3673" strokeWidth="6" paintOrder="stroke">{nama}</text>
        </g>
      ))}
    </svg>
  );
}
