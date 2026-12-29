import { getImageProps } from "next/image";

/**
 * Foto latar selebar layar. HP (di bawah 768px) mendapat potongan persegi (nama-hp.webp),
 * supaya tidak mengunduh foto lebar yang sisi kiri dan kanannya tidak terlihat.
 */
export default function FotoLatar({ nama, sizes, utama = false, className = "" }: { nama: string; sizes: string; utama?: boolean; className?: string }) {
  const umum = { alt: "", fill: true, priority: utama } as const;
  const { props: hp } = getImageProps({ ...umum, src: `/kegiatan/${nama}-hp.webp`, sizes: "max(100vw, 56vh)", quality: 78 });
  const { props: lebar } = getImageProps({ ...umum, src: `/kegiatan/${nama}-hd.webp`, sizes, quality: 85 });
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={hp.srcSet} sizes={hp.sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img {...lebar} data-foto-masuk={utama ? undefined : ""} className={className} />
    </picture>
  );
}
