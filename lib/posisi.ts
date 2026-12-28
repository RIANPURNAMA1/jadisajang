// Redaksi opsi posisi konsultasi lanjutan. Dipakai di form peserta maupun di
// tampilan admin supaya label yang tampil selalu sama dengan yang dipilih peserta.
export const POSISI_OPSI = [
  { kode: "A", label: "Masih di Korea, rencana pulang lebih dari 1 tahun lagi" },
  { kode: "B", label: "Masih di Korea, rencana pulang dalam 1 tahun ke depan" },
  { kode: "C", label: "Sudah di Indonesia, belum punya bisnis" },
  { kode: "D", label: "Sudah di Indonesia, sudah menjalankan bisnis" },
] as const;

/** Label lengkap opsi (tanpa kode), mis. untuk ditampilkan di admin. */
export function posisiLabel(kode?: string | null): string {
  if (!kode) return "";
  const upper = kode.toUpperCase();
  return POSISI_OPSI.find((o) => o.kode === upper)?.label ?? "";
}

/** Tampilan tabel: "A. Masih di Korea, ...". */
export function formatPosisi(kode?: string | null): string {
  const label = posisiLabel(kode);
  return label ? `${kode?.toUpperCase()}. ${label}` : "";
}

/** Filter query kategori A–D; nilai selain itu diabaikan (= semua kategori). */
export function posisiWhere(filter: string | null | undefined) {
  const kode = filter?.trim().toUpperCase();
  return kode && POSISI_OPSI.some((o) => o.kode === kode)
    ? { posisiKonsultasi: kode }
    : {};
}
