import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarClock,
  Check,
  Globe2,
  Handshake,
  MessageCircle,
  Plus,
  PlayCircle,
  X,
  type LucideIcon,
} from "lucide-react";
import { switzer } from "@/app/fonts/switzer";
import BilahDaftar from "@/components/beranda/BilahDaftar";
import GerakMasuk from "@/components/beranda/GerakMasuk";
import Poster from "@/components/beranda/Poster";
import { WHATSAPP_ADMIN } from "@/lib/beranda";
import { getHarga } from "@/lib/pembayaran";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

// Harga diatur admin, jadi halaman disegarkan berkala.
export const revalidate = 60;


// Skala huruf sama dengan /landing: judul 24/36, isi 18/27, daftar 16, isi kartu 13.
const h2 = "text-balance text-center text-2xl font-bold leading-9 tracking-[-0.015em] text-[#00275a]";
const isi = "text-lg leading-[27px] text-[#3b475a]";
const tegas = "text-balance text-center text-lg font-bold leading-[27px] text-[#00275a]";
const kotak = "rounded-2xl border border-[#00275a]/10 bg-white p-5 sm:p-7";

const belajar = [
  "Mengenali peluang bisnis dan cara memulainya.",
  "Menyiapkan rencana usaha sebelum pulang.",
  "Mengenal produk, strategi pemasaran, dan support system bisnis.",
  "Terhubung dengan mentor dan komunitas pengusaha.",
];

const dirasakan = [
  "Ingin punya usaha setelah pulang, tapi bingung mau mulai dari mana.",
  "Punya tabungan, tapi takut salah memilih bisnis.",
  "Belum punya pengalaman, mentor, atau jaringan bisnis.",
  "Ingin mempersiapkan penghasilan di Indonesia selagi masih bekerja di Korea.",
];

const materi: [string, string][] = [
  ["Peluang dan Sistem Bisnis", "Kenali peluang yang dapat dipersiapkan sebelum kembali ke Indonesia."],
  ["Strategi Menjalankan Bisnis", "Pelajari pendekatan pemasaran online dan offline serta pengembangan jaringan bisnis."],
  ["Persiapan Pulang Jadi Sajang", "Kenali tiga tahap: selagi di Korea, menjelang kepulangan, dan setelah kembali ke Indonesia."],
  [
    "Ekosistem Pendampingan Bisnis",
    "Kenali tujuh kekuatan pendukung: mentor, komunitas, produk berpasar internasional, brand, perusahaan, business tools, dan support system.",
  ],
];

type Usaha = { nama: string; ket: string[]; logo: { src: string; width: number; height: number }; lebar?: boolean };
// Urutan dan keterangan mengikuti slide "Bisnis Kang Gilar di Korea".
const usaha: Usaha[] = [
  { nama: "Ansan Ticket", ket: ["Official Garuda Indonesia Partner"], logo: { src: "/usaha/v4/ansan-ticket.webp", width: 600, height: 206 }, lebar: true },
  { nama: "Ansan Express", ket: ["Air Cargo & Export Service"], logo: { src: "/usaha/v4/ansan-express.webp", width: 600, height: 192 }, lebar: true },
  { nama: "WONCARE.id", ket: ["Charity + Financial Education"], logo: { src: "/usaha/v4/woncare.webp", width: 600, height: 162 } },
  { nama: "BaitullahKorea.com", ket: ["Established 2024"], logo: { src: "/usaha/v4/baitullah.webp", width: 400, height: 434 } },
  { nama: "wonGrow.id", ket: ["Indonesian Diaspora Cooperation"], logo: { src: "/usaha/v4/wongrow.webp", width: 400, height: 405 } },
  { nama: "JavaGogi.com", ket: ["Indonesian Brand of Halal Meat", "Init. Cap IDR 3 B"], logo: { src: "/usaha/v4/javagogi.webp", width: 257, height: 281 } },
  { nama: "JadiSajang.com", ket: ["Community Based Business Networks"], logo: { src: "/logo-jadisajang.png", width: 900, height: 270 }, lebar: true },
];

const didapat: [LucideIcon, ReactNode][] = [
  [PlayCircle, <>Video pembelajaran di <b className="text-[#00275a]">Ruang Member</b> website jadisajang.com.</>],
  [Handshake, <>Akses <b className="text-[#00275a]">grup eksklusif</b> para calon sajang.</>],
  [CalendarClock, <>Akses <b className="text-[#00275a]">jadwal meeting lanjutan</b> setelah menyelesaikan video pengarahan.</>],
  [Globe2, <>Pengenalan sistem pendampingan lanjutan melalui <b className="text-[#00275a]">Meeting, Training, Coaching, dan Mentoring.</b></>],
];

