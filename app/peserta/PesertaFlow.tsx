"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  AlertCircle,
  ArrowRight,
  CalendarClock,
  Check,
  ChevronLeft,
  ChevronRight,
  Home,
  Layers,
  Lock,
  Mail,
  Megaphone,
  MapPin,
  Phone,
  Play,
  PlayCircle,
  User,
  UserRound,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import LogoutButton from "./LogoutButton";
import ProfilButton from "./ProfilButton";
import VideoWajib from "./VideoWajib";
import VideoMateri, { Thumbnail } from "./VideoMateri";
import ThemeToggle from "./ThemeToggle";
import InstallApp from "./InstallApp";
import FotoProfil, { Avatar } from "./FotoProfil";
import type { VideoMateri as VideoMateriItem } from "@/lib/video-materi";
import JadwalSesi from "./JadwalSesi";
import { POSISI_OPSI } from "@/lib/posisi";
import Bentuk, { type JenisBentuk } from "./Bentuk";
import Toko, { type TahapToko } from "@/components/beranda/Toko";

export type Grup = { nama: string; deskripsi: string; url: string }[];

type Tab = "beranda" | "video" | "konsultasi" | "grup" | "profil";

type Popup = "posisi" | "jadwal" | "selamat" | null;

/** Judul app bar HP per halaman. */
const JUDUL_TAB: Record<Tab, string> = {
  beranda: "Beranda",
  video: "Video pengarahan",
  konsultasi: "Konsultasi lanjutan",
  grup: "Komunitas #JadiSajang",
  profil: "Profil saya",
};

type Kontak = {
  whatsapp: string;
  email: string;
  wilayah: string;
};

const WILAYAH_LABEL: Record<string, string> = {
  jabodetabek: "Jabodetabek",
  luar_jabodetabek: "Luar Jabodetabek",
  luar_negeri: "Luar Negeri",
};

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004ca9] focus-visible:ring-offset-2";

/* ---------- Modal ---------- */

function Modal({
  title,
  children,
  onClose,
  size = "md",
}: {
  title: string;
  children: ReactNode;
  onClose?: () => void;
  size?: "md" | "lg";
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 backdrop-blur-sm sm:items-center sm:overflow-y-auto sm:p-4"
      onClick={(e) => e.target === e.currentTarget && onClose?.()}
    >
      {/* HP: bottom sheet. Layar lebar: dialog di tengah. */}
      <div
        className={`relative max-h-[92vh] w-full overflow-y-auto rounded-t-[28px] bg-white px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-3 shadow-xl dark:bg-[#0e0e10] sm:my-4 sm:max-h-none sm:overflow-visible sm:rounded-lg sm:p-6 ${
          size === "lg" ? "sm:max-w-2xl" : "sm:max-w-md"
        }`}
      >
        <span aria-hidden="true" className="mx-auto mb-4 block h-1.5 w-10 rounded-full bg-slate-200 dark:bg-zinc-700 sm:hidden" />
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Tutup"
            className={`absolute right-3 top-5 grid h-8 w-8 place-items-center rounded-full text-slate-500 sm:top-3 sm:rounded-lg dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-zinc-800 ${FOCUS}`}
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <h2 className="pr-8 text-lg font-semibold text-[#0b0f17] dark:text-slate-50">{title}</h2>
        {children}
      </div>
    </div>
  );
}

/* ---------- Bagian kecil ---------- */

const WaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-[#1B9A4B]" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.86 9.86 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
  </svg>
);

