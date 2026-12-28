"use client";

import { useEffect, useState } from "react";

/** Tombol daftar yang menempel di bawah layar HP, hanya di antara hero dan penutup. */
export default function BilahDaftar({ harga }: { harga: string | null }) {
  const [tampil, setTampil] = useState(false);

  useEffect(() => {
    const terlihat = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) terlihat.add(e.target);
        else terlihat.delete(e.target);
      }
      setTampil(terlihat.size === 0);
    });
    for (const id of ["hero", "biaya", "penutup"]) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white px-5 pb-[max(.75rem,env(safe-area-inset-bottom))] pt-3 transition-[transform,visibility] duration-300 md:hidden ${
        tampil ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        {harga && (
          <p className="text-xs leading-tight text-slate-600">
            Biaya aktivasi
            <b className="block text-lg text-[#0b0f17]">{harga}</b>
          </p>
        )}
        <a href="/daftar" className="tombol-daftar flex-1 !px-4 !py-3">
          Daftar sekarang
        </a>
      </div>
    </div>
  );
}
