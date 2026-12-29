"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Navigasi di atas foto: bening di puncak halaman, gelap setelah digulir. */
export default function NavFoto({ children }: { children: ReactNode }) {
  const [turun, setTurun] = useState(false);

  useEffect(() => {
    const cek = () => setTurun(window.scrollY > 40);
    cek();
    window.addEventListener("scroll", cek, { passive: true });
    return () => window.removeEventListener("scroll", cek);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 text-white transition-colors duration-300 ${turun ? "bg-[#030b1a]" : "bg-transparent"}`}>
      {children}
    </header>
  );
}