const faq: [string, string][] = [
  ["Belum punya pengalaman bisnis, boleh ikut?", "Boleh. Program ini merupakan langkah awal untuk mengenal dan mempersiapkan bisnis."],
  [
    "Apa yang didapat dengan ₩9.900?",
    "Akses awal Ruang Member website jadisajang.com, video pembelajaran, grup WhatsApp, dan jadwal meeting lanjutan sesuai alur program.",
  ],
  [
    "Apakah ada jaminan penghasilan?",
    "Tidak. Hasil usaha tiap orang berbeda. Ketentuan serta biaya program lanjutan akan dijelaskan secara transparan.",
  ],
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: SITE_NAME,
  serviceType: "Pendampingan bisnis, training, coaching, dan mentoring",
  description: SITE_DESCRIPTION,
  url: `${SITE_URL}/daftar`,
  provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
};

// Sama dengan FAQ yang tampil di halaman.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(([tanya, jawab]) => ({
    "@type": "Question",
    name: tanya,
    acceptedAnswer: { "@type": "Answer", text: jawab },
  })),
};

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

function Bagian({ id, latar = "bg-white", children }: { id?: string; latar?: string; children: ReactNode }) {
  return <section id={id} className={`scroll-mt-4 px-5 py-12 sm:px-10 sm:py-16 ${latar}`}>{children}</section>;
}

/** panjang: di HP hurufnya menyesuaikan lebar layar, supaya kalimatnya tetap satu baris. */
function Tombol({ href = "/daftar", panjang = false, children }: { href?: string; panjang?: boolean; children: ReactNode }) {
  return (
    <a href={href} className={`tombol-daftar mt-8 w-full !whitespace-nowrap text-center ${panjang ? "max-sm:!px-3 max-sm:!text-[clamp(12px,3.9vw,18px)]" : ""}`}>
      {children}
    </a>
  );
}

