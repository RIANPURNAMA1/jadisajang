"use client";

import { useEffect, useRef } from "react";
import { daratan, kota, laut } from "@/components/beranda/peta-dunia";

/**
 * Bola dunia bercahaya untuk latar sebuah bagian: berayun pelan di sisi Asia,
 * dengan lampu kota, bintang, dan garis cahaya dari Korea ke Indonesia.
 * Induknya harus `relative overflow-hidden`.
 */

type Vektor = [number, number, number];

const PI = Math.PI;
const rad = (d: number) => (d * PI) / 180;
const LEBIH = 1.36; // kanvas bola lebih lebar dari bolanya, ruang untuk pendar
const BUJUR = 116;
const LINTANG = 13;

// Berangkat dari sekitar Seoul, tiba di kota-kota Indonesia: bujur, lintang, tinggi, lengkung ke samping, jeda.
const RUTE: [number, number, number, number, number][] = [
  [106.8, -6.2, 0.3, -0.16, 0],
  [98.7, 3.6, 0.34, -0.3, 1.7],
  [112.7, -7.3, 0.4, 0.14, 3.1],
  [119.4, -5.1, 0.3, 0.3, 4.4],
  [115.2, -8.6, 0.3, 0.52, 5.6],
  [124.8, 1.4, 0.26, 0.2, 2.4],
];
const SIKLUS = 7;

function acakBerbenih(benih: number) {
  return () => {
    benih = (benih * 16807) % 2147483647;
    return benih / 2147483647;
  };
}

function kePosisi(bujur: number, lintang: number): Vektor {
  const a = rad(lintang), b = rad(bujur);
  return [Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)];
}

/** Peta datar hitam-putih: pantainya dipecah kecil-kecil supaya tidak terlihat kaku. */
function buatPeta() {
  const c = document.createElement("canvas");
  c.width = 2048;
  c.height = 1024;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  const acak = acakBerbenih(77);
  const isi = (bentuk: [number, number][], warna: string) => {
    const titik: [number, number][] = [];
    const pecah = (a: [number, number], b: [number, number]) => {
      const dx = b[0] - a[0], dy = b[1] - a[1];
      if (Math.hypot(dx, dy) < 0.5) return void titik.push(a);
      const geser = (acak() - 0.5) * 0.34;
      const t: [number, number] = [(a[0] + b[0]) / 2 - dy * geser, (a[1] + b[1]) / 2 + dx * geser];
      pecah(a, t);
      pecah(t, b);
    };
    bentuk.forEach((p, i) => pecah(p, bentuk[(i + 1) % bentuk.length]));
    g.fillStyle = warna;
    for (const putar of [-360, 0, 360]) {
      g.beginPath();
      for (const [x, y] of titik) g.lineTo(((x + putar + 180) / 360) * c.width, ((90 - y) / 180) * c.height);
      g.fill();
    }
  };
  g.fillStyle = "#000";
  g.fillRect(0, 0, c.width, c.height);
  daratan.forEach((d) => isi(d, "#fff"));
  laut.forEach((d) => isi(d, "#000"));
  return { c, g };
}

const VERTEKS = "attribute vec2 a;varying vec2 p;void main(){p=a;gl_Position=vec4(a,0.,1.);}";
const FRAGMEN = `
precision highp float;
varying vec2 p;
uniform sampler2D peta;
uniform float bujur, lintang, skala, piksel;
float acak(vec2 v){ vec3 a = fract(vec3(v.xyx) * .1031); a += dot(a, a.yzx + 33.33); return fract((a.x + a.y) * a.z); }
void main(){
  vec2 q = p * skala;
  float r = length(q);
  vec3 arah = normalize(vec3(-.72, .66, .16));
  float sisi = .5 + .5 * dot(normalize(q + 1e-5), normalize(arah.xy));
  // Pendar atmosfer di luar bola
  float jauh = max(r - 1., 0.);
  float pendar = (exp(-jauh * 26.) * .75 + exp(-jauh * 8.) * .32) * (.18 + .82 * sisi * sisi) * smoothstep(skala, 1.08, r);
  vec3 warna = vec3(.25, .56, 1.) * pendar;
  float alfa = pendar;
  if (r < 1.) {
    float z = sqrt(1. - r * r);
    vec3 n = vec3(q, z);
    float c = cos(lintang), s = sin(lintang);
    vec3 w = vec3(n.x, n.y * c + n.z * s, n.z * c - n.y * s);
    vec2 uv = vec2(fract((bujur + atan(w.x, w.z)) / 6.2831853 + .5), .5 - asin(clamp(w.y, -1., 1.)) / 3.1415927);
    float darat = smoothstep(.35, .65, texture2D(peta, uv).r);
    float butir = acak(floor(gl_FragCoord.xy / piksel));
    float cahaya = smoothstep(-.45, 1.08, dot(n, arah));
    cahaya = clamp(cahaya + (butir - .5) * .3 * (.35 + cahaya), 0., 1.);
    vec3 air = mix(vec3(.012, .03, .11), vec3(.02, .15, .5), smoothstep(.12, .7, cahaya));
    air = mix(air, vec3(.2, .62, 1.), smoothstep(.66, 1., cahaya));
    vec3 tanah = mix(vec3(.05, .15, .38), vec3(.13, .38, .78), smoothstep(.1, .8, cahaya));
    tanah = mix(tanah, vec3(.6, .84, 1.), smoothstep(.74, 1.05, cahaya) * .75);
    vec3 isi = mix(air, tanah, darat);
    float tepi = pow(1. - z, 3.);
    isi += vec3(.2, .5, 1.) * tepi * (.12 + .85 * sisi * sisi);
    float halus = smoothstep(1., 1. - 2.5 * piksel * skala / 700., r);
    warna = mix(warna, isi, halus);
    alfa = mix(alfa, 1., halus);
  }
  gl_FragColor = vec4(warna, alfa);
}`;

