# Deploy AJS ke VPS (tanpa Docker)

Target: **https://jadisajang.com** · Ubuntu 22.04/24.04 · Nginx → PM2 → Next.js (port 3200) → MySQL di server yang sama.

Di setiap langkah tertulis perintahnya dijalankan sebagai siapa:

- **[laptop]** PowerShell di komputermu
- **[root]** setelah `ssh root@IP_VPS`
- **[ajs]** user khusus aplikasi, masuk dari root dengan `sudo -iu ajs`

Yang perlu disiapkan: IP VPS (RAM minimal 2 GB), akses ke pengaturan DNS jadisajang.com, dan akun GitHub.

> **VPS-nya sama dengan BDK?** Bisa, keduanya tidak bentrok: BDK memakai port 3002, AJS 3200.
> Di Langkah 3 jangan pasang ulang Node, MySQL, atau Nginx. Cukup pastikan `node -v` minimal 20.

---

## 1. Arahkan domain ke VPS

Di panel DNS jadisajang.com, buat dua record:

| Tipe | Nama | Isi |
|---|---|---|
| A | `@` | IP_VPS |
| A | `www` | IP_VPS |

Hapus record A/AAAA lama untuk nama yang sama. Kalau memakai Cloudflare, pilih **DNS only** (awan abu-abu).

Cek dari laptop, hasilnya harus IP VPS:

```powershell
nslookup jadisajang.com
```

## 2. Pastikan kode terbaru ada di GitHub

Repository-nya **publik**, jadi jangan pernah commit password atau data peserta. `.env` dan isi `storage/` sudah diabaikan lewat `.gitignore`. **[laptop]** di folder AJS:

```powershell
git status --short
git push
```

## 3. Siapkan server

**[root]**

```bash
apt update && apt upgrade -y
apt install -y curl git nginx mysql-server certbot python3-certbot-nginx openssl
timedatectl set-timezone Asia/Jakarta

curl -fsSL https://deb.nodesource.com/setup_24.x | bash -
apt install -y nodejs
npm install -g pm2
node -v && pm2 -v
```

RAM 2 GB atau kurang: tambahkan swap supaya build tidak berhenti di tengah jalan (lewati kalau `swapon --show` sudah menampilkan sesuatu).

```bash
fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab
```

Firewall, hanya buka SSH dan web:

```bash
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw --force enable
```

Kalau port SSH-mu bukan 22, buka port itu dulu (`ufw allow PORT/tcp`) sebelum `enable`, supaya tidak terkunci dari server.

Buat user aplikasi dan foldernya:

```bash
adduser --disabled-password --gecos "" ajs
mkdir -p /var/www/jadisajang && chown ajs:ajs /var/www/jadisajang
```

## 4. Ambil kode ke server

**[ajs]**

```bash
git clone https://github.com/RIANPURNAMA1/jadisajang.git /var/www/jadisajang
```

Ketik `exit` untuk kembali ke root.

## 5. Buat database dan .env

**[root]** Ganti email admin di baris pertama, lalu tempel seluruh blok sekaligus. Semua password dan kunci dibuat acak otomatis.

```bash
EMAIL_ADMIN="admin@jadisajang.com"

DBPASS=$(openssl rand -hex 24)
SECRET=$(openssl rand -hex 32)
ADMINPASS=$(openssl rand -hex 10)

mysql <<SQL
CREATE DATABASE ajs_akademi CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'ajs_user'@'localhost' IDENTIFIED BY '$DBPASS';
GRANT ALL PRIVILEGES ON ajs_akademi.* TO 'ajs_user'@'localhost';
SQL

cat > /var/www/jadisajang/.env <<ENV
DATABASE_URL="mysql://ajs_user:$DBPASS@127.0.0.1:3306/ajs_akademi"
NEXTAUTH_SECRET="$SECRET"
AUTH_SECRET="$SECRET"
AUTH_URL="https://jadisajang.com"
NEXTAUTH_URL="https://jadisajang.com"
NEXT_PUBLIC_SITE_URL="https://jadisajang.com"
ADMIN_EMAIL="$EMAIL_ADMIN"
ADMIN_PASSWORD="$ADMINPASS"
ENV

chown ajs:ajs /var/www/jadisajang/.env && chmod 600 /var/www/jadisajang/.env
echo "Login admin: $EMAIL_ADMIN / $ADMINPASS"
```

Simpan login admin itu di tempat aman. Blok ini **hanya dijalankan sekali**: menjalankannya lagi akan menimpa `.env` dengan password yang tidak cocok dengan database.

Jangan pakai `.env` dari laptop. Integrasi KAT SM, Help Desk, dan OpenAI bersifat opsional; nama variabelnya ada di `.env.example`.

## 6. Pasang dan build

**[ajs]**

```bash
cd /var/www/jadisajang
npm ci
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run build
```

Build berhasil kalau berakhir dengan daftar halaman. Peringatan soal `Edge Runtime` dan `Dynamic server usage: /api/admin/profile` di tengah prosesnya bisa diabaikan.

`db seed` membuat akun admin. Jangan dijalankan lagi nanti, karena password admin akan kembali ke isi `.env`.

## 7. Jalankan dengan PM2

**[ajs]** Konfigurasinya sudah ada di `ecosystem.config.js`.

```bash
cd /var/www/jadisajang
pm2 start ecosystem.config.js
pm2 save
curl -I http://127.0.0.1:3200/landing
```

Baris pertama harus `HTTP/1.1 200 OK`. Ketik `exit`, lalu supaya aplikasi hidup lagi setelah server restart, **[root]**:

```bash
env PATH=$PATH:/usr/bin pm2 startup systemd -u ajs --hp /home/ajs
```

