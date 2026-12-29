import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle, Plus } from "lucide-react";
import { switzer } from "@/app/fonts/switzer";
import BilahDaftar from "@/components/beranda/BilahDaftar";
import Hero from "@/components/beranda/Hero";
import Toko from "@/components/beranda/Toko";
import { TESTIMONI, WHATSAPP_ADMIN } from "@/lib/beranda";
import {
  pertanyaan,
  bayangkan,
  isiKepala,
  pendampingan,
  irama,
  usahaGilar,
  kekuatan,
  jalur,
  tahapan,
  target,
  cocok,
  struk,
  caraGabung,
} from "@/lib/naskah-beranda";
import { getHarga } from "@/lib/pembayaran";
import { formatRupiah } from "@/lib/pembayaran-konstanta";
import { FAQ_ITEMS, SITE_NAME } from "@/lib/site";

// Harga diatur admin, jadi halaman disegarkan berkala.
export const revalidate = 60;

/** Desain beranda pertama, disimpan sebagai pembanding. Beranda yang dipakai: app/page.tsx. */
export const metadata: Metadata = {
  title: { absolute: "Pulang Jadi Sajang (desain 1)" },
  alternates: { canonical: "/landing" },
  // Isinya mirip beranda, jangan sampai dobel di Google.
  robots: { index: false, follow: false },
};

/* ───────────── Tampilan ───────────── */

const warnaJalur: Record<string, { kartu: string; centang: string }> = {
  Online: { kartu: "bg-[#004ca9] text-white", centang: "text-[#ffd633]" },
  Offline: { kartu: "bg-[#e9f1fc]", centang: "text-[#004ca9]" },
};

const wadah = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";
const surat = "mx-auto max-w-[760px] px-5 sm:px-8";
const teks = "text-lg leading-8 text-slate-700";
const h2 = "text-balance text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.12] tracking-[-0.025em]";

function TombolDaftar() {
  return (
    <a href="/daftar" className="tombol-daftar">
      Daftar sekarang <ArrowRight className="h-5 w-5" aria-hidden />
    </a>
  );
}

function Centang({ className = "text-[#004ca9]" }: { className?: string }) {
  return <Check className={`mt-1 h-5 w-5 shrink-0 ${className}`} strokeWidth={3.5} aria-hidden />;
}

/* ───────────── Halaman ───────────── */

