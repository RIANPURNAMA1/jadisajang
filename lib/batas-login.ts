/**
 * Pembatas percobaan login (in-memory, satu proses server; reset saat restart).
 * Kunci utama = email + IP, supaya orang lain tidak bisa mengunci akun milik peserta/admin.
 * Batas per IP dan per email menahan tebakan yang disebar.
 */
const JENDELA_MS = 15 * 60 * 1000;
const MAKS_EMAIL_IP = 5;
const MAKS_IP = 50;
const MAKS_EMAIL = 100;
const MAKS_CATATAN = 10_000;

const store = new Map<string, { n: number; mulai: number }>();

function hitung(key: string) {
  const c = store.get(key);
  if (!c) return 0;
  if (Date.now() - c.mulai > JENDELA_MS) {
    store.delete(key);
    return 0;
  }
  return c.n;
}

function tambah(key: string) {
  if (hitung(key)) store.get(key)!.n += 1;
  else store.set(key, { n: 1, mulai: Date.now() });
}

function kurangi(key: string) {
  const c = store.get(key);
  if (!c) return;
  c.n -= 1;
  if (c.n <= 0) store.delete(key);
}

/** IP pengunjung. Nginx mengisi X-Real-IP dengan alamat asli (lihat DEPLOYMENT.md). */
function ipDari(req: Request | undefined) {
  const h = req?.headers;
  return h?.get("x-real-ip")?.trim() || h?.get("x-forwarded-for")?.split(",")[0]?.trim() || "lokal";
}

/**
 * Catat satu percobaan SEBELUM password diperiksa, agar kiriman serentak ikut terhitung.
 * null = sudah terkunci. Panggil berhasil() bila password benar.
 */
export function mulaiPercobaan(email: string, req: Request | undefined) {
  const ip = ipDari(req);
  const kEmailIp = `${email}|${ip}`;
  const kIp = `ip:${ip}`;
  const kEmail = `email:${email}`;
  if (hitung(kEmailIp) >= MAKS_EMAIL_IP || hitung(kIp) >= MAKS_IP || hitung(kEmail) >= MAKS_EMAIL) return null;

  if (store.size > MAKS_CATATAN)
    for (const [k, c] of store) if (Date.now() - c.mulai > JENDELA_MS) store.delete(k);

  tambah(kEmailIp);
  tambah(kIp);
  tambah(kEmail);
  return {
    berhasil() {
      store.delete(kEmailIp);
      kurangi(kIp);
      kurangi(kEmail);
    },
  };
}