PM2 milik user `ajs` terpisah dari milik root. `pm2 status` sebagai root tidak menampilkan jadisajang; masuk dulu dengan `sudo -iu ajs`.

## 8. Pasang Nginx

**[root]** Tempel seluruh blok:

```bash
cat > /etc/nginx/sites-available/jadisajang.com <<'NGINX'
# Batasi percobaan login dan pendaftaran per alamat IP.
limit_req_zone $binary_remote_addr zone=ajs_login:10m rate=10r/m;
limit_req_zone $binary_remote_addr zone=ajs_daftar:10m rate=30r/m;

server {
    listen 80;
    listen [::]:80;
    server_name www.jadisajang.com;
    return 301 https://jadisajang.com$request_uri;
}

server {
    listen 80;
    listen [::]:80;
    server_name jadisajang.com;

    # Upload video admin sampai 200 MB
    client_max_body_size 210M;
    client_body_timeout 300s;
    proxy_request_buffering off;
    proxy_send_timeout 300s;
    proxy_read_timeout 300s;

    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $remote_addr;
    proxy_set_header X-Forwarded-Proto $scheme;
    # Buang header internal Next.js yang bisa dipakai melewati pemeriksaan login.
    proxy_set_header x-middleware-subrequest "";

    location /api/auth/callback/ {
        limit_req zone=ajs_login burst=10 nodelay;
        limit_req_status 429;
        proxy_pass http://127.0.0.1:3200;
    }

    location = /api/pendaftaran {
        limit_req zone=ajs_daftar burst=20 nodelay;
        limit_req_status 429;
        proxy_pass http://127.0.0.1:3200;
    }

    location / {
        proxy_pass http://127.0.0.1:3200;
    }
}
NGINX

ln -s /etc/nginx/sites-available/jadisajang.com /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx
```

## 9. Aktifkan HTTPS

**[root]** Pastikan DNS dari Langkah 1 sudah mengarah ke VPS, lalu:

```bash
certbot --nginx -d jadisajang.com -d www.jadisajang.com --redirect
certbot renew --dry-run
```

Buka https://jadisajang.com/landing (alamat utama `/` memang menampilkan 404 lalu mengarah ke sana). Alamat `www` otomatis dialihkan ke sana.

## 10. Pengaturan pertama di admin

Masuk di https://jadisajang.com/login dengan akun dari Langkah 5. Database server masih baru, jadi pengaturan dari laptop tidak ikut.

- [ ] Ganti password admin
- [ ] `/admin/pengaturan`: rekening tujuan, harga aktivasi, dan link grup WhatsApp
- [ ] `/admin/email`: isi SMTP lalu kirim email uji (dipakai juga untuk lupa password)
- [ ] `/admin/notifikasi`: scan QR WhatsApp
- [ ] `/admin/video`: unggah video pengarahan
- [ ] `/admin/jadwal`: buat jadwal konsultasi kategori A–D
- [ ] Daftar sebagai peserta uji sampai aktif, lalu hapus

---

## Memperbarui situs

**[laptop]** `git add .`, `git commit -m "..."`, `git push`. Lalu **[ajs]**:

```bash
cd /var/www/jadisajang
git pull && npm ci && npx prisma generate && npx prisma migrate deploy && npm run build && pm2 restart jadisajang
```

Kalau ada yang gagal, perintah berhenti sebelum restart. Lakukan saat pengunjung sepi, karena halaman bisa terganggu sebentar selama build.

Mengubah `.env`: cukup `pm2 restart jadisajang`, kecuali variabel berawalan `NEXT_PUBLIC_` yang butuh `npm run build` dulu.

## Backup harian

Video, bukti bayar, dan foto peserta ada di folder `storage/`, **tidak** ikut di GitHub. **[root]**

```bash
mkdir -p /root/backup-ajs && chmod 700 /root/backup-ajs
cat > /etc/cron.d/backup-ajs <<'CRON'
0 2 * * * root mysqldump --single-transaction ajs_akademi | gzip > /root/backup-ajs/db_$(date +\%F).sql.gz
30 2 * * * root tar czf /root/backup-ajs/berkas_$(date +\%F).tgz -C /var/www/jadisajang storage .env
0 3 * * * root find /root/backup-ajs -type f -mtime +7 -delete
CRON
```

Salin juga secara berkala ke luar VPS. Batasi ukuran log dengan `pm2 install pm2-logrotate` sebagai **[ajs]**.

## Kalau ada masalah

Lihat dulu log-nya sebagai **[ajs]**: `pm2 logs jadisajang --lines 100`

| Gejala | Solusi |
|---|---|
| 502 Bad Gateway | Aplikasi mati. `pm2 status`, lalu baca log |
| Build berhenti dengan `Killed` | RAM kurang, pasang swap (Langkah 3) |
| Certbot gagal | DNS belum mengarah ke VPS, atau port 80 tertutup |
| Login berputar kembali ke `/login` | `AUTH_URL` dan `NEXTAUTH_URL` harus `https://jadisajang.com`; restart, hapus cookie |
| `Access denied for user 'ajs_user'` | Password di `.env` berbeda dengan di MySQL |
| Login ditolak dengan kode 429 | Terlalu banyak percobaan, tunggu satu menit |
| Upload video gagal (413) | `client_max_body_size` di Nginx, atau Cloudflare masih *Proxied* |
| Foto/bukti bayar gagal disimpan | **[root]** `chown -R ajs:ajs /var/www/jadisajang/storage` |
| Email tidak terkirim | Isi ulang SMTP di `/admin/email`; password-nya hangus kalau `AUTH_SECRET` diganti |
