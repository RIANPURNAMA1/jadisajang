/**
 * Isi beranda yang butuh data asli dari tim.
 * Bagian yang masih kosong otomatis tidak ditampilkan di halaman.
 */

/** Nomor WhatsApp admin, format 628xxxx. Kosong = tombol WhatsApp tidak muncul. */
export const WHATSAPP_ADMIN = "";

export type Testimoni = { nama: string; usaha: string; isi: string };
export const TESTIMONI: Testimoni[] = [];
