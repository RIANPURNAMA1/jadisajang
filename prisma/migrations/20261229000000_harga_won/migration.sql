-- Pembayaran aktivasi pindah dari rupiah ke won Korea: 9,900 won.
-- Riwayat pembayaran lama tidak diubah (tetap rupiah, lihat WON_SEJAK di lib/pembayaran-konstanta.ts).
ALTER TABLE `pembayaran_konsultasi` MODIFY `jumlah` INTEGER NOT NULL DEFAULT 9900;

-- Harga yang tersimpan masih dalam rupiah (mis. 99000), jangan sampai terbaca 99,000 won.
UPDATE `pengaturan` SET `value` = '9900', `updated_at` = NOW(3) WHERE `key` = 'pembayaran_harga';
