"use client";

import { useEffect } from "react";

const HALUS = "cubic-bezier(.16,1,.3,1)";
const SASARAN = 'h2, h3, p, li, dl > div, figure, details, .tombol-daftar, [class*="rounded-2xl"]';

/**
 * Animasi masuk saat halaman digulir. Cukup dipasang sekali di dalam <main>.
 * Tanpa JavaScript, atau bila pengunjung mematikan animasi di perangkatnya, semua isi langsung tampil.
 * Bagian #hero dianimasikan lewat CSS (lihat .masuk di globals.css) supaya jalan sejak tampilan pertama.
 */
export default function GerakMasuk() {
  useEffect(() => {
    const main = document.querySelector("main");
    if (!main || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Kartu di dalam deretan geser muncul bersama deretannya, bukan satu per satu saat digeser.
    const kelompok = new Map<Element, HTMLElement[]>();
    for (const el of main.querySelectorAll<HTMLElement>(SASARAN)) {
      if (el.closest("#hero") || el.parentElement?.closest(SASARAN)) continue;
      if (el.getBoundingClientRect().top < innerHeight) continue;
      const pemicu = el.closest("ul[tabindex]") ?? el;
      kelompok.set(pemicu, [...(kelompok.get(pemicu) ?? []), el]);
      el.style.opacity = "0";
    }

    const berjalan = new Set<Animation>();
    const mainkan = (el: HTMLElement, urutan: number) => {
      const kartu = el.matches('[class*="rounded-2xl"], figure');
      const awal = el.closest("ul[tabindex]")
        ? "translate3d(56px,0,0)"
        : kartu ? "translate3d(0,44px,0) scale(.975)" : "translate3d(0,26px,0)";
      const a = el.animate(
        [{ opacity: 0, transform: awal }, { opacity: 1, transform: "none" }],
        { duration: kartu ? 1000 : 850, delay: Math.min(urutan, 6) * 80, easing: HALUS, fill: "backwards" },
      );
      el.style.opacity = "";
      berjalan.add(a);
      a.onfinish = () => berjalan.delete(a);
    };

    // Batas atas dibuat sangat jauh: isi yang terlewati saat melompat lewat menu tetap ditampilkan.
    const pengamat = new IntersectionObserver(
      (masuk) => {
        let urutan = 0;
        for (const e of masuk) {
          if (!e.isIntersecting) continue;
          pengamat.unobserve(e.target);
          for (const el of kelompok.get(e.target) ?? []) {
            if (e.boundingClientRect.bottom < 0) el.style.opacity = "";
            else mainkan(el, urutan++);
          }
        }
      },
      { rootMargin: "100000px 0px -8% 0px" },
    );
    kelompok.forEach((_, pemicu) => pengamat.observe(pemicu));

    // Foto latar: mendekat perlahan saat pertama terlihat.
    const foto = new IntersectionObserver((masuk) => {
      for (const e of masuk) {
        if (!e.isIntersecting) continue;
        foto.unobserve(e.target);
        berjalan.add(e.target.animate([{ transform: "scale(1.09)" }, { transform: "none" }], { duration: 2200, easing: HALUS }));
      }
    });
    main.querySelectorAll("[data-foto-masuk]").forEach((f) => foto.observe(f));

    const tampilkanSemua = () => {
      pengamat.disconnect();
      foto.disconnect();
      berjalan.forEach((a) => a.cancel());
      kelompok.forEach((daftar) => daftar.forEach((el) => (el.style.opacity = "")));
    };
    addEventListener("beforeprint", tampilkanSemua);
    return () => {
      removeEventListener("beforeprint", tampilkanSemua);
      tampilkanSemua();
    };
  }, []);

  return null;
}
