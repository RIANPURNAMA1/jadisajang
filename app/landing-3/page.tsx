import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BriefcaseBusiness,
  Check,
  Compass,
  GraduationCap,
  MessageCircle,
  Plane,
  Plus,
  Sprout,
  Store,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { switzer } from "@/app/fonts/switzer";
import BilahDaftar from "@/components/beranda/BilahDaftar";
import BolaDunia from "@/components/beranda/BolaDunia";
import FotoLatar from "@/components/beranda/FotoLatar";
import GerakMasuk from "@/components/beranda/GerakMasuk";
import Geser from "@/components/beranda/Geser";
import NavFoto from "@/components/beranda/NavFoto";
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

/** Versi ketiga landing: gelap dengan foto besar. Yang utama: app/landing/page.tsx. */
export const metadata: Metadata = {
  title: { absolute: "Pulang Jadi Sajang (landing 3)" },
  alternates: { canonical: "/landing" },
  // Isinya sama dengan /landing, jangan sampai dobel di Google.
  robots: { index: false, follow: false },
};

/* ───────────── Tampilan ───────────── */

const wadah = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";
const bagian = `${wadah} py-20 lg:py-28`;
const h2 = "text-balance text-[2.15rem] font-normal leading-[1.12] tracking-[-0.035em] sm:text-5xl lg:text-[3.6rem] lg:leading-[1.08]";
const besar = "text-balance text-[1.7rem] font-normal leading-[1.2] tracking-[-0.03em] sm:text-4xl";
const tegas = "text-balance text-xl font-semibold leading-snug tracking-[-0.01em] sm:text-2xl";
const gelap = "text-lg leading-[1.65] text-[#b4c3da]";
const terang = "text-lg leading-[1.65] text-[#3a475c]";
const kartu = "rounded-2xl border border-white/10 bg-gradient-to-br from-[#0d2550] to-[#071630]";

/** panjang: di HP tombol selebar layar dan hurufnya menyesuaikan, supaya kalimatnya tetap satu baris. */
function Tombol({ href = "/daftar", panjang = false, children }: { href?: string; panjang?: boolean; children: ReactNode }) {
  return (
    <a href={href} className={`tombol-daftar !rounded-full !whitespace-nowrap text-center ${panjang ? "max-sm:w-full max-sm:!px-4 max-sm:!text-[clamp(12px,3.9vw,16px)] sm:!px-8" : "!px-8"}`}>
      {children}
    </a>
  );
}

