import { redirect } from "next/navigation";
import { requirePeserta } from "@/lib/guard";
import prisma from "@/lib/db";
import { getGrupUmum } from "@/lib/grup";
import { DEFAULT_ARAHAN, getKontenPeserta } from "@/lib/jadwal";
import { getHarga, getRekening, pastikanKodeBayar, ringkasPembayaran } from "@/lib/pembayaran";
import PesertaFlow from "./PesertaFlow";
import StatusVerifikasi from "./StatusVerifikasi";
import KartuAktivasi from "./KartuAktivasi";
import LogoutButton from "./LogoutButton";
import ThemeToggle from "./ThemeToggle";
export const dynamic = "force-dynamic";

export default async function PesertaPage() {
  // Halaman dirender bersamaan dengan layout, jadi sesi yang sudah mati harus dicek di sini juga.
  const peserta = await requirePeserta();
  if (!peserta) redirect("/api/sesi-berakhir");
  const { id } = peserta;
  const [konten, p, jadwalAktif, waitinglist, pembayaranTerakhir, rekening, harga] =
    await Promise.all([
      getKontenPeserta(),
      prisma.pendaftaran.findUnique({
        where: { id },
        select: {
          nama: true,
          whatsapp: true,
          email: true,
          kabupaten: true,
          provinsi: true,
          status: true,
          ide: true,
          wilayah: true,
          aksesAktifAt: true,
          kodeBayar: true,
          batasBayarAt: true,
          videoSelesaiAt: true,
          konsultasiAt: true,
          posisiKonsultasi: true,
          fotoProfil: true,
          jenisKelamin: true,
        },
      }),
      // Jadwal aktif atau BP sudah diikuti (selesai). Peserta yang tidak hadir BP kembali ke langkah pilih jadwal.
      prisma.jadwalSesi.findFirst({
        where: { pendaftaranId: id, status: { in: ["menunggu", "dikonfirmasi", "selesai"] } },
        select: { id: true },
      }),
      prisma.waitinglist.findFirst({
        where: { pendaftaranId: id, status: { in: ["menunggu", "diproses"] } },
        select: { id: true },
      }),
      prisma.pembayaranKonsultasi.findFirst({
        where: { pendaftaranId: id },
        orderBy: { id: "desc" },
      }),
      getRekening(),
      getHarga(),
    ]);
  const nama = p?.nama || "Peserta";
  // Data lama mungkin punya konsultasiAt dari checkout Rp29.900: tanpa posisi,
  // peserta tetap harus mengisi konfirmasi posisi terlebih dahulu.
  const konsultasiSelesai = !!p?.konsultasiAt && !!p?.posisiKonsultasi;
  const jadwalSelesai = !!jadwalAktif || !!waitinglist;
  const grupUmum = await getGrupUmum();
  // Akses member sudah diverifikasi admin lewat aksesAktifAt (satu-satunya pembayaran).
  const aksesAktif = !!p?.aksesAktifAt;
  const statusBayar = pembayaranTerakhir?.status ?? "";
  // Bukti sudah dikirim tetapi belum disetujui: tampil card status, semua tetap terkunci.
  const menungguVerifikasi = !aksesAktif && statusBayar === "menunggu";
  // Belum bayar / bukti ditolak: tampil card aktivasi dengan popup pembayaran.
  const perluBayar = !aksesAktif && !menungguVerifikasi;
  const pembayaranRingkas = ringkasPembayaran(pembayaranTerakhir);
  // Kode unik transaksi untuk berita transfer (data lama dibuatkan saat dibutuhkan).
  const kodeBayar =
    perluBayar && p ? await pastikanKodeBayar(id) : (p?.kodeBayar ?? "");

  return (
    <div className="min-h-screen">
      {/* Header (desktop). Di HP diganti sapaan & app bar ala aplikasi di PesertaFlow. */}
      <header className="sticky top-0 z-30 hidden border-b border-slate-200 bg-white lg:block dark:border-[#27272a] dark:bg-[#0e0e10]">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Akademi #JadiSajang" className="h-9 w-auto dark:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-gelap.png" alt="Akademi #JadiSajang" className="hidden h-9 w-auto dark:block" />
            <p className="border-l-2 border-slate-200 pl-4 text-sm font-bold text-slate-600 dark:border-[#27272a] dark:text-slate-300">
              Ruang member
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-32 pt-5 sm:px-6 lg:pb-12 lg:pt-12">
        <PesertaFlow
          atas={
            <>
        {menungguVerifikasi && pembayaranTerakhir && (
          <StatusVerifikasi createdAt={pembayaranTerakhir.createdAt.toISOString()} />
        )}

        {perluBayar && p && (
          <KartuAktivasi
            nama={nama}
            whatsapp={p.whatsapp}
            email={p.email}
            rekening={rekening}
            grupUmum={grupUmum}
            pembayaran={pembayaranRingkas}
            kodeBayar={kodeBayar}
            harga={harga}
            batasBayarAt={p.batasBayarAt?.toISOString() ?? null}
          />
        )}

            </>
          }
          videoUrl={konten.videoUrl}
          thumbnailUrl={konten.thumbnailUrl}
          materi={konten.materi}
          arahan={konten.arahan && konten.arahan !== DEFAULT_ARAHAN ? konten.arahan : ""}
          fotoUrl={p?.fotoProfil ?? null}
          jenisKelamin={p?.jenisKelamin ?? null}
          videoSelesai={!!p?.videoSelesaiAt}
          konsultasiSelesai={konsultasiSelesai}
          posisi={p?.posisiKonsultasi ?? null}
          jadwalSelesai={jadwalSelesai}
          grupUmum={grupUmum}
          terkunci={!aksesAktif}
          nama={nama}
          kontak={{
            whatsapp: p?.whatsapp ?? "",
            email: p?.email ?? "",
            wilayah: p?.wilayah ?? "",
          }}
        />
      </main>
    </div>
  );
}