function GrupList({ grup, terkunci = false }: { grup: Grup; terkunci?: boolean }) {
  return (
    <ul className="divide-y divide-slate-200 dark:divide-[#27272a] rounded-lg border border-slate-200 dark:border-[#27272a]">
      {grup.map((g) => (
        <li
          key={g.nama}
          className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#0b0f17] dark:text-slate-50">{g.nama}</p>
            <p className="mt-0.5 text-sm leading-6 text-slate-600 dark:text-slate-300">{g.deskripsi}</p>
          </div>
          {terkunci ? (
            <span className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-[#27272a] bg-slate-50 dark:bg-[#1c1c1f]/60 px-4 py-2 text-sm font-medium text-slate-400 dark:text-slate-500">
              <Lock className="h-4 w-4" /> Terkunci
            </span>
          ) : g.url ? (
            <a
              href={g.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-zinc-600 bg-white dark:bg-[#0e0e10] px-4 py-2 text-sm font-medium text-[#0b0f17] dark:text-slate-50 hover:bg-slate-50 dark:hover:bg-zinc-800/60 ${FOCUS}`}
            >
              <WaIcon /> Gabung grup
            </a>
          ) : (
            <p className="shrink-0 text-sm text-slate-500 dark:text-slate-400">Link akan dibagikan admin</p>
          )}
        </li>
      ))}
    </ul>
  );
}

type StepState = "done" | "active" | "locked";

function Step({
  no,
  title,
  state,
  status,
  last,
  hideMobile,
  children,
}: {
  no: number;
  title: string;
  state: StepState;
  status?: string;
  last?: boolean;
  /** Di mobile hanya satu bagian tampil sesuai tab bawah. */
  hideMobile?: boolean;
  children: ReactNode;
}) {
  const marker =
    state === "done"
      ? "bg-[#004ca9] text-white"
      : state === "active"
        ? "bg-[#004ca9] text-white"
        : "border-2 border-slate-300 dark:border-zinc-600 bg-white dark:bg-[#0e0e10] text-slate-400 dark:text-slate-500";

  return (
    <li
      className={`relative gap-4 pb-0 lg:flex lg:pb-10 lg:last:pb-0 ${
        hideMobile ? "hidden" : "block"
      }`}
    >
      {!last && (
        <span
          aria-hidden="true"
          className={`absolute left-5 top-11 -ml-px hidden h-[calc(100%-2.75rem)] w-0.5 lg:block ${
            state === "done" ? "bg-[#004ca9]" : "bg-slate-300 dark:bg-zinc-700"
          }`}
        />
      )}
      <span
        className={`relative hidden h-10 w-10 shrink-0 place-items-center rounded-full text-base font-extrabold lg:grid ${marker}`}
      >
        {state === "done" ? <Check className="h-4 w-4" strokeWidth={3} /> : no}
      </span>
      <div className="min-w-0 flex-1 lg:rounded-2xl lg:bg-white lg:p-6 lg:[box-shadow:0_10px_30px_-18px_rgba(0,39,90,.45)] lg:dark:bg-[#0e0e10]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          {/* Di HP judul tampil di app bar atas; di sini cukup status. */}
          <h2
            className={`hidden text-xl font-extrabold tracking-tight lg:block ${
              state === "locked" ? "text-slate-500 dark:text-slate-400" : "text-[#0b0f17] dark:text-slate-50"
            }`}
          >
            {title}
          </h2>
          {status && (
            <span
              className={`text-sm text-slate-500 dark:text-slate-400 max-lg:inline-flex max-lg:items-center max-lg:gap-1.5 max-lg:rounded-full max-lg:px-3 max-lg:py-1 max-lg:text-xs max-lg:font-semibold ${
                state === "done"
                  ? "max-lg:bg-emerald-50 max-lg:text-emerald-700 max-lg:dark:bg-emerald-500/10 max-lg:dark:text-emerald-400"
                  : state === "active"
                    ? "max-lg:bg-[#004ca9]/10 max-lg:text-[#004ca9] max-lg:dark:bg-sky-400/15 max-lg:dark:text-sky-400"
                    : "max-lg:bg-white max-lg:text-slate-500 max-lg:ring-1 max-lg:ring-slate-200 max-lg:dark:bg-[#0e0e10] max-lg:dark:ring-[#27272a]"
              }`}
            >
              {state === "done" ? (
                <Check className="h-3.5 w-3.5 lg:hidden" strokeWidth={3} />
              ) : state === "locked" ? (
                <Lock className="h-3.5 w-3.5 lg:hidden" />
              ) : null}
              {status}
            </span>
          )}
        </div>
        <div className="mt-3 max-lg:rounded-2xl max-lg:bg-white max-lg:p-4 max-lg:[box-shadow:0_10px_30px_-18px_rgba(0,39,90,.45)] max-lg:dark:bg-[#0e0e10]">
          {children}
        </div>
      </div>
    </li>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 py-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" aria-hidden="true" />
      <div className="min-w-0">
        <dt className="text-sm text-slate-500 dark:text-slate-400">{label}</dt>
        <dd className="truncate text-sm font-medium text-[#0b0f17] dark:text-slate-50" title={value}>
          {value || "-"}
        </dd>
      </div>
    </div>
  );
}

/** Ringkasan data yang sudah dikonfirmasi, dipakai di langkah & popup meeting lanjutan. */
function RingkasanMeeting({
  nama,
  kontak,
  posisi,
}: {
  nama: string;
  kontak: Kontak;
  posisi: string;
}) {
  return (
    <section className="rounded-lg border border-slate-200 dark:border-[#27272a] bg-slate-50/70 dark:bg-[#1c1c1f]/60 p-3">
      <h3 className="text-sm font-semibold text-[#0b0f17] dark:text-slate-50">Data meeting lanjutan</h3>
      <dl className="mt-1 divide-y divide-slate-100 dark:divide-[#27272a] px-1">
        <InfoRow icon={User} label="Nama" value={nama} />
        <InfoRow icon={Phone} label="WhatsApp" value={kontak?.whatsapp ?? ""} />
        <InfoRow icon={Mail} label="Email" value={kontak?.email ?? ""} />
        <InfoRow
          icon={MapPin}
          label="Wilayah"
          value={WILAYAH_LABEL[kontak?.wilayah ?? ""] || kontak?.wilayah || "-"}
        />
        <InfoRow icon={Check} label="Posisi" value={posisi} />
      </dl>
    </section>
  );
}

/* ---------- Halaman utama ---------- */

export default function PesertaFlow({
  videoUrl,
  thumbnailUrl,
  materi = [],
  arahan = "",
  fotoUrl = null,
  jenisKelamin = null,
  videoSelesai,
  konsultasiSelesai,
  posisi,
  jadwalSelesai,
  grupUmum,
  terkunci,
  nama,
  kontak,
  atas,
}: {
  atas?: ReactNode;
  videoUrl: string;
  thumbnailUrl?: string;
  /** Video materi tambahan (jumlah bebas; item tanpa video disembunyikan). */
  materi?: VideoMateriItem[];
  /** Catatan dari admin (kosong = teks bawaan, tidak ditampilkan di beranda HP). */
  arahan?: string;
  /** Foto profil peserta; null = tampil inisial nama. */
  fotoUrl?: string | null;
  jenisKelamin?: string | null;
  videoSelesai: boolean;
  /** Konfirmasi posisi konsultasi lanjutan sudah dikirim. */
  konsultasiSelesai: boolean;
  posisi: string | null;
  /** Peserta sudah mengirim jadwal atau masuk waitinglist. */
  jadwalSelesai: boolean;
  /** Grup umum Komunitas #JadiSajang, ditampilkan ke semua peserta. */
  grupUmum: Grup[number];
  /** Bukti pembayaran sudah dikirim, tapi admin belum verifikasi. */
  terkunci: boolean;
  nama: string;
  kontak: Kontak;
}) {
  const [videoDone, setVideoDone] = useState(videoSelesai);
  const [konsultasiDone, setKonsultasiDone] = useState(konsultasiSelesai);
  const [posisiTerpilih, setPosisiTerpilih] = useState(posisi);
  const [jadwalDone, setJadwalDone] = useState(jadwalSelesai);
  const [popup, setPopup] = useState<Popup>(null);
  const [tab, setTab] = useState<Tab>("beranda");
  const [infoVideo, setInfoVideo] = useState("");
  const [pilihanPosisi, setPilihanPosisi] = useState(posisi ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [jenisSelesai, setJenisSelesai] = useState<"jadwal" | "waitinglist">("jadwal");
  /** Video sudah habis ditonton tapi progres gagal tersimpan: tampilkan tombol coba lagi. */
  const [gagalVideo, setGagalVideo] = useState(false);

  function lihatMateri() {
    setPopup(null);
    setTab("video");
    window.setTimeout(
      () => document.getElementById("materi-lanjutan")?.scrollIntoView({ behavior: "smooth", block: "start" }),
      50,
    );
  }

  async function handleVideoDone() {
    if (terkunci || videoDone) return;
    setSaving(true);
    setError("");
    setGagalVideo(false);
    try {
      const res = await fetch("/api/peserta/progres", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ aksi: "video" }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) throw new Error(json?.error || "Gagal menyimpan. Coba lagi.");
      // Video wajib selesai: langkah konsultasi dan SEMUA video materi langsung terbuka
      // (tanpa popup; status di halaman langsung berubah).
      setVideoDone(true);
    } catch (e) {
      setGagalVideo(true);
      setError(e instanceof Error ? e.message : "Gagal menyimpan progres. Coba lagi.");
    } finally {
      setSaving(false);
    }
  }

  function pindahTab(t: Tab) {
    setTab(t);
    window.scrollTo({ top: 0 });
  }

  function bukaPosisi() {
    setPilihanPosisi(posisiTerpilih ?? "");
    setError("");
    setPopup("posisi");
  }

  function bukaKonsultasi() {
    if (terkunci) return;
    if (!videoDone) {
      setInfoVideo("silahkan tonton dulu video pengarahan");
      pindahTab("video");
      return;
    }
    setInfoVideo("");
    if (!konsultasiDone) {
      bukaPosisi();
      return;
    }
    setPopup("jadwal");
  }

  async function submitPosisi(e: React.FormEvent) {
    e.preventDefault();
    if (terkunci) return;
    if (!pilihanPosisi) {
      setError("Pilih salah satu posisi terlebih dulu.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/peserta/konsultasi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ posisi: pilihanPosisi }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) throw new Error(json?.error || "Konfirmasi belum tersimpan. Coba lagi.");
      setPosisiTerpilih(pilihanPosisi);
      setKonsultasiDone(true);

      // Langsung munculkan popup jadwal meeting lanjutan sesuai kategori yang dipilih.
      setPopup("jadwal");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Konfirmasi belum tersimpan. Coba lagi.");
    } finally {
      setSaving(false);
    }
  }

  function onJadwalSelesai(jenis: "jadwal" | "waitinglist") {
    setJadwalDone(true);
    setJenisSelesai(jenis);
    setPopup("selamat");
  }

  const done = [true, videoDone, konsultasiDone && jadwalDone];
  const doneCount = done.filter(Boolean).length;

  // Saat menunggu verifikasi, tidak ada popup interaktif yang boleh muncul.
  const popupTampil = terkunci ? null : popup;
  const materiTersedia = materi.filter((m) => m.url).length;
  /** Materi lanjutan bisa ditonton: akun aktif dan video pengarahan selesai. */
  const materiTerbuka = !terkunci && videoDone;

  const stateGrup: StepState = terkunci ? "locked" : "done";
  const stateVideo: StepState = terkunci ? "locked" : videoDone ? "done" : "active";
  const stateKonsultasi: StepState = terkunci
    ? "locked"
    : konsultasiDone && jadwalDone
      ? "done"
      : videoDone
        ? "active"
        : "locked";
  const labelPosisi = POSISI_OPSI.find((o) => o.kode === posisiTerpilih)?.label ?? posisiTerpilih ?? "-";
  const posisiTampil = posisiTerpilih ? `${posisiTerpilih.toUpperCase()}. ${labelPosisi}` : labelPosisi;

  const daftarMateri = materi.filter((m) => m.url);

  const persen = Math.round((doneCount / done.length) * 100);
  const namaDepan = nama.trim().split(/\s+/)[0];
  /** Toko peserta ikut terbangun: denah, lalu rangka, lalu buka. */
  const tahapToko: TahapToko = doneCount >= done.length ? "buka" : doneCount === 2 ? "rangka" : "denah";
  const ringkasan = `${doneCount} dari ${done.length} langkah${materiTersedia > 0 ? ` • ${materiTersedia} video` : ""}`;

  /** Kartu navy "Perjalananku": bilah progres bertombol, seperti daftar kursus. */
  const kartuProgres = (
    <div className="kartu-navy flex items-center gap-4 rounded-2xl p-4 text-white">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#ffd633] text-base font-extrabold text-[#0b0f17]">
        {persen}%
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold">Perjalanan jadi sajang</p>
        <div
          role="progressbar"
          aria-label="Progres langkah"
          aria-valuenow={persen}
          aria-valuemin={0}
          aria-valuemax={100}
          className="relative my-2.5 h-1 rounded-full bg-white/30"
        >
          <span className="absolute inset-y-0 left-0 rounded-full bg-[#ffd633]" style={{ width: `${persen}%` }} />
          <span
            className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#ffd633]"
            style={{ left: `${persen}%` }}
          />
        </div>
        <p className="text-xs text-white/85">{ringkasan}</p>
      </div>
    </div>
  );

  // Kartu sorotan "Langkah berikutnya" di beranda HP.
  const sorotan: { judul: string; teks: string; icon: LucideIcon; cta?: string; aksi?: () => void } =
    terkunci
      ? {
          judul: "Aktifkan akun Anda",
          teks: "Video pengarahan, video lanjutan, dan grup terbuka setelah pembayaran diverifikasi admin.",
          icon: Lock,
        }
      : !videoDone
        ? {
            judul: "Tonton video pengarahan",
            teks: "Wajib ditonton sampai selesai untuk membuka langkah berikutnya.",
            icon: PlayCircle,
            cta: "Tonton",
            aksi: () => pindahTab("video"),
          }
        : !konsultasiDone
          ? {
              judul: "Konsultasi lanjutan",
              teks: "Konfirmasi data diri dan pilih posisi kamu saat ini.",
              icon: CalendarClock,
              cta: "Mulai",
              aksi: () => pindahTab("konsultasi"),
            }
          : !jadwalDone
            ? {
                judul: "Pilih jadwal meeting",
                teks: `Posisi kamu: ${labelPosisi}. Pilih jadwal yang masih tersedia.`,
                icon: CalendarClock,
                cta: "Pilih",
                aksi: () => pindahTab("konsultasi"),
              }
            : {
                judul: "Semua langkah selesai",
                teks: "Data sudah kami terima. Admin akan menghubungi Anda untuk info selanjutnya.",
                icon: Check,
                cta: "Detail",
                aksi: () => pindahTab("konsultasi"),
              };

  return (
    <>
      {/* HP: sapaan ala aplikasi (beranda) */}
      {tab === "beranda" && (
        <div className="mb-5 flex items-center gap-3 lg:hidden">
          <button type="button" onClick={() => pindahTab("profil")} aria-label="Buka profil" className={`shrink-0 rounded-full ${FOCUS}`}>
            <Avatar nama={nama} fotoUrl={fotoUrl} jenisKelamin={jenisKelamin} className="h-12 w-12 text-base" />
          </button>
          <h1 className="min-w-0 flex-1 leading-tight">
            <span className="block text-[13px] font-medium text-slate-500 dark:text-slate-400">Halo,</span>
            <span className="block truncate text-lg font-extrabold text-[#0b0f17] dark:text-slate-50">{namaDepan} 👋</span>
          </h1>
          <ThemeToggle bulat />
        </div>
      )}

      {/* HP: app bar untuk halaman selain beranda */}
      {tab !== "beranda" && (
        <div className="sticky top-0 z-30 -mx-4 -mt-5 mb-4 flex items-center justify-between gap-3 bg-[#e9f1fc]/90 px-4 pb-3 pt-4 backdrop-blur-xl dark:bg-[#000000]/90 sm:-mx-6 sm:px-6 lg:hidden">
          <button
            type="button"
            onClick={() => pindahTab("beranda")}
            aria-label="Kembali ke beranda"
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-[#0b0f17] dark:text-slate-100 ${FOCUS}`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <h1 className="min-w-0 truncate text-base font-semibold text-[#0b0f17] dark:text-slate-50">
            {JUDUL_TAB[tab]}
          </h1>
          <span className="shrink-0">
            <ThemeToggle bulat />
          </span>
        </div>
      )}

      <div className={tab === "beranda" ? "" : "hidden lg:block"}>
        {atas}

        {/* Sapaan (desktop): banner berwarna dengan bentuk 3D */}
        <section className="kartu-biru relative mb-8 hidden min-h-[190px] overflow-hidden rounded-[28px] px-10 py-9 text-white lg:block">
          <div className="relative z-10 max-w-xl">
            <p className="text-sm font-semibold text-white/85">Selamat datang kembali 👋</p>
            <h1 className="mt-1 break-words text-4xl font-extrabold leading-tight tracking-tight">{nama}</h1>
            <p className="mt-2 text-base leading-7 text-white/90">
              Selesaikan tiap langkah untuk memulai perjalanan bisnismu.
            </p>
            {arahan && (
              <div className="mt-4 rounded-2xl bg-white/15 px-4 py-3 text-sm leading-6 ring-1 ring-white/20">
                <p className="font-bold">Catatan dari admin</p>
                <p className="mt-0.5">{arahan}</p>
              </div>
            )}
          </div>
          <Bentuk jenis="kerucut" className="absolute -bottom-8 right-12 h-52 w-52 rotate-12" />
          <Bentuk jenis="koin" className="absolute right-64 top-4 h-24 w-24" />
          <Bentuk jenis="cincin" className="absolute -right-6 -top-6 h-28 w-28" />
        </section>
      </div>

      {/* HP: hanya satu kolom yang terisi per tab, jadi tanpa jarak antar-kolom. */}
      <div className="grid lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-8">
        {/* ALUR */}
        <div className="min-w-0">
          {/* HP: beranda ala aplikasi */}
          <div className={`${tab === "beranda" ? "" : "hidden"} space-y-6 lg:hidden`}>
            {/* Banner: langkah berikutnya */}
            <section className="kartu-biru garis-kotak relative min-h-[150px] overflow-hidden rounded-[22px] p-5 text-white">
              <div className="relative z-10 max-w-[68%]">
                <p className="text-xl font-extrabold leading-6">{sorotan.judul}</p>
                <p className="mt-1.5 text-xs leading-5 text-white/85">{sorotan.teks}</p>
                {sorotan.cta && sorotan.aksi && (
                  <button
                    type="button"
                    onClick={sorotan.aksi}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#004ca9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {sorotan.cta} <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              <Bentuk jenis="kerucut" className="absolute -bottom-6 -right-3 h-36 w-36 rotate-12" />
              <Bentuk jenis="koin" className="absolute right-16 top-2 h-14 w-14" />
            </section>

            <section>
              <h2 className="mb-3 text-base font-extrabold text-[#0b0f17] dark:text-slate-50">Perjalananku 🚀</h2>
              {kartuProgres}
            </section>

            {arahan && (
              <section className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/60 dark:bg-[#0e0e10] dark:ring-[#27272a]">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#004ca9]/10 text-[#004ca9] dark:bg-sky-400/15 dark:text-sky-400">
                  <Megaphone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0b0f17] dark:text-slate-50">Catatan dari admin</p>
                  <p className="mt-0.5 text-[13px] leading-5 text-slate-600 dark:text-slate-300">{arahan}</p>
                </div>
              </section>
            )}

            {/* Langkah: kartu berwarna yang digeser ke samping */}
            <section>
              <h2 className="mb-3 text-base font-extrabold text-[#0b0f17] dark:text-slate-50">Semua langkah ✨</h2>
              <ul className="-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-6 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 [&::-webkit-scrollbar]:hidden">
                {(
                  [
                    { key: "grup", icon: Users, judul: "Komunitas", state: stateGrup, warna: "kartu-biru text-white", bentuk: "kerucut", aksi: () => pindahTab("grup") },
                    { key: "video", icon: PlayCircle, judul: "Video pengarahan", state: stateVideo, warna: "kartu-kuning text-[#0b0f17]", bentuk: "bola", aksi: () => pindahTab("video") },
                    { key: "konsultasi", icon: CalendarClock, judul: "Konsultasi lanjutan", state: stateKonsultasi, warna: "kartu-navy text-white", bentuk: "cincin", aksi: () => pindahTab("konsultasi") },
                  ] as { key: string; icon: LucideIcon; judul: string; state: StepState; warna: string; bentuk: JenisBentuk; aksi: () => void }[]
                ).map((it) => (
                  <li key={it.key} className="shrink-0 snap-start">
                    <button
                      type="button"
                      onClick={it.aksi}
                      className={`${it.warna} relative flex h-44 w-40 flex-col justify-between overflow-hidden rounded-[22px] p-4 text-left transition active:scale-[0.98] ${FOCUS}`}
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#00275a] text-white">
                        <it.icon className="h-5 w-5" />
                      </span>
                      <Bentuk jenis={it.bentuk} className="absolute -right-6 top-6 h-24 w-24" />
                      <span className="relative block">
                        <span className="block text-sm font-bold leading-[1.15rem]">{it.judul}</span>
                        <span className="mt-1.5 flex items-center gap-1 text-xs font-medium opacity-90">
                          {it.state === "done" ? (
                            <Check className="h-3.5 w-3.5" strokeWidth={3} />
                          ) : it.state === "locked" ? (
                            <Lock className="h-3.5 w-3.5" />
                          ) : (
                            <ArrowRight className="h-3.5 w-3.5" />
                          )}
                          {it.state === "done" ? "Selesai" : it.state === "active" ? "Lanjutkan" : "Terkunci"}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>

            {/* Video materi: kartu geser ke samping */}
            {daftarMateri.length > 0 && (
              <section>
                <div className="mb-3 flex items-baseline justify-between gap-3">
                  <h2 className="text-base font-bold text-[#0b0f17] dark:text-slate-50">Video lanjutan 🎬</h2>
                  <button
                    type="button"
                    onClick={lihatMateri}
                    className={`rounded text-sm font-medium text-slate-500 dark:text-slate-400 ${FOCUS}`}
                  >
                    Lihat semua
                  </button>
                </div>
                <ul className="space-y-3">
                  {daftarMateri.map((m, i) => (
                    <li key={`${i}-${m.url}`}>
                      <button
                        type="button"
                        onClick={lihatMateri}
                        aria-label={materiTerbuka ? `Tonton video ${i + 1}: ${m.judul}` : `Video ${i + 1} terkunci`}
                        className={`lembut flex w-full items-center gap-4 rounded-2xl bg-white p-3 text-left active:scale-[0.99] dark:bg-[#0e0e10] ${FOCUS}`}
                      >
                        <span className="kartu-biru grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white">
                          {materiTerbuka ? <PlayCircle className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
                        </span>
                        <span className="min-w-0">
                          <span className="line-clamp-2 text-sm font-bold leading-5 text-[#0b0f17] dark:text-slate-50">{m.judul}</span>
                          <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">Video {i + 1}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Toko peserta: gambarnya berubah mengikuti jumlah langkah yang selesai */}
            <section>
              <h2 className="mb-3 text-base font-extrabold text-[#0b0f17] dark:text-slate-50">Tokomu 🏪</h2>
              <div className="lembut overflow-hidden rounded-[22px] bg-white dark:bg-[#0e0e10]">
                <div className="panel-biru kartu-biru garis-kotak relative px-10 pt-6">
                  <Toko tahap={tahapToko} nama={`Toko ${namaDepan}`} className="relative mx-auto block h-auto w-full max-w-[260px]" />
                </div>
                <ol className="grid grid-cols-3 gap-2 p-3">
                  {(["Denah", "Rangka", "Buka"] as const).map((label, i) => {
                    const tercapai = i < doneCount;
                    return (
                      <li
                        key={label}
                        aria-current={tahapToko === label.toLowerCase() ? "step" : undefined}
                        className={`rounded-xl px-2 py-2 text-center text-xs font-bold ${
                          tercapai
                            ? "bg-[#ffd633] text-[#0b0f17]"
                            : "bg-slate-100 text-slate-500 dark:bg-[#1c1c1f] dark:text-slate-400"
                        }`}
                      >
                        {label}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </section>

            {/* Bantuan */}
            <section className="lembut flex items-center gap-4 rounded-2xl bg-white p-4 dark:bg-[#0e0e10]">
              <span className="kartu-kuning grid h-12 w-12 shrink-0 place-items-center rounded-xl">
                <Users className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-[#0b0f17] dark:text-slate-50">Butuh bantuan?</p>
                <p className="mt-0.5 text-xs leading-5 text-slate-500 dark:text-slate-400">Tanyakan di grup, tim kami menjawab di sana.</p>
              </div>
              <button
                type="button"
                onClick={() => pindahTab("grup")}
                aria-label="Buka halaman grup"
                className={`tombol-kuning grid h-10 w-10 shrink-0 place-items-center rounded-full ${FOCUS}`}
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </section>
          </div>

          <div className="mb-8 hidden lg:block">{kartuProgres}</div>

          <ol>
            {/* 1. Grup */}
            <Step
              no={1}
              title="Gabung Komunitas #JadiSajang"
              state={stateGrup}
              status={terkunci ? "Terkunci" : "Selesai"}
              hideMobile={tab !== "grup"}
            >
              <p className="mb-3 max-w-prose text-sm leading-6 text-slate-600 dark:text-slate-300">
                Info program dan diskusi antar peserta ada di grup ini.
              </p>
              <GrupList grup={[grupUmum]} terkunci={terkunci} />
            </Step>

            {/* 2. Video */}
            <Step
              no={2}
              title="Tonton video pengarahan"
              state={stateVideo}
              status={terkunci ? "Terkunci" : videoDone ? "Selesai" : "Belum ditonton"}
              hideMobile={tab !== "video"}
            >
              <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-[#27272a]">
                {terkunci ? (
                  <div
                    className="relative aspect-video select-none overflow-hidden bg-slate-900"
                    aria-label="Video pengarahan terkunci"
                  >
                    {/* Thumbnail tetap tampil, tapi video tidak bisa diputar sebelum akun aktif */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-cover bg-center"
                      style={{
                        backgroundImage: `url('${thumbnailUrl || "/thumbnail-video-pengarahan.svg"}')`,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-slate-950/30"
                    />
                    <div className="absolute inset-0 grid place-items-center px-6 text-center">
                      <div>
                        <span className="mx-auto grid h-14 w-14 place-items-center rounded-lg bg-white/15 ring-1 ring-white/30 backdrop-blur">
                          <Lock className="h-6 w-6 text-white" />
                        </span>
                        <p className="mt-3 text-sm font-semibold text-white">Video pengarahan</p>
                        <p className="mt-1 text-xs leading-5 text-white/75">
                          Terkunci sampai akun Anda aktif.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : videoUrl ? (
                  <VideoWajib url={videoUrl} poster={thumbnailUrl} onDone={handleVideoDone} />
                ) : (
                  <div className="grid aspect-video place-items-center bg-slate-50 dark:bg-[#1c1c1f]/60 px-6 text-center text-sm text-slate-500 dark:text-slate-400">
                    Video belum tersedia. Silakan cek kembali nanti.
                  </div>
                )}
              </div>

              <p className="mt-3 flex max-w-prose items-start gap-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {terkunci ? (
                  <>
                    <Lock className="mt-1 h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
                    <span>
                      Video dan grup akan terbuka otomatis setelah admin memverifikasi pembayaran.
                    </span>
                  </>
                ) : videoDone ? (
                  <>
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#004ca9] dark:text-sky-400" />
                    Video selesai ditonton. Konsultasi lanjutan sekarang sudah bisa diisi.
                  </>
                ) : (
                  <>
                    <Lock className="mt-1 h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
                    <span>
                      <b>Wajib tonton sampai selesai video ini dulu sebelum melanjutkan.</b> Setelah
                      selesai, konfirmasi data diri dan pilih jadwal Business Presentation.
                    </span>
                  </>
                )}
              </p>
              {saving && <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Menyimpan progres…</p>}
              {error && !popupTampil && (
                <div
                  role="alert"
                  className="mt-3 flex items-start gap-2 rounded-lg border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 px-3 py-2.5 text-sm text-red-700 dark:text-red-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span className="flex-1">{error}</span>
                  {gagalVideo && !videoDone && (
                    <button
                      type="button"
                      onClick={() => void handleVideoDone()}
                      disabled={saving}
                      className={`shrink-0 rounded font-semibold underline underline-offset-2 disabled:opacity-60 ${FOCUS}`}
                    >
                      Coba lagi
                    </button>
                  )}
                </div>
              )}

              {/* Video materi tambahan: semuanya terbuka setelah video utama selesai */}
              <VideoMateri
                materi={materi}
                terbuka={!terkunci && videoDone}
                alasanTerkunci={terkunci ? "Terkunci sampai akun aktif" : "Selesaikan video pengarahan"}
              />
            </Step>

            {/* 3. Konsultasi lanjutan */}
            <Step
              no={3}
              title="Konsultasi lanjutan"
              state={stateKonsultasi}
              status={
                terkunci
                  ? "Terkunci"
                  : jadwalDone
                    ? "Jadwal dikirim"
                    : konsultasiDone
                      ? "Belum pilih jadwal"
                      : videoDone
                        ? "Belum dikonfirmasi"
                        : "Terbuka setelah video selesai"
              }
              last
              hideMobile={tab !== "konsultasi"}
            >
              <p className="max-w-prose text-sm leading-6 text-slate-600 dark:text-slate-300">
                {terkunci ? (
                  <>Tonton video dan gabung grup setelah admin memverifikasi pembayaran Anda.</>
                ) : videoDone ? (
                  konsultasiDone ? (
                    <>
                      Posisi kamu: <b>{labelPosisi}</b>. Silakan pilih jadwal Business Presentation
                      yang sudah ditetapkan admin.
                    </>
                  ) : (
                    <>
                      Konfirmasi data diri dan pilih posisi kamu saat ini, lalu jadwalkan konsultasi
                      lanjutan bersama tim Akademi #JadiSajang.
                    </>
                  )
                ) : (
                  <>Tonton video pengarahan sampai selesai untuk membuka tahap ini.</>
                )}
              </p>

              <button
                type="button"
                onClick={bukaKonsultasi}
                disabled={terkunci}
                title={terkunci ? "Menunggu verifikasi admin" : undefined}
                className={`mt-3 inline-flex items-center gap-2 rounded-lg tombol-kuning px-4 py-2.5 text-sm font-bold  disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 dark:disabled:bg-zinc-700 dark:disabled:text-slate-400 ${FOCUS}`}
              >
                {terkunci ? (
                  <Lock className="h-4 w-4" />
                ) : null}
                {konsultasiDone && !terkunci ? "Lihat / ubah jadwal" : "Konsultasi lanjutan"}
                {terkunci ? null : <ArrowRight className="h-4 w-4" />}
              </button>
              {terkunci && (
                <p className="mt-2 flex items-center gap-2 text-sm font-medium text-amber-700 dark:text-amber-400">
                  <Lock className="h-4 w-4 shrink-0" /> Menunggu verifikasi admin.
                </p>
              )}

              {infoVideo && (
                <p
                  role="status"
                  className="mt-3 flex items-center gap-2 text-sm font-medium text-amber-700 dark:text-amber-400"
                >
                  <Lock className="h-4 w-4 shrink-0" /> {infoVideo}
                </p>
              )}

              {konsultasiDone && !terkunci && (
                <div className="mt-5 space-y-4">
                  <RingkasanMeeting nama={nama} kontak={kontak} posisi={posisiTampil} />
                  <div>
                    <h3 className="mb-2 text-sm font-semibold text-[#0b0f17] dark:text-slate-50">
                      Jadwal meeting lanjutan
                    </h3>
                    <JadwalSesi posisi={posisiTerpilih} onSelesai={onJadwalSelesai} />
                  </div>
                </div>
              )}

              {konsultasiDone && jadwalDone && (
                <p className="mt-3 flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400">
                  <Check className="h-4 w-4 shrink-0" /> Data sudah kami terima. Admin akan
                  menghubungi Anda untuk informasi selanjutnya.
                </p>
              )}
            </Step>
          </ol>
        </div>

        {/* SIDEBAR */}
        <aside
          className={`space-y-6 lg:block ${
            tab === "profil" ? "" : "hidden"
          }`}
        >
          <InstallApp />
          <section className="rounded-2xl lembut bg-white p-5 dark:bg-[#0e0e10]">
            {/* Foto profil (bisa diunggah) + nama. HP: di tengah; desktop: rata kiri. */}
            <div className="mb-2 flex flex-col items-center text-center lg:mb-0 lg:items-start lg:text-left">
              <FotoProfil key={fotoUrl ?? ""} nama={nama} fotoUrl={fotoUrl} jenisKelamin={jenisKelamin} />
              <p className="mt-3 max-w-full truncate text-lg font-bold text-[#0b0f17] dark:text-slate-50 lg:text-base lg:font-semibold">
                {nama}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Peserta Akademi #JadiSajang</p>
            </div>
            <dl className="mt-3 divide-y divide-slate-100 dark:divide-[#27272a] border-t border-slate-200 dark:border-[#27272a]">
              <InfoRow icon={Phone} label="WhatsApp" value={kontak?.whatsapp ?? ""} />
              <InfoRow icon={Mail} label="Email" value={kontak?.email ?? ""} />
              <InfoRow
                icon={MapPin}
                label="Wilayah"
                value={WILAYAH_LABEL[kontak?.wilayah ?? ""] || kontak?.wilayah || "-"}
              />
            </dl>
            <div className="mt-3">
              <ProfilButton nama={nama} whatsapp={kontak?.whatsapp ?? ""} email={kontak?.email ?? ""} />
            </div>
          </section>

          <section className="rounded-2xl bg-[#fff7d1] p-5 dark:border dark:border-[#27272a] dark:bg-[#0e0e10]">
            <h3 className="text-sm font-semibold text-[#0b0f17] dark:text-slate-50">Butuh bantuan?</h3>
            <p className="mt-1.5 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Tanyakan seputar program atau konsultasi lanjutan di grup WhatsApp. Tim kami akan
              menjawab di sana.
            </p>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              <li>Selesaikan video sebelum mengisi konfirmasi.</li>
              <li>Pilih jadwal yang masih tersedia (maks. 5 peserta per jadwal).</li>
              <li>Cek grup secara berkala untuk info terbaru.</li>
            </ul>
          </section>

          {/* HP: tombol keluar lebar di bawah profil */}
          <div className="lg:hidden [&>button]:w-full [&>button]:justify-center [&>button]:rounded-2xl [&>button]:py-3.5 [&>button]:text-sm">
            <LogoutButton />
          </div>
        </aside>
      </div>

      {/* Bottom nav (mobile): item aktif berbentuk pil berlabel, lainnya ikon saja */}
      <nav aria-label="Navigasi peserta" className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
        <ul className="mx-auto flex max-w-lg items-center justify-between gap-1 lembut rounded-t-[28px] bg-white px-6 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 dark:bg-[#0e0e10]">
          {(
            [
              { t: "beranda", label: "Beranda", icon: Home, kunci: false },
              { t: "video", label: "Video", icon: PlayCircle, kunci: terkunci },
              { t: "konsultasi", label: "Konsultasi", icon: CalendarClock, kunci: terkunci },
              { t: "grup", label: "Grup", icon: Users, kunci: terkunci },
              { t: "profil", label: "Profil", icon: UserRound, kunci: false },
            ] as { t: Tab; label: string; icon: LucideIcon; kunci: boolean }[]
          ).map((it) => {
            const aktif = tab === it.t;
            return (
              <li key={it.t} className="shrink-0">
                <button
                  type="button"
                  onClick={() => pindahTab(it.t)}
                  aria-current={aktif ? "page" : undefined}
                  aria-label={it.label}
                  className={`relative flex h-12 items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    aktif
                      ? "kartu-biru w-12 text-white"
                      : "w-12 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-zinc-800 dark:hover:text-slate-200"
                  } ${FOCUS}`}
                >
                  <span className="relative">
                    <it.icon className="h-[22px] w-[22px]" strokeWidth={aktif ? 2.2 : 1.8} />
                    {it.kunci && (
                      <Lock
                        className={`absolute -right-2 -top-1 h-3 w-3 rounded-full p-px ${
                          aktif
                            ? "bg-white text-[#004ca9]"
                            : "bg-slate-200 text-slate-500 dark:bg-zinc-700 dark:text-slate-300"
                        }`}
                      />
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Popup: konfirmasi data diri + opsi posisi A–D */}
      {popupTampil === "posisi" && (
        <Modal
          title="Konfirmasi konsultasi lanjutan"
          onClose={() => setPopup(null)}
          size="lg"
        >
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            Silakan cek kembali data Anda di bawah ini sebelum melanjutkan.
          </p>
          <dl className="mt-3 divide-y divide-slate-100 dark:divide-[#27272a] rounded-lg border border-slate-200 dark:border-[#27272a] px-4">
            <InfoRow icon={Check} label="Nama" value={nama} />
            <InfoRow icon={Phone} label="WhatsApp" value={kontak?.whatsapp ?? ""} />
            <InfoRow icon={Mail} label="Email" value={kontak?.email ?? ""} />
            <InfoRow
              icon={MapPin}
              label="Wilayah"
              value={WILAYAH_LABEL[kontak?.wilayah ?? ""] || kontak?.wilayah || "-"}
            />
          </dl>
          <p className="mt-4 text-sm font-semibold leading-6 text-[#0b0f17] dark:text-slate-50">
            Sebelum melanjutkan konsultasi lanjutan bersama tim Akademi #JadiSajang silakan pilih
            posisi kamu saat ini
          </p>

          <form onSubmit={submitPosisi} className="mt-3 space-y-2">
            {POSISI_OPSI.map((o) => (
              <label
                key={o.kode}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-2.5 text-sm transition-colors ${
                  pilihanPosisi === o.kode
                    ? "border-[#004ca9] dark:border-sky-400 bg-[#004ca9]/5 dark:bg-sky-400/10 text-[#0b0f17] dark:text-slate-50"
                    : "border-slate-200 dark:border-[#27272a] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-zinc-800/60"
                }`}
              >
                <input
                  type="radio"
                  name="posisi"
                  value={o.kode}
                  checked={pilihanPosisi === o.kode}
                  onChange={() => {
                    setPilihanPosisi(o.kode);
                    setError("");
                  }}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#004ca9]"
                />
                <span>
                  <b className="mr-1.5">{o.kode}.</b>
                  {o.label}
                </span>
              </label>
            ))}

            {error && (
              <p role="alert" className="flex items-start gap-2 text-sm text-red-600 dark:text-red-400">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg tombol-kuning px-4 py-3 text-sm font-bold  disabled:opacity-60 ${FOCUS}`}
            >
              {saving ? "Menyimpan…" : "Konfirmasi & lanjut pilih jadwal"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </Modal>
      )}

      {/* Popup: pilih jadwal fix dari admin / waitinglist */}
      {popupTampil === "jadwal" && (
        <Modal
          title="Jadwal meeting lanjutan"
          onClose={() => setPopup(null)}
          size="lg"
        >
          <div className="space-y-4">
            <RingkasanMeeting nama={nama} kontak={kontak} posisi={posisiTampil} />
            <JadwalSesi posisi={posisiTerpilih} onSelesai={onJadwalSelesai} />
          </div>
        </Modal>
      )}

      {/* Popup: jadwal / waitinglist berhasil dikirim */}
      {popupTampil === "selamat" && (
        <Modal
          title={jenisSelesai === "jadwal" ? "Selamat!" : "Jadwal sudah penuh"}
          onClose={() => setPopup(null)}>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            {jenisSelesai === "jadwal"
              ? "Jadwal Business Presentation Anda sudah dikonfirmasi. Admin akan menghubungi Anda untuk informasi selanjutnya."
              : "Mohon maaf, jadwal yang Anda pilih sudah penuh. Anda otomatis kami masukkan ke waitinglist dan akan diprioritaskan. Admin akan menghubungi Anda bila ada slot tersedia."}
          </p>
          <button
            onClick={() => setPopup(null)}
            className={`mt-5 flex w-full items-center justify-center gap-2 rounded-lg tombol-kuning px-4 py-3 text-sm font-bold  ${FOCUS}`}
          >
            <CalendarClock className="h-4 w-4" /> Selesai
          </button>
        </Modal>
      )}
    </>
  );
}
