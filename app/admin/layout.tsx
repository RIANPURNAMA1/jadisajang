import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AdminShell from "@/components/AdminShell";
import { requireAdmin } from "@/lib/guard";

export const metadata: Metadata = {
  title: {
    default: "Admin Panel",
    template: "%s | Admin Panel",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Middleware hanya membaca token; di sini dipastikan akunnya masih ada dan passwordnya belum diganti.
  if (!(await requireAdmin())) redirect("/api/sesi-berakhir");
  return <AdminShell>{children}</AdminShell>;
}
