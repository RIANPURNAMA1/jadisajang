/** Konstanta pembayaran yang aman dipakai di komponen client (tanpa akses database). */

/** Harga aktivasi bawaan dalam won Korea (KRW); bisa diubah admin lewat Pengaturan (kunci KEY_HARGA). */
export const HARGA_KONSULTASI = 9900;
export const KEY_HARGA = "pembayaran_harga";
export const HARGA_MIN = 1000;
export const HARGA_MAKS = 10_000_000;
export const NAMA_LAYANAN = "Konsultasi Online";

/** Batas bayar aktivasi sejak pendaftaran (jam). Lewat dari ini = form bayar terkunci. */
export const BATAS_BAYAR_JAM = 24;

/**
 * Kode unik transaksi = angka 1–99 (disimpan 2 digit, "01"–"99") yang ditambahkan ke harga,
 * mis. kode "07" → nominal transfer 9,907 won, "55" → 9,955 won.
 * Dipakai untuk mencocokkan transfer ke peserta.
 */
export const KODE_BAYAR_RE = /^(0[1-9]|[1-9]\d)$/;

/** Nominal yang harus ditransfer peserta = harga + kode unik. Tanpa kode valid = harga dasar. */
export function nominalBayar(kode?: string | null, harga: number = HARGA_KONSULTASI) {
  return harga + (kode && KODE_BAYAR_RE.test(kode) ? Number(kode) : 0);
}

export const METODE_BAYAR = ["bank"] as const;
export type MetodeBayar = (typeof METODE_BAYAR)[number];

/** Bank pengirim di Korea (nama Korea ikut ditulis supaya cocok dengan aplikasi banknya). */
export const BANK_LIST = [
  "KB Kookmin (국민은행)",
  "Shinhan (신한은행)",
  "Woori (우리은행)",
  "Hana (하나은행)",
  "NH Nonghyup (농협)",
  "IBK (기업은행)",
  "KakaoBank (카카오뱅크)",
  "Toss Bank (토스뱅크)",
  "K bank (케이뱅크)",
  "Jeonbuk (전북은행)",
  "Kwangju (광주은행)",
  "Busan (부산은행)",
  "Kyongnam (경남은행)",
  "iM Bank / Daegu (아이엠뱅크)",
  "Jeju (제주은행)",
  "Suhyup (수협)",
  "Shinhyup (신협)",
  "MG Saemaul (새마을금고)",
  "Korea Post (우체국)",
  "SC First (SC제일은행)",
  "Citibank Korea (씨티은행)",
  "Bank lainnya",
] as const;

export const EWALLET_LIST = [
  "Toss (토스)",
  "KakaoPay (카카오페이)",
  "Naver Pay (네이버페이)",
  "Aplikasi lainnya",
] as const;

/** Semua channel pengirim yang diterima (bank + aplikasi). */
export const BANK_OPTIONS = [...BANK_LIST, ...EWALLET_LIST] as const;

export const STATUS_BAYAR = {
  menunggu: "Menunggu verifikasi",
  dikonfirmasi: "Dikonfirmasi",
  ditolak: "Ditolak",
} as const;

export type StatusBayar = keyof typeof STATUS_BAYAR;

export const BUKTI_PREFIX = "/api/bukti-bayar/";

/** Nama file bukti hanya boleh UUID + ekstensi gambar yang diizinkan. */
export const BUKTI_NAME_RE = /^[A-Za-z0-9_-]+\.(jpg|jpeg|png|webp)$/i;
export const BUKTI_EXTENSIONS = ["jpg", "jpeg", "png", "webp"] as const;
export const MAX_BUKTI_SIZE = 5 * 1024 * 1024; // 5 MB

/** Nominal won, ditulis seperti di aplikasi bank Korea: "9,900 won". */
export function formatWon(value: number) {
  return `${new Intl.NumberFormat("en-US").format(value)} won`;
}

/**
 * Peralihan rupiah ke won. Pembayaran sebelum WON_SEJAK tercatat dalam rupiah. Selama masa
 * peralihan (server mungkin belum diperbarui), nominal sebesar harga lama (Rp99.000-an) juga rupiah.
 */
const WON_SEJAK = new Date("2026-12-29T16:00:00+07:00");
const PERALIHAN_SAMPAI = new Date("2027-02-01T00:00:00+07:00");

/** Nominal pembayaran yang sudah tercatat, dengan mata uang saat pembayaran itu dikirim. */
export function formatNominal(value: number, dikirim: Date | string) {
  const t = new Date(dikirim);
  const rupiah = t < WON_SEJAK || (t < PERALIHAN_SAMPAI && value >= 99_000 && value <= 99_099);
  return rupiah ? `Rp${new Intl.NumberFormat("id-ID").format(value)}` : formatWon(value);
}

/** Metode tetap transfer; channel pengirim boleh bank atau aplikasi pembayaran. */
export function channelOptions(_metode: string): readonly string[] {
  return BANK_OPTIONS;
}

export function buktiUrl(fileName: string) {
  return `${BUKTI_PREFIX}${fileName}`;
}

export function fileNameFromBukti(url: string) {
  if (!url.startsWith(BUKTI_PREFIX)) return "";
  const name = url.slice(BUKTI_PREFIX.length);
  return BUKTI_NAME_RE.test(name) ? name : "";
}

/* ---------------- rekening / tujuan transfer (diatur admin) ---------------- */

export const KEY_REKENING = {
  bankNama: "pembayaran_bank_nama",
  bankNo: "pembayaran_bank_no",
  bankAtasNama: "pembayaran_bank_atas_nama",
} as const;

export type Rekening = {
  bankNama: string;
  bankNo: string;
  bankAtasNama: string;
};

export const REKENING_KOSONG: Rekening = {
  bankNama: "",
  bankNo: "",
  bankAtasNama: "",
};
