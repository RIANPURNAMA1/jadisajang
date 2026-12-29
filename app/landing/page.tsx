import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { CircleCheck, MessageCircle, Plus } from "lucide-react";
import BilahDaftar from "@/components/beranda/BilahDaftar";
import Poster from "@/components/beranda/Poster";
import Toko from "@/components/beranda/Toko";
import { TESTIMONI, WHATSAPP_ADMIN } from "@/lib/beranda";
import {
  bayangkan,
  caraGabung,
  cocok,
  isiKepala,
  jalur,
  pendampingan,
  pertanyaan,
  struk,
  tahapan,
  target,
} from "@/lib/naskah-beranda";
import { getHarga } from "@/lib/pembayaran";
import { formatRupiah } from "@/lib/pembayaran-konstanta";
import { FAQ_ITEMS, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

// Harga diatur admin, jadi halaman disegarkan berkala.
export const revalidate = 60;

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: SITE_NAME,
  serviceType: "Pendampingan bisnis, training, coaching, dan mentoring",
  description: SITE_DESCRIPTION,
  url: `${SITE_URL}/daftar`,
  provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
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

const usahaPerBidang: [string, [string, string][]][] = [
  ["Makanan", [["JavaGogi", "Bisnis makanan, daging, dan produk Indonesia di Korea."]]],
  ["Pengiriman", [["Ansan Express", "Layanan pengiriman Korea-Indonesia."]]],
  [
    "Produk halal",
    [
      ["Halalmart", "Perdagangan produk halal dan kebutuhan Indonesia."],
      ["Halal-Easy", "Platform pencarian produk dan layanan halal."],
    ],
  ],
  ["Perjalanan", [["Ansan Ticket", "Layanan tiket dan perjalanan."]]],
];

// Versi lengkap; desain 1 memakai ringkasannya di lib/naskah-beranda.ts.
const kekuatanLengkap: [string, string[]][] = [
  ["Mentor berpengalaman", [
    "Tidak berjalan sendirian. Mendapatkan arahan dari praktisi dan mentor yang memiliki pengalaman membangun serta membina bisnis.",
  ]],
  ["Komunitas besar dan terus bertumbuh", [
    "Bergabung dengan jaringan pengusaha dan calon pengusaha di berbagai wilayah Indonesia dan mancanegara.",
    "Ada lingkungan untuk belajar, berbagi pengalaman, berkolaborasi, dan saling mendukung.",
  ]],
  ["Produk handal dengan pasar internasional", [
    "Tidak perlu menghabiskan waktu bertahun-tahun menciptakan produk sendiri. Tersedia produk yang telah dikembangkan, memiliki kualitas, dan diterima di berbagai pasar dunia.",
    "Kamu bisa fokus mempelajari cara memasarkan dan mengembangkan bisnis.",
  ]],
  ["Brand yang sudah kuat", [
    "Tidak harus membangun brand dari nol. Manfaatkan kekuatan brand, reputasi, dan identitas produk yang telah dikembangkan untuk mempercepat proses membangun bisnis.",
  ]],
  ["Perusahaan yang legal", [
    "Bisnis didukung perusahaan dengan legalitas dan struktur usaha yang jelas. Kamu tidak harus membangun seluruh infrastruktur perusahaan sendiri dari awal.",
  ]],
  ["Business tools yang handal", [
    "Tersedia perangkat dan aplikasi pendukung bisnis untuk membantu aktivitas operasional, pemasaran, pengelolaan jaringan, dan pengembangan usaha.",
    "Business tools terus mengalami pemutakhiran agar semakin relevan dengan kebutuhan dan perkembangan bisnis.",
  ]],
  ["Support system siap pakai", [
    "Mulai dari panduan bisnis, sistem pemasaran, pelatihan, komunitas, hingga dukungan mentor. Kamu tidak harus merancang semua sistem dari nol.",
  ]],
];

const pengantarJalur: Record<string, string> = {
  Online: "Kamu bisa membangun dan mengembangkan bisnis melalui:",
  Offline: "Kamu juga bisa mengembangkan bisnis melalui:",
};

// Skala huruf: judul 24/36, isi 18/27, daftar 16, isi kartu 13. Sama di HP dan desktop.
const h2 = "text-balance text-center text-2xl font-bold leading-9";
const teks = "text-lg leading-[27px]";

function Tombol({ children }: { children: ReactNode }) {
  return (
    <a href="/daftar" className="tombol-daftar mt-6 w-full !whitespace-normal text-center">
      {children}
    </a>
  );
}

function Daftar({ isi }: { isi: ReactNode[] }) {
  return (
    <ul className="space-y-2.5 text-left text-base leading-[1.2rem]">
      {isi.map((t, i) => (
        <li key={i} className="flex gap-3">
          <CircleCheck className="h-5 w-5 shrink-0 text-[#004ca9]" aria-hidden />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** Paragraf surat, rata tengah. */
function P({ children }: { children: ReactNode }) {
  return <p className={`${teks} mt-4 text-balance text-center`}>{children}</p>;
}

/** Kalimat penegas di akhir bagian. */
function Tegas({ children }: { children: ReactNode }) {
  return <p className="mt-6 text-balance text-center text-lg font-bold leading-[27px]">{children}</p>;
}

function Kotak({ children }: { children: ReactNode }) {
  return <div className="mt-6 bg-[#fff8e6] p-6">{children}</div>;
}

/** Kartu putih berbayang dengan label kecil, untuk tahapan dan kekuatan. */
function Kartu({ label, judul, children }: { label: string; judul: string; children: ReactNode }) {
  return (
    <li className="rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_10px_30px_-14px_rgba(0,39,90,.22)]">
      <span className="inline-block rounded-full bg-[#e9f1fc] px-2.5 py-0.5 text-xs font-semibold leading-[18px] text-[#004ca9]">{label}</span>
      <h3 className="mt-2 text-base font-bold leading-6">{judul}</h3>
      <div className="mt-2 text-[13px] leading-[19.5px] text-slate-700">{children}</div>
    </li>
  );
}

export default async function Home() {
  const harga = await getHarga().then(formatRupiah).catch(() => null);

  return (
    <div className="beranda bg-[#f5f7fb] text-[#333]">
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <div className="mx-auto max-w-[560px] bg-white shadow-[0_0_24px_rgba(0,39,90,.14)]">
        <nav aria-label="Navigasi utama" className="flex items-center justify-between px-5 py-3">
          <Link href="/landing" className="rounded">
            <Image src="/logo.png" alt={SITE_NAME} width={400} height={108} priority className="h-8 w-auto" />
          </Link>
          <a href="/login" className="rounded border border-[#333] px-4 py-1.5 text-sm font-semibold transition-colors hover:bg-[#333] hover:text-white">
            Masuk
          </a>
        </nav>

        <main className="space-y-12 px-5 pb-12 pt-5">
          <header id="hero">
            <p className="text-center text-base font-bold text-[#004ca9]">Pulang Jadi Sajang</p>
            <h1 className="mt-2 text-balance text-center text-2xl font-bold leading-9">
              Jangan pulang hanya membawa tabungan.{" "}
              Pulanglah dengan bisnis dan sumber penghasilan!
            </h1>
            <p className="mt-4 text-balance text-center text-base leading-6">
              <span className="stabilo font-bold">Siapkan dari sekarang, selagi masih di Korea.</span>{" "}
              Dari pekerja di Korea menjadi pengusaha sukses di Indonesia.
            </p>
            <Poster className="mt-5 block h-auto w-full" />
            <Tombol>Daftar sekarang</Tombol>
          </header>

          <section>
            <p className={`${teks} text-balance text-center`}>
              Sudah bertahun-tahun bekerja di Korea. Mengumpulkan uang, menabung, berjuang, dan
              berkorban jauh dari keluarga.
            </p>
            <P>Tapi pernahkah terpikir?</P>
            <h2 className={`${h2} mt-6`}>
              Ketika kontrak kerja selesai dan waktunya pulang ke Indonesia, dari mana penghasilanmu
              selanjutnya?
            </h2>
            <ul className="mt-6 space-y-4 text-center text-lg leading-[27px]">
              {pertanyaan.map((t) => <li key={t} className="text-balance">{t}</li>)}
            </ul>
            <div className="mt-8 border-t border-[#333] pt-4">
              <P>
                Jangan sampai semua perjuanganmu di Korea tidak memiliki kelanjutan yang lebih baik.{" "}
                <b className="text-[#0b0f17]">Sekarang waktunya mempersiapkan masa depan!</b>
              </P>
              <P>
                <b className="text-[#0b0f17]">Pulang Jadi Sajang</b> hadir untuk membantu WNI di Korea
                mempersiapkan bisnis di Indonesia, bahkan sebelum mereka kembali ke tanah air.
              </P>
            </div>
            <Tegas>
              Bukan sekadar pulang kampung. Tetapi pulang dengan{" "}
              <span className="stabilo">bisnis, sumber penghasilan, dan masa depan yang lebih baik.</span>
            </Tegas>
          </section>

          <section>
            <h2 className={h2}>Bayangkan jika saat pulang nanti...</h2>
            <Kotak><Daftar isi={bayangkan} /></Kotak>
            <P>
              Bahkan, target besarnya adalah membangun penghasilan bisnis yang sebanding atau lebih
              tinggi dari penghasilanmu ketika bekerja di Korea.
            </P>
            <Tegas>
              Bukan sekadar pulang membawa uang hasil kerja. Tetapi pulang membawa{" "}
              <span className="stabilo">mesin penghasilan untuk masa depan.</span>
            </Tegas>
            <Tombol>Oke, saya mau siap sebelum pulang!</Tombol>
          </section>

          <section>
            <h2 className={h2}>Masalahnya, membangun bisnis sendiri tidak mudah...</h2>
            <P>Mungkin kamu pernah berpikir:</P>
            <ul className="mt-6 space-y-3">
              {isiKepala.map((t, i) => (
                <li key={t} className={`w-fit max-w-[88%] rounded-2xl bg-[#e9f1fc] px-4 py-2.5 text-base leading-6 ${i % 2 ? "ml-auto rounded-br-sm" : "rounded-bl-sm"}`}>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <P>
                <b className="text-[#0b0f17]">Semua itu adalah kekhawatiran yang wajar.</b> Karena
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
          </section>

          <section id="program">
            <p className="text-center text-lg font-bold text-[#004ca9]">Kenapa Pulang Jadi Sajang berbeda?</p>
            <h2 className={`${h2} mt-3`}>Bukan sekadar kelas bisnis. Ini adalah ekosistem pendampingan bisnis!</h2>
            <P>
              Banyak program edukasi bisnis memberikan materi, video pembelajaran, dan kelas pelatihan.
              Setelah kelas selesai, peserta seringkali harus berjuang sendiri untuk menerapkan apa
              yang sudah dipelajari.
            </P>
            <P>
              <b className="text-[#0b0f17]">JadiSajang.com menawarkan pendekatan yang berbeda.</b> Kamu
              tidak hanya mendapatkan ilmu, tetapi juga didampingi dalam proses membangun dan
              menjalankan bisnis.
            </P>
            <Kotak>
              <p className="text-lg font-bold leading-[27px]">
                Mentor bukan hanya hadir untuk mengajar. Mentor hadir untuk menemani perjalanan
                bisnismu.
              </p>
              <p className="mt-4 text-lg leading-[27px]">
                Mulai dari aktivitas harian, evaluasi mingguan, pengembangan bulanan, hingga
                perencanaan dan pertumbuhan tahunan.
              </p>
              <p className="mb-4 mt-6 text-lg font-bold">Melalui:</p>
              <Daftar isi={pendampingan.map(([nama, isi]) => <><b>{nama}:</b> {isi}</>)} />
            </Kotak>
            <Tegas>Bukan hanya diajari bagaimana caranya, tetapi ditemani dalam proses melakukannya.</Tegas>
            <P>
              Kamu tidak membeli sekadar materi pembelajaran. Kamu mendapatkan ekosistem untuk
              bertumbuh menjadi pengusaha.
            </P>
          </section>

          <section id="mentor">
            <h2 className={h2}>Dibina langsung oleh Kang Gilar dan belasan mentor bisnis!</h2>
            <P>Belajar dari praktisi. Dibimbing oleh mentor. Bertumbuh bersama komunitas.</P>
            <P>Kamu akan mendapatkan pembinaan dari:</P>
            <div className="relative mx-auto mt-6 max-w-[340px]">
              <Image src="/mentor/gilar.webp" alt="Kang Gilar Budi Raharja" width={780} height={1140} sizes="340px" className="block h-auto w-full" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-white to-transparent" />
            </div>
            <h3 className="relative -mt-8 text-center text-2xl font-bold leading-9">Kang Gilar Budi Raharja</h3>
            <p className="mt-3 text-balance text-center text-lg font-semibold leading-7">
              Business Mentor, Founder &amp; Entrepreneur Indonesia-Korea
            </p>
            <P>
              Bukan hanya mengajarkan teori bisnis, Kang Gilar memiliki pengalaman langsung membangun
              dan mengembangkan berbagai usaha dan proyek bisnis di Indonesia maupun Korea Selatan.
            </P>
            <P>Di antaranya melalui portofolio dan ekosistem usaha seperti:</P>
            <div className="mt-6 space-y-4">
              {usahaPerBidang.map(([bidang, usaha]) => (
                <fieldset key={bidang} className="min-w-0 rounded-2xl border-2 border-slate-300 px-5 pb-5 pt-2">
                  <legend className="mx-auto px-3 font-semibold text-slate-600">{bidang}</legend>
                  <div className={`grid gap-5 text-center ${usaha.length > 1 ? "sm:grid-cols-2" : ""}`}>
                    {usaha.map(([nama, isi]) => (
                      <div key={nama}>
                        <p className="text-lg font-bold leading-[27px]">{nama}</p>
                        <p className="mt-1 text-balance leading-6 text-slate-700">{isi}</p>
                      </div>
                    ))}
                  </div>
                </fieldset>
              ))}
            </div>
            <P>Serta berbagai pengembangan bisnis, komunitas, dan platform digital lainnya.</P>

            <div className="mt-10 bg-[#00275a] p-6 text-white ">
              <h3 className="text-lg font-bold leading-[27px]">Track record pembinaan bisnis</h3>
              <p className="mt-3 text-lg leading-[27px] text-white/90">
                Telah membina ratusan calon pengusaha dan pelaku bisnis yang berhasil membangun serta
                mengembangkan sumber penghasilan.
              </p>
              <p className="mt-4 text-lg leading-[27px] text-white/90">
                Dari mereka yang memulai tanpa pengalaman bisnis, hingga yang berhasil mengembangkan
                bisnis dengan pencapaian penghasilan:
              </p>
              <ul className="mt-4 text-lg font-bold leading-[27px]">
                <li>Jutaan rupiah per bulan.</li>
                <li>Puluhan juta rupiah per bulan.</li>
                <li>Bahkan di atas Rp100 juta per bulan.</li>
              </ul>
              <p className="mt-4 text-lg leading-[27px] text-white/90">Baik di Indonesia maupun Korea Selatan.</p>
              <p className="mt-4 border-t border-white/30 pt-4 leading-7 text-white/90">
                Pencapaian tersebut merupakan hasil perjalanan masing-masing binaan, bukan janji atau
                jaminan penghasilan bagi setiap peserta.
              </p>
            </div>

            <h3 className="mt-14 text-balance text-center text-2xl font-bold leading-9">
              Didukung belasan mentor lainnya!
            </h3>
            <P>
              Perjalanan bisnismu tidak hanya didampingi oleh satu orang. Ada belasan mentor lainnya
              yang turut mendukung proses pembelajaran, pengembangan, dan pertumbuhan bisnismu.
            </P>
            <P>
              <b className="text-[#0b0f17]">Pendampingan tidak berhenti setelah kelas selesai.</b> Mentor
              akan terus mendampingi sepanjang kamu membutuhkan dukungan dalam perjalanan bisnismu.
            </P>
            <P>
              Kamu memiliki tempat untuk bertanya, berdiskusi, mengevaluasi, mencari solusi, dan
              mengembangkan strategi.
            </P>
            <Tombol>Saya mau dibimbing Kang Gilar!</Tombol>
          </section>

          <section id="kekuatan">
            <h2 className={h2}>7 kekuatan bisnis yang tidak perlu kamu bangun sendirian</h2>
            <P>
              Kami mempersiapkan ekosistem bisnis agar kamu bisa lebih fokus pada aktivitas pemasaran,
              penjualan, pengembangan jaringan, dan pertumbuhan bisnis.
            </P>
            <ol className="mt-6 space-y-4">
              {kekuatanLengkap.map(([judul, isi], i) => (
                <Kartu key={judul} label={`Kekuatan ${i + 1}`} judul={judul}>
                  {isi.map((t) => <p key={t} className="mt-1.5">{t}</p>)}
                </Kartu>
              ))}
            </ol>
            <Tegas>Semua dirancang agar kamu bisa lebih fokus menjalankan dan mengembangkan bisnis.</Tegas>
          </section>

          <section>
            <h2 className={h2}>Bisnis bisa dijalankan online maupun offline!</h2>
            <Tegas>Tidak harus menunggu pulang ke Indonesia untuk memulai.</Tegas>
            <P>
              Salah satu keunggulan ekosistem bisnis ini adalah fleksibilitas dalam menjalankannya.
            </P>
            <div className="mt-8 grid gap-10 sm:grid-cols-2 sm:gap-8">
              {jalur.map((j) => (
                <div key={j.judul}>
                  <h3 className="border-b-2 border-[#0b0f17] pb-2 text-lg font-bold leading-[27px]">{j.judul} business</h3>
                  <p className="mb-4 mt-3 leading-7 text-slate-700">{pengantarJalur[j.judul]}</p>
                  <Daftar isi={j.isi.map((t) => `${t}.`)} />
                </div>
              ))}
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
          </section>

          <section id="tahapan">
            <h2 className={h2}>Bangun bisnisnya sebelum pulang. Lanjutkan setelah tiba di Indonesia.</h2>
            <ol className="mt-6 space-y-4">
              {tahapan.map((t, i) => (
                <Kartu key={t.judul} label={`Tahap ${i + 1}`} judul={t.judul}>
                  <div className={`mt-3 rounded-xl px-8 pt-5 ${t.tahap === "buka" ? "bg-[#004ca9]" : "bg-[#e9f1fc]"}`}>
                    <Toko tahap={t.tahap} nama="Buka Hari Ini" className="mx-auto block h-auto w-full max-w-[240px]" />
                  </div>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5">
                    {t.isi.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </Kartu>
              ))}
            </ol>
            <p className="mt-10 text-balance text-center text-lg font-bold leading-[27px]">
              Tujuannya sederhana: ketika kamu pulang ke Indonesia, <span className="stabilo">kamu tidak kembali ke titik nol.</span>
            </p>
          </section>

          <section>
            <h2 className={h2}>Berapa penghasilan yang ingin kamu miliki setelah pulang?</h2>
            <P>
              Selama bekerja di Korea, mungkin kamu sudah terbiasa mendapatkan penghasilan belasan
              hingga puluhan juta rupiah setiap bulan.
            </P>
            <Tegas>Mengapa setelah pulang harus puas dengan penghasilan yang jauh lebih kecil?</Tegas>
            <P>Bagaimana jika kamu mulai membangun bisnis dengan target:</P>
            <Kotak><Daftar isi={target} /></Kotak>
            <P>
              Tentu hasil bisnis bergantung pada usaha, strategi, konsistensi, dan kondisi pasar. Tidak
              ada jaminan bahwa setiap orang akan mencapai nominal penghasilan yang sama.
            </P>
            <P>
              Tetapi kamu bisa mempersiapkan diri dengan sistem, mentor, produk, dan lingkungan bisnis
              yang mendukung perjalananmu.
            </P>
            <Tegas>
              Jangan hanya menghitung berapa uang yang bisa kamu kumpulkan selama di Korea. Mulailah
              menghitung{" "}
              <span className="stabilo">berapa penghasilan yang bisa kamu bangun setelah pulang.</span>
            </Tegas>
          </section>

          {TESTIMONI.length > 0 && (
            <section id="testimoni">
              <h2 className={h2}>Kata mereka yang sudah ikut</h2>
              <ul className="mt-8 space-y-4">
                {TESTIMONI.map((t) => (
                  <li key={t.nama} className="rounded-xl bg-[#e9f1fc] p-6">
                    <p className="text-lg leading-[27px]">{t.isi}</p>
                    <p className="mt-3 font-bold">{t.nama}</p>
                    <p className="text-sm text-slate-600">{t.usaha}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h2 className={h2}>Siapa yang sebaiknya bergabung?</h2>
            <P>Pulang Jadi Sajang cocok bagi:</P>
            <div className="mt-6"><Daftar isi={cocok} /></div>
            <Tegas>Tidak harus sudah menjadi pengusaha. Tidak harus sudah berpengalaman.</Tegas>
            <P>
              Yang terpenting adalah memiliki kemauan belajar, komitmen, dan keseriusan untuk membangun
              masa depan.
            </P>
          </section>

          <section>
            <h2 className={h2}>Jangan tunggu sampai pulang baru mulai berpikir bisnis!</h2>
            <P>
              Kesalahan yang sering terjadi adalah baru memikirkan bisnis setelah tiba di Indonesia.
            </P>
            <P>
              Ketika sudah pulang, tabungan mulai digunakan untuk kebutuhan hidup. Waktu berjalan,
              sementara bisnis belum juga dimulai.
            </P>
            <Tegas>Mengapa tidak mempersiapkannya dari sekarang?</Tegas>
            <Kotak>
              <p className="mb-6 text-lg leading-[27px]">
                Bayangkan ketika teman-temanmu baru mulai mencari ide bisnis setelah pulang, kamu
                justru sudah memiliki pengetahuan, mentor, jaringan, produk, dan pondasi bisnis yang
                telah dipersiapkan.
              </p>
              <Daftar
                isi={[
                  "Kamu sudah mengenal sistemnya.",
                  "Kamu sudah memiliki komunitasnya.",
                  "Kamu sudah tahu harus melakukan apa.",
                  <b key="sendirian">Dan yang paling penting, kamu tidak sendirian dalam menjalankannya.</b>,
                ]}
              />
            </Kotak>
          </section>

          <section className="-mx-5 bg-[#00275a] px-5 py-10 text-center text-white">
            <p className="text-lg font-bold text-[#ffd633]">Pulang Jadi Sajang</p>
            <h2 className={`${h2} mt-3`}>
              Saatnya mengubah perjuangan di Korea menjadi kesuksesan bisnis di Indonesia!
            </h2>
            <p className="mt-6 text-balance text-lg leading-[27px] text-white/90">
              Kamu sudah berjuang jauh dari keluarga untuk membangun kehidupan yang lebih baik. Sudah
              saatnya mempersiapkan langkah berikutnya.
            </p>
            <p className="mt-4 text-balance text-lg leading-[27px] text-white/90">
              Jangan hanya pulang membawa hasil kerja bertahun-tahun.
            </p>
            <p className="mt-8 text-balance text-2xl font-bold leading-9">
              Pulanglah dengan bisnis. Pulanglah dengan sumber penghasilan. Pulanglah sebagai{" "}
              <span className="stabilo">sajang!</span>
            </p>
            <h3 className="mt-12 text-balance text-2xl font-bold leading-9">
              Mulai persiapkan bisnismu sekarang!
            </h3>
            <p className="mt-4 text-balance text-lg leading-[27px] text-white/90">
              Pelajari bagaimana mentor, komunitas, produk, brand, perusahaan, business tools, dan
              support system JadiSajang.com dapat membantumu mempersiapkan bisnis di Indonesia.
            </p>
            <a href="#biaya" className="tombol-daftar mt-8 w-full !whitespace-normal text-center">
              Lihat peluang &amp; cara bergabung sekarang
            </a>
            <p className="mt-6 text-balance font-semibold leading-7">
              Jangan tunggu kontrak kerja selesai. Masa depanmu mulai dipersiapkan hari ini.
            </p>
          </section>

          <section id="biaya" className="scroll-mt-6">
            <h2 className={h2}>Cara bergabung</h2>
            <div className="mt-6 bg-[#fff8e6] p-6">
              {harga && (
                <div className="mb-7 border-b-2 border-dashed border-slate-300 pb-7 text-center">
                  <p className="text-lg font-semibold">Biaya aktivasi</p>
                  <p className="text-2xl font-bold leading-9 text-[#004ca9]">{harga}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Saat transfer, nominalnya ditambah kode unik maksimal Rp99.
                  </p>
                </div>
              )}
              <Daftar isi={struk} />
              <ol className="mt-6 space-y-3 border-t border-slate-300 pt-5">
                {caraGabung.map(([judul, isi], i) => (
                  <li key={judul} className="flex gap-3 text-base leading-6">
                    <span className="w-5 shrink-0 font-bold text-[#004ca9]">{i + 1}</span>
                    <span><b>{judul}.</b> {isi}</span>
                  </li>
                ))}
              </ol>
              <Tombol>Daftar sekarang</Tombol>
            </div>
          </section>

          <section id="faq">
            <h2 className={h2}>Masih ragu? Baca ini dulu.</h2>
            <div className="mt-8 divide-y divide-slate-300 border-y border-slate-300">
              {FAQ_ITEMS.map((f) => (
                <details key={f.question} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-base font-bold leading-[26px] [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <Plus className="h-5 w-5 shrink-0 text-[#004ca9] transition-transform group-open:rotate-45" strokeWidth={3} aria-hidden />
                  </summary>
                  <p className="pb-4 text-base leading-[26px]">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </main>

        <footer id="penutup" className="bg-[#004ca9] px-5 py-10 text-center text-white">
          <p className="text-2xl font-bold leading-9">JadiSajang.com</p>
          <p className="mt-3 text-balance text-lg leading-[27px]">
            Bukan sekadar belajar bisnis. Dibimbing sampai bisa menjalankan dan mengembangkan bisnis.
          </p>
          <div className="mx-auto max-w-[420px]"><Tombol>Daftar sekarang</Tombol></div>
          <p className="mt-10 text-sm leading-6 text-white/90">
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
