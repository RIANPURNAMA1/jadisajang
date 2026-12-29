import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BriefcaseBusiness,
  Check,
  GraduationCap,
  MessageCircle,
  MessageSquare,
  Plus,
  Smartphone,
  Star,
  Store,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { switzer } from "@/app/fonts/switzer";
import BilahDaftar from "@/components/beranda/BilahDaftar";
import GerakMasuk from "@/components/beranda/GerakMasuk";
import Poster from "@/components/beranda/Poster";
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

export const metadata: Metadata = {
  title: { absolute: "Pulang Jadi Sajang (landing 4)" },
  // Isinya sama dengan /landing, jangan sampai dobel di Google.
  robots: { index: false, follow: false },
  alternates: { canonical: "/landing" },
};

// Skala huruf sama dengan /landing: judul 24/36, isi 18/27, daftar 16, isi kartu 13.
// Satu kolom ala surat penawaran. Kalimat pendek rata tengah; paragraf panjang rata kiri di dalam kotak.
const h2 = "text-balance text-center text-2xl font-bold leading-9 tracking-[-0.015em] text-[#00275a]";
const isi = "text-lg leading-[27px] text-[#3b475a]";
const tegas = "text-balance text-center text-lg font-bold leading-[27px] text-[#00275a]";
const kotak = "rounded-2xl border border-[#00275a]/10 bg-white p-5 sm:p-7";

function Bagian({ id, latar = "bg-white", children }: { id?: string; latar?: string; children: ReactNode }) {
  return <section id={id} className={`scroll-mt-4 px-5 py-12 sm:px-10 sm:py-16 ${latar}`}>{children}</section>;
}

