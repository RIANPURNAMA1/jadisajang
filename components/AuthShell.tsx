import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { switzer } from "@/app/fonts/switzer";
import Toko from "@/components/beranda/Toko";

export const authLabel = "block text-base font-semibold text-[#0b0f17]";

export const authInput =
  "mt-2 w-full rounded-lg border-2 border-slate-300 bg-white px-4 py-3 text-base text-[#0b0f17] placeholder:text-slate-500 transition-colors hover:border-slate-400 focus:border-[#004ca9] focus:outline-none focus:ring-4 focus:ring-[#004ca9]/15";

export const authButton =
  "tombol-daftar w-full disabled:cursor-not-allowed disabled:opacity-60";

export const authLink =
  "font-semibold text-[#004ca9] underline decoration-2 underline-offset-4 hover:text-[#00275a]";

/** Kerangka halaman masuk, lupa password, dan atur ulang password. */
export default function AuthShell({
  title,
  description,
  aksi = { href: "/login", label: "Masuk" },
  children,
}: {
  title: string;
  description?: string;
  /** Tombol di kanan atas. */
  aksi?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <div className={`${switzer.className} flex min-h-[100svh] flex-col bg-white text-[#0b0f17]`}>
      <nav aria-label="Navigasi utama" className="border-b border-slate-200 bg-white">
        <div className="flex h-[68px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Link href="/landing" aria-label="Kembali ke beranda" className="shrink-0 rounded">
            <Image src="/logo.png" alt="Akademi #JadiSajang" width={400} height={108} priority className="h-9 w-auto" />
          </Link>
          <Link
            href={aksi.href}
            className="rounded-lg border-2 border-[#0b0f17] px-4 py-1.5 text-[15px] font-semibold transition-colors hover:bg-[#0b0f17] hover:text-white"
          >
            {aksi.label}
          </Link>
        </div>
      </nav>

      <div className="flex flex-1 flex-col lg:grid lg:grid-cols-[minmax(380px,5fr)_7fr]">
        <aside className="flex items-end justify-between gap-4 bg-[#004ca9] px-5 pt-7 text-white sm:px-8 lg:flex-col lg:items-stretch lg:gap-10 lg:px-12 lg:pt-12">
          <p className="text-balance pb-7 text-[2rem] font-extrabold leading-[1.12] tracking-[-0.03em] lg:pb-0 lg:text-5xl">
            Selamat datang lagi, <span className="stabilo">sajang.</span>
          </p>
          <Toko nama="Usahamu" className="block h-auto w-28 shrink-0 sm:w-40 lg:w-full lg:max-w-[460px]" />
        </aside>

        <main className="flex flex-1 px-5 py-10 sm:px-8 lg:items-center lg:py-12">
          <div className="mx-auto w-full max-w-[440px]">
            <h1 className="text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl">{title}</h1>
            {description && <p className="mt-2 text-lg leading-7 text-slate-700">{description}</p>}
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