function siapkanGL(kanvas: HTMLCanvasElement, peta: HTMLCanvasElement) {
  const gl = kanvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [jenis, sumber] of [[gl.VERTEX_SHADER, VERTEKS], [gl.FRAGMENT_SHADER, FRAGMEN]] as const) {
    const s = gl.createShader(jenis)!;
    gl.shaderSource(s, sumber);
    gl.compileShader(s);
    gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, peta);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const u = (n: string) => gl.getUniformLocation(program, n);
  const [bujur, lintang, skala, piksel] = [u("bujur"), u("lintang"), u("skala"), u("piksel")];
  return (l0: number, f0: number, rapat: number) => {
    gl.viewport(0, 0, kanvas.width, kanvas.height);
    gl.uniform1f(bujur, l0);
    gl.uniform1f(lintang, f0);
    gl.uniform1f(skala, LEBIH);
    gl.uniform1f(piksel, rapat);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

/** Bulatan cahaya siap tempel. */
function buatPendar() {
  const c = document.createElement("canvas");
  c.width = c.height = 32;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.16, "rgba(214,234,255,.95)");
  gr.addColorStop(0.4, "rgba(110,176,255,.28)");
  gr.addColorStop(1, "rgba(60,130,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 32, 32);
  return c;
}

export default function BolaDunia({ className = "" }: { className?: string }) {
  const refLatar = useRef<HTMLDivElement>(null);
  const refBola = useRef<HTMLDivElement>(null);
  const refGL = useRef<HTMLCanvasElement>(null);
  const refAtas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const latar = refLatar.current!, bola = refBola.current!, kGL = refGL.current!, kAtas = refAtas.current!;
    const g = kAtas.getContext("2d");
    if (!g) return;
    const diam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { c: peta, g: gPeta } = buatPeta();
    const gambarBola = siapkanGL(kGL, peta);
    const pendar = buatPendar();
    const acak = acakBerbenih(2024);
    const dataPeta = gPeta.getImageData(0, 0, peta.width, peta.height).data;
    const diDarat = (x: number, y: number) =>
      dataPeta[(Math.floor(((90 - y) / 180) * peta.height) * peta.width + Math.floor(((x + 180) / 360) * peta.width)) * 4] > 128;

    const lampu: { v: Vektor; besar: number; fase: number }[] = [];
    for (const [x, y, padat] of kota) {
      lampu.push({ v: kePosisi(x, y), besar: 1 + padat / 16, fase: acak() * 6 });
      for (let i = 0; i < padat * 2; i++) {
        const jarak = Math.pow(acak(), 1.6) * (1 + padat * 0.22), sudut = acak() * 2 * PI;
        const lx = x + Math.cos(sudut) * jarak, ly = y + Math.sin(sudut) * jarak * 0.8;
        if (diDarat(lx, ly)) lampu.push({ v: kePosisi(lx, ly), besar: 0.35 + acak() * 0.5, fase: acak() * 6 });
      }
    }
    const bintang = Array.from({ length: 110 }, () => ({
      x: acak(), y: acak(), besar: Math.pow(acak(), 5) * 13 + 2.2, fase: acak() * 6, laju: 0.4 + acak(),
    }));

    const seoul = kePosisi(126.9, 37.4);
    const rute = RUTE.map(([x, y, tinggi, samping, jeda]) => {
      const b = kePosisi(x, y);
      const sudut = Math.acos(seoul[0] * b[0] + seoul[1] * b[1] + seoul[2] * b[2]);
      // Arah tegak lurus rute, supaya garis-garisnya mekar dan tidak bertumpuk.
      const tegak: Vektor = [
        seoul[1] * b[2] - seoul[2] * b[1], seoul[2] * b[0] - seoul[0] * b[2], seoul[0] * b[1] - seoul[1] * b[0],
      ];
      const arah = (tegak[0] * seoul[2] - tegak[2] * seoul[0] > 0 ? 1 : -1) * samping / Math.sin(sudut);
      const titik = Array.from({ length: 73 }, (_, i): Vektor => {
        const t = i / 72;
        const p = Math.sin((1 - t) * sudut) / Math.sin(sudut), q = Math.sin(t * sudut) / Math.sin(sudut);
        const l = Math.sin(PI * t), h = 1 + tinggi * l, m = arah * l;
        const v = [0, 1, 2].map((k) => seoul[k] * p + b[k] * q + tegak[k] * m);
        const panjang = Math.hypot(v[0], v[1], v[2]);
        return v.map((k) => (k / panjang) * h) as Vektor;
      });
      return { titik, tujuan: b, jeda };
    });

    let lebar = 0, tinggi = 0, cx = 0, cy = 0, R = 0, rapat = 1;
    const ukur = () => {
      const a = latar.getBoundingClientRect(), b = bola.getBoundingClientRect();
      rapat = Math.min(window.devicePixelRatio || 1, 1.75);
      lebar = a.width; tinggi = a.height;
      R = b.width / 2;
      cx = b.left - a.left + R;
      cy = b.top - a.top + R;
      kAtas.width = Math.round(lebar * rapat);
      kAtas.height = Math.round(tinggi * rapat);
      kGL.width = kGL.height = Math.round(b.width * LEBIH * rapat);
    };

    const gambar = (t: number) => {
      // Masuk dari sisi Eropa, lalu berayun pelan di sekitar Asia.
      const masuk = diam ? 1 : 1 - Math.pow(1 - Math.min(t / 3.2, 1), 4);
      const bujur = rad(BUJUR - (1 - masuk) * 95 + (diam ? 0 : Math.sin(t * 0.16) * 20 * masuk));
      const lintang = rad(LINTANG + (diam ? 0 : Math.sin(t * 0.11) * 3));
      gambarBola?.(bujur, lintang, rapat);

      const cb = Math.cos(bujur), sb = Math.sin(bujur), cl = Math.cos(lintang), sl = Math.sin(lintang);
      const lihat = ([x, y, z]: Vektor) => {
        const x1 = x * cb - z * sb, z1 = x * sb + z * cb;
        const y2 = y * cl - z1 * sl, z2 = y * sl + z1 * cl;
        return { x: cx + x1 * R, y: cy - y2 * R, z: z2, tampak: z2 > 0 || x1 * x1 + y2 * y2 > 1 };
      };

      g.setTransform(rapat, 0, 0, rapat, 0, 0);
      g.clearRect(0, 0, lebar, tinggi);
      g.globalCompositeOperation = "lighter";
      for (const b of bintang) {
        const x = b.x * lebar, y = b.y * tinggi;
        if (Math.hypot(x - cx, y - cy) < R * 1.02) continue;
        // Lebih redup di sisi tulisan supaya tidak mengganggu.
        g.globalAlpha = (x < cx - R ? 0.45 : 1) * (diam ? 0.6 : 0.45 + 0.4 * Math.sin(t * b.laju + b.fase));
        g.drawImage(pendar, x - b.besar, y - b.besar, b.besar * 2, b.besar * 2);
      }

      const satuan = Math.max(R / 62, 3.2);
      for (const l of lampu) {
        const p = lihat(l.v);
        if (p.z < 0.04) continue;
        const u = satuan * l.besar;
        g.globalAlpha = Math.min(1, p.z * 2.2) * (diam ? 0.85 : 0.72 + 0.28 * Math.sin(t * 1.6 + l.fase));
        g.drawImage(pendar, p.x - u, p.y - u, u * 2, u * 2);
      }

      g.lineCap = "round";
      const tebal = Math.max(R / 230, 1.1);
      for (const r of rute) {
        const waktu = diam ? 0 : (t - 1.6 - r.jeda + SIKLUS * 100) % SIKLUS;
        const mulai = diam || t > 1.6 + r.jeda;
        const kepala = diam ? 1 : Math.min(waktu / 2.2, 1) * 1.0;
        const ekor = diam ? 0 : Math.max(0, (waktu - 1.5) / 2.6);
        if (!mulai || ekor >= 1) continue;
        const n = r.titik.length - 1;
        for (let i = 0; i < n; i++) {
          const s = i / n;
          if (s > kepala || s < ekor) continue;
          const a = lihat(r.titik[i]), b = lihat(r.titik[i + 1]);
          if (!a.tampak || !b.tampak) continue;
          const kuat = diam ? 0.8 : 0.25 + 0.75 * Math.min(1, (s - ekor) / Math.max(kepala - ekor, 0.01));
          for (const [w, op, warna] of [[9, 0.07, "#5aa2ff"], [4, 0.2, "#8cc0ff"], [1.35, 1, "#ffffff"]] as const) {
            g.globalAlpha = kuat * op;
            g.strokeStyle = warna;
            g.lineWidth = w * tebal;
            g.beginPath();
            g.moveTo(a.x, a.y);
            g.lineTo(b.x, b.y);
            g.stroke();
          }
        }
        if (!diam && kepala < 1) {
          const k = lihat(r.titik[Math.round(kepala * n)]);
          if (k.tampak) {
            g.globalAlpha = 1;
            g.drawImage(pendar, k.x - 11 * tebal, k.y - 11 * tebal, 22 * tebal, 22 * tebal);
          }
        }
        // Riak saat cahaya tiba di Indonesia
        const riak = (waktu - 2.2) / 1.3;
        const p = lihat(r.tujuan);
        if (!diam && riak > 0 && riak < 1 && p.z > 0.1) {
          g.globalAlpha = (1 - riak) * 0.9;
          g.strokeStyle = "#b9d9ff";
          g.lineWidth = 1.4 * tebal;
          g.beginPath();
          g.arc(p.x, p.y, (3 + riak * 20) * tebal, 0, 2 * PI);
          g.stroke();
        }
      }

      const asal = lihat(seoul);
      if (asal.z > 0.1) {
        g.globalAlpha = 1;
        const u = (13 + (diam ? 0 : Math.sin(t * 2.4) * 2.5)) * tebal;
        g.drawImage(pendar, asal.x - u, asal.y - u, u * 2, u * 2);
      }

      g.globalCompositeOperation = "source-over";
      const huruf = Math.max(14, Math.min(R / 19, 20));
      g.font = `600 ${huruf}px ${getComputedStyle(latar).fontFamily}`;
      g.textBaseline = "middle";
      g.lineJoin = "round";
      for (const [nama, x, y, rata] of [["Korea", 131, 39.5, "left"], ["Indonesia", 113.5, -12.5, "center"]] as const) {
        const p = lihat(kePosisi(x, y));
        g.globalAlpha = Math.max(0, Math.min(1, (p.z - 0.3) * 4)) * masuk;
        g.textAlign = rata;
        g.strokeStyle = "rgba(3,11,26,.75)";
        g.lineWidth = huruf / 3.2;
        g.strokeText(nama, p.x, p.y);
        g.fillStyle = "#fff";
        g.fillText(nama, p.x, p.y);
      }
      g.globalAlpha = 1;
    };

    let bingkai = 0, jalan = false, waktu = 0, lalu = 0;
    const putar = (kini: number) => {
      // Jeda panjang (tab ditinggal) tidak membuat gerakannya melompat.
      waktu += Math.min((kini - lalu) / 1000, 0.05);
      lalu = kini;
      gambar(waktu);
      bingkai = requestAnimationFrame(putar);
    };
    const ro = new ResizeObserver(() => {
      ukur();
      gambar(waktu);
    });
    ro.observe(latar);
    // Hanya bergerak saat terlihat, supaya hemat baterai.
    const io = new IntersectionObserver(([e]) => {
      if (diam || e.isIntersecting === jalan) return;
      jalan = e.isIntersecting;
      cancelAnimationFrame(bingkai);
      if (jalan) {
        lalu = performance.now();
        bingkai = requestAnimationFrame(putar);
      }
    });
    io.observe(bola);
    return () => {
      cancelAnimationFrame(bingkai);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div ref={refLatar} role="img" aria-label="Bola dunia dengan garis cahaya dari Korea ke Indonesia" className="pudar-bawah pointer-events-none absolute inset-0 overflow-hidden">
      <div ref={refBola} className={`absolute aspect-square ${className}`}>
        <canvas ref={refGL} className="absolute left-1/2 top-1/2 h-[136%] w-[136%] max-w-none -translate-x-1/2 -translate-y-1/2" />
      </div>
      <canvas ref={refAtas} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