/** panjang: di HP hurufnya menyesuaikan lebar layar, supaya kalimatnya tetap satu baris. */
function Tombol({ href = "/daftar", panjang = false, children }: { href?: string; panjang?: boolean; children: ReactNode }) {
  return (
    <a href={href} className={`tombol-daftar mt-8 w-full !whitespace-nowrap text-center ${panjang ? "max-sm:!px-3 max-sm:!text-[clamp(13px,4.2vw,18px)]" : ""}`}>
      {children}
    </a>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className={`${isi} mt-4 text-balance text-center`}>{children}</p>;
}

function Tegas({ children }: { children: ReactNode }) {
  return <p className={`${tegas} mt-9`}>{children}</p>;
}

function Daftar({ butir, garis = false, kecil = false }: { butir: ReactNode[]; garis?: boolean; kecil?: boolean }) {
  return (
    <ul className={`text-left text-[#26324a] ${kecil ? "text-[13px] leading-5" : "text-base leading-6"} ${garis ? "divide-y divide-[#00275a]/10" : kecil ? "space-y-2" : "space-y-3"}`}>
      {butir.map((t, i) => (
        <li key={i} className={`flex gap-3 ${garis ? "py-3 first:pt-0 last:pb-0" : ""}`}>
          <span aria-hidden className={`grid shrink-0 place-items-center rounded-full bg-[#004ca9] text-white ${kecil ? "h-5 w-5" : "mt-0.5 h-5 w-5"}`}>
            <Check className="h-3 w-3" strokeWidth={3.5} />
          </span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

const ikonPertanyaan: LucideIcon[] = [BriefcaseBusiness, Store, Wallet];
// Warna dan ikon mengikuti empat label di poster.
const ikonDampingan: [LucideIcon, string][] = [
  [Users, "bg-[#e8622c]"],
  [GraduationCap, "bg-[#12834a]"],
  [MessageSquare, "bg-[#d62f4b]"],
  [Star, "bg-[#6b3fd4]"],
];
const usaha = usahaPerBidang.flatMap(([bidang, daftar]) => daftar.map(([nama, ket]) => ({ bidang, nama, ket })));

export default async function Home() {
  const harga = await getHarga().then(formatRupiah).catch(() => null);

  return (
    <div className={`${switzer.className} surat-4 bg-[#e6edf7] text-[#26324a]`}>
      <div className="mx-auto max-w-[640px] overflow-hidden bg-white shadow-[0_0_40px_rgba(0,39,90,.12)]">
        <nav aria-label="Navigasi utama" className="flex items-center justify-between px-5 py-4 sm:px-10">
          <Link href="/landing-4" className="rounded">
            <Image src="/logo.png" alt={SITE_NAME} width={400} height={108} priority className="h-8 w-auto" />
          </Link>
          <a href="/login" className="rounded-lg border border-[#00275a]/30 px-4 py-1.5 text-sm font-semibold text-[#00275a] transition-colors hover:border-[#00275a] hover:bg-[#00275a] hover:text-white">
            Masuk
          </a>
        </nav>

        <main>
          <GerakMasuk />
          <header id="hero" className="px-5 pb-14 pt-6 sm:px-10 sm:pb-16 sm:pt-8">
            <p className="mx-auto w-fit rounded-full bg-[#e4eefb] px-4 py-1.5 text-base font-bold leading-6 text-[#004ca9]">Pulang Jadi Sajang</p>
            <h1 className="mt-5 text-balance text-center text-2xl font-bold leading-9 tracking-[-0.015em] text-[#00275a]">
              Jangan pulang hanya membawa tabungan.{" "}
              Pulanglah dengan bisnis dan sumber penghasilan!
            </h1>
            <p className="mt-5 text-balance text-center text-base leading-6 text-[#3b475a]">
              <span className="stabilo font-bold text-[#00275a]">Siapkan dari sekarang, selagi masih di Korea.</span>{" "}
              Dari pekerja di Korea menjadi pengusaha sukses di Indonesia.
            </p>
            <Poster className="mt-7 block h-auto w-full rounded-2xl shadow-[0_24px_48px_-20px_rgba(0,60,140,.55)]" />
            <Tombol>Daftar sekarang</Tombol>
          </header>

          <Bagian latar="bg-[#f3f7fd]">
            <p className={`${isi} text-balance text-center`}>
              Sudah bertahun-tahun bekerja di Korea. Mengumpulkan uang, menabung, berjuang, dan
              berkorban jauh dari keluarga.
            </p>
            <P>Tapi pernahkah terpikir?</P>
            <h2 className={`${h2} mt-7`}>
              Ketika kontrak kerja selesai dan waktunya pulang ke Indonesia, dari mana penghasilanmu
              selanjutnya?
            </h2>
            <ul className="mt-8 space-y-3">
              {pertanyaan.map((t, i) => {
                const Ikon = ikonPertanyaan[i] ?? Wallet;
                return (
                  <li key={t} className={`${kotak} flex items-center gap-4 !p-4 text-lg font-semibold leading-[1.4] text-[#00275a] sm:!p-5`}>
                    <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#e4eefb] text-[#004ca9]">
                      <Ikon className="h-6 w-6" strokeWidth={1.9} />
                    </span>
                    {t}
                  </li>
                );
              })}
            </ul>
            <div className="mt-9">
              <P>
                Jangan sampai semua perjuanganmu di Korea tidak memiliki kelanjutan yang lebih baik.{" "}
                <b className="text-[#00275a]">Sekarang waktunya mempersiapkan masa depan!</b>
              </P>
              <P>
                <b className="text-[#00275a]">Pulang Jadi Sajang</b> hadir untuk membantu WNI di Korea
                mempersiapkan bisnis di Indonesia, bahkan sebelum mereka kembali ke tanah air.
              </P>
            </div>
            <Tegas>
              Bukan sekadar pulang kampung. Tetapi pulang dengan{" "}
              <span className="stabilo">bisnis, sumber penghasilan, dan masa depan yang lebih baik.</span>
            </Tegas>
          </Bagian>

          <Bagian>
            <h2 className={h2}>Bayangkan jika saat pulang nanti...</h2>
            <div className="mt-8 rounded-2xl bg-[#fff6dc] p-5 sm:p-8"><Daftar garis butir={bayangkan} /></div>
            <div className="mt-8">
              <P>
                Bahkan, target besarnya adalah membangun penghasilan bisnis yang sebanding atau lebih
                tinggi dari penghasilanmu ketika bekerja di Korea.
              </P>
            </div>
            <Tegas>
              Bukan sekadar pulang membawa uang hasil kerja. Tetapi pulang membawa{" "}
              <span className="stabilo">mesin penghasilan untuk masa depan.</span>
            </Tegas>
            <Tombol panjang>Oke, saya mau siap sebelum pulang!</Tombol>
          </Bagian>

          <Bagian latar="bg-[#f3f7fd]">
            <h2 className={h2}>Masalahnya, membangun bisnis sendiri tidak mudah...</h2>
            <P>Mungkin kamu pernah berpikir:</P>
            <ul className="mt-7 space-y-3">
              {isiKepala.map((t, i) => (
                <li
                  key={t}
                  className={`w-fit max-w-[86%] rounded-2xl px-4 py-2.5 text-base leading-6 ${
                    i % 2 ? "ml-auto rounded-br-[4px] bg-[#004ca9] text-white" : "rounded-bl-[4px] border border-[#00275a]/10 bg-white text-[#26324a]"
                  }`}
                >
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <P>
                <b className="text-[#00275a]">Semua itu adalah kekhawatiran yang wajar.</b> Karena
                membangun bisnis bukan hanya tentang memiliki modal dan produk.
              </P>
              <P>
                Kamu membutuhkan mentor, sistem, produk yang tepat, brand, jaringan, perusahaan yang
                legal, dan support system yang bisa membantu menjalankan bisnis.
              </P>
            </div>
            <Tegas>
              Kabar baiknya, kamu tidak harus membangun semuanya dari nol.{" "}
              <span className="stabilo">Dan kamu tidak harus berjuang sendirian.</span>
            </Tegas>
          </Bagian>

          <Bagian id="program">
            <p className="text-balance text-center text-lg font-bold text-[#004ca9]">Kenapa Pulang Jadi Sajang berbeda?</p>
            <h2 className={`${h2} mt-3`}>Bukan sekadar kelas bisnis. Ini adalah ekosistem pendampingan bisnis!</h2>
            <figure className="mt-8 overflow-hidden rounded-2xl">
              <Image src="/kegiatan/kelas-hp.webp" alt="Suasana kelas bisnis bersama peserta" width={1200} height={1200} sizes="(max-width: 640px) 100vw, 560px" className="block aspect-[4/3] h-auto w-full object-cover object-[50%_60%]" />
            </figure>
            <div className={`${isi} mt-7 space-y-4`}>
              <p>
                Banyak program edukasi bisnis memberikan materi, video pembelajaran, dan kelas pelatihan.
                Setelah kelas selesai, peserta seringkali harus berjuang sendiri untuk menerapkan apa
                yang sudah dipelajari.
              </p>
              <p>
                <b className="text-[#00275a]">JadiSajang.com menawarkan pendekatan yang berbeda.</b> Kamu
                tidak hanya mendapatkan ilmu, tetapi juga didampingi dalam proses membangun dan
                menjalankan bisnis.
              </p>
            </div>
            <div className="mt-8 rounded-2xl bg-[#f3f7fd] p-5 sm:p-8">
              <p className="text-lg font-bold leading-[27px] text-[#00275a]">
                Mentor bukan hanya hadir untuk mengajar. Mentor hadir untuk menemani perjalanan
                bisnismu.
              </p>
              <p className={`${isi} mt-3`}>
                Mulai dari aktivitas harian, evaluasi mingguan, pengembangan bulanan, hingga
                perencanaan dan pertumbuhan tahunan.
              </p>
              <p className="mt-6 text-lg font-bold text-[#00275a]">Melalui:</p>
              <ul className="mt-4 space-y-5">
                {pendampingan.map(([nama, ket], i) => {
                  const [Ikon, warna] = ikonDampingan[i] ?? ikonDampingan[0];
                  return (
                    <li key={nama} className="flex gap-4">
                      <span aria-hidden className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-white ${warna}`}>
                        <Ikon className="h-5 w-5" strokeWidth={2.2} />
                      </span>
                      <span className="text-base leading-6 text-[#3b475a]">
                        <b className="block text-[#00275a]">{nama}:</b> {ket}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <Tegas>Bukan hanya diajari bagaimana caranya, tetapi ditemani dalam proses melakukannya.</Tegas>
            <P>
              Kamu tidak membeli sekadar materi pembelajaran. Kamu mendapatkan ekosistem untuk
              bertumbuh menjadi pengusaha.
            </P>
          </Bagian>

          <Bagian id="mentor" latar="bg-[#f3f7fd]">
            <h2 className={h2}>Dibina langsung oleh Kang Gilar dan belasan mentor bisnis!</h2>
            <P>Belajar dari praktisi. Dibimbing oleh mentor. Bertumbuh bersama komunitas.</P>
            <P>Kamu akan mendapatkan pembinaan dari:</P>
            <figure className="mt-8 overflow-hidden rounded-2xl bg-white px-5 pb-8 pt-8 text-center">
              <div className="relative mx-auto max-w-[380px]">
                <Image src="/mentor/gilar.webp" alt="Kang Gilar Budi Raharja" width={780} height={1140} sizes="380px" className="block h-auto w-full" />
                {/* Bagian bawah foto: blur bertahap, lalu memudar ke putih */}
                <div aria-hidden className="absolute -inset-x-5 -bottom-px h-[34%] backdrop-blur-[7px] [mask-image:linear-gradient(to_top,#000_35%,transparent)]" />
                <div aria-hidden className="absolute -inset-x-5 -bottom-px h-[42%] bg-[linear-gradient(to_top,#fff_30%,rgba(255,255,255,.85)_46%,rgba(255,255,255,.4)_70%,transparent)]" />
              </div>
              <figcaption className="relative -mt-16">
                <h3 className="text-2xl font-bold leading-9 tracking-[-0.015em] text-[#00275a]">Kang Gilar Budi Raharja</h3>
                <p className="mt-1 text-balance text-lg font-medium leading-7 text-[#004ca9]">
                  Business Mentor, Founder &amp; Entrepreneur Indonesia-Korea
                </p>
              </figcaption>
            </figure>
            <div className="mt-8">
              <P>
                Bukan hanya mengajarkan teori bisnis, Kang Gilar memiliki pengalaman langsung membangun
                dan mengembangkan berbagai usaha dan proyek bisnis di Indonesia maupun Korea Selatan.
              </P>
              <P>Di antaranya melalui portofolio dan ekosistem usaha seperti:</P>
            </div>
            <ul className="mt-7 divide-y divide-[#00275a]/10 overflow-hidden rounded-2xl border border-[#00275a]/10 bg-white">
              {usaha.map((u) => (
                <li key={u.nama} className="flex items-center gap-4 p-4 sm:gap-6 sm:p-5">
                  <div className="grid h-20 w-24 shrink-0 place-items-center sm:w-32">
                    {logoUsaha[u.nama] && (
                      <Image {...logoUsaha[u.nama]} alt="" className="max-h-[72px] w-auto max-w-full object-contain" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-base font-semibold text-[#004ca9]">{u.bidang}</p>
                    <p className="text-lg font-bold leading-snug text-[#00275a]">{u.nama}</p>
                    <p className="mt-0.5 leading-[1.5] text-[#3b475a]">{u.ket}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6"><P>Serta berbagai pengembangan bisnis, komunitas, dan platform digital lainnya.</P></div>
          </Bagian>

          <Bagian latar="bg-[#00275a] text-white">
            <h3 className="text-center text-lg font-bold leading-[27px]">Track record pembinaan bisnis</h3>
            <p className="mt-5 text-balance text-center text-lg leading-[27px] text-white/90">
              Telah membina ratusan calon pengusaha dan pelaku bisnis yang berhasil membangun serta
              mengembangkan sumber penghasilan.
            </p>
            <p className="mt-4 text-balance text-center text-lg leading-[27px] text-white/90">
              Dari mereka yang memulai tanpa pengalaman bisnis, hingga yang berhasil mengembangkan
              bisnis dengan pencapaian penghasilan:
            </p>
            <ul className="mt-7 space-y-3 text-balance text-center text-lg font-bold leading-[27px]">
              <li className="rounded-2xl bg-white/10 px-4 py-4">Jutaan rupiah per bulan.</li>
              <li className="rounded-2xl bg-white/[.16] px-4 py-4">Puluhan juta rupiah per bulan.</li>
              <li className="rounded-2xl bg-[#ffd633] px-2 py-4 text-[#00275a]">Bahkan di atas Rp100 juta per bulan.</li>
            </ul>
            <p className="mt-6 text-balance text-center text-lg leading-[27px] text-white/90">Baik di Indonesia maupun Korea Selatan.</p>
            <p className="mt-6 text-balance border-t border-white/25 pt-6 text-center leading-[1.6] text-white/85">
              Pencapaian tersebut merupakan hasil perjalanan masing-masing binaan, bukan janji atau
              jaminan penghasilan bagi setiap peserta.
            </p>
          </Bagian>

          <Bagian>
            <h3 className={h2}>Didukung belasan mentor lainnya!</h3>
            <div className={`${isi} mt-6 space-y-4`}>
              <p>
                Perjalanan bisnismu tidak hanya didampingi oleh satu orang. Ada belasan mentor lainnya
                yang turut mendukung proses pembelajaran, pengembangan, dan pertumbuhan bisnismu.
              </p>
              <p className="rounded-2xl bg-[#fff6dc] p-5 sm:p-6">
                <b className="text-[#00275a]">Pendampingan tidak berhenti setelah kelas selesai.</b> Mentor
                akan terus mendampingi sepanjang kamu membutuhkan dukungan dalam perjalanan bisnismu.
              </p>
              <p>
                Kamu memiliki tempat untuk bertanya, berdiskusi, mengevaluasi, mencari solusi, dan
                mengembangkan strategi.
              </p>
            </div>
            <Tombol panjang>Saya mau dibimbing Kang Gilar!</Tombol>
          </Bagian>

          <Bagian id="kekuatan" latar="bg-[#f3f7fd]">
            <h2 className={h2}>7 kekuatan bisnis yang tidak perlu kamu bangun sendirian</h2>
            <P>
              Kami mempersiapkan ekosistem bisnis agar kamu bisa lebih fokus pada aktivitas pemasaran,
              penjualan, pengembangan jaringan, dan pertumbuhan bisnis.
            </P>
            <ol className="mt-8 space-y-4">
              {kekuatanLengkap.map(([judul, teks], i) => (
                <li key={judul} className={kotak}>
                  <p className="w-fit rounded-full bg-[#e4eefb] px-2.5 py-0.5 text-xs font-bold leading-[18px] text-[#004ca9]">Kekuatan {i + 1}</p>
                  <h3 className="mt-2 text-balance text-base font-bold leading-6 text-[#00275a]">{judul}</h3>
                  {teks.map((t) => <p key={t} className="mt-1.5 text-[13px] leading-5 text-[#3b475a]">{t}</p>)}
                </li>
              ))}
            </ol>
            <Tegas>Semua dirancang agar kamu bisa lebih fokus menjalankan dan mengembangkan bisnis.</Tegas>
          </Bagian>

          <Bagian>
            <h2 className={h2}>Bisnis bisa dijalankan online maupun offline!</h2>
            <p className="mt-5 text-balance text-center text-lg font-bold leading-[1.5] text-[#004ca9]">Tidak harus menunggu pulang ke Indonesia untuk memulai.</p>
            <P>
              Salah satu keunggulan ekosistem bisnis ini adalah fleksibilitas dalam menjalankannya.
            </P>
            <div className="mt-8 space-y-4">
              {jalur.map((j) => {
                const Ikon = j.judul === "Online" ? Smartphone : Store;
                return (
                  <div key={j.judul} className="overflow-hidden rounded-2xl border border-[#00275a]/10">
                    <h3 className={`flex items-center gap-3 px-5 py-3.5 text-lg font-bold leading-[27px] text-white sm:px-7 ${j.judul === "Online" ? "bg-[#004ca9]" : "bg-[#00275a]"}`}>
                      <Ikon className="h-6 w-6" strokeWidth={1.9} aria-hidden />
                      {j.judul} business
                    </h3>
                    <div className="p-5 sm:p-7">
                      <p className="mb-4 text-base leading-7 text-[#3b475a]">{pengantarJalur[j.judul]}</p>
                      <Daftar butir={j.isi.map((t) => `${t}.`)} />
                    </div>
                  </div>
                );
              })}
            </div>
            <Tegas>Keduanya bisa saling mendukung.</Tegas>
            <P>
              Selama masih bekerja di Korea, kamu bisa mulai belajar, mengenal produk, membangun
              jaringan, dan mempersiapkan bisnis.
            </P>
            <P>
              Ketika pulang ke Indonesia, kamu sudah memiliki bekal dan pondasi untuk melanjutkan
              pengembangannya.
            </P>
          </Bagian>

          <Bagian id="tahapan" latar="bg-[#f3f7fd]">
            <h2 className={h2}>Bangun bisnisnya sebelum pulang. Lanjutkan setelah tiba di Indonesia.</h2>
            <ol className="mt-8 space-y-5">
              {tahapan.map((t, i) => (
                <li key={t.judul} className={`${kotak} overflow-hidden !p-0`}>
                  <div className={`px-8 pt-6 ${t.tahap === "buka" ? "bg-[#004ca9]" : "bg-[#dce9fa]"}`}>
                    <Toko tahap={t.tahap} nama="Buka Hari Ini" className="mx-auto block h-auto w-full max-w-[250px]" />
                  </div>
                  <div className="p-5 sm:p-7">
                    <p className="w-fit rounded-full bg-[#e4eefb] px-2.5 py-0.5 text-xs font-bold leading-[18px] text-[#004ca9]">Tahap {i + 1}</p>
                    <h3 className="mb-3 mt-2 text-base font-bold leading-6 text-[#00275a]">{t.judul}</h3>
                    <Daftar kecil butir={t.isi} />
                  </div>
                </li>
              ))}
            </ol>
            <Tegas>
              Tujuannya sederhana: ketika kamu pulang ke Indonesia, <span className="stabilo">kamu tidak kembali ke titik nol.</span>
            </Tegas>
          </Bagian>

          <Bagian>
            <h2 className={h2}>Berapa penghasilan yang ingin kamu miliki setelah pulang?</h2>
            <P>
              Selama bekerja di Korea, mungkin kamu sudah terbiasa mendapatkan penghasilan belasan
              hingga puluhan juta rupiah setiap bulan.
            </P>
            <p className="mt-6 text-balance text-center text-lg font-bold leading-[1.5] text-[#00275a]">Mengapa setelah pulang harus puas dengan penghasilan yang jauh lebih kecil?</p>
            <div className="mt-8 rounded-2xl bg-[#fff6dc] p-5 sm:p-8">
              <p className="mb-5 text-lg font-bold leading-snug text-[#00275a]">Bagaimana jika kamu mulai membangun bisnis dengan target:</p>
              <Daftar garis butir={target} />
            </div>
            <div className={`${isi} mt-7 space-y-4`}>
              <p>
                Tentu hasil bisnis bergantung pada usaha, strategi, konsistensi, dan kondisi pasar. Tidak
                ada jaminan bahwa setiap orang akan mencapai nominal penghasilan yang sama.
              </p>
              <p>
                Tetapi kamu bisa mempersiapkan diri dengan sistem, mentor, produk, dan lingkungan bisnis
                yang mendukung perjalananmu.
              </p>
            </div>
            <Tegas>
              Jangan hanya menghitung berapa uang yang bisa kamu kumpulkan selama di Korea. Mulailah
              menghitung{" "}
              <span className="stabilo">berapa penghasilan yang bisa kamu bangun setelah pulang.</span>
            </Tegas>
          </Bagian>

          {TESTIMONI.length > 0 && (
            <Bagian id="testimoni" latar="bg-[#f3f7fd]">
              <h2 className={h2}>Kata mereka yang sudah ikut</h2>
              <ul className="mt-8 space-y-4">
                {TESTIMONI.map((t) => (
                  <li key={t.nama} className={kotak}>
                    <p className={isi}>{t.isi}</p>
                    <p className="mt-3 font-bold text-[#00275a]">{t.nama}</p>
                    <p className="text-[15px] text-[#3b475a]">{t.usaha}</p>
                  </li>
                ))}
              </ul>
            </Bagian>
          )}

          <Bagian latar="bg-[#f3f7fd]">
            <h2 className={h2}>Siapa yang sebaiknya bergabung?</h2>
            <P>Pulang Jadi Sajang cocok bagi:</P>
            <div className={`${kotak} mt-7`}><Daftar garis butir={cocok} /></div>
            <Tegas>Tidak harus sudah menjadi pengusaha. Tidak harus sudah berpengalaman.</Tegas>
            <P>
              Yang terpenting adalah memiliki kemauan belajar, komitmen, dan keseriusan untuk membangun
              masa depan.
            </P>
          </Bagian>

          <Bagian>
            <h2 className={h2}>Jangan tunggu sampai pulang baru mulai berpikir bisnis!</h2>
            <P>
              Kesalahan yang sering terjadi adalah baru memikirkan bisnis setelah tiba di Indonesia.
            </P>
            <P>
              Ketika sudah pulang, tabungan mulai digunakan untuk kebutuhan hidup. Waktu berjalan,
              sementara bisnis belum juga dimulai.
            </P>
            <Tegas>Mengapa tidak mempersiapkannya dari sekarang?</Tegas>
            <div className="mt-8 rounded-2xl bg-[#fff6dc] p-5 sm:p-8">
              <p className={`${isi} mb-6`}>
                Bayangkan ketika teman-temanmu baru mulai mencari ide bisnis setelah pulang, kamu
                justru sudah memiliki pengetahuan, mentor, jaringan, produk, dan pondasi bisnis yang
                telah dipersiapkan.
              </p>
              <Daftar
                butir={[
                  "Kamu sudah mengenal sistemnya.",
                  "Kamu sudah memiliki komunitasnya.",
                  "Kamu sudah tahu harus melakukan apa.",
                  <b key="sendirian">Dan yang paling penting, kamu tidak sendirian dalam menjalankannya.</b>,
                ]}
              />
            </div>
          </Bagian>

          <Bagian latar="bg-[#004ca9] text-center text-white">
            <p className="text-lg font-bold text-[#ffd633]">Pulang Jadi Sajang</p>
            <h2 className={`${h2} mt-3 !text-white`}>
              Saatnya mengubah perjuangan di Korea menjadi kesuksesan bisnis di Indonesia!
            </h2>
            <p className="mt-6 text-balance text-lg leading-[27px] text-white/90">
              Kamu sudah berjuang jauh dari keluarga untuk membangun kehidupan yang lebih baik. Sudah
              saatnya mempersiapkan langkah berikutnya.
            </p>
            <p className="mt-4 text-balance text-lg leading-[27px] text-white/90">
              Jangan hanya pulang membawa hasil kerja bertahun-tahun.
            </p>
            <p className="mt-8 text-balance text-2xl font-bold leading-9 tracking-[-0.015em]">
              Pulanglah dengan bisnis. Pulanglah dengan sumber penghasilan. Pulanglah sebagai{" "}
              <span className="stabilo text-[#00275a]">sajang!</span>
            </p>
            <div className="mt-10 border-t border-white/25 pt-10">
              <h3 className="text-balance text-2xl font-bold leading-9 tracking-[-0.015em]">
                Mulai persiapkan bisnismu sekarang!
              </h3>
              <p className="mt-4 text-balance text-lg leading-[27px] text-white/90">
                Pelajari bagaimana mentor, komunitas, produk, brand, perusahaan, business tools, dan
                support system JadiSajang.com dapat membantumu mempersiapkan bisnis di Indonesia.
              </p>
              <Tombol panjang href="#biaya">Lihat peluang &amp; cara bergabung sekarang</Tombol>
              <p className="mt-6 text-balance text-base font-semibold leading-7">
                Jangan tunggu kontrak kerja selesai. Masa depanmu mulai dipersiapkan hari ini.
              </p>
            </div>
          </Bagian>

          <Bagian id="biaya" latar="bg-[#f3f7fd]">
            <h2 className={h2}>Cara bergabung</h2>
            <div className="mt-8 rounded-2xl border border-[#00275a]/10 bg-white p-5 shadow-[0_24px_48px_-28px_rgba(0,39,90,.4)] sm:p-8">
              {harga && (
                <div className="mb-7 border-b-2 border-dashed border-[#00275a]/20 pb-7 text-center">
                  <p className="text-lg font-semibold text-[#00275a]">Biaya aktivasi</p>
                  <p className="mt-1 text-2xl font-bold leading-9 text-[#004ca9]">{harga}</p>
                  <p className="mt-3 text-sm leading-6 text-[#3b475a]">
                    Saat transfer, nominalnya ditambah kode unik maksimal Rp99.
                  </p>
                </div>
              )}
              <Daftar butir={struk} />
              <ol className="mt-7 space-y-5 border-t border-[#00275a]/15 pt-7">
                {caraGabung.map(([judul, ket], i) => (
                  <li key={judul} className="flex gap-4 text-base leading-6 text-[#3b475a]">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#e4eefb] text-base font-bold text-[#004ca9]">{i + 1}</span>
                    <span><b className="block text-[#00275a]">{judul}.</b> {ket}</span>
                  </li>
                ))}
              </ol>
              <Tombol>Daftar sekarang</Tombol>
            </div>
          </Bagian>

          <Bagian id="faq">
            <h2 className={h2}>Masih ragu? Baca ini dulu.</h2>
            <div className="mt-8 space-y-3">
              {FAQ_ITEMS.map((f) => (
                <details key={f.question} className="group rounded-2xl border border-[#00275a]/15 px-5 open:bg-[#f3f7fd]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-4 text-base font-bold leading-[26px] text-[#00275a] [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <Plus className="h-5 w-5 shrink-0 text-[#004ca9] transition-transform group-open:rotate-45" strokeWidth={3} aria-hidden />
                  </summary>
                  <p className="pb-5 text-base leading-[26px] text-[#3b475a]">{f.answer}</p>
                </details>
              ))}
            </div>
          </Bagian>
        </main>

        <footer id="penutup" className="bg-[#00275a] px-5 py-14 text-center text-white sm:px-10">
          <p className="text-2xl font-bold leading-9">JadiSajang.com</p>
          <p className="mt-3 text-balance text-lg leading-[27px] text-white/90">
            Bukan sekadar belajar bisnis. Dibimbing sampai bisa menjalankan dan mengembangkan bisnis.
          </p>
          <div className="mx-auto max-w-[420px]"><Tombol>Daftar sekarang</Tombol></div>
          <p className="mt-10 text-sm leading-6 text-white/85">
            © {new Date().getFullYear()} {SITE_NAME}. Hasil bisnis tiap orang berbeda dan tidak dijamin.
          </p>
        </footer>
      </div>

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