function Centang({ butir, warna = "text-[#7fb5ff]", className = "" }: { butir: ReactNode[]; warna?: string; className?: string }) {
  return (
    <ul className={`space-y-3.5 text-lg leading-7 ${className}`}>
      {butir.map((t, i) => (
        <li key={i} className="flex gap-3">
          <Check className={`mt-1 h-5 w-5 shrink-0 ${warna}`} strokeWidth={3} aria-hidden />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

// Urutannya mengikuti pertanyaan dan isiKepala di lib/naskah-beranda.ts.
const ikonPertanyaan: LucideIcon[] = [BriefcaseBusiness, Store, Wallet];
const ikonKepala: LucideIcon[] = [Sprout, Compass, Wallet, GraduationCap, Users, Plane, BriefcaseBusiness];

/** Kartu gelap: ikon di atas, kalimat tepat di bawahnya. */
function KartuIkon({ ikon: Ikon = Check, className = "", children }: { ikon?: LucideIcon; className?: string; children: ReactNode }) {
  return (
    <li className={`${kartu} p-6 text-xl font-medium leading-snug sm:p-7 ${className}`}>
      <span className="mb-6 grid h-14 w-14 place-items-center rounded-xl bg-[#0f5fd0]">
        <Ikon className="h-7 w-7" strokeWidth={1.75} aria-hidden />
      </span>
      {children}
    </li>
  );
}

const usaha = usahaPerBidang.flatMap(([bidang, daftar]) => daftar.map(([nama, ket]) => ({ bidang, nama, ket })));

export default async function LandingTiga() {
  const harga = await getHarga().then(formatRupiah).catch(() => null);

  return (
    <div className={`${switzer.className} tema-biru bg-[#030b1a] text-white`}>
      <NavFoto>
        <nav aria-label="Navigasi utama" className={`${wadah} flex h-[72px] items-center justify-between gap-4`}>
          <Link href="/landing-3" className="shrink-0 rounded">
            <Image src="/logo-gelap.png" alt={SITE_NAME} width={400} height={108} priority className="h-8 w-auto sm:h-9" />
          </Link>
          <div className="hidden gap-7 font-medium lg:flex">
            {[["Program", "#program"], ["Mentor", "#mentor"], ["Tahapan", "#tahapan"], ["Biaya", "#biaya"], ["Tanya jawab", "#faq"]].map(([t, h]) => (
              <a key={h} href={h} className="rounded underline-offset-4 hover:underline">{t}</a>
            ))}
          </div>
          <div className="flex items-center gap-5">
            <a href="/login" className="rounded font-medium underline-offset-4 hover:underline">Masuk</a>
            <a href="/daftar" className="hidden rounded-full bg-white px-5 py-2.5 font-semibold text-[#030b1a] transition-colors hover:bg-[#dbe8fa] sm:block">Daftar sekarang</a>
          </div>
        </nav>
      </NavFoto>

      <main>
        <GerakMasuk />
        <div id="hero" className="relative flex min-h-[100svh] items-end overflow-hidden">
          {/* Di HP fotonya hanya mengisi bagian atas: kalau dipaksa setinggi layar, ia diperbesar berlebihan dan pecah. */}
          <div aria-hidden className="absolute inset-x-0 top-0 h-[56svh] md:h-full">
            <FotoLatar nama="aula" utama sizes="max(100vw, 178vh)" className="foto-masuk object-cover md:object-[35%_50%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030b1a] via-[#030b1a]/55 to-[#030b1a]/25 md:via-[#030b1a]/75 md:to-[#030b1a]/30" />
          </div>
          <div className={`${wadah} relative pb-14 pt-28 lg:pb-20`}>
            <p className="masuk w-fit rounded-full border border-white px-5 py-2 text-base font-semibold sm:text-lg">Pulang Jadi Sajang</p>
            <h1 className="masuk mt-6 [animation-delay:.1s] max-w-[19ch] text-balance text-[2.6rem] font-normal leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-[4.6rem]">
              Jangan pulang hanya membawa tabungan. Pulanglah dengan bisnis dan sumber penghasilan!
            </h1>
            <p className="masuk mt-6 max-w-[52ch] text-lg leading-relaxed text-white/90 [animation-delay:.25s] sm:text-xl">
              <b>Siapkan dari sekarang, selagi masih di Korea.</b> Dari pekerja di Korea menjadi pengusaha
              sukses di Indonesia.
            </p>
            <div className="masuk mt-8 [animation-delay:.4s]"><Tombol>Daftar sekarang</Tombol></div>
          </div>
        </div>

        <section className={bagian}>
          <p className={`${besar} max-w-[34ch]`}>
            Sudah bertahun-tahun bekerja di Korea.{" "}
            <span className="text-[#8fa3c2]">Mengumpulkan uang, menabung, berjuang, dan berkorban jauh dari keluarga.</span>
          </p>
          <p className={`${gelap} mt-10`}>Tapi pernahkah terpikir?</p>
          <h2 className={`${h2} mt-4 max-w-[26ch]`}>
            Ketika kontrak kerja selesai dan waktunya pulang ke Indonesia, dari mana penghasilanmu
            selanjutnya?
          </h2>
          <ul className="mt-12 grid gap-4 lg:grid-cols-3">
            {pertanyaan.map((t, i) => <KartuIkon key={t} ikon={ikonPertanyaan[i]}>{t}</KartuIkon>)}
          </ul>
          <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-16">
            <p className={gelap}>
              Jangan sampai semua perjuanganmu di Korea tidak memiliki kelanjutan yang lebih baik.{" "}
              <b className="text-white">Sekarang waktunya mempersiapkan masa depan!</b>
            </p>
            <p className={gelap}>
              <b className="text-white">Pulang Jadi Sajang</b> hadir untuk membantu WNI di Korea mempersiapkan
              bisnis di Indonesia, bahkan sebelum mereka kembali ke tanah air.
            </p>
          </div>
          <p className={`${besar} mt-16 max-w-[32ch]`}>
            Bukan sekadar pulang kampung. Tetapi pulang dengan{" "}
            <span className="text-[#7fb5ff]">bisnis, sumber penghasilan, dan masa depan yang lebih baik.</span>
          </p>
        </section>

        <section className="lengkung bg-white text-[#00275a]">
          <div className={bagian}>
            <h2 className={h2}>Bayangkan jika saat pulang nanti...</h2>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {bayangkan.map((t) => (
                <li key={t} className="flex flex-col justify-between gap-8 rounded-2xl bg-[#e9f1fc] p-6 text-xl font-medium leading-snug lg:min-h-[220px] lg:p-8">
                  <Check className="h-7 w-7 text-[#004ca9]" strokeWidth={2.5} aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-16">
              <p className={terang}>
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

        <section className="lengkung bg-[#030b1a]">
         <div className={bagian}>
          <h2 className={`${h2} max-w-[22ch]`}>Masalahnya, membangun bisnis sendiri tidak mudah...</h2>
          <p className={`${gelap} mb-8 mt-6`}>Mungkin kamu pernah berpikir:</p>
          <Geser label="Yang mungkin kamu pikirkan" gelap>
            {isiKepala.map((t, i) => (
              <KartuIkon key={t} ikon={ikonKepala[i]} className="w-[275px] shrink-0 snap-start sm:w-[310px]">{t}</KartuIkon>
            ))}
          </Geser>
          <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-5">
              <p className={gelap}>
                <b className="text-white">Semua itu adalah kekhawatiran yang wajar.</b> Karena membangun
                bisnis bukan hanya tentang memiliki modal dan produk.
              </p>
              <p className={gelap}>
                Kamu membutuhkan mentor, sistem, produk yang tepat, brand, jaringan, perusahaan yang
                legal, dan support system yang bisa membantu menjalankan bisnis.
              </p>
            </div>
            <p className={besar}>
              Kabar baiknya, kamu tidak harus membangun semuanya dari nol.{" "}
              <span className="text-[#7fb5ff]">Dan kamu tidak harus berjuang sendirian.</span>
            </p>
          </div>
         </div>
        </section>

        <section id="program" className="scroll-mt-16">
          <div className="relative -mt-10 flex min-h-[74svh] md:min-h-[88svh] items-end overflow-hidden lg:-mt-20">
            <div aria-hidden className="absolute inset-x-0 top-0 h-[52svh] md:h-full">
              <FotoLatar nama="kelas" sizes="max(100vw, 157vh)" className="object-cover md:object-[45%_40%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030b1a] via-[#030b1a]/40 to-transparent" />
              {/* Sisi atas foto muncul perlahan dari latar bagian sebelumnya */}
              <div className="absolute inset-x-0 top-0 h-[45%] bg-[linear-gradient(180deg,#030b1a_0%,rgba(3,11,26,.88)_18%,rgba(3,11,26,.55)_45%,rgba(3,11,26,.2)_75%,transparent_100%)]" />
            </div>
            <div className={`${wadah} relative pb-8 pt-40`}>
              <p className="text-lg font-semibold">Kenapa Pulang Jadi Sajang berbeda?</p>
              <h2 className={`${h2} mt-4 max-w-[24ch]`}>Bukan sekadar kelas bisnis. Ini adalah ekosistem pendampingan bisnis!</h2>
            </div>
          </div>
          <div className={`${wadah} pb-20 pt-6 lg:pb-28`}>
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
              <p className={gelap}>
                Banyak program edukasi bisnis memberikan materi, video pembelajaran, dan kelas
                pelatihan. Setelah kelas selesai, peserta seringkali harus berjuang sendiri untuk
                menerapkan apa yang sudah dipelajari.
              </p>
              <p className={gelap}>
                <b className="text-white">JadiSajang.com menawarkan pendekatan yang berbeda.</b> Kamu tidak
                hanya mendapatkan ilmu, tetapi juga didampingi dalam proses membangun dan menjalankan
                bisnis.
              </p>
            </div>
            <p className={`${besar} mt-16 max-w-[32ch]`}>
              Mentor bukan hanya hadir untuk mengajar.{" "}
              <span className="text-[#7fb5ff]">Mentor hadir untuk menemani perjalanan bisnismu.</span>
            </p>
            <p className={`${gelap} mt-5 max-w-[60ch]`}>
              Mulai dari aktivitas harian, evaluasi mingguan, pengembangan bulanan, hingga perencanaan
              dan pertumbuhan tahunan.
            </p>
            <p className="mt-10 text-lg font-semibold">Melalui:</p>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {pendampingan.map(([nama, ket]) => (
                <div key={nama} className={`${kartu} p-6 lg:min-h-[240px]`}>
                  <dt className="text-2xl font-medium tracking-[-0.025em]">{nama}</dt>
                  <dd className="mt-3 leading-relaxed text-[#b4c3da]">{ket}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-16">
              <p className={tegas}>Bukan hanya diajari bagaimana caranya, tetapi ditemani dalam proses melakukannya.</p>
              <p className={gelap}>
                Kamu tidak membeli sekadar materi pembelajaran. Kamu mendapatkan ekosistem untuk
                bertumbuh menjadi pengusaha.
              </p>
            </div>
          </div>
        </section>

        <section id="mentor" className="scroll-mt-16">
          <div className="lengkung bg-white text-[#00275a]">
            <div className={bagian}>
              <h2 className={`${h2} max-w-[24ch]`}>Dibina langsung oleh Kang Gilar dan belasan mentor bisnis!</h2>
              <p className={`${tegas} mt-6`}>Belajar dari praktisi. Dibimbing oleh mentor. Bertumbuh bersama komunitas.</p>
              <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <figure className="relative mx-auto w-full max-w-[460px] lg:order-2">
                  <Image src="/mentor/gilar.webp" alt="Kang Gilar Budi Raharja" width={780} height={1140} sizes="460px" className="block h-auto w-full" />
                  {/* Bagian bawah foto memudar ke latar putih */}
                  <div aria-hidden className="absolute inset-x-0 -bottom-px h-[21%] bg-gradient-to-t from-white from-5% via-white/55 via-50% to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-3 mx-auto flex w-fit items-center gap-4 rounded-2xl bg-[#00275a] py-4 pl-5 pr-7 text-white shadow-[0_20px_44px_-18px_rgba(0,39,90,.65)] sm:bottom-6">
                    <span aria-hidden className="h-11 w-1 shrink-0 rounded-full bg-[#7fb5ff]" />
                    <span className="leading-snug">
                      <b className="block text-lg font-semibold sm:text-xl">Kang Gilar Budi Raharja</b>
                      <span className="text-white/85">Business Mentor &amp; Founder</span>
                    </span>
                  </figcaption>
                </figure>
                <div>
                  <p className={terang}>Kamu akan mendapatkan pembinaan dari:</p>
                  <h3 className="mt-4 text-4xl font-normal leading-tight tracking-[-0.035em] sm:text-5xl">Kang Gilar Budi Raharja</h3>
                  <p className="mt-3 text-lg font-medium text-[#004ca9]">Business Mentor, Founder &amp; Entrepreneur Indonesia-Korea</p>
                  <p className={`${terang} mt-6`}>
                    Bukan hanya mengajarkan teori bisnis, Kang Gilar memiliki pengalaman langsung membangun
                    dan mengembangkan berbagai usaha dan proyek bisnis di Indonesia maupun Korea Selatan.
                  </p>
                </div>
              </div>
              <p className={`${terang} mb-6 mt-14`}>Di antaranya melalui portofolio dan ekosistem usaha seperti:</p>
              {/* HP: daftar berbaris. Layar lebar: lima kolom sejajar, semua terlihat tanpa digeser. */}
              <ul className="overflow-hidden rounded-3xl border border-[#00275a]/12 lg:grid lg:grid-cols-5">
                {usaha.map((u) => (
                  <li
                    key={u.nama}
                    className="flex items-center gap-5 border-[#00275a]/12 p-4 transition-colors hover:bg-[#f5f8fd] sm:p-5 lg:flex-col lg:items-stretch lg:gap-0 lg:p-6 [&+&]:border-t lg:[&+&]:border-l lg:[&+&]:border-t-0"
                  >
                    <div className="grid h-24 w-28 shrink-0 place-items-center sm:w-36 lg:order-2 lg:my-8 lg:h-28 lg:w-full">
                      {logoUsaha[u.nama] ? (
                        <Image {...logoUsaha[u.nama]} alt="" className="max-h-20 w-auto max-w-full object-contain lg:max-h-24" />
                      ) : (
                        <span aria-hidden className="text-2xl font-semibold tracking-[-0.03em] text-[#004ca9]">{u.nama}</span>
                      )}
                    </div>
                    <div className="min-w-0 lg:contents">
                      <p className="text-[15px] font-medium text-[#004ca9] lg:order-1">{u.bidang}</p>
                      <h4 className="mt-0.5 text-xl font-semibold tracking-[-0.01em] lg:order-3 lg:mt-0">{u.nama}</h4>
                      <p className="mt-1 leading-normal text-[#3a475c] lg:order-4 lg:mt-2">{u.ket}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className={`${terang} mt-8`}>Serta berbagai pengembangan bisnis, komunitas, dan platform digital lainnya.</p>
            </div>
          </div>

          <div className="lengkung overflow-hidden bg-[#030b1a]">
            <BolaDunia className="bottom-[-10vw] left-[-9vw] w-[118vw] sm:bottom-[-12vw] sm:left-[6vw] sm:w-[88vw] lg:bottom-auto lg:left-auto lg:right-[max(-7vw,calc(50vw-800px))] lg:top-[110px] lg:w-[min(56vw,820px)]" />
            <div className={`${wadah} relative pb-[120vw] pt-20 sm:pb-[84vw] lg:py-28`}>
             <div className="lg:w-1/2 lg:max-w-[560px]">
              <h3 className={h2}>Track record pembinaan bisnis</h3>
              <p className={`${gelap} mt-6`}>
                Telah membina ratusan calon pengusaha dan pelaku bisnis yang berhasil membangun serta
                mengembangkan sumber penghasilan.
              </p>
              <p className={`${gelap} mt-4`}>
                Dari mereka yang memulai tanpa pengalaman bisnis, hingga yang berhasil mengembangkan
                bisnis dengan pencapaian penghasilan:
              </p>
              <ul className="mt-6 border-t border-white/20 text-2xl font-normal tracking-[-0.025em] sm:text-3xl">
                {["Jutaan rupiah per bulan.", "Puluhan juta rupiah per bulan.", "Bahkan di atas Rp100 juta per bulan."].map((t) => (
                  <li key={t} className="border-b border-white/20 py-4">{t}</li>
                ))}
              </ul>
              <p className={`${gelap} mt-6`}>Baik di Indonesia maupun Korea Selatan.</p>
              <p className="mt-4 leading-relaxed text-[#b4c3da]">
                Pencapaian tersebut merupakan hasil perjalanan masing-masing binaan, bukan janji atau
                jaminan penghasilan bagi setiap peserta.
              </p>
             </div>
            </div>
          </div>

          <div className={`${wadah} grid gap-8 pb-20 pt-6 lg:grid-cols-2 lg:gap-16 lg:pb-28 lg:pt-10`}>
            <h3 className={h2}>Didukung belasan mentor lainnya!</h3>
            <div>
              <div className="space-y-4">
                <p className={gelap}>
                  Perjalanan bisnismu tidak hanya didampingi oleh satu orang. Ada belasan mentor lainnya
                  yang turut mendukung proses pembelajaran, pengembangan, dan pertumbuhan bisnismu.
                </p>
                <p className={gelap}>
                  <b className="text-white">Pendampingan tidak berhenti setelah kelas selesai.</b> Mentor akan
                  terus mendampingi sepanjang kamu membutuhkan dukungan dalam perjalanan bisnismu.
                </p>
                <p className={gelap}>
                  Kamu memiliki tempat untuk bertanya, berdiskusi, mengevaluasi, mencari solusi, dan
                  mengembangkan strategi.
                </p>
              </div>
              <div className="mt-8"><Tombol panjang>Saya mau dibimbing Kang Gilar!</Tombol></div>
            </div>
          </div>
        </section>

        <section id="kekuatan" className="lengkung scroll-mt-16 bg-white text-[#00275a]">
          <div className={bagian}>
            <h2 className={`${h2} max-w-[24ch]`}>7 kekuatan bisnis yang tidak perlu kamu bangun sendirian</h2>
            <p className={`${terang} mt-6 max-w-[62ch]`}>
              Kami mempersiapkan ekosistem bisnis agar kamu bisa lebih fokus pada aktivitas pemasaran,
              penjualan, pengembangan jaringan, dan pertumbuhan bisnis.
            </p>
            <ol className="mt-12 grid gap-4 lg:grid-cols-3">
              {kekuatanLengkap.map(([judul, teks], i) => (
                <li key={judul} className={`rounded-2xl p-6 lg:p-8 ${i === 6 ? "lg:col-span-3" : ""} ${i === 6 ? "bg-[#00275a] text-white" : "bg-[#e9f1fc]"}`}>
                  <p className={`font-medium ${i === 6 ? "text-[#7fb5ff]" : "text-[#004ca9]"}`}>Kekuatan {i + 1}</p>
                  <h3 className="mt-3 text-balance text-2xl font-medium leading-tight tracking-[-0.025em]">{judul}</h3>
                  <div className={`mt-4 space-y-3 leading-relaxed ${i === 6 ? "max-w-[70ch] text-white/85" : "text-[#3a475c]"}`}>
                    {teks.map((t) => <p key={t}>{t}</p>)}
                  </div>
                </li>
              ))}
            </ol>
            <p className={`${tegas} mt-12 max-w-[36ch]`}>
              Semua dirancang agar kamu bisa lebih fokus menjalankan dan mengembangkan bisnis.
            </p>
          </div>
        </section>

        <section className="lengkung bg-[#030b1a]">
         <div className={bagian}>
          <h2 className={`${h2} max-w-[20ch]`}>Bisnis bisa dijalankan online maupun offline!</h2>
          <p className={`${tegas} mt-6`}>Tidak harus menunggu pulang ke Indonesia untuk memulai.</p>
          <p className={`${gelap} mt-3`}>Salah satu keunggulan ekosistem bisnis ini adalah fleksibilitas dalam menjalankannya.</p>
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {jalur.map((j) => (
              <div key={j.judul} className={`${kartu} p-6 sm:p-10`}>
                <h3 className="text-3xl font-normal tracking-[-0.035em] sm:text-4xl">{j.judul} business</h3>
                <p className={`${gelap} mb-6 mt-3`}>{pengantarJalur[j.judul]}</p>
                <Centang butir={j.isi.map((t) => `${t}.`)} />
              </div>
            ))}
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-16">
            <p className={besar}>Keduanya bisa saling mendukung.</p>
            <div className="space-y-5">
              <p className={gelap}>
                Selama masih bekerja di Korea, kamu bisa mulai belajar, mengenal produk, membangun
                jaringan, dan mempersiapkan bisnis.
              </p>
              <p className={gelap}>
                Ketika pulang ke Indonesia, kamu sudah memiliki bekal dan pondasi untuk melanjutkan
                pengembangannya.
              </p>
            </div>
          </div>
         </div>
        </section>

        <section id="tahapan" className="scroll-mt-16 border-t border-white/10">
          <div className={bagian}>
            <h2 className={`${h2} max-w-[24ch]`}>Bangun bisnisnya sebelum pulang. Lanjutkan setelah tiba di Indonesia.</h2>
            <ol className="mt-12 grid gap-4 lg:grid-cols-3">
              {tahapan.map((t, i) => (
                <li key={t.judul} className={`${kartu} overflow-hidden`}>
                  <div className={`px-8 pt-8 ${t.tahap === "buka" ? "bg-[#004ca9]" : t.tahap === "rangka" ? "bg-[#c9dcf7]" : "panel-biru bg-[#0b3a7a]"}`}>
                    <Toko tahap={t.tahap} nama="Buka Hari Ini" className="mx-auto block h-auto w-full max-w-[280px]" />
                  </div>
                  <div className="p-6 lg:p-8">
                    <p className="font-medium text-[#7fb5ff]">Tahap {i + 1}</p>
                    <h3 className="mt-1 text-2xl font-medium leading-tight tracking-[-0.025em]">{t.judul}</h3>
                    <Centang butir={t.isi} className="mt-5" />
                  </div>
                </li>
              ))}
            </ol>
            <p className={`${besar} mt-16 max-w-[32ch]`}>
              Tujuannya sederhana: ketika kamu pulang ke Indonesia,{" "}
              <span className="text-[#7fb5ff]">kamu tidak kembali ke titik nol.</span>
            </p>
          </div>
        </section>

        <section className="lengkung bg-white text-[#00275a]">
          <div className={bagian}>
            <h2 className={`${h2} max-w-[24ch]`}>Berapa penghasilan yang ingin kamu miliki setelah pulang?</h2>
            <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className={terang}>
                  Selama bekerja di Korea, mungkin kamu sudah terbiasa mendapatkan penghasilan belasan
                  hingga puluhan juta rupiah setiap bulan.
                </p>
                <p className={`${tegas} mt-6`}>Mengapa setelah pulang harus puas dengan penghasilan yang jauh lebih kecil?</p>
              </div>
              <div className="rounded-2xl bg-[#e9f1fc] p-6 sm:p-9">
                <p className="mb-6 text-xl font-semibold leading-snug">Bagaimana jika kamu mulai membangun bisnis dengan target:</p>
                <Centang butir={target} warna="text-[#004ca9]" />
              </div>
              <p className={terang}>
                Tentu hasil bisnis bergantung pada usaha, strategi, konsistensi, dan kondisi pasar. Tidak
                ada jaminan bahwa setiap orang akan mencapai nominal penghasilan yang sama.
              </p>
              <p className={terang}>
                Tetapi kamu bisa mempersiapkan diri dengan sistem, mentor, produk, dan lingkungan bisnis
                yang mendukung perjalananmu.
              </p>
            </div>
            <p className={`${besar} mt-16 max-w-[36ch]`}>
              Jangan hanya menghitung berapa uang yang bisa kamu kumpulkan selama di Korea. Mulailah
              menghitung <span className="stabilo">berapa penghasilan yang bisa kamu bangun setelah pulang.</span>
            </p>
          </div>
        </section>

        {TESTIMONI.length > 0 && (
          <section id="testimoni" className="lengkung bg-[#030b1a]">
           <div className={bagian}>
            <h2 className={`${h2} mb-10`}>Kata mereka yang sudah ikut</h2>
            <Geser label="Testimoni peserta" gelap>
              {TESTIMONI.map((t) => (
                <li key={t.nama} className={`${kartu} w-[300px] shrink-0 snap-start p-6`}>
                  <p className="text-lg leading-relaxed">{t.isi}</p>
                  <p className="mt-5 font-semibold">{t.nama}</p>
                  <p className="text-[#b4c3da]">{t.usaha}</p>
                </li>
              ))}
            </Geser>
           </div>
          </section>
        )}

        <section className="lengkung bg-[#030b1a]">
         <div className={bagian}>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className={h2}>Siapa yang sebaiknya bergabung?</h2>
              <Image src="/kegiatan/kumpul.webp" alt="" width={1672} height={941} sizes="(max-width: 1023px) 100vw, 600px" className="mt-10 aspect-[4/3] h-auto w-full rounded-2xl object-cover" />
            </div>
            <div>
              <p className={gelap}>Pulang Jadi Sajang cocok bagi:</p>
              <ul className="mt-5 border-t border-white/20">
                {cocok.map((t) => (
                  <li key={t} className="border-b border-white/20 py-5 text-xl leading-snug tracking-[-0.015em]">{t}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-16">
            <p className={tegas}>Tidak harus sudah menjadi pengusaha. Tidak harus sudah berpengalaman.</p>
            <p className={gelap}>
              Yang terpenting adalah memiliki kemauan belajar, komitmen, dan keseriusan untuk membangun
              masa depan.
            </p>
          </div>
         </div>
        </section>

        <section className="lengkung bg-white text-[#00275a]">
          <div className={bagian}>
            <h2 className={`${h2} max-w-[22ch]`}>Jangan tunggu sampai pulang baru mulai berpikir bisnis!</h2>
            <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="space-y-5">
                <p className={terang}>Kesalahan yang sering terjadi adalah baru memikirkan bisnis setelah tiba di Indonesia.</p>
                <p className={terang}>
                  Ketika sudah pulang, tabungan mulai digunakan untuk kebutuhan hidup. Waktu berjalan,
                  sementara bisnis belum juga dimulai.
                </p>
                <p className={tegas}>Mengapa tidak mempersiapkannya dari sekarang?</p>
              </div>
              <div className="rounded-2xl bg-[#e9f1fc] p-6 sm:p-9">
                <p className="mb-7 text-xl font-medium leading-normal">
                  Bayangkan ketika teman-temanmu baru mulai mencari ide bisnis setelah pulang, kamu justru
                  sudah memiliki pengetahuan, mentor, jaringan, produk, dan pondasi bisnis yang telah
                  dipersiapkan.
                </p>
                <Centang
                  warna="text-[#004ca9]"
                  butir={[
                    "Kamu sudah mengenal sistemnya.",
                    "Kamu sudah memiliki komunitasnya.",
                    "Kamu sudah tahu harus melakukan apa.",
                    <b key="sendirian">Dan yang paling penting, kamu tidak sendirian dalam menjalankannya.</b>,
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="lengkung latar-biru bg-[#004ca9]">
          <div className={bagian}>
            <p className="text-lg font-semibold text-[#b9d6ff]">Pulang Jadi Sajang</p>
            <h2 className={`${h2} mt-4 max-w-[24ch]`}>Saatnya mengubah perjuangan di Korea menjadi kesuksesan bisnis di Indonesia!</h2>
            <div className="mt-8 grid gap-5 text-lg leading-[1.65] text-white/90 lg:grid-cols-2 lg:gap-16">
              <p>
                Kamu sudah berjuang jauh dari keluarga untuk membangun kehidupan yang lebih baik. Sudah
                saatnya mempersiapkan langkah berikutnya.
              </p>
              <p>Jangan hanya pulang membawa hasil kerja bertahun-tahun.</p>
            </div>
            <p className={`${besar} mt-14 max-w-[34ch]`}>
              Pulanglah dengan bisnis. Pulanglah dengan sumber penghasilan.{" "}
              <span className="text-[#b9d6ff]">Pulanglah sebagai sajang!</span>
            </p>
            <div className="mt-14 grid gap-6 border-t border-white/30 pt-10 lg:grid-cols-2 lg:gap-16">
              <h3 className={besar}>Mulai persiapkan bisnismu sekarang!</h3>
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

        <section id="biaya" className="lengkung scroll-mt-16 bg-[#030b1a]">
          <div className={bagian}>
            <h2 className={h2}>Cara bergabung</h2>
            <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
              <div className="rounded-2xl bg-white p-6 text-[#00275a] sm:p-9">
                {harga && (
                  <>
                    <p className="text-lg font-medium">Biaya aktivasi</p>
                    <p className="mt-1 text-5xl font-medium tracking-[-0.045em] sm:text-6xl">{harga}</p>
                    <p className="mt-3 leading-relaxed text-[#3a475c]">Saat transfer, nominalnya ditambah kode unik maksimal Rp99.</p>
                  </>
                )}
                <Centang butir={struk} warna="text-[#004ca9]" className="mb-8 mt-7 border-t border-[#00275a]/20 pt-7" />
                <Tombol>Daftar sekarang</Tombol>
              </div>
              <ol className="grid gap-4 sm:grid-cols-2">
                {caraGabung.map(([judul, ket], i) => (
                  <li key={judul} className={`${kartu} p-6 sm:p-8`}>
                    <span className="text-4xl font-normal tracking-[-0.04em] text-[#7fb5ff]">{i + 1}</span>
                    <h3 className="mt-5 text-2xl font-medium tracking-[-0.025em]">{judul}</h3>
                    <p className={`${gelap} mt-2`}>{ket}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-16 border-t border-white/10">
          <div className={`${bagian} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
            <h2 className={h2}>Masih ragu? Baca ini dulu.</h2>
            <div className="divide-y divide-white/20 border-y border-white/20">
              {FAQ_ITEMS.map((f) => (
                <details key={f.question} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-medium leading-snug [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <Plus className="h-6 w-6 shrink-0 text-[#7fb5ff] transition-transform group-open:rotate-45" aria-hidden />
                  </summary>
                  <p className={`${gelap} pb-6`}>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="penutup" className="border-t border-white/10">
        <div className={`${wadah} py-16 lg:py-20`}>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[clamp(2.6rem,11vw,5.4rem)] font-normal leading-none tracking-[-0.055em]">JadiSajang.com</p>
              <p className={`${gelap} mt-5 max-w-[42ch]`}>
                Bukan sekadar belajar bisnis. Dibimbing sampai bisa menjalankan dan mengembangkan bisnis.
              </p>
            </div>
            <Tombol>Daftar sekarang</Tombol>
          </div>
          <p className="mt-14 border-t border-white/20 pt-6 text-[#b4c3da]">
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