function Centang({ butir }: { butir: ReactNode[] }) {
  return (
    <ul className="space-y-3 text-left text-base leading-6 text-[#26324a]">
      {butir.map((t, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#004ca9] text-white">
            <Check className="h-3 w-3" strokeWidth={3.5} />
          </span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function Home() {
  const nominal = await getHarga().catch(() => null);
  const harga = `₩${(nominal ?? 9900).toLocaleString("id-ID")}`;

  return (
    <div className={`${switzer.className} surat-4 bg-[#e6edf7] text-[#26324a]`}>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <div className="mx-auto max-w-[640px] overflow-hidden bg-white shadow-[0_0_40px_rgba(0,39,90,.12)]">
        <nav aria-label="Navigasi utama" className="flex items-center justify-between px-5 py-4 sm:px-10">
          <Link href="/landing" className="rounded">
            <Image src="/logo-jadisajang.png" alt={SITE_NAME} width={900} height={270} priority className="h-9 w-auto" />
          </Link>
          <a href="/login" className="rounded-lg border border-[#00275a]/30 px-4 py-1.5 text-sm font-semibold text-[#00275a] transition-colors hover:border-[#00275a] hover:bg-[#00275a] hover:text-white">
            Masuk
          </a>
        </nav>

        <main>
          <GerakMasuk />
          <header id="hero" className="px-5 pb-14 pt-6 sm:px-10 sm:pb-16 sm:pt-8">
            <p className="mx-auto w-fit rounded-full bg-[#e4eefb] px-3 py-1 text-[13px] font-semibold leading-5 tracking-[.01em] text-[#004ca9]">Pulang Jadi Sajang</p>
            <h1 className="mx-auto mt-5 max-w-[300px] text-balance text-center text-2xl font-bold leading-9 tracking-[-0.015em] text-[#00275a] sm:max-w-[480px]">
              Jangan pulang hanya membawa tabungan.{" "}
              <span className="stabilo">Siapkan bisnismu selagi masih di Korea!</span>
            </h1>
            <p className="mx-auto mt-5 max-w-[300px] text-balance text-center text-base leading-6 text-[#3b475a] sm:max-w-[480px]">
              Belajar mempersiapkan bisnis di Indonesia, bahkan sebelum kontrak kerjamu di Korea berakhir.
            </p>
            <Poster className="mt-7 block h-auto w-full rounded-2xl shadow-[0_24px_48px_-20px_rgba(0,60,140,.55)]" />
            <div className="mt-8 rounded-2xl bg-[#f3f7fd] p-5 sm:p-7">
              <p className="mb-4 text-lg font-bold leading-[27px] text-[#00275a]">Melalui Akademi #JadiSajang, kamu akan belajar:</p>
              <Centang butir={belajar} />
            </div>
            <Tombol>Saya mau jadi sajang</Tombol>
          </header>

          <Bagian latar="bg-[#f3f7fd]">
            <h2 className={h2}>Apakah ini yang kamu rasakan?</h2>
            <ul className="mt-8 space-y-3">
              {dirasakan.map((t) => (
                <li key={t} className={`${kotak} flex items-center gap-4 !p-4 text-base font-semibold leading-6 text-[#00275a] sm:!p-5`}>
                  <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#fde7e7] text-[#c62f2f]">
                    <X className="h-4 w-4" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <p className={`${tegas} mt-9`}>
              <span className="stabilo">Kamu tidak harus memulainya sendirian.</span>
            </p>
          </Bagian>

          <Bagian id="materi">
            <h2 className={h2}>Inilah yang akan kamu pelajari</h2>
            <ol className="mt-8 space-y-4">
              {materi.map(([judul, ket], i) => (
                <li key={judul} className={`${kotak} flex gap-4`}>
                  <span className="text-2xl font-extrabold leading-8 tracking-[-0.02em] text-[#004ca9]">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <b className="block text-base leading-6 text-[#00275a]">{judul}</b>
                    <span className="mt-1 block text-base leading-6 text-[#3b475a]">{ket}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Bagian>

          <Bagian id="mentor" latar="bg-[#f3f7fd]">
            <h2 className={h2}>Belajar dari praktisi bisnis Indonesia–Korea</h2>
            <figure className="mt-8 overflow-hidden rounded-2xl bg-white px-5 pb-8 pt-8 text-center">
              <div className="relative mx-auto max-w-[380px]">
                <Image src="/mentor/gilar-2.webp" alt="Kang Gilar" width={780} height={978} sizes="380px" className="block h-auto w-full" />
                {/* Bagian bawah foto: blur bertahap, lalu memudar ke putih */}
                <div aria-hidden className="absolute -inset-x-5 -bottom-px h-[34%] backdrop-blur-[7px] [mask-image:linear-gradient(to_top,#000_35%,transparent)]" />
                <div aria-hidden className="absolute -inset-x-5 -bottom-px h-[42%] bg-[linear-gradient(to_top,#fff_30%,rgba(255,255,255,.85)_46%,rgba(255,255,255,.4)_70%,transparent)]" />
              </div>
              <figcaption className="relative -mt-16">
                <h3 className="text-2xl font-bold leading-9 tracking-[-0.015em] text-[#00275a]">Kang Gilar</h3>
                <p className="mt-1 text-balance text-lg font-medium leading-7 text-[#004ca9]">
                  Business Mentor | Founder &amp; Entrepreneur Indonesia–Korea
                </p>
              </figcaption>
            </figure>

            <p className={`${isi} mt-8 text-balance text-center`}>Berpengalaman mengembangkan berbagai usaha, di antaranya:</p>
            <ul className="mt-7 grid grid-cols-2 gap-3">
              {usaha.map((u) => (
                <li key={u.nama} className={`${kotak} flex flex-col items-center !p-4 text-center ${u.lebar ? "col-span-2" : ""}`}>
                  <div className={`grid w-full place-items-center ${u.lebar ? "h-20" : "h-24"}`}>
                    <Image
                      {...u.logo}
                      alt={`Logo ${u.nama}`}
                      sizes="(max-width: 640px) 80vw, 300px"
                      className={`h-auto w-auto object-contain ${u.lebar ? "max-h-16 max-w-[230px]" : "max-h-24 max-w-full"}`}
                    />
                  </div>
                  <p className="mt-3 text-base font-bold leading-6 text-[#00275a]">{u.nama}</p>
                  {u.ket.map((k) => (
                    <p key={k} className="text-[13px] leading-5 text-[#3b475a]">{k}</p>
                  ))}
                </li>
              ))}
            </ul>

            <p className={`${tegas} mt-10`}>Dokumentasi bisnis nyata dan kegiatan pembinaan</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Image src="/kegiatan/kumpul.webp" alt="Kegiatan bersama komunitas calon sajang" width={1672} height={941} sizes="(max-width: 640px) 100vw, 560px" className="col-span-2 block aspect-[16/9] h-auto w-full rounded-2xl object-cover" />
              <Image src="/kegiatan/kelas-hp.webp" alt="Suasana kelas bisnis" width={1200} height={1200} sizes="(max-width: 640px) 50vw, 280px" className="block aspect-square h-auto w-full rounded-2xl object-cover" />
              <Image src="/kegiatan/aula-hp.webp" alt="Pembinaan di aula" width={1200} height={1200} sizes="(max-width: 640px) 50vw, 280px" className="block aspect-square h-auto w-full rounded-2xl object-cover" />
            </div>
          </Bagian>

          <Bagian>
            <h2 className={h2}>Setelah bergabung, kamu mendapatkan:</h2>
            <ul className="mt-8 space-y-3">
              {didapat.map(([Ikon, teks], i) => (
                <li key={i} className={`${kotak} flex items-center gap-4 !p-4 sm:!p-5`}>
                  <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#e4eefb] text-[#004ca9]">
                    <Ikon className="h-6 w-6" strokeWidth={1.9} />
                  </span>
                  <span className="text-base leading-6 text-[#3b475a]">{teks}</span>
                </li>
              ))}
            </ul>
          </Bagian>

          <Bagian id="biaya" latar="bg-[#004ca9] text-white">
            <h2 className={`${h2} !text-white`}>Mulai perjalananmu menjadi sajang</h2>
            <div className="mt-8 overflow-hidden rounded-2xl bg-white text-[#00275a] shadow-[0_24px_48px_-28px_rgba(0,0,0,.5)]">
              <div className="bg-[#f3f7fd] px-6 py-7 text-center sm:px-8">
                <p className="text-base font-semibold leading-6 text-[#3b475a]">Biaya aktivasi akun</p>
                <p className="mt-1 text-[40px] font-extrabold leading-[48px] tracking-[-0.02em] text-[#004ca9]">{harga}</p>
                <p className="mx-auto mt-2 w-fit rounded-full bg-white px-3 py-1 text-[13px] leading-5 text-[#3b475a] ring-1 ring-[#00275a]/10">
                  + kode unik transfer maksimal ₩99
                </p>
              </div>
              <div className="px-4 pb-6 pt-6 sm:px-8 sm:pb-7">
                <p className="px-2 text-sm font-bold uppercase tracking-[.08em] text-[#004ca9] sm:px-0">Cara bergabung</p>
                <ol className="mt-4 px-2 sm:px-0">
                  {["Isi formulir pendaftaran", "Lakukan pembayaran", "Mulai belajar setelah akun terverifikasi"].map((t, i, semua) => (
                    <li key={t} className="relative flex items-center gap-4 pb-5 last:pb-0">
                      {i < semua.length - 1 && <span aria-hidden className="absolute left-4 top-8 h-[calc(100%-32px)] w-0.5 -translate-x-1/2 bg-[#dce9fa]" />}
                      <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#004ca9] text-sm font-bold text-white">{i + 1}</span>
                      <span className="text-base font-semibold leading-6">{t}</span>
                    </li>
                  ))}
                </ol>
                <Tombol panjang>Gabung Akademi #JadiSajang sekarang</Tombol>
              </div>
            </div>
          </Bagian>

          <Bagian id="faq">
            <h2 className={h2}>Pertanyaan yang sering diajukan</h2>
            <div className="mt-8 space-y-3">
              {faq.map(([tanya, jawab]) => (
                <details key={tanya} className="group rounded-2xl border border-[#00275a]/15 px-5 open:bg-[#f3f7fd]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-4 text-base font-bold leading-[26px] text-[#00275a] [&::-webkit-details-marker]:hidden">
                    {tanya}
                    <Plus className="h-5 w-5 shrink-0 text-[#004ca9] transition-transform group-open:rotate-45" strokeWidth={3} aria-hidden />
                  </summary>
                  <p className="pb-5 text-base leading-[26px] text-[#3b475a]">{jawab}</p>
                </details>
              ))}
            </div>
            <Tombol panjang>Saya siap pulang jadi sajang</Tombol>
          </Bagian>
        </main>

        <footer id="penutup" className="bg-[#00275a] px-5 py-12 text-center text-white sm:px-10">
          <p className="text-2xl font-bold leading-9">JadiSajang.com</p>
          <p className="mt-3 text-balance text-lg leading-[27px] text-white/90">
            Jangan pulang hanya membawa tabungan. Siapkan bisnismu selagi masih di Korea.
          </p>
          <p className="mt-8 text-sm leading-6 text-white/85">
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
