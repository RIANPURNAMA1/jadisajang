import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle, Plus } from "lucide-react";
import { switzer } from "@/app/fonts/switzer";
import BilahDaftar from "@/components/beranda/BilahDaftar";
import BolaRute from "@/components/beranda/BolaRute";
import Geser from "@/components/beranda/Geser";
import Toko from "@/components/beranda/Toko";
import { TESTIMONI, WHATSAPP_ADMIN } from "@/lib/beranda";
import {
  bayangkan,
  caraGabung,
  cocok,
  isiKepala,
  jalur,
  kekuatanLengkap,
  logoUsaha,
  pendampingan,
  pengantarJalur,
  pertanyaan,
  struk,
  tahapan,
  target,
  usahaPerBidang,
} from "@/lib/naskah-beranda";
import { getHarga } from "@/lib/pembayaran";
import { formatRupiah } from "@/lib/pembayaran-konstanta";
import { FAQ_ITEMS, SITE_NAME } from "@/lib/site";

// Harga diatur admin, jadi halaman disegarkan berkala.
export const revalidate = 60;

/** Versi kedua landing. Yang utama: app/landing/page.tsx. */
export const metadata: Metadata = {
  title: { absolute: "Pulang Jadi Sajang (landing 2)" },
  alternates: { canonical: "/landing" },
  // Isinya sama dengan /landing, jangan sampai dobel di Google.
  robots: { index: false, follow: false },
};

/* ───────────── Tampilan ───────────── */

const wadah = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";
const bagian = `${wadah} py-16 lg:py-24`;
const h2 = "text-balance text-[2rem] font-semibold leading-[1.14] tracking-[-0.025em] sm:text-[2.6rem] lg:text-5xl lg:leading-[1.1]";
const isi = "text-lg leading-[1.65] text-[#3a475c]";
const tegas = "text-balance text-xl font-semibold leading-snug sm:text-2xl";

/** Potongan judul bergaya huruf miring, pasangan dari huruf tegak di depannya. */
function Miring({ children }: { children: ReactNode }) {
  return <em className="font-serif font-normal tracking-[-0.02em]">{children}</em>;
}

/** panjang: di HP hurufnya menyesuaikan lebar layar, supaya kalimatnya tetap satu baris. */
function Tombol({ href = "/daftar", panjang = false, children }: { href?: string; panjang?: boolean; children: ReactNode }) {
  return (
    <a href={href} className={`tombol-daftar !rounded !whitespace-nowrap text-center ${panjang ? "max-sm:w-full max-sm:!px-4 max-sm:!text-[clamp(12px,3.9vw,16px)]" : ""}`}>
      {children}
      <ArrowRight className={`h-5 w-5 shrink-0 ${panjang ? "max-sm:hidden" : ""}`} aria-hidden />
    </a>
  );
}

