import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/guard";
import { passwordAcak } from "@/lib/password-acak";

// ─── GET — jumlah peserta (total dan yang belum punya akun) ───
export async function GET() {
  try {
    if (!(await requireAdmin())) {
      return NextResponse.json({ success: false, error: "Tidak terautentikasi." }, { status: 401 });
    }
    const [total, belumPunyaAkun] = await Promise.all([
      prisma.pendaftaran.count(),
      prisma.pendaftaran.count({ where: { password: null } }),
    ]);
    return NextResponse.json({ success: true, total, belumPunyaAkun });
  } catch (error) {
    console.error("GET /api/admin/pendaftaran/generate-akun error:", error);
    return NextResponse.json({ success: false, error: "Terjadi kesalahan server." }, { status: 500 });
  }
}

// ─── POST — buat password acak HANYA untuk peserta yang belum punya akun ───
// Peserta yang sudah punya password tidak disentuh sama sekali. Password asli hanya
// dikembalikan sekali di sini (untuk PDF); yang tersimpan di database hanya hash-nya.
export async function POST() {
  try {
    if (!(await requireAdmin())) {
      return NextResponse.json({ success: false, error: "Tidak terautentikasi." }, { status: 401 });
    }

    const targets = await prisma.pendaftaran.findMany({
      where: { password: null },
      select: { id: true, nama: true, email: true, whatsapp: true },
      orderBy: { id: "asc" },
    });

    const akun: ((typeof targets)[number] & { password: string })[] = [];
    for (const t of targets) {
      const password = passwordAcak();
      const { count } = await prisma.pendaftaran.updateMany({
        where: { id: t.id, password: null },
        data: { password: await bcrypt.hash(password, 10) },
      });
      // count 0 = peserta keburu membuat password sendiri; jangan laporkan password yang salah.
      if (count === 1) akun.push({ ...t, password });
    }

    return NextResponse.json({ success: true, total: akun.length, data: akun });
  } catch (error) {
    console.error("POST /api/admin/pendaftaran/generate-akun error:", error);
    return NextResponse.json({ success: false, error: "Terjadi kesalahan server." }, { status: 500 });
  }
}
