import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import prisma from "@/lib/db";
import authConfig, { type Role } from "./auth.config";
import { mulaiPercobaan } from "@/lib/batas-login";
import { sidikAkun, sidikPassword } from "@/lib/sesi";

/** Terlalu banyak percobaan; kode ini dibaca halaman login. */
class Terkunci extends CredentialsSignin {
  code = "terkunci";
}

export const { handlers, auth, signIn, signOut, unstable_update } = NextAuth({
  ...authConfig,
  callbacks: {
    ...authConfig.callbacks,
    /** Sesi hanya berlaku selama password akunnya masih sama (lihat lib/sesi.ts). null = sesi mati. */
    async jwt(p) {
      const token = await authConfig.callbacks.jwt(p);
      if (p.user) {
        token.sidik = (p.user as { sidik?: string }).sidik;
        return token;
      }
      try {
        const kini = await sidikAkun(token.role as Role | undefined, token.id);
        // Perangkat yang baru saja mengganti password mendapat sidik baru dari server.
        const baru = p.trigger === "update" ? (p.session as { sidik?: string } | undefined)?.sidik : undefined;
        if (!kini || (token.sidik !== kini && baru !== kini)) return null;
        return { ...token, sidik: kini, belumDicek: undefined };
      } catch (e) {
        // Database bermasalah: tolak dulu, tetapi jangan mengeluarkan semua orang.
        console.error("[auth] gagal mengecek sesi:", e);
        return { ...token, belumDicek: true };
      }
    },
    async session(p) {
      const session = await authConfig.callbacks.session(p);
      if (p.token.belumDicek && session.user) (session.user as { role?: Role }).role = undefined;
      return session;
    },
  },
  providers: [
    // Login tunggal di /login: admin dan peserta memakai satu form.
    // Provider "peserta" tetap ada untuk auto-login setelah daftar.
    Credentials({
      id: "credentials",
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, request) {
        if (!credentials?.email || !credentials?.password) return null;

        const email = String(credentials.email).trim().toLowerCase();
        const password = String(credentials.password);
        const percobaan = mulaiPercobaan(email, request);
        if (!percobaan) throw new Terkunci();

        // 1) Admin
        const admin = await prisma.adminUser.findUnique({ where: { email } });
        if (admin && (await bcrypt.compare(password, admin.password))) {
          percobaan.berhasil();
          return {
            id: String(admin.id),
            email: admin.email,
            name: admin.name,
            role: "admin",
            sidik: sidikPassword(admin.password),
          };
        }

        // 2) Peserta
        const peserta = await prisma.pendaftaran.findFirst({ where: { email } });
        const pesertaOk =
          !!peserta?.password && (await bcrypt.compare(password, peserta.password));
        if (!pesertaOk || !peserta?.password) return null;

        percobaan.berhasil();
        await prisma.pendaftaran.update({
          where: { id: peserta.id },
          data: { lastLoginAt: new Date() },
        });
        return {
          id: String(peserta.id),
          email: peserta.email,
          name: peserta.nama,
          role: "peserta",
          sidik: sidikPassword(peserta.password),
          // Info untuk memilih tujuan setelah login. Akses tetap diverifikasi
          // ulang dari DB oleh requirePesertaAktif().
          aksesAktif: !!peserta.aksesAktifAt,
        };
      },
    }),
    // Login peserta (pendaftar)
    Credentials({
      id: "peserta",
      name: "peserta",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, request) {
        if (!credentials?.email || !credentials?.password) return null;

        const email = String(credentials.email).trim().toLowerCase();
        const percobaan = mulaiPercobaan(email, request);
        if (!percobaan) throw new Terkunci();

        const peserta = await prisma.pendaftaran.findFirst({ where: { email } });
        const ok =
          !!peserta?.password &&
          (await bcrypt.compare(String(credentials.password), peserta.password));
        if (!ok || !peserta?.password) return null;

        percobaan.berhasil();
        await prisma.pendaftaran.update({
          where: { id: peserta.id },
          data: { lastLoginAt: new Date() },
        });
        return {
          id: String(peserta.id),
          email: peserta.email,
          name: peserta.nama,
          role: "peserta",
          sidik: sidikPassword(peserta.password),
          // Info untuk memilih tujuan setelah login. Akses tetap diverifikasi
          // ulang dari DB oleh requirePesertaAktif().
          aksesAktif: !!peserta.aksesAktifAt,
        };
      },
    }),
  ],
});