function Centang({ butir, className = "" }: { butir: ReactNode[]; className?: string }) {
  return (
    <ul className={`space-y-3.5 text-lg leading-7 ${className}`}>
      {butir.map((t, i) => (
        <li key={i} className="flex gap-3">
          <Check className="mt-1 h-5 w-5 shrink-0 text-[#004ca9]" strokeWidth={3} aria-hidden />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** Judul di kiri, isi di kanan. */
function DuaKolom({ kiri, children }: { kiri: ReactNode; children: ReactNode }) {
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
      <div>{kiri}</div>
      <div className="space-y-5">{children}</div>
    </div>
  );
}

const usaha = usahaPerBidang.flatMap(([bidang, daftar]) => daftar.map(([nama, ket]) => ({ bidang, nama, ket })));

export default async function LandingDua() {
  const harga = await getHarga().then(formatRupiah).catch(() => null);

  return (
    <div className={`${switzer.className} bg-[#f4f2ee] text-[#00275a]`}>
      <header className="sticky top-0 z-40 border-b border-[#00275a]/15 bg-[#f4f2ee]">
        <nav aria-label="Navigasi utama" className={`${wadah} flex h-[68px] items-center justify-between gap-4`}>
          <Link href="/landing-2" className="shrink-0 rounded">
            <Image src="/logo.png" alt={SITE_NAME} width={400} height={108} priority className="h-8 w-auto sm:h-9" />
          </Link>
          <div className="hidden gap-7 font-medium lg:flex">
            {[["Program", "#program"], ["Mentor", "#mentor"], ["Tahapan", "#tahapan"], ["Biaya", "#biaya"], ["Tanya jawab", "#faq"]].map(([t, h]) => (
              <a key={h} href={h} className="rounded underline-offset-4 hover:underline">{t}</a>
            ))}
          </div>
          <div className="flex items-center gap-2.5">
            <a href="/login" className="rounded border border-[#00275a] px-4 py-2 font-medium transition-colors hover:bg-[#00275a] hover:text-white">Masuk</a>
            <a href="/daftar" className="hidden rounded bg-[#ffd633] px-4 py-2 font-semibold text-[#0b0f17] transition-colors hover:bg-[#ffe26b] sm:block">Daftar sekarang</a>
          </div>
        </nav>
      </header>

      <main>
        <div id="hero" className="overflow-hidden">
          <div className={`${wadah} grid lg:min-h-[min(calc(100svh-68px),760px)] lg:grid-cols-[1fr_auto] lg:gap-6`}>
            <div className="self-center pb-10 pt-10 lg:py-14">
              <h1 className="text-[clamp(3.1rem,14.2vw,5rem)] uppercase leading-[.98] tracking-[-0.045em] lg:text-[clamp(4.6rem,7.3vw,6rem)]">
                Pulang <span className="block whitespace-nowrap"><span className="hidden sm:inline">—</span><Miring>Jadi Sajang</Miring></span>
              </h1>
              <p className="mt-7 max-w-[25ch] text-balance text-2xl font-semibold leading-snug sm:text-3xl">
                Jangan pulang hanya membawa tabungan. Pulanglah dengan bisnis dan sumber penghasilan!
              </p>
              <p className={`${isi} mt-4 max-w-[46ch]`}>
                <b className="text-[#00275a]">Siapkan dari sekarang, selagi masih di Korea.</b> Dari pekerja di
                Korea menjadi pengusaha sukses di Indonesia.
              </p>
              <div className="mt-8"><Tombol>Daftar sekarang</Tombol></div>
            </div>
            {/* Foto tanpa latar, berdiri tepat di garis bawah hero */}
            <figure className="relative mx-auto w-full max-w-[400px] self-end lg:w-[min(36vw,440px,calc((100svh-110px)*.684))] lg:max-w-none">
              <Image src="/mentor/gilar.webp" alt="Kang Gilar Budi Raharja" width={780} height={1140} priority sizes="(max-width: 1023px) 400px, 440px" className="block h-auto w-full" />
              <figcaption className="absolute bottom-6 left-0 rounded bg-white px-5 py-3.5 leading-snug shadow-[0_14px_34px_-14px_rgba(0,39,90,.45)] lg:-left-10 lg:bottom-10">
                <b className="block text-lg">Kang Gilar Budi Raharja</b>
                <span className="text-[#3a475c]">Business Mentor &amp; Founder</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <section className="border-t border-[#00275a]/15">
          <div className={bagian}>
            <DuaKolom
              kiri={
                <h2 className={h2}>
                  Ketika kontrak kerja selesai dan waktunya pulang ke Indonesia,{" "}
                  <Miring>dari mana penghasilanmu selanjutnya?</Miring>
                </h2>
              }
            >
              <p className={isi}>
                Sudah bertahun-tahun bekerja di Korea. Mengumpulkan uang, menabung, berjuang, dan
                berkorban jauh dari keluarga.
              </p>
              <p className={isi}>Tapi pernahkah terpikir?</p>
              <ul className="border-t border-[#00275a]/20">
                {pertanyaan.map((t) => (
                  <li key={t} className="border-b border-[#00275a]/20 py-5 text-xl font-semibold leading-snug">{t}</li>
                ))}
              </ul>
              <p className={isi}>
                Jangan sampai semua perjuanganmu di Korea tidak memiliki kelanjutan yang lebih baik.{" "}
                <b className="text-[#00275a]">Sekarang waktunya mempersiapkan masa depan!</b>
              </p>
              <p className={isi}>
                <b className="text-[#00275a]">Pulang Jadi Sajang</b> hadir untuk membantu WNI di Korea
                mempersiapkan bisnis di Indonesia, bahkan sebelum mereka kembali ke tanah air.
              </p>
            </DuaKolom>
            <p className="mt-14 max-w-[30ch] text-balance text-[1.7rem] font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
              Bukan sekadar pulang kampung. Tetapi pulang dengan{" "}
              <span className="stabilo">bisnis, sumber penghasilan, dan masa depan yang lebih baik.</span>
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className={bagian}>
            <h2 className={h2}>Bayangkan <Miring>jika saat pulang nanti...</Miring></h2>
            <ul className="mt-10 grid border-l border-t border-[#00275a]/15 sm:grid-cols-2 lg:grid-cols-3">
              {bayangkan.map((t) => (
                <li key={t} className="border-b border-r border-[#00275a]/15 p-6 text-xl font-medium leading-snug lg:p-8">
                  <Check className="mb-6 h-7 w-7 text-[#004ca9]" strokeWidth={2.5} aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-12 grid items-start gap-6 lg:grid-cols-2 lg:gap-16">
              <p className={isi}>
                Bahkan, target besarnya adalah membangun penghasilan bisnis yang sebanding atau lebih
                tinggi dari penghasilanmu ketika bekerja di Korea.
              </p>
              <div>
                <p className={tegas}>
                  Bukan sekadar pulang membawa uang hasil kerja. Tetapi pulang membawa{" "}
                  <span className="stabilo">mesin penghasilan untuk masa depan.</span>
                </p>
                <div className="mt-7"><Tombol panjang>Oke, saya mau siap sebelum pulang!</Tombol></div>
              </div>
            </div>
          </div>
        </section>

        <section className={bagian}>
          <h2 className={`${h2} max-w-[20ch]`}>Masalahnya, membangun bisnis sendiri <Miring>tidak mudah...</Miring></h2>
          <p className={`${isi} mb-8 mt-5`}>Mungkin kamu pernah berpikir:</p>
          <Geser label="Yang mungkin kamu pikirkan">
            {isiKepala.map((t) => (
              <li key={t} className="flex min-h-[220px] w-[270px] shrink-0 snap-start flex-col justify-between rounded bg-white p-6 text-xl font-medium leading-snug sm:w-[300px]">
                <span aria-hidden className="font-serif text-6xl leading-[.8] text-[#004ca9]">“</span>
                {t}
              </li>
            ))}
          </Geser>
          <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-5">
              <p className={isi}>
                <b className="text-[#00275a]">Semua itu adalah kekhawatiran yang wajar.</b> Karena
                membangun bisnis bukan hanya tentang memiliki modal dan produk.
              </p>
              <p className={isi}>
                Kamu membutuhkan mentor, sistem, produk yang tepat, brand, jaringan, perusahaan yang
                legal, dan support system yang bisa membantu menjalankan bisnis.
              </p>
            </div>
            <p className={tegas}>
              Kabar baiknya, kamu tidak harus membangun semuanya dari nol.{" "}
              <span className="stabilo">Dan kamu tidak harus berjuang sendirian.</span>
            </p>
          </div>
        </section>

        <section id="program" className="scroll-mt-16 bg-[#00275a] text-white">
          <div className={bagian}>
            <p className="text-lg font-semibold text-[#ffd633]">Kenapa Pulang Jadi Sajang berbeda?</p>
            <h2 className={`${h2} mt-4 max-w-[24ch]`}>
              Bukan sekadar kelas bisnis. <Miring>Ini adalah ekosistem pendampingan bisnis!</Miring>
            </h2>
            <div className="mt-8 grid gap-5 text-lg leading-[1.65] text-white/85 lg:grid-cols-2 lg:gap-16">
              <p>
                Banyak program edukasi bisnis memberikan materi, video pembelajaran, dan kelas
                pelatihan. Setelah kelas selesai, peserta seringkali harus berjuang sendiri untuk
                menerapkan apa yang sudah dipelajari.
              </p>
              <p>
                <b className="text-white">JadiSajang.com menawarkan pendekatan yang berbeda.</b> Kamu
                tidak hanya mendapatkan ilmu, tetapi juga didampingi dalam proses membangun dan
                menjalankan bisnis.
              </p>
            </div>
            <div className="mt-14 grid gap-6 border-t border-white/25 pt-10 lg:grid-cols-2 lg:gap-16">
              <p className={tegas}>
                Mentor bukan hanya hadir untuk mengajar. Mentor hadir untuk menemani perjalanan bisnismu.
              </p>
              <p className="text-lg leading-[1.65] text-white/85">
                Mulai dari aktivitas harian, evaluasi mingguan, pengembangan bulanan, hingga
                perencanaan dan pertumbuhan tahunan.
              </p>
            </div>
            <p className="mt-10 text-lg font-semibold">Melalui:</p>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {pendampingan.map(([nama, ket]) => (
                <div key={nama} className="rounded bg-white p-6 text-[#00275a]">
                  <dt className="text-2xl font-semibold tracking-[-0.02em]">{nama}</dt>
                  <dd className="mt-3 leading-relaxed text-[#3a475c]">{ket}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-16">
              <p className={tegas}>Bukan hanya diajari bagaimana caranya, tetapi ditemani dalam proses melakukannya.</p>
              <p className="text-lg leading-[1.65] text-white/85">
                Kamu tidak membeli sekadar materi pembelajaran. Kamu mendapatkan ekosistem untuk
                bertumbuh menjadi pengusaha.
              </p>
            </div>
          </div>
        </section>

        <section id="mentor" className="scroll-mt-16">
          <div className={bagian}>
            <DuaKolom kiri={<h2 className={h2}>Dibina langsung oleh Kang Gilar <Miring>dan belasan mentor bisnis!</Miring></h2>}>
              <p className={tegas}>Belajar dari praktisi. Dibimbing oleh mentor. Bertumbuh bersama komunitas.</p>
              <p className={isi}>Kamu akan mendapatkan pembinaan dari:</p>
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.02em]">Kang Gilar Budi Raharja</h3>
                <p className="mt-1 text-lg font-medium text-[#004ca9]">Business Mentor, Founder &amp; Entrepreneur Indonesia-Korea</p>
              </div>
              <p className={isi}>
                Bukan hanya mengajarkan teori bisnis, Kang Gilar memiliki pengalaman langsung membangun
                dan mengembangkan berbagai usaha dan proyek bisnis di Indonesia maupun Korea Selatan.
              </p>
            </DuaKolom>
            <p className={`${isi} mb-6 mt-12`}>Di antaranya melalui portofolio dan ekosistem usaha seperti:</p>
            <Geser label="Usaha Kang Gilar">
              {usaha.map((u) => (
                <li key={u.nama} className="flex w-[260px] shrink-0 snap-start flex-col rounded bg-white p-6">
                  <p className="font-medium text-[#3a475c]">{u.bidang}</p>
                  <div className="my-6 grid h-28 place-items-center">
                    {logoUsaha[u.nama] ? (
                      <Image {...logoUsaha[u.nama]} alt="" className="h-28 w-auto object-contain" />
                    ) : (
                      <span aria-hidden className="text-center font-serif text-4xl italic text-[#004ca9]">{u.nama}</span>
                    )}
                  </div>
                  <h4 className="text-xl font-semibold">{u.nama}</h4>
                  <p className="mt-1.5 leading-relaxed text-[#3a475c]">{u.ket}</p>
                </li>
              ))}
            </Geser>
            <p className={`${isi} mt-8`}>Serta berbagai pengembangan bisnis, komunitas, dan platform digital lainnya.</p>
          </div>

          <div className="overflow-hidden bg-[#00275a] text-white">
            <div className={`${bagian} grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]`}>
              <div>
                <h3 className={h2}>Track record <Miring>pembinaan bisnis</Miring></h3>
                <p className="mt-6 text-lg leading-[1.65] text-white/85">
                  Telah membina ratusan calon pengusaha dan pelaku bisnis yang berhasil membangun serta
                  mengembangkan sumber penghasilan.
                </p>
                <p className="mt-4 text-lg leading-[1.65] text-white/85">
                  Dari mereka yang memulai tanpa pengalaman bisnis, hingga yang berhasil mengembangkan
                  bisnis dengan pencapaian penghasilan:
                </p>
                <ul className="mt-6 border-t border-white/25 text-xl font-semibold sm:text-2xl">
                  {["Jutaan rupiah per bulan.", "Puluhan juta rupiah per bulan.", "Bahkan di atas Rp100 juta per bulan."].map((t) => (
                    <li key={t} className="border-b border-white/25 py-4">{t}</li>
                  ))}
                </ul>
                <p className="mt-6 text-lg text-white/85">Baik di Indonesia maupun Korea Selatan.</p>
                <p className="mt-4 leading-relaxed text-white/85">
                  Pencapaian tersebut merupakan hasil perjalanan masing-masing binaan, bukan janji atau
                  jaminan penghasilan bagi setiap peserta.
                </p>
              </div>
              <BolaRute className="mx-auto block h-auto w-full max-w-[460px]" />
            </div>
          </div>

          <div className={bagian}>
            <DuaKolom
              kiri={
                <>
                  <h3 className={h2}>Didukung <Miring>belasan mentor lainnya!</Miring></h3>
                  <div className="mt-8 hidden lg:block"><Tombol panjang>Saya mau dibimbing Kang Gilar!</Tombol></div>
                </>
              }
            >
              <p className={isi}>
                Perjalanan bisnismu tidak hanya didampingi oleh satu orang. Ada belasan mentor lainnya
                yang turut mendukung proses pembelajaran, pengembangan, dan pertumbuhan bisnismu.
              </p>
              <p className={isi}>
                <b className="text-[#00275a]">Pendampingan tidak berhenti setelah kelas selesai.</b>{" "}
                Mentor akan terus mendampingi sepanjang kamu membutuhkan dukungan dalam perjalanan
                bisnismu.
              </p>
              <p className={isi}>
                Kamu memiliki tempat untuk bertanya, berdiskusi, mengevaluasi, mencari solusi, dan
                mengembangkan strategi.
              </p>
              <div className="pt-3 lg:hidden"><Tombol panjang>Saya mau dibimbing Kang Gilar!</Tombol></div>
            </DuaKolom>
          </div>
        </section>

        <section id="kekuatan" className="scroll-mt-16 bg-white">
          <div className={bagian}>
            <DuaKolom kiri={<h2 className={h2}>7 kekuatan bisnis <Miring>yang tidak perlu kamu bangun sendirian</Miring></h2>}>
              <p className={isi}>
                Kami mempersiapkan ekosistem bisnis agar kamu bisa lebih fokus pada aktivitas pemasaran,
                penjualan, pengembangan jaringan, dan pertumbuhan bisnis.
              </p>
            </DuaKolom>
            <ol className="mt-12 border-t border-[#00275a]/20">
              {kekuatanLengkap.map(([judul, teks], i) => (
                <li key={judul} className="grid gap-3 border-b border-[#00275a]/20 py-7 lg:grid-cols-2 lg:gap-16">
                  <h3 className="flex gap-4 text-2xl font-semibold leading-tight tracking-[-0.02em]">
                    <span className="w-6 shrink-0 font-serif font-normal italic text-[#004ca9]">{i + 1}</span>
                    {judul}
                  </h3>
                  <div className={`${isi} space-y-3 pl-10 lg:pl-0`}>{teks.map((t) => <p key={t}>{t}</p>)}</div>
                </li>
              ))}
            </ol>
            <p className={`${tegas} mt-10 max-w-[36ch]`}>
              Semua dirancang agar kamu bisa lebih fokus menjalankan dan mengembangkan bisnis.
            </p>
          </div>
        </section>

        <section className={bagian}>
          <DuaKolom kiri={<h2 className={h2}>Bisnis bisa dijalankan <Miring>online maupun offline!</Miring></h2>}>
            <p className={tegas}>Tidak harus menunggu pulang ke Indonesia untuk memulai.</p>
            <p className={isi}>Salah satu keunggulan ekosistem bisnis ini adalah fleksibilitas dalam menjalankannya.</p>
          </DuaKolom>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {jalur.map((j) => (
              <div key={j.judul} className="rounded bg-white p-6 sm:p-9">
                <h3 className="text-3xl font-semibold tracking-[-0.025em]">{j.judul} <Miring>business</Miring></h3>
                <p className="mb-6 mt-3 text-lg text-[#3a475c]">{pengantarJalur[j.judul]}</p>
                <Centang butir={j.isi.map((t) => `${t}.`)} />
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-16">
            <p className={tegas}>Keduanya bisa saling mendukung.</p>
            <div className="space-y-5">
              <p className={isi}>
                Selama masih bekerja di Korea, kamu bisa mulai belajar, mengenal produk, membangun
                jaringan, dan mempersiapkan bisnis.
              </p>
              <p className={isi}>
                Ketika pulang ke Indonesia, kamu sudah memiliki bekal dan pondasi untuk melanjutkan
                pengembangannya.
              </p>
            </div>
          </div>
        </section>

        <section id="tahapan" className="scroll-mt-16 bg-white">
          <div className={bagian}>
            <h2 className={`${h2} max-w-[24ch]`}>Bangun bisnisnya sebelum pulang. <Miring>Lanjutkan setelah tiba di Indonesia.</Miring></h2>
            <ol className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-6">
              {tahapan.map((t, i) => (
                <li key={t.judul}>
                  <div className={`rounded px-8 pt-8 ${t.tahap === "buka" ? "bg-[#004ca9]" : "bg-[#e9f1fc]"}`}>
                    <Toko tahap={t.tahap} nama="Buka Hari Ini" className="mx-auto block h-auto w-full max-w-[300px]" />
                  </div>
                  <p className="mt-6 font-medium text-[#004ca9]">Tahap {i + 1}</p>
                  <h3 className="mt-1 text-2xl font-semibold leading-tight tracking-[-0.02em]">{t.judul}</h3>
                  <Centang butir={t.isi} className="mt-5" />
                </li>
              ))}
            </ol>
            <p className="mt-14 max-w-[30ch] text-balance text-[1.7rem] font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
              Tujuannya sederhana: ketika kamu pulang ke Indonesia, <span className="stabilo">kamu tidak kembali ke titik nol.</span>
            </p>
          </div>
        </section>

        <section className={bagian}>
          <DuaKolom
            kiri={
              <>
                <h2 className={h2}>Berapa penghasilan yang ingin kamu miliki <Miring>setelah pulang?</Miring></h2>
                <p className={`${isi} mt-6`}>
                  Selama bekerja di Korea, mungkin kamu sudah terbiasa mendapatkan penghasilan belasan
                  hingga puluhan juta rupiah setiap bulan.
                </p>
                <p className={`${tegas} mt-6`}>Mengapa setelah pulang harus puas dengan penghasilan yang jauh lebih kecil?</p>
              </>
            }
          >
            <div className="rounded bg-white p-6 sm:p-9">
              <p className="mb-6 text-xl font-semibold leading-snug">Bagaimana jika kamu mulai membangun bisnis dengan target:</p>
              <Centang butir={target} />
            </div>
            <p className={isi}>
              Tentu hasil bisnis bergantung pada usaha, strategi, konsistensi, dan kondisi pasar. Tidak
              ada jaminan bahwa setiap orang akan mencapai nominal penghasilan yang sama.
            </p>
            <p className={isi}>
              Tetapi kamu bisa mempersiapkan diri dengan sistem, mentor, produk, dan lingkungan bisnis
              yang mendukung perjalananmu.
            </p>
          </DuaKolom>
          <p className="mt-14 max-w-[34ch] text-balance text-[1.7rem] font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
            Jangan hanya menghitung berapa uang yang bisa kamu kumpulkan selama di Korea. Mulailah
            menghitung <span className="stabilo">berapa penghasilan yang bisa kamu bangun setelah pulang.</span>
          </p>
        </section>

        {TESTIMONI.length > 0 && (
          <section id="testimoni" className="bg-white">
            <div className={bagian}>
              <h2 className={`${h2} mb-10`}>Kata mereka <Miring>yang sudah ikut</Miring></h2>
              <Geser label="Testimoni peserta">
                {TESTIMONI.map((t) => (
                  <li key={t.nama} className="w-[300px] shrink-0 snap-start rounded bg-[#f4f2ee] p-6">
                    <p className="text-lg leading-relaxed">{t.isi}</p>
                    <p className="mt-5 font-semibold">{t.nama}</p>
                    <p className="text-[#3a475c]">{t.usaha}</p>
                  </li>
                ))}
              </Geser>
            </div>
          </section>
        )}

        <section className="border-t border-[#00275a]/15">
          <div className={bagian}>
            <DuaKolom
              kiri={
                <>
                  <h2 className={h2}>Siapa yang sebaiknya <Miring>bergabung?</Miring></h2>
                  <p className={`${tegas} mt-8`}>Tidak harus sudah menjadi pengusaha. Tidak harus sudah berpengalaman.</p>
                  <p className={`${isi} mt-4`}>
                    Yang terpenting adalah memiliki kemauan belajar, komitmen, dan keseriusan untuk
                    membangun masa depan.
                  </p>
                </>
              }
            >
              <p className="text-lg font-semibold">Pulang Jadi Sajang cocok bagi:</p>
              <Centang butir={cocok} />
            </DuaKolom>
          </div>
        </section>

        <section className="bg-white">
          <div className={bagian}>
            <DuaKolom
              kiri={
                <>
                  <h2 className={h2}>Jangan tunggu sampai pulang <Miring>baru mulai berpikir bisnis!</Miring></h2>
                  <p className={`${isi} mt-6`}>Kesalahan yang sering terjadi adalah baru memikirkan bisnis setelah tiba di Indonesia.</p>
                  <p className={`${isi} mt-4`}>
                    Ketika sudah pulang, tabungan mulai digunakan untuk kebutuhan hidup. Waktu berjalan,
                    sementara bisnis belum juga dimulai.
                  </p>
                  <p className={`${tegas} mt-6`}>Mengapa tidak mempersiapkannya dari sekarang?</p>
                </>
              }
            >
              <div className="rounded bg-[#e9f1fc] p-6 sm:p-9">
                <p className="mb-7 text-xl font-medium leading-normal">
                  Bayangkan ketika teman-temanmu baru mulai mencari ide bisnis setelah pulang, kamu justru
                  sudah memiliki pengetahuan, mentor, jaringan, produk, dan pondasi bisnis yang telah
                  dipersiapkan.
                </p>
                <Centang
                  butir={[
                    "Kamu sudah mengenal sistemnya.",
                    "Kamu sudah memiliki komunitasnya.",
                    "Kamu sudah tahu harus melakukan apa.",
                    <b key="sendirian">Dan yang paling penting, kamu tidak sendirian dalam menjalankannya.</b>,
                  ]}
                />
              </div>
            </DuaKolom>
          </div>
        </section>

        <section className="bg-[#004ca9] text-white">
          <div className={bagian}>
            <p className="text-lg font-semibold text-[#ffd633]">Pulang Jadi Sajang</p>
            <h2 className={`${h2} mt-4 max-w-[24ch]`}>
              Saatnya mengubah perjuangan di Korea <Miring>menjadi kesuksesan bisnis di Indonesia!</Miring>
            </h2>
            <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-16">
              <div className="space-y-5 text-lg leading-[1.65] text-white/90">
                <p>
                  Kamu sudah berjuang jauh dari keluarga untuk membangun kehidupan yang lebih baik. Sudah
                  saatnya mempersiapkan langkah berikutnya.
                </p>
                <p>Jangan hanya pulang membawa hasil kerja bertahun-tahun.</p>
              </div>
              <p className="text-2xl font-semibold leading-snug sm:text-3xl">
                Pulanglah dengan bisnis. Pulanglah dengan sumber penghasilan. Pulanglah sebagai{" "}
                <span className="stabilo">sajang!</span>
              </p>
            </div>
            <div className="mt-14 grid gap-6 border-t border-white/30 pt-10 lg:grid-cols-2 lg:gap-16">
              <h3 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.025em]">Mulai persiapkan bisnismu sekarang!</h3>
              <div>
                <p className="text-lg leading-[1.65] text-white/90">
                  Pelajari bagaimana mentor, komunitas, produk, brand, perusahaan, business tools, dan
                  support system JadiSajang.com dapat membantumu mempersiapkan bisnis di Indonesia.
                </p>
                <div className="mt-7"><Tombol panjang href="#biaya">Lihat peluang &amp; cara bergabung sekarang</Tombol></div>
                <p className="mt-6 font-semibold leading-relaxed">
                  Jangan tunggu kontrak kerja selesai. Masa depanmu mulai dipersiapkan hari ini.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="biaya" className="scroll-mt-16">
          <div className={bagian}>
            <h2 className={h2}>Cara <Miring>bergabung</Miring></h2>
            <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
              <div className="rounded bg-[#00275a] p-6 text-white sm:p-9">
                {harga && (
                  <>
                    <p className="text-lg font-medium">Biaya aktivasi</p>
                    <p className="mt-1 text-5xl font-semibold tracking-[-0.035em] text-[#ffd633]">{harga}</p>
                    <p className="mt-3 leading-relaxed text-white/85">Saat transfer, nominalnya ditambah kode unik maksimal Rp99.</p>
                  </>
                )}
                <ul className="mb-8 mt-7 space-y-3 border-t border-white/25 pt-7 text-lg">
                  {struk.map((t) => (
                    <li key={t} className="flex gap-3">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-[#ffd633]" strokeWidth={3} aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
                <Tombol>Daftar sekarang</Tombol>
              </div>
              <ol className="grid gap-px overflow-hidden rounded bg-[#00275a]/15 sm:grid-cols-2">
                {caraGabung.map(([judul, ket], i) => (
                  <li key={judul} className="bg-white p-6 sm:p-8">
                    <span className="font-serif text-4xl italic text-[#004ca9]">{i + 1}</span>
                    <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em]">{judul}</h3>
                    <p className={`${isi} mt-2`}>{ket}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-16 bg-white">
          <div className={bagian}>
            <DuaKolom kiri={<h2 className={h2}>Masih ragu? <Miring>Baca ini dulu.</Miring></h2>}>
              <div className="divide-y divide-[#00275a]/20 border-y border-[#00275a]/20">
                {FAQ_ITEMS.map((f) => (
                  <details key={f.question} className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                      {f.question}
                      <Plus className="h-6 w-6 shrink-0 text-[#004ca9] transition-transform group-open:rotate-45" aria-hidden />
                    </summary>
                    <p className={`${isi} pb-6`}>{f.answer}</p>
                  </details>
                ))}
              </div>
            </DuaKolom>
          </div>
        </section>
      </main>

      <footer id="penutup" className="bg-[#00275a] text-white">
        <div className={`${wadah} py-16 lg:py-20`}>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[clamp(2.6rem,11vw,5rem)] font-semibold leading-none tracking-[-0.045em]">JadiSajang.com</p>
              <p className="mt-5 max-w-[42ch] text-lg leading-[1.65] text-white/90">
                Bukan sekadar belajar bisnis. Dibimbing sampai bisa menjalankan dan mengembangkan bisnis.
              </p>
            </div>
            <Tombol>Daftar sekarang</Tombol>
          </div>
          <p className="mt-14 border-t border-white/25 pt-6 text-white/85">
            © {new Date().getFullYear()} {SITE_NAME}. Hasil bisnis tiap orang berbeda dan tidak dijamin.
          </p>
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
