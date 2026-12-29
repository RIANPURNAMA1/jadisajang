import Image from "next/image";

/** Poster pembuka landing. Berkas asli: assets/poster/poster-landing.jpg. */
export default function Poster({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/poster-landing.webp"
      alt="Poster Pulang Jadi Sajang bersama Kang Gilar Budi Raharja, Business Mentor & Founder: siapkan bisnisnya selagi di Korea, lewat meeting, training, coaching, dan mentoring."
      width={1600}
      height={2000}
      priority
      quality={90}
      sizes="(max-width: 560px) 100vw, 560px"
      className={className}
    />
  );
}
