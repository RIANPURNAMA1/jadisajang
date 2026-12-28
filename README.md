# Akademi #JadiSajang

Clone dari sistem BDK (fitur sama), dengan halaman depan, logo, dan palet sendiri.
Database lokal `ajs_akademi`, port 3200. Akun admin ada di `.env` (`ADMIN_EMAIL` / `ADMIN_PASSWORD`).
Integrasi KAT SM, Help Desk, dan OpenAI sengaja belum diisi.

## Menjalankan Secara Lokal

```bash
npm install
cp .env.example .env          # isi DATABASE_URL, NEXTAUTH_SECRET, dll.
npx prisma generate
npx prisma migrate deploy
npx prisma db seed            # akun admin dari ADMIN_EMAIL / ADMIN_PASSWORD
npm run dev                   # http://localhost:3200
```

## Deploy

Panduan VPS (Nginx, PM2, HTTPS): [DEPLOYMENT.md](DEPLOYMENT.md)
