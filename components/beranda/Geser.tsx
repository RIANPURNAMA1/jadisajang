"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/** Deretan kartu yang bisa digeser, dengan tombol panah bila isinya melebihi layar. */
export default function Geser({ label, gelap = false, children }: { label: string; gelap?: boolean; children: ReactNode }) {
  const rel = useRef<HTMLUListElement>(null);
  const [posisi, setPosisi] = useState({ awal: true, akhir: true });

  useEffect(() => {
    const el = rel.current;
    if (!el) return;
    const cek = () =>
      setPosisi({ awal: el.scrollLeft < 8, akhir: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    cek();
    el.addEventListener("scroll", cek, { passive: true });
    const ro = new ResizeObserver(cek);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", cek);
      ro.disconnect();
    };
  }, []);

  const geser = (arah: 1 | -1) =>
    rel.current?.scrollBy({ left: arah * rel.current.clientWidth * 0.8, behavior: "smooth" });

  const tombol = `grid h-11 w-11 place-items-center rounded-full border transition-colors disabled:opacity-30 ${
    gelap
      ? "border-white text-white enabled:hover:bg-white enabled:hover:text-[#030b1a]"
      : "border-[#00275a] text-[#00275a] enabled:hover:bg-[#00275a] enabled:hover:text-white"
  }`;

  return (
    <div>
      <ul
        ref={rel}
        tabIndex={0}
        aria-label={label}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
      {!(posisi.awal && posisi.akhir) && (
        <div className="mt-6 flex gap-3">
          <button type="button" className={tombol} disabled={posisi.awal} onClick={() => geser(-1)} aria-label="Geser ke kiri">
            <ArrowLeft className="h-5 w-5" aria-hidden />
          </button>
          <button type="button" className={tombol} disabled={posisi.akhir} onClick={() => geser(1)} aria-label="Geser ke kanan">
            <ArrowRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
