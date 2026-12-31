import { permanentRedirect } from "next/navigation";

// Isi landing-4 sudah menjadi halaman utama di /landing.
export default function Page() {
  permanentRedirect("/landing");
}
