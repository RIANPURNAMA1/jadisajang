import { notFound } from "next/navigation";

// Alamat utama sengaja 404; landing ada di /landing (lihat app/not-found.tsx).
export default function Page() {
  notFound();
}