export default async function Desain1() {
  // Database tidak terjangkau: halaman tetap tampil, hanya tanpa harga.
  const harga = await getHarga().then(formatRupiah).catch(() => null);

  return (
    <div className={`${switzer.className} bg-white text-[#0b0f17]`}>
      <nav aria-label="Navigasi utama" className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className={`${wadah} flex h-[68px] items-center justify-between gap-4`}>
          <Link href="/desain-1" className="shrink-0 rounded">
            <Image src="/logo.png" alt={SITE_NAME} width={400} height={108} priority className="h-9 w-auto" />
          </Link>
          <div className="flex items-center gap-7 text-[15px] font-semibold">
            <a href="#program" className="hidden rounded hover:text-[#004ca9] md:block">Program</a>
            <a href="#mentor" className="hidden rounded hover:text-[#004ca9] md:block">Mentor</a>
            <a href="#tahapan" className="hidden rounded hover:text-[#004ca9] md:block">Tahapan</a>
            <a href="#biaya" className="hidden rounded hover:text-[#004ca9] md:block">Cara gabung</a>
            <a href="#faq" className="hidden rounded hover:text-[#004ca9] md:block">Tanya jawab</a>
            <a href="/login" className="rounded-lg border-2 border-[#0b0f17] px-4 py-1.5 transition-colors hover:bg-[#0b0f17] hover:text-white">
              Masuk
            </a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />

        {/* Pembuka */}
        <section className="py-20 sm:py-28">
          <div className={surat}>
            <p className={teks}>
              Sudah bertahun-tahun bekerja di Korea. Mengumpulkan uang, menabung, berjuang, dan
              berkorban jauh dari keluarga. Tapi pernahkah terpikir?
            </p>
            <h2 className={`${h2} mt-6`}>
              Ketika kontrak kerja selesai dan waktunya pulang ke Indonesia, dari mana penghasilanmu
              selanjutnya?
            </h2>
            <ul className="mt-10 border-l-4 border-[#ffd633] pl-6">
              {pertanyaan.map((t) => (
                <li key={t} className="py-2.5 text-xl font-semibold leading-8">{t}</li>
              ))}
            </ul>
            <p className={`${teks} mt-10`}>
              Jangan sampai semua perjuanganmu di Korea tidak memiliki kelanjutan yang lebih baik.
              Sekarang waktunya mempersiapkan masa depan!
            </p>
            <p className={`${teks} mt-5`}>
              <b className="text-[#0b0f17]">Pulang Jadi Sajang</b> hadir untuk membantu WNI di Korea
              mempersiapkan bisnis di Indonesia, bahkan sebelum mereka kembali ke tanah air.
            </p>
            <p className="mt-8 text-xl font-bold leading-9 sm:text-2xl sm:leading-10">
              Bukan sekadar pulang kampung. Tetapi pulang dengan{" "}
              <span className="stabilo">bisnis, sumber penghasilan, dan masa depan yang lebih baik.</span>
            </p>
          </div>
        </section>

        {/* Bayangkan */}
        <section className="bg-[#e9f1fc] py-20 sm:py-28">
          <div className={`${wadah} grid gap-12 lg:grid-cols-[.85fr_1fr] lg:gap-20`}>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className={h2}>Bayangkan jika saat pulang nanti...</h2>
              <p className={`${teks} mt-6 max-w-[42ch]`}>
                Target besarnya adalah membangun penghasilan bisnis yang sebanding atau lebih tinggi
                dari penghasilanmu ketika bekerja di Korea.
              </p>
            </div>
            <div>
              <ul>
                {bayangkan.map((t) => (
                  <li key={t} className="flex gap-4 border-b border-[#b9d0f0] py-5 text-xl font-semibold leading-8 first:pt-0">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#004ca9] text-white">
                      <Check className="h-4 w-4" strokeWidth={3.5} aria-hidden />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-lg leading-8 text-slate-700">
                Bukan sekadar pulang membawa uang hasil kerja. Tetapi pulang membawa{" "}
                <b className="text-[#0b0f17]">mesin penghasilan untuk masa depan.</b>
              </p>
            </div>
          </div>
        </section>

        {/* Masalah */}
        <section className="py-20 sm:py-28">
          <div className={surat}>
            <h2 className={h2}>Masalahnya, membangun bisnis sendiri tidak mudah.</h2>
            <p className={`${teks} mt-6`}>Mungkin kamu pernah berpikir:</p>
            <ul className="mt-6 space-y-3">
              {isiKepala.map((t, i) => (
                <li
                  key={t}
                  className={`w-fit max-w-[32rem] rounded-2xl bg-[#e9f1fc] px-5 py-3.5 text-lg leading-7 ${
                    i % 2 ? "ml-auto rounded-br-sm" : "rounded-bl-sm"
                  }`}
                >
                  {t}
                </li>
              ))}
            </ul>
            <p className={`${teks} mt-10`}>
              Semua itu adalah kekhawatiran yang wajar. Karena membangun bisnis bukan hanya tentang
              memiliki modal dan produk. Kamu membutuhkan mentor, sistem, produk yang tepat, brand,
              jaringan, perusahaan yang legal, dan support system yang bisa membantu menjalankan
              bisnis.
            </p>
            <p className="mt-8 text-xl font-bold leading-9 sm:text-2xl sm:leading-10">
              Kabar baiknya, kamu tidak harus membangun semuanya dari nol.{" "}
              <span className="stabilo">Dan kamu tidak harus berjuang sendirian.</span>
            </p>
          </div>
        </section>

        {/* Beda */}
        <section id="program" className="scroll-mt-16 bg-[#ffd633] py-20 sm:py-28">
          <div className={wadah}>
            <h2 className={`${h2} max-w-[20ch]`}>
              Bukan sekadar kelas bisnis. Ini adalah ekosistem pendampingan bisnis!
            </h2>
            <div className="mt-8 grid gap-6 text-lg leading-8 md:grid-cols-2 md:gap-14">
              <p>
                Banyak program edukasi bisnis memberikan materi, video pembelajaran, dan kelas
                pelatihan. Setelah kelas selesai, peserta seringkali harus berjuang sendiri untuk
                menerapkan apa yang sudah dipelajari.
              </p>
              <p>
                JadiSajang.com menawarkan pendekatan yang berbeda. Kamu tidak hanya mendapatkan ilmu,
                tetapi juga didampingi dalam proses membangun dan menjalankan bisnis.{" "}
                <b>Mentor hadir untuk menemani perjalanan bisnismu.</b>
              </p>
            </div>

            <dl className="mt-14 grid gap-x-14 border-t-2 border-[#0b0f17] md:grid-cols-2">
              {pendampingan.map(([nama, isi]) => (
                <div key={nama} className="border-b-2 border-[#0b0f17] py-7">
                  <dt className="text-3xl font-extrabold tracking-[-0.025em]">{nama}</dt>
                  <dd className="mt-2 max-w-[44ch] text-lg leading-7">{isi}</dd>
                </div>
              ))}
            </dl>

            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 rounded-2xl bg-[#0b0f17] p-7 text-white sm:p-9 lg:grid-cols-4">
              {irama.map(([kapan, apa]) => (
                <div key={kapan}>
                  <dt className="text-xl font-bold text-[#ffd633] sm:text-2xl">{kapan}</dt>
                  <dd className="mt-1 leading-6 text-white/85">{apa}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 max-w-[46ch] text-xl font-bold leading-8 sm:text-2xl sm:leading-9">
              Bukan hanya diajari bagaimana caranya, tetapi ditemani dalam proses melakukannya.
            </p>
          </div>
        </section>

        {/* Mentor */}
        <section id="mentor" className="scroll-mt-16 bg-[#00275a] py-20 text-white sm:py-28">
          <div className={wadah}>
            <h2 className={`${h2} max-w-[22ch]`}>Dibina langsung oleh Kang Gilar dan belasan mentor bisnis!</h2>
            <p className="mt-5 text-lg leading-8 text-white/85">
              Belajar dari praktisi. Dibimbing oleh mentor. Bertumbuh bersama komunitas.
            </p>

            <div className="mt-14 grid gap-10 lg:grid-cols-[400px_1fr] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                {/* Latar panah logo; kepala sengaja keluar dari bingkai */}
                <div className="relative overflow-hidden rounded-b-2xl">
                  <div aria-hidden className="absolute inset-x-0 bottom-0 top-[15%] overflow-hidden rounded-2xl bg-[#004ca9]">
                    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
                      <path d="M40 0H400V360L262 138Z" fill="#6ea8ff" />
                      <path d="M0 210L150 300L240 500H0Z" fill="#003a80" />
                    </svg>
                    <span lang="ko" className="absolute left-5 top-5 text-5xl font-black leading-[1.05] text-white [writing-mode:vertical-rl]">
                      사장
                    </span>
                  </div>
                  <Image
                    src="/mentor/gilar.webp"
                    alt="Kang Gilar Budi Raharja"
                    width={780}
                    height={1140}
                    sizes="(min-width: 1024px) 400px, 90vw"
                    className="relative mx-auto block h-auto w-[88%]"
                  />
                </div>
                <h3 className="mt-6 text-2xl font-extrabold tracking-tight">Kang Gilar Budi Raharja</h3>
                <p className="mt-1 leading-7 text-white/85">
                  Business Mentor, Founder &amp; Entrepreneur Indonesia-Korea
                </p>
              </div>

              <div>
                <p className="text-lg leading-8 text-white/90">
                  Bukan hanya mengajarkan teori bisnis, Kang Gilar memiliki pengalaman langsung
                  membangun dan mengembangkan berbagai usaha dan proyek bisnis di Indonesia maupun
                  Korea Selatan. Di antaranya:
                </p>
                <ul className="mt-8 space-y-4">
                  {usahaGilar.map(([nama, isi]) => (
                    <li key={nama} className="grid items-center gap-x-6 gap-y-2 sm:grid-cols-[210px_1fr]">
                      <span className="w-fit rounded-md bg-white px-4 py-2.5 text-xl font-extrabold tracking-tight text-[#0b0f17] sm:w-full sm:text-center">
                        {nama}
                      </span>
                      <span className="leading-7 text-white/85">{isi}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 leading-7 text-white/85">
                  Serta berbagai pengembangan bisnis, komunitas, dan platform digital lainnya.
                </p>

                <div className="mt-12 rounded-2xl bg-[#004ca9] p-7 sm:p-9">
                  <h3 className="text-2xl font-extrabold tracking-tight">Track record pembinaan bisnis</h3>
                  <p className="mt-3 leading-7 text-white/90">
                    Telah membina ratusan calon pengusaha dan pelaku bisnis, di Indonesia maupun Korea
                    Selatan. Dari yang memulai tanpa pengalaman, hingga yang mengembangkan bisnis
                    dengan pencapaian penghasilan:
                  </p>
                  <ul className="mt-5 space-y-1 text-xl font-bold leading-9 sm:text-2xl">
                    <li>Jutaan rupiah per bulan.</li>
                    <li>Puluhan juta rupiah per bulan.</li>
                    <li>Bahkan di atas Rp100 juta per bulan.</li>
                  </ul>
                  <p className="mt-5 border-t border-white/30 pt-5 leading-7 text-white/90">
                    Pencapaian tersebut merupakan hasil perjalanan masing-masing binaan, bukan janji
                    atau jaminan penghasilan bagi setiap peserta.
                  </p>
                </div>

                <h3 className="mt-12 text-2xl font-extrabold tracking-tight">Didukung belasan mentor lainnya!</h3>
                <p className="mt-3 text-lg leading-8 text-white/90">
                  Perjalanan bisnismu tidak hanya didampingi oleh satu orang. Pendampingan tidak
                  berhenti setelah kelas selesai: mentor akan terus mendampingi sepanjang kamu
                  membutuhkan dukungan. Kamu memiliki tempat untuk bertanya, berdiskusi,
                  mengevaluasi, mencari solusi, dan mengembangkan strategi.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7 kekuatan */}
        <section id="kekuatan" className="scroll-mt-16 py-20 sm:py-28">
          <div className={`${wadah} grid gap-x-16 gap-y-12 md:grid-cols-2`}>
            <div>
              <h2 className={h2}>7 kekuatan bisnis yang tidak perlu kamu bangun sendirian</h2>
              <p className={`${teks} mt-5`}>
                Semua dirancang agar kamu bisa lebih fokus pada pemasaran, penjualan, pengembangan
                jaringan, dan pertumbuhan bisnis.
              </p>
            </div>
            {kekuatan.map(([judul, isi], i) => (
              <div key={judul} className="flex gap-5 border-t-2 border-[#0b0f17] pt-6">
                <span className="w-10 shrink-0 text-5xl font-extrabold leading-none tracking-tight text-[#004ca9]">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-bold leading-7">{judul}</h3>
                  <p className="mt-2 leading-7 text-slate-700">{isi}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Online / offline */}
        <section className="pb-20 sm:pb-28">
          <div className={wadah}>
            <h2 className={`${h2} max-w-[22ch]`}>Tidak harus menunggu pulang ke Indonesia untuk memulai.</h2>
            <p className={`${teks} mt-5`}>Bisnis bisa dijalankan online maupun offline, dan keduanya bisa saling mendukung.</p>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {jalur.map((j) => (
                <div key={j.judul} className={`rounded-2xl p-7 sm:p-10 ${warnaJalur[j.judul].kartu}`}>
                  <h3 className="text-4xl font-extrabold tracking-[-0.03em]">{j.judul}</h3>
                  <ul className="mt-6 space-y-3 text-lg leading-7">
                    {j.isi.map((t) => (
                      <li key={t} className="flex gap-3">
                        <Centang className={warnaJalur[j.judul].centang} />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className={`${teks} mt-8 max-w-[68ch]`}>
              Selama masih bekerja di Korea, kamu bisa mulai belajar, mengenal produk, membangun
              jaringan, dan mempersiapkan bisnis. Ketika pulang, kamu sudah memiliki bekal dan pondasi
              untuk melanjutkan pengembangannya.
            </p>
          </div>
        </section>

        {/* Tahapan: toko dibangun setahap demi setahap */}
        <section id="tahapan" className="scroll-mt-16 bg-[#e9f1fc] py-20 sm:py-28">
          <div className={wadah}>
            <h2 className={`${h2} max-w-[20ch]`}>Bangun bisnisnya sebelum pulang. Lanjutkan setelah tiba di Indonesia.</h2>
            <ol className="mt-14 space-y-16 sm:space-y-20">
              {tahapan.map((t, i) => (
                <li key={t.judul} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
                  <div className={`rounded-2xl px-8 pt-8 ${t.tahap === "buka" ? "bg-[#004ca9]" : "bg-white"} ${i % 2 ? "md:order-2" : ""}`}>
                    <Toko tahap={t.tahap} nama="Buka Hari Ini" className="mx-auto block h-auto w-full max-w-[420px]" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-[#004ca9]">Tahap {i + 1}</p>
                    <h3 className="mt-1 text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl">{t.judul}</h3>
                    <ul className="mt-5 space-y-3 text-lg leading-7 text-slate-700">
                      {t.isi.map((x) => (
                        <li key={x} className="flex gap-3">
                          <Centang />
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-16 max-w-[40ch] text-xl font-bold leading-9 sm:text-2xl sm:leading-10">
              Tujuannya sederhana: ketika kamu pulang ke Indonesia,{" "}
              <span className="stabilo">kamu tidak kembali ke titik nol.</span>
            </p>
            <div className="mt-8">
              <TombolDaftar />
            </div>
          </div>
        </section>

        {/* Penghasilan */}
        <section className="py-20 sm:py-28">
          <div className={surat}>
            <h2 className={h2}>Berapa penghasilan yang ingin kamu miliki setelah pulang?</h2>
            <p className={`${teks} mt-6`}>
              Selama bekerja di Korea, mungkin kamu sudah terbiasa mendapatkan penghasilan belasan
              hingga puluhan juta rupiah setiap bulan. Mengapa setelah pulang harus puas dengan
              penghasilan yang jauh lebih kecil?
            </p>
            <p className={`${teks} mt-5`}>Bagaimana jika kamu mulai membangun bisnis dengan target:</p>
            <ul className="mt-5 space-y-3 text-lg font-semibold leading-7">
              {target.map((t) => (
                <li key={t} className="flex gap-3">
                  <Centang />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 rounded-xl bg-[#f3f6fb] p-5 leading-7 text-slate-700">
              Tentu hasil bisnis bergantung pada usaha, strategi, konsistensi, dan kondisi pasar. Tidak
              ada jaminan bahwa setiap orang akan mencapai nominal penghasilan yang sama. Tetapi kamu
              bisa mempersiapkan diri dengan sistem, mentor, produk, dan lingkungan bisnis yang
              mendukung perjalananmu.
            </p>
            <p className="mt-8 text-xl font-bold leading-9 sm:text-2xl sm:leading-10">
              Jangan hanya menghitung berapa uang yang bisa kamu kumpulkan selama di Korea. Mulailah
              menghitung <span className="stabilo">berapa penghasilan yang bisa kamu bangun setelah pulang.</span>
            </p>
          </div>
        </section>

        {TESTIMONI.length > 0 && (
          <section id="testimoni" className="scroll-mt-16 pb-20 sm:pb-28">
            <div className={wadah}>
              <h2 className={h2}>Kata mereka yang sudah ikut.</h2>
              <ul className="mt-12 gap-6 sm:columns-2 lg:columns-3">
                {TESTIMONI.map((t) => (
                  <li key={t.nama} className="mb-6 break-inside-avoid rounded-2xl bg-[#e9f1fc] p-6">
                    <p className="text-lg leading-8">{t.isi}</p>
                    <p className="mt-4 font-bold">{t.nama}</p>
                    <p className="text-sm text-slate-600">{t.usaha}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Cocok untuk siapa */}
        <section className="bg-[#e9f1fc] py-20 sm:py-28">
          <div className={`${wadah} grid gap-12 lg:grid-cols-[.85fr_1fr] lg:gap-20`}>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className={h2}>Siapa yang sebaiknya bergabung?</h2>
              <p className="mt-6 text-xl font-bold leading-8">
                Tidak harus sudah menjadi pengusaha. Tidak harus sudah berpengalaman.
              </p>
              <p className={`${teks} mt-3 max-w-[42ch]`}>
                Yang terpenting adalah memiliki kemauan belajar, komitmen, dan keseriusan untuk
                membangun masa depan.
              </p>
              <div className="mt-8">
                <TombolDaftar />
              </div>
            </div>
            <ul className="text-lg leading-7">
              {cocok.map((t) => (
                <li key={t} className="flex gap-3 border-b border-[#b9d0f0] py-4 first:pt-0 last:border-0">
                  <Centang />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Jangan tunggu */}
        <section className="py-20 sm:py-28">
          <div className={wadah}>
            <h2 className={`${h2} max-w-[20ch]`}>Jangan tunggu sampai pulang baru mulai berpikir bisnis!</h2>
            <p className={`${teks} mt-6 max-w-[62ch]`}>
              Kesalahan yang sering terjadi adalah baru memikirkan bisnis setelah tiba di Indonesia.
              Mengapa tidak mempersiapkannya dari sekarang?
            </p>
            <div className="mt-10 grid gap-5 md:grid-cols-[.8fr_1fr]">
              <div className="rounded-2xl border-2 border-dashed border-slate-400 p-7 sm:p-9">
                <h3 className="text-2xl font-extrabold tracking-tight">Mulai setelah pulang</h3>
                <p className="mt-4 text-lg leading-8 text-slate-700">
                  Tabungan mulai digunakan untuk kebutuhan hidup. Waktu berjalan, sementara bisnis
                  belum juga dimulai.
                </p>
              </div>
              <div className="rounded-2xl bg-[#004ca9] p-7 text-white sm:p-9">
                <h3 className="text-2xl font-extrabold tracking-tight">Siapkan dari sekarang</h3>
                <ul className="mt-4 space-y-3 text-lg leading-7">
                  {[
                    "Kamu sudah mengenal sistemnya.",
                    "Kamu sudah memiliki komunitasnya.",
                    "Kamu sudah tahu harus melakukan apa.",
                    "Dan yang paling penting, kamu tidak sendirian dalam menjalankannya.",
                  ].map((t) => (
                    <li key={t} className="flex gap-3">
                      <Centang className="text-[#ffd633]" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Ajakan */}
        <section className="relative overflow-hidden bg-[#00275a] py-20 text-white sm:py-28">
          <span lang="ko" aria-hidden className="pointer-events-none absolute -bottom-[.18em] right-0 select-none text-[clamp(11rem,34vw,28rem)] font-black leading-none text-white/[.06]">
            사장
          </span>
          <div className={`${wadah} relative`}>
            <h2 className={`${h2} max-w-[20ch]`}>
              Saatnya mengubah perjuangan di Korea menjadi kesuksesan bisnis di Indonesia!
            </h2>
            <p className="mt-6 max-w-[56ch] text-lg leading-8 text-white/90">
              Kamu sudah berjuang jauh dari keluarga untuk membangun kehidupan yang lebih baik. Jangan
              hanya pulang membawa hasil kerja bertahun-tahun.
            </p>
            <p className="mt-8 text-2xl font-extrabold leading-[1.5] tracking-tight sm:text-3xl sm:leading-[1.5]">
              Pulanglah dengan bisnis. <br />
              Pulanglah dengan sumber penghasilan. <br />
              Pulanglah sebagai <span className="stabilo">sajang!</span>
            </p>
            <a href="#biaya" className="tombol-daftar mt-10 !whitespace-normal text-center">
              Lihat peluang &amp; cara bergabung sekarang
            </a>
            <p className="mt-5 leading-7 text-white/85">
              Jangan tunggu kontrak kerja selesai. Masa depanmu mulai dipersiapkan hari ini.
            </p>
          </div>
        </section>

        {/* Biaya: struk */}
        <section id="biaya" className="scroll-mt-16 bg-[#004ca9] py-20 text-white sm:py-28">
          <div className={`${wadah} grid items-center gap-14 lg:grid-cols-[1fr_420px] lg:gap-24`}>
            <div>
              <h2 className={h2}>Cara gabungnya sederhana.</h2>
              <ol className="mt-10 space-y-7">
                {caraGabung.map(([judul, isi], i) => (
                  <li key={judul} className="flex gap-5">
                    <span className="w-8 shrink-0 text-4xl font-extrabold leading-none text-[#ffd633]">{i + 1}</span>
                    <p className="text-lg leading-7 text-white/90">
                      <b className="block text-xl text-white">{judul}</b>
                      {isi}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="struk bg-white px-7 pb-12 pt-8 text-[#0b0f17]">
              <div className="flex items-baseline justify-between">
                <h3 className="text-2xl font-extrabold tracking-tight">Struk aktivasi</h3>
                <span lang="ko" className="font-bold text-slate-600">영수증</span>
              </div>
              <ul className="mt-5 space-y-3 border-y-2 border-dashed border-slate-300 py-5">
                {struk.map((s) => (
                  <li key={s} className="flex justify-between gap-4 leading-6">
                    {s}
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#004ca9]" strokeWidth={3} aria-label="termasuk" />
                  </li>
                ))}
              </ul>
              {harga && (
                <div className="mt-5">
                  <p className="font-semibold">Biaya aktivasi</p>
                  <p className="text-5xl font-extrabold tracking-[-0.04em]">{harga}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Saat transfer, nominalnya ditambah kode unik maksimal Rp99.
                  </p>
                </div>
              )}
              <a href="/daftar" className="tombol-daftar mt-6 w-full">
                Daftar sekarang <ArrowRight className="h-5 w-5" aria-hidden />
              </a>
            </div>
          </div>
        </section>

        {/* Tanya jawab */}
        <section id="faq" className="scroll-mt-16 py-20 sm:py-28">
          <div className={`${wadah} grid gap-10 lg:grid-cols-[.7fr_1fr] lg:gap-20`}>
            <h2 className={h2}>Masih ragu? Baca ini dulu.</h2>
            <div className="divide-y divide-slate-300 border-y border-slate-300">
              {FAQ_ITEMS.map((f) => (
                <details key={f.question} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <Plus className="h-5 w-5 shrink-0 text-[#004ca9] transition-transform group-open:rotate-45" strokeWidth={3} aria-hidden />
                  </summary>
                  <p className="max-w-[62ch] pb-6 leading-8 text-slate-700">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="penutup" className="bg-[#0b0f17] text-white">
        <div className={`${wadah} grid gap-10 py-14 md:grid-cols-[1fr_auto] md:items-center`}>
          <p className="max-w-[34ch] text-2xl font-extrabold leading-9 tracking-tight">
            JadiSajang.com. Bukan sekadar belajar bisnis. Dibimbing sampai bisa menjalankan dan
            mengembangkan bisnis.
          </p>
          <div>
            <TombolDaftar />
          </div>
        </div>
        <div className={`${wadah} flex flex-col gap-2 pb-8 text-sm text-white/75 sm:flex-row sm:justify-between`}>
          <p>© {new Date().getFullYear()} {SITE_NAME}</p>
          <p>Hasil bisnis tiap orang berbeda dan tidak dijamin.</p>
        </div>
      </footer>

      <BilahDaftar harga={harga} />

      {WHATSAPP_ADMIN && (
        <a
          href={`https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent("Halo Kak, saya mau tanya soal Akademi #JadiSajang.")}`}
          target="_blank"
          rel="noopener"
          aria-label="Tanya lewat WhatsApp"
          className="fixed bottom-24 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#128c4a] text-white shadow-lg md:bottom-6"
        >
          <MessageCircle className="h-7 w-7" aria-hidden />
        </a>
      )}
    </div>
  );
}
