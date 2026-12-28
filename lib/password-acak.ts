import { randomInt } from "crypto";

// Tanpa karakter yang mudah tertukar (0/O, 1/l/I).
const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";

/** Password acak untuk akun peserta. Hanya dipakai di server. */
export function passwordAcak(panjang = 10): string {
  return Array.from({ length: panjang }, () => CHARS[randomInt(CHARS.length)]).join("");
}
