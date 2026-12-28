"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Toko from "./Toko";

const CONTOH = "Warung Kamu";

export default function Hero() {
  const [nama, setNama] = useState("");

  return (
    <header id="hero" className="overflow-hidden bg-[#004ca9] text-white">
      <div className="mx-auto grid max-w-[1200px] items-end gap-x-10 px-5 pt-12 sm:px-8 lg:grid-cols-[1.02fr_1fr] lg:pt-16">
        <div className="lg:self-center lg:pb-16">
          <h1 className="text-[clamp(3.2rem,7.4vw,6rem)] font-extrabold leading-[1.08] tracking-[-0.035em]">
            Pulang <br />
            jadi <span className="stabilo">sajang.</span>
          </h1>
          <p className="mt-6 max-w-[30ch] text-balance text-xl font-bold leading-8 sm:text-2xl sm:leading-9">
            Jangan pulang hanya membawa tabungan. Pulanglah dengan bisnis dan sumber penghasilan!
          </p>
          <p className="mt-4 max-w-[46ch] text-lg leading-8 text-white/90">
            Dari pekerja di Korea menjadi pengusaha sukses di Indonesia. Sajang (
            <span lang="ko">사장</span>) artinya bos, pemilik usaha.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="/daftar" className="tombol-daftar">
              Daftar sekarang <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
            <a href="#tahapan" className="rounded font-semibold underline decoration-white/50 underline-offset-4 hover:decoration-white">
              Lihat tahapannya
            </a>
          </div>
        </div>

        <div className="mt-12 lg:mt-0">
          <label className="mx-auto mb-6 block max-w-[440px] lg:ml-6 lg:mr-0">
            <span className="text-sm font-semibold">Pulang nanti mau punya usaha apa? Pasang namanya di papan.</span>
            <input
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              maxLength={22}
              autoComplete="off"
              placeholder={CONTOH}
              className="mt-2 w-full rounded-lg border-0 bg-white px-4 py-3 text-base font-semibold text-[#0b0f17] placeholder:text-slate-500 focus:outline-none focus:ring-4 focus:ring-[#ffd633]"
            />
          </label>
          <Toko nama={nama.trim() || CONTOH} className="block h-auto w-full" />
        </div>
      </div>
    </header>
  );
}
