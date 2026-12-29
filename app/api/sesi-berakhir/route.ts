import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import type { Role } from "@/lib/auth.config";
import { hapusCookieSesi } from "@/lib/sesi";

export const dynamic = "force-dynamic";

/**
 * Tujuan halaman yang mendapati sesi sudah mati (password diganti / akun dihapus): cookie lama
 * dihapus dulu, karena middleware tidak mengecek database dan akan memantulkan /login kembali.
 * Sesi yang masih berlaku tidak disentuh.
 */
export async function GET() {
  const role = ((await auth())?.user as { role?: Role } | undefined)?.role;
  if (role) redirect(role === "admin" ? "/admin" : "/peserta");
  hapusCookieSesi();
  redirect("/login");
}
