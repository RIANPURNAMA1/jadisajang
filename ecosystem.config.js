// Konfigurasi PM2 untuk server (lihat DEPLOYMENT.md).
module.exports = {
  apps: [
    {
      name: "jadisajang",
      cwd: __dirname,
      script: "node_modules/next/dist/bin/next",
      // Hanya bisa diakses lewat Nginx, tidak langsung dari internet.
      args: "start -p 3200 -H 127.0.0.1",
      env: { NODE_ENV: "production" },
      // WAJIB 1 dan bukan cluster: sesi WhatsApp dan pengingat bayar berjalan di dalam proses ini.
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      max_memory_restart: "1G",
      kill_timeout: 10000,
      time: true,
    },
  ],
};
