import type { Metadata } from "next";
import { switzer } from "@/app/fonts/switzer";
import { SITE_NAME } from "@/lib/site";

const title = "Pendaftaran Peserta";
const description =
  "Daftar Akademi #JadiSajang. Isi formulir pendaftaran untuk mulai mempersiapkan bisnis di Indonesia bersama mentor dan komunitas.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/daftar",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/daftar",
    siteName: SITE_NAME,
    title: `${title} | ${SITE_NAME}`,
    description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Formulir pendaftaran Akademi #JadiSajang",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${SITE_NAME}`,
    description,
    images: ["/og.png"],
  },
};

export default function DaftarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={switzer.className}>{children}</div>;
}
