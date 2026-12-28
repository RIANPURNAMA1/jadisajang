"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import AuthShell, { authButton, authInput, authLabel, authLink } from "@/components/AuthShell";

export default function LupaPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [terkirim, setTerkirim] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/lupa-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        setError(json?.error || "Gagal memproses permintaan. Coba lagi.");
        return;
      }
      setTerkirim(true);
    } catch {
      setError("Terjadi kesalahan. Periksa koneksi Anda.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      title="Lupa password"
      description="Masukkan email akun Anda. Kami kirim tautan untuk membuat password baru."
    >
      {terkirim ? (
        <div className="mt-8 space-y-6">
          <div
            role="status"
            className="flex items-start gap-2 rounded-lg bg-[#e9f1fc] px-4 py-3 text-base leading-7 text-[#00275a]"
          >
            <CheckCircle2 className="mt-1 h-5 w-5 shrink-0" />
            <span>
              Jika <b className="break-all">{email}</b> terdaftar, tautan atur ulang password sudah
              kami kirim. Cek kotak masuk dan folder spam. Tautan berlaku 60 menit.
            </span>
          </div>
          <p className="text-base">
            <Link href="/login" className={authLink}>
              Kembali ke halaman masuk
            </Link>
          </p>
        </div>
      ) : (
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
          <button type="submit" disabled={loading || !email.trim()} className={authButton}>
            {loading && <Loader2 className="h-5 w-5 animate-spin" />}
            Kirim tautan reset
          </button>
          <p className="text-base">
            <Link href="/login" className={authLink}>
              Kembali ke halaman masuk
            </Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
}
