import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requirePeserta } from "@/lib/guard";
import { notifyBuktiDiterima } from "@/lib/email";
import { notifyPembayaranMasuk } from "@/lib/wa-notif";
import {
  METODE_BAYAR,
  channelOptions,
  getHarga,
  nominalBayar,
  pastikanKodeBayar,
  type MetodeBayar,
} from "@/lib/pembayaran";
import { simpanPembayaran } from "@/lib/bukti-upload";
import { screeningBuktiAi } from "@/lib/ai-screening";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const fail = (error: string, status = 400) =>
  NextResponse.json({ success: false, error }, { status });

/**
 * Kirim bukti transfer sebagai gerbang aktivasi akun.
 * Boleh dipanggil peserta yang belum punya akses member (aksesAktifAt null).
 * Setelah admin menyetujui, akses /peserta dibuka oleh route verifikasi admin.
 */
export async function POST(req: NextRequest) {
  try {
    const peserta = await requirePeserta();
    if (!peserta) return fail("Tidak terautentikasi.", 401);

    const p = await prisma.pendaftaran.findUnique({
      where: { id: peserta.id },
      select: {
        nama: true,
        whatsapp: true,
        email: true,
        aksesAktifAt: true,
        kodeBayar: true,
        batasBayarAt: true,
      },
    });
    if (!p) return fail("Data peserta tidak ditemukan.", 404);
    if (p.aksesAktifAt)
      return fail("Akun Anda sudah aktif. Silakan masuk ke halaman peserta.", 409);

    const terakhir = await prisma.pembayaranKonsultasi.findFirst({
      where: { pendaftaranId: peserta.id },
      orderBy: { id: "desc" },
      select: { status: true, catatanAdmin: true },
    });
    if (terakhir?.status === "menunggu")
      return fail("Bukti Anda sedang diverifikasi admin. Mohon tunggu.", 409);
    if (terakhir?.status === "dikonfirmasi")
      return fail("Pembayaran Anda sudah dikonfirmasi.", 409);
    if (p.batasBayarAt && new Date() > p.batasBayarAt)
      return fail(
        "Batas waktu 24 jam untuk aktivasi sudah habis. Klik Aktivasi Ulang untuk membuka kembali form pembayaran.",
        403
      );

    const form = await req.formData().catch(() => null);
    if (!form) return fail("Data pembayaran tidak valid.");

    const metode = String(form.get("metode") ?? "").trim();
    const namaChannel = String(form.get("namaChannel") ?? "").trim();
    const namaPengirim = String(form.get("namaPengirim") ?? "").trim();
    const file = form.get("bukti");

    if (!METODE_BAYAR.includes(metode as MetodeBayar))
      return fail("Metode pembayaran hanya transfer bank.");
    if (!channelOptions(metode).includes(namaChannel))
      return fail("Pilih nama bank yang tersedia.");
    if (namaPengirim.length < 2 || namaPengirim.length > 255)
      return fail("Nama pengirim harus 2–255 karakter.");
    if (!file || typeof file === "string" || !("arrayBuffer" in file))
      return fail("Unggah bukti pembayaran terlebih dahulu.");

    // Nominal transfer = harga + kode unik peserta (mis. 9,911).
    const kodeBayar = await pastikanKodeBayar(peserta.id);
    const jumlah = nominalBayar(kodeBayar, await getHarga());
    const hasil = await simpanPembayaran(file as Blob, {
      pendaftaranId: peserta.id,
      nama: p.nama,
      whatsapp: p.whatsapp,
      email: p.email,
      metode,
      namaChannel,
      namaPengirim,
      jumlah,
      kodeBayar,
    });
    if ("error" in hasil) return fail(hasil.error!, hasil.status);
    const { pembayaran } = hasil;

    void notifyPembayaranMasuk({
      nama: p.nama,
      whatsapp: p.whatsapp,
      namaChannel,
      namaPengirim,
      jumlah,
      buktiBayar: pembayaran.buktiBayar,
    });
    void notifyBuktiDiterima({ nama: p.nama, email: p.email });

    // Screening AI di latar belakang: hanya memberi catatan untuk admin.
    void screeningBuktiAi(pembayaran.id);

    return NextResponse.json(
      {
        success: true,
        message: "Bukti pembayaran berhasil dikirim. Menunggu verifikasi admin.",
        data: { id: pembayaran.id, status: pembayaran.status },
      },
      { status: 201 }
    );
  } catch (e) {
    console.error("POST /api/pembayaran/bukti error:", e);
    return fail("Gagal mengirim bukti pembayaran. Coba lagi.", 500);
  }
}
