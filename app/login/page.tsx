"use client";

import { useState } from "react";
import Link from "next/link";
import { getSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2 } from "lucide-react";
import AuthShell, { authButton, authInput, authLabel, authLink } from "@/components/AuthShell";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // Satu form untuk semua peran: admin dan peserta.
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      if (!result?.ok || result.error) {
        setError(
          result?.code === "terkunci"
            ? "Terlalu banyak percobaan. Coba lagi 15 menit lagi."
            : "Email atau password salah."
        );
        return;
      }

      const callbackUrl = new URLSearchParams(window.location.search).get("callbackUrl");
      const session = await getSession();
      const user = session?.user as
        | { role?: string; aksesAktif?: boolean }
        | undefined;
      const role = user?.role;
      // Diambil dari JWT saat login; bukan satu-satunya otoritas akses.
      const aksesAktif = !!user?.aksesAktif;

      // Peserta selalu masuk ke /peserta; yang belum aktif melihat kartu aktivasi di sana.
      const home = role === "admin" ? "/admin" : "/peserta";
      const callbackAllowed =
        callbackUrl && callbackUrl.startsWith(home) && (role === "admin" || aksesAktif);
      const destination = callbackAllowed ? callbackUrl : home;

      router.push(destination);
      router.refresh();
    } catch {
      setError("Terjadi kesalahan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      title="Masuk"
      description="Pakai email dan password akunmu."
      aksi={{ href: "/daftar", label: "Daftar" }}
    >
      <form onSubmit={handleSubmit} className="mt-8 space-y-6" noValidate>
        {error && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-base font-medium text-red-700"
          >
            <AlertCircle className="h-5 w-5 shrink-0" /> {error}
          </div>
        )}

        <div>
          <label htmlFor="email" className={authLabel}>
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@email.com"
            className={authInput}
          />
        </div>

        <div>
          <label htmlFor="password" className={authLabel}>
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={authInput}
          />
          <p className="mt-3">
            <Link href="/lupa-password" className={authLink}>
              Lupa password?
            </Link>
          </p>
        </div>

        <button type="submit" disabled={loading} className={authButton}>
          {loading && <Loader2 className="h-5 w-5 animate-spin" />}
          Masuk
        </button>
      </form>

      <p className="mt-8 border-t-2 border-[#0b0f17] pt-6 text-base">
        Belum punya akun?{" "}
        <Link href="/daftar" className={authLink}>
          Daftar sekarang
        </Link>
      </p>
    </AuthShell>
  );
}
