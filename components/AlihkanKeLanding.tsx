"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const JEDA_MS = 3000;

/** Di halaman 404 alamat utama (/), pengunjung dipindahkan otomatis ke /landing. */
export default function AlihkanKeLanding() {
  const pathname = usePathname();
  const router = useRouter();
  const diAlamatUtama = pathname === "/";

  useEffect(() => {
    if (!diAlamatUtama) return;
    const t = setTimeout(
      // Query (mis. ?ref= dari KAT SM atau utm_) ikut dibawa.
      () => router.replace(`/landing${window.location.search}`),
      JEDA_MS,
    );
    return () => clearTimeout(t);
  }, [diAlamatUtama, router]);

  if (!diAlamatUtama) return null;
  return <p className="mt-3 text-lg text-slate-700">Sebentar, kamu sedang diarahkan ke sana.</p>;
}
