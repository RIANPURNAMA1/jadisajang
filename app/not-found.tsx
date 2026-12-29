import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { switzer } from "@/app/fonts/switzer";
import AlihkanKeLanding from "@/components/AlihkanKeLanding";

export const metadata: Metadata = { title: "Halaman tidak ditemukan" };

export default function NotFound() {
  return (
    <main
      className={`${switzer.className} flex min-h-[100svh] flex-col items-center justify-center bg-white px-5 py-12 text-center text-[#0b0f17]`}
    >
      <Image src="/logo.png" alt="Akademi #JadiSajang" width={400} height={108} priority className="h-10 w-auto" />
      <p className="mt-12 text-8xl font-extrabold leading-none tracking-[-0.04em] text-[#004ca9] sm:text-9xl">404</p>
      <h1 className="mt-5 text-balance text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-3 text-lg text-slate-700">Informasi Pulang Jadi Sajang ada di halaman utama.</p>
      <AlihkanKeLanding />
      <Link href="/landing" className="tombol-daftar mt-8">
        Buka halaman utama
      </Link>
    </main>
  );
}
