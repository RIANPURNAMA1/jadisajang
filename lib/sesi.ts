import { createHmac } from "node:crypto";
import { cookies } from "next/headers";
import prisma from "@/lib/db";
import type { Role } from "@/lib/auth.config";

/**
 * Sidik password: disimpan di token sesi dan dicocokkan dengan database di setiap request.
 * Password diganti atau akun dihapus = sidik berubah = semua sesi lama langsung mati.
 */
export function sidikPassword(hash: string) {
  return createHmac("sha256", process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET || "")
    .update(hash)
    .digest("base64url")
    .slice(0, 22);
}

/** Sidik password akun saat ini; null bila akun tidak ada atau belum punya password. */
export async function sidikAkun(role: Role | undefined, id: unknown): Promise<string | null> {
  const n = Number(id);
  if (!Number.isInteger(n) || n <= 0) return null;
  const where = { id: n };
  const select = { password: true };
  const akun =
    role === "admin"
      ? await prisma.adminUser.findUnique({ where, select })
      : role === "peserta"
        ? await prisma.pendaftaran.findUnique({ where, select })
        : null;
  return akun?.password ? sidikPassword(akun.password) : null;
}

const COOKIE_SESI = /^(__Secure-)?authjs\.session-token(\.\d+)?$/;

/** Hapus cookie sesi yang sudah mati. Di server component tidak bisa menulis cookie: diabaikan. */
export function hapusCookieSesi() {
  try {
    const jar = cookies();
    for (const { name } of jar.getAll())
      if (COOKIE_SESI.test(name))
        jar.set(name, "", {
          maxAge: 0,
          path: "/",
          httpOnly: true,
          sameSite: "lax",
          secure: name.startsWith("__Secure-"),
        });
  } catch {
    // Dipanggil saat render halaman; /api/sesi-berakhir yang menghapusnya.
  }
}
