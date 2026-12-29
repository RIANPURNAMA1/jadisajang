import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Prisma } from "@prisma/client";
import prisma from "@/lib/db";
import { formatGambar } from "@/lib/foto-profil";
import { MAX_BUKTI_SIZE, buktiUrl } from "@/lib/pembayaran-konstanta";

const DIR = path.join(process.cwd(), "storage", "bukti-bayar");

type Data = Omit<Prisma.PembayaranKonsultasiUncheckedCreateInput, "buktiBayar" | "status">;

/**
 * Simpan bukti transfer beserta data pembayarannya. Format dikenali dari isi file, bukan namanya.
 * Baris peserta dikunci selama transaksi, jadi kiriman serentak hanya menghasilkan satu pembayaran.
 */
export async function simpanPembayaran(file: Blob, data: Data) {
  if (file.size > MAX_BUKTI_SIZE) return { error: "Ukuran bukti maksimal 5 MB.", status: 400 } as const;
  const buf = Buffer.from(await file.arrayBuffer());
  const ext = formatGambar(buf);
  if (!ext) return { error: "File bukti harus gambar JPG, PNG, atau WebP.", status: 400 } as const;

  const nama = `${randomUUID()}.${ext}`;
  const lokasi = path.join(DIR, nama);
  await mkdir(DIR, { recursive: true });
  await writeFile(lokasi, buf);

  try {
    const pembayaran = await prisma.$transaction(
      async (tx) => {
        await tx.$queryRaw`SELECT id FROM pendaftaran WHERE id = ${data.pendaftaranId} FOR UPDATE`;
        const terakhir = await tx.pembayaranKonsultasi.findFirst({
          where: { pendaftaranId: data.pendaftaranId },
          orderBy: { id: "desc" },
          select: { status: true },
        });
        if (terakhir && terakhir.status !== "ditolak") return null;
        return tx.pembayaranKonsultasi.create({
          data: { ...data, buktiBayar: buktiUrl(nama), status: "menunggu" },
        });
      },
      { maxWait: 10_000, timeout: 10_000 }
    );
    if (pembayaran) return { pembayaran } as const;
  } catch (e) {
    await unlink(lokasi).catch(() => {});
    throw e;
  }
  await unlink(lokasi).catch(() => {});
  return { error: "Bukti Anda sedang diverifikasi admin. Mohon tunggu.", status: 409 } as const;
}
