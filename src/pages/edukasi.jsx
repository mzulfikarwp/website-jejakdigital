import { useEffect, useRef, useState } from "react";

const CSS = `

/* Variabel warna yang sama dengan homepage (homepage tidak dirender di halaman ini) */
:root{--blue:#1D5FD1;--navy:#0B2545;--blue-soft:#DCEBFF;--green:#12805C;--mint:#34D399;--green-soft:#DDF5EA;--bg:#F4F8FB;--card:#FFFFFF;--text:#0F1F33;--text2:#4B5D73;--line:#D5DEE8;--warn:#B45309;--warn-bg:#FEF3C7;--danger:#C62828;--danger-bg:#FDE8E8;--band:#0B2545;--shadow:0 10px 30px rgba(11,37,69,.08)}
:root[data-theme="dark"]{--bg:#081A33;--card:#10325F;--text:#F1F6FC;--text2:#B8C7DC;--line:#24497D;--blue:#6FA8FF;--blue-soft:#17407A;--green:#34D399;--green-soft:#0F4A45;--warn:#FBBF77;--warn-bg:#4A3510;--danger:#FF9B9B;--danger-bg:#4D1F26;--band:#06142A;--shadow:0 10px 30px rgba(0,0,0,.35)}
:root[data-theme="dark"] .edu{--violet:#a99bff;--navy-card:#12305b;--on:#06251C}
body{margin:0;background:var(--bg)}

.edu {
  --teal: var(--green);
  --teal-soft: var(--green-soft);
  --navy-card: #13264d;
  --ink: var(--text);
  --muted: var(--text2);
  --red: var(--danger);
  --orange: var(--warn);
  --violet: #4f35c9;
  --on: #fff;

  font-family: "Inter", system-ui, sans-serif;
  color: var(--ink);
  background: var(--bg);
  min-height: 100vh;
  text-align: left;
  transition: background 0.3s, color 0.3s;
}

.edu *,
.edu *::before,
.edu *::after {
  box-sizing: border-box;
}

.edu h1,
.edu h2,
.edu h3 {
  font-family: "Space Grotesk", "Inter", sans-serif;
  margin: 0;
  color: inherit;
}

.edu p {
  margin: 0;
}

.edu button {
  font-family: inherit;
  cursor: pointer;
}

.edu :focus-visible {
  outline: 3px solid var(--teal);
  outline-offset: 2px;
}

.edu-wrap {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 24px;
}

/* ---------- Hero ---------- */
.edu-hero {
  padding: 48px 0 8px;
}

.edu-kicker {
  color: var(--teal);
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 6px;
}

.edu-hero h1 {
  font-size: clamp(30px, 5.4vw, 46px);
  line-height: 1.12;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.edu-lead {
  margin-top: 16px;
  max-width: 520px;
  color: var(--muted);
  line-height: 1.7;
  font-size: 15.5px;
}

.edu-progress {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 24px;
  flex-wrap: wrap;
}

.edu-bar {
  width: 210px;
  max-width: 100%;
  height: 8px;
  border-radius: 99px;
  background: var(--line);
  overflow: hidden;
}

.edu-bar span {
  display: block;
  height: 100%;
  background: var(--teal);
  border-radius: 99px;
  transition: width 0.35s ease;
}

.edu-progress strong {
  font-size: 14px;
}

.edu-filters {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin: 24px 0 28px;
}

.edu-chip {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 9px 20px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ink);
}

.edu-chip[aria-pressed="true"] {
  background: var(--green);
  border-color: var(--green);
  color: var(--on);
}

/* ---------- Kartu materi ---------- */
.edu-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding-bottom: 56px;
}

.edu-card {
  --accent: var(--teal);
  background: var(--card);
  border: 0;
  border-top: 3px solid var(--accent);
  border-radius: 20px;
  padding: 18px 18px 22px;
  text-align: left;
  min-height: 138px;
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05);
  display: block;
  width: 100%;
  color: inherit;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.edu-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.09);
}

.edu-card-status {
  display: block;
  color: var(--accent);
  font-size: 12.5px;
  font-weight: 600;
}

.edu-card h3 {
  margin-top: 8px;
  font-size: 17px;
  font-weight: 700;
}

.edu-card p {
  margin-top: 8px;
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.65;
}

/* ---------- Tips dan trik ---------- */
.edu-tips {
  background: var(--card);
  color: var(--text);
  border-block: 1px solid var(--line);
  padding: 36px 0 40px;
}

.edu-tips .edu-kicker {
  color: var(--green);
  font-size: 13px;
}

.edu-tips h2 {
  color: var(--text);
  font-size: clamp(24px, 4vw, 30px);
  margin-bottom: 20px;
}

.edu-tips-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.edu-tip {
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 16px;
}

.edu-tip b {
  display: block;
  color: var(--green);
  font-size: 13px;
  margin-bottom: 8px;
}

.edu-tip p {
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--text2);
}

/* ---------- Seksi umum ---------- */
.edu-section {
  padding: 44px 0 0;
}

.edu-section h2 {
  font-size: clamp(22px, 3.6vw, 27px);
  font-weight: 700;
  margin-bottom: 18px;
}

.edu-myths {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.edu-myth {
  background: var(--card);
  border-radius: 16px;
  padding: 20px 22px 22px;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
}

.edu-myth small {
  color: var(--red);
  font-weight: 600;
  font-size: 13px;
}

.edu-myth h3 {
  margin: 8px 0 12px;
  font-size: 16.5px;
}

.edu-myth p {
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--muted);
}

.edu-myth p b {
  color: var(--teal);
}

.edu-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}

.edu-step {
  background: var(--card);
  border-radius: 16px;
  padding: 18px;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
}

.edu-step-num {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--teal);
  color: var(--on);
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 13px;
  margin-bottom: 16px;
}

.edu-step h3 {
  font-size: 14.5px;
  margin-bottom: 8px;
}

.edu-step p {
  font-size: 12px;
  line-height: 1.6;
  color: var(--muted);
}

.edu-ghost {
  background: var(--card);
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 12px 22px;
  font-weight: 600;
  font-size: 14px;
}

/* ---------- Responsif ---------- */
@media (max-width: 860px) {
  .edu-grid,
  .edu-tips-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .edu-steps {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .edu-wrap {
    padding: 0 18px;
  }
  .edu-grid,
  .edu-tips-grid,
  .edu-myths,
  .edu-steps {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .edu *,
  .edu *::before,
  .edu *::after {
    transition: none !important;
  }
}

/* ---------- Pop up materi ---------- */
.edu-card-more {
  display: inline-block;
  margin-top: 12px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--accent, var(--teal));
}

.edu-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(3, 10, 24, 0.62);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  animation: edu-fade 0.18s ease-out;
}

.edu-modal {
  position: relative;
  width: 100%;
  max-width: 680px;
  max-height: calc(100vh - 40px);
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--card);
  color: var(--ink);
  border: 1px solid var(--line);
  border-top: 4px solid var(--accent, var(--teal));
  border-radius: 22px;
  padding: 28px 28px 24px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
  animation: edu-pop 0.22s ease-out;
}

.edu-modal-x {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--ink);
  font-size: 22px;
  line-height: 1;
  display: grid;
  place-items: center;
}

.edu-modal-x:hover {
  background: var(--line);
}

.edu-modal-meta {
  color: var(--accent, var(--teal));
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 6px;
  padding-right: 48px;
}

.edu-modal h2 {
  font-size: clamp(23px, 4vw, 29px);
  padding-right: 48px;
  margin-bottom: 16px;
}

.edu-modal h3 {
  font-size: 15px;
  margin: 22px 0 10px;
}

.edu-modal-fig {
  margin: 0 0 18px;
  border-radius: 14px;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--line);
}

.edu-modal-fig img {
  display: block;
  width: 100%;
  max-height: 260px;
  object-fit: contain;
  background: #fff;
}

.edu-modal-fig figcaption {
  padding: 7px 12px;
  font-size: 11.5px;
  color: var(--muted);
  background: var(--card);
}

.edu-modal-fig figcaption a {
  color: inherit;
}

.edu-modal-p {
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--muted);
  margin-bottom: 10px;
}

.edu-modal ul {
  margin: 0;
  padding-left: 20px;
  display: grid;
  gap: 8px;
  font-size: 14px;
  line-height: 1.65;
  color: var(--ink);
}

.edu-links-list {
  list-style: none;
  padding: 0 !important;
  display: grid;
  gap: 10px;
}

.edu-link {
  display: block;
  text-decoration: none;
  color: inherit;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 12px 14px;
  transition: border-color 0.15s, transform 0.15s;
}

.edu-link:hover {
  border-color: var(--teal);
  transform: translateY(-1px);
}

.edu-link b {
  display: block;
  font-size: 14px;
  line-height: 1.4;
  margin-bottom: 3px;
}

.edu-link span {
  font-size: 12px;
  color: var(--muted);
}

.edu-link.video b::before {
  content: "▶ ";
  color: var(--red);
}

.edu-modal-foot {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 24px;
  padding-top: 18px;
  border-top: 1px solid var(--line);
}

.edu-done-btn {
  background: var(--teal);
  color: var(--on);
  border: 0;
  border-radius: 10px;
  padding: 12px 22px;
  font-weight: 600;
  font-size: 14px;
}

.edu-done-btn.undo {
  background: transparent;
  color: var(--ink);
  border: 1.5px solid var(--line);
}

@keyframes edu-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes edu-pop {
  from { opacity: 0; transform: translateY(14px) scale(0.98); }
  to { opacity: 1; transform: none; }
}

@media (max-width: 560px) {
  .edu-overlay {
    padding: 0;
    align-items: flex-end;
  }
  .edu-modal {
    max-height: 92vh;
    border-radius: 22px 22px 0 0;
    padding: 24px 20px 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .edu-overlay,
  .edu-modal {
    animation: none;
  }
}
`;

const KATEGORI = ["Semua", "Akun", "Medsos", "Perangkat", "Aplikasi"];

const MATERI = [
  {
    id: 1,
    judul: "Sandi yang kuat",
    kategori: "Akun",
    warna: "var(--green)",
    isi: "Minimal 12 karakter, gunakan frasa acak, unik di tiap akun, dan simpan di password manager.",
  },
  {
    id: 2,
    judul: "Verifikasi dua langkah",
    kategori: "Akun",
    warna: "var(--green)",
    isi: "Aktifkan di email, bank, dan medsos. Pilih aplikasi autentikator dan simpan kode cadangan.",
  },
  {
    id: 3,
    judul: "Waspada phishing",
    kategori: "Akun",
    warna: "var(--danger)",
    isi: "Cek pengirim dan alamat link. Jangan beri OTP ke siapa pun, termasuk yang mengaku petugas.",
  },
  {
    id: 4,
    judul: "Privasi media sosial",
    kategori: "Medsos",
    warna: "var(--violet)",
    isi: "Atur akun privat, matikan tag lokasi, dan jangan unggah KTP, tiket, atau boarding pass.",
  },
  {
    id: 5,
    judul: "Perangkat dan WiFi",
    kategori: "Perangkat",
    warna: "var(--warn)",
    isi: "Perbarui sistem, kunci layar, hindari WiFi publik untuk transaksi, dan gunakan VPN.",
  },
  {
    id: 6,
    judul: "Izin aplikasi",
    kategori: "Aplikasi",
    warna: "var(--violet)",
    isi: "Beri izin seperlunya, cek akses lokasi dan kontak, dan hapus aplikasi yang tidak dipakai.",
  },
];

const TRIK = [
  "Pakai alias atau email terpisah untuk bank, medsos, dan belanja.",
  "Tekan lama link untuk melihat alamat aslinya sebelum membuka.",
  "Saat mengirim foto KTP, tulis tujuannya di atas foto dan sensor bagian yang tidak perlu.",
  "Hapus metadata lokasi foto sebelum diunggah ke medsos.",
  "Cek email dan nomor HP secara berkala di layanan cek kebocoran yang tepercaya.",
  "Isi jawaban pertanyaan keamanan dengan kata acak yang kamu simpan sendiri.",
];

const MITOS = [
  {
    mitos: "Akun saya tidak penting, jadi aman",
    fakta:
      "Pelaku memakai program otomatis, jadi semua akun bisa jadi target.",
  },
  {
    mitos: "Mode penyamaran membuatku anonim",
    fakta:
      "Hanya riwayat di perangkat yang tidak tersimpan. Situs dan penyedia internet tetap bisa melihat aktivitasmu.",
  },
];

const LANGKAH = [
  {
    judul: "Ganti sandi",
    isi: "Ubah sandi akun terkait dan aktifkan 2FA.",
  },
  {
    judul: "Amankan keuangan",
    isi: "Hubungi bank dan blokir kartu bila perlu.",
  },
  {
    judul: "Waspada pesan",
    isi: "Curigai telepon dan pesan yang mengaku dari lembaga resmi.",
  },
  {
    judul: "Laporkan",
    isi: "Lapor ke penyelenggara layanan dan pihak berwenang.",
  },
];

function getEduStorageKey(user) {
  return user?.id ? `jd-edukasi-done-${user.id}` : "jd-edukasi-done-guest";
}

const VALID_IDS = new Set(MATERI.map((m) => m.id));

function readInitialDone(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((id) => VALID_IDS.has(id));
      }
    }
  } catch {
    // abaikan jika storage tidak tersedia
  }
  return [];
}

const DETAIL = {
  1: {
    wiki: ["Password_manager", "Password_strength", "Password"],
    ringkasan: [
      "Sandi adalah gerbang pertama ke akunmu. Sandi yang pendek, mudah ditebak, atau dipakai ulang di banyak akun membuat satu kebocoran bisa membuka akun-akun lain sekaligus.",
      "Google menyarankan sandi minimal 12 karakter dan tidak berisi informasi pribadi seperti tanggal lahir atau nomor telepon. Cara yang mudah diingat adalah frasa sandi, yaitu empat kata acak atau lebih yang dirangkai.",
    ],
    poin: [
      "Pakai minimal 12 karakter, lebih panjang lebih baik.",
      "Gunakan frasa acak, misalnya payung-sungai-nanas-kereta, bukan nama, tanggal lahir, atau pola 1234 dan qwerty.",
      "Satu akun, satu sandi. Jangan memakai sandi yang sama di akun lain.",
      "Simpan semua sandi di password manager, sehingga kamu cukup mengingat satu sandi utama.",
    ],
    berita: [
      { judul: "Daftar Password yang Paling Sering Digunakan dan Tips Mengamankannya", sumber: "detikInet", url: "https://inet.detik.com/security/d-7693851/daftar-password-yang-paling-sering-digunakan-dan-tips-mengamankannya" },
      { judul: "Membuat sandi yang kuat dan akun yang lebih aman", sumber: "Bantuan Akun Google", url: "https://support.google.com/accounts/answer/32040?hl=id" },
    ],
    video: { judul: "Cari video: cara membuat password kuat dan memakai password manager", url: "https://www.youtube.com/results?search_query=cara+membuat+password+kuat+dan+password+manager" },
  },
  2: {
    wiki: ["Multi-factor_authentication", "Authenticator", "Time-based_one-time_password"],
    ringkasan: [
      "Verifikasi dua langkah (2FA) menambah langkah kedua setelah sandi, misalnya kode dari aplikasi autentikator atau kunci keamanan. Peretas bisa mencuri atau menebak sandi, tetapi sulit meniru sesuatu yang hanya ada padamu.",
      "Kode yang dikirim lewat SMS atau panggilan masih lebih rentan dibanding aplikasi autentikator, jadi pilih aplikasi autentikator bila layanannya menyediakan.",
    ],
    poin: [
      "Aktifkan lebih dulu di email, karena email dipakai untuk reset sandi akun lain.",
      "Lanjutkan ke bank, e-wallet, dan media sosial.",
      "Simpan kode cadangan di tempat terpisah, bukan di galeri atau catatan terbuka.",
      "Jangan bagikan kode verifikasi ke siapa pun, termasuk yang mengaku petugas.",
    ],
    berita: [
      { judul: "Marak Hacker, Aktifkan Pengaman Anticuri Two Factor Authentication", sumber: "CNN Indonesia", url: "https://www.cnnindonesia.com/teknologi/20220330074828-185-777743/marak-hacker-aktifkan-pengaman-anticuri-two-factor-authentication" },
      { judul: "BSSN imbau pengguna platform digital terapkan praktik keamanan siber", sumber: "ANTARA", url: "https://www.antaranews.com/berita/5886379/bssn-imbau-pengguna-platform-digital-terapkan-praktik-keamanan-siber" },
    ],
    video: { judul: "Cari video: apa itu 2FA dan cara mengaktifkannya", url: "https://www.youtube.com/results?search_query=apa+itu+verifikasi+dua+langkah+2FA+cara+mengaktifkan" },
  },
  3: {
    wiki: ["Phishing"],
    ringkasan: [
      "Phishing adalah penipuan yang memancing korban membuka situs palsu atau menyerahkan data seperti sandi, PIN, dan OTP lewat email, SMS, atau chat. Pelaku biasanya memakai rasa takut (\"akunmu diblokir\") atau iming-iming hadiah supaya korban buru-buru.",
      "Alamat link palsu sering mirip situs resmi tetapi berbeda sedikit. Bank dan lembaga resmi tidak pernah meminta OTP-mu.",
    ],
    poin: [
      "Periksa pengirim dan alamat asli link sebelum membuka. Tekan lama link untuk melihatnya.",
      "Jangan beri OTP, PIN, atau sandi ke siapa pun, termasuk yang mengaku petugas bank.",
      "Kalau ada pesan yang membuatmu panik, tutup dulu lalu hubungi kontak resmi lewat aplikasi atau situs resminya.",
      "Jika sudah terlanjur, hubungi bank dan lapor. OJK menyediakan layanan di 157 dan polisi di 110.",
    ],
    berita: [
      { judul: "7 Ciri Link Penipuan Mengatasnamakan M-Banking", sumber: "detikInet", url: "https://inet.detik.com/security/d-8013570/7-ciri-link-penipuan-mengatasnamakan-m-banking" },
      { judul: "Jumlah Penipuan Digital Melonjak Signifikan, Waspadai Link Palsu!", sumber: "Bisnis.com", url: "https://finansial.bisnis.com/read/20260331/90/1963266/jumlah-penipuan-digital-melonjak-signifikan-waspadai-link-palsu" },
    ],
    video: { judul: "Cari video: mengenali phishing dan link penipuan", url: "https://www.youtube.com/results?search_query=cara+mengenali+phishing+link+penipuan+OTP" },
  },
  4: {
    wiki: ["Social_media", "Social_networking_service", "Privacy"],
    ringkasan: [
      "Unggahan yang tampak sepele bisa membuka banyak data. Barcode pada boarding pass menyimpan nama dan detail penerbangan, foto KTP memuat identitas lengkap, dan lokasi real-time memberi tahu orang asing kapan kamu sedang jauh dari rumah.",
      "Dengan akun privat, tag lokasi dimatikan, dan kebiasaan menunda unggahan liburan, jejak yang tertinggal jauh lebih kecil.",
    ],
    poin: [
      "Ubah akun menjadi privat dan batasi siapa yang bisa melihat atau menandaimu.",
      "Matikan tag lokasi dan hapus metadata lokasi foto sebelum diunggah.",
      "Jangan unggah KTP, KK, tiket, atau boarding pass. Jika perlu mengirimnya, sensor dan beri keterangan tujuan.",
      "Cek latar foto: nomor rumah, plat kendaraan, atau seragam sekolah bisa membocorkan tempatmu.",
    ],
    berita: [
      { judul: "5 data pribadi yang jangan dibagikan di medsos", sumber: "ANTARA", url: "https://www.antaranews.com/berita/5770733/5-data-pribadi-yang-jangan-dibagikan-di-medsos" },
      { judul: "Jangan Suka Pamer Boarding Pass di Medsos, Ini Bahayanya", sumber: "detikInet", url: "https://inet.detik.com/security/d-4368361/jangan-suka-pamer-boarding-pass-di-medsos-ini-bahayanya" },
    ],
    video: { judul: "Cari video: privasi media sosial dan bahaya membagikan data pribadi", url: "https://www.youtube.com/results?search_query=privasi+media+sosial+bahaya+membagikan+data+pribadi" },
  },
  5: {
    wiki: ["Wi-Fi", "Virtual_private_network"],
    ringkasan: [
      "WiFi publik di kafe, bandara, atau kampus mudah ditiru. Penjahat bisa membuat jaringan palsu bernama mirip, atau menyadap data yang lewat (serangan man-in-the-middle), terutama bila datanya tidak terenkripsi.",
      "Karena itu transaksi perbankan sebaiknya tidak dilakukan di WiFi publik. VPN membantu mengenkripsi koneksi, tetapi bukan alasan untuk lengah.",
    ],
    poin: [
      "Pastikan nama WiFi yang benar langsung ke staf tempat tersebut sebelum tersambung.",
      "Untuk mobile banking dan transaksi, pakai data seluler, bukan WiFi publik.",
      "Matikan sambung otomatis ke jaringan WiFi dan pakai VPN tepercaya bila terpaksa.",
      "Perbarui sistem dan aplikasi secara rutin, dan pasang kunci layar.",
    ],
    berita: [
      { judul: "Risiko Pemakaian WiFi Publik untuk Akses Layanan Perbankan", sumber: "BCA", url: "https://www.bca.co.id/id/informasi/awas-modus/2025/01/17/07/49/risiko-pemakaian-wifi-publik-untuk-akses-layanan-perbankan" },
      { judul: "6 Cara Aman Gunakan WiFi Publik, Jangan Lupa Pakai VPN", sumber: "Bisnis.com", url: "https://teknologi.bisnis.com/read/20251103/84/1925568/6-cara-aman-gunakan-wifi-publik-jangan-lupa-pakai-vpn" },
    ],
    video: { judul: "Cari video: bahaya WiFi publik dan cara memakai VPN", url: "https://www.youtube.com/results?search_query=bahaya+wifi+publik+dan+cara+memakai+VPN" },
  },
  6: {
    wiki: ["Mobile_app", "Android_(operating_system)"],
    ringkasan: [
      "Aplikasi sering meminta izin lokasi, kontak, kamera, mikrofon, penyimpanan, bahkan SMS. Tidak semuanya dibutuhkan agar aplikasi berfungsi. Izin SMS misalnya bisa membuka kode OTP, dan izin penyimpanan membuka foto serta dokumenmu.",
      "Android menyediakan izin sekali pakai dan Dasbor Privasi (Android 12 ke atas) untuk melihat aplikasi mana yang mengakses data sensitifmu.",
    ],
    poin: [
      "Beri izin seperlunya. Aplikasi senter atau game tidak butuh kontak dan lokasi.",
      "Pilih \"hanya saat aplikasi digunakan\" atau izin sekali pakai untuk lokasi, kamera, dan mikrofon.",
      "Periksa berkala di Pengaturan > Privasi atau Izin aplikasi, lalu cabut yang tidak perlu.",
      "Hapus aplikasi yang tidak dipakai, dan pasang aplikasi hanya dari toko resmi.",
    ],
    berita: [
      { judul: "Jenis izin aplikasi Android yang harus kamu tolak", sumber: "IDN Times", url: "https://www.idntimes.com/tech/gadget/jenis-izin-aplikasi-android-harus-kamu-tolak-c1c2-01-b222l-nfd66c" },
      { judul: "Mengubah izin aplikasi di ponsel Android", sumber: "Bantuan Google Play", url: "https://support.google.com/googleplay/answer/9431959?hl=id" },
    ],
    video: { judul: "Cari video: cara mengatur izin aplikasi di HP", url: "https://www.youtube.com/results?search_query=cara+mengatur+izin+aplikasi+android+lokasi+kontak" },
  },
};

// Ambil gambar ilustrasi dari Wikipedia (online). Coba judul satu per satu sampai ada gambar.
function useWikiImage(judulList) {
  const [img, setImg] = useState(null);
  useEffect(() => {
    let batal = false;
    const ctrl = new AbortController();
    (async () => {
      for (const j of judulList) {
        try {
          const res = await fetch(
            "https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(j),
            { signal: ctrl.signal }
          );
          if (!res.ok) continue;
          const d = await res.json();
          const o = d.originalimage;
          const src = o && o.width <= 1400 ? o.source : d.thumbnail && d.thumbnail.source;
          if (src) {
            if (!batal) {
              setImg({ src, page: d.content_urls && d.content_urls.desktop && d.content_urls.desktop.page });
            }
            return;
          }
        } catch {
          if (batal) return;
        }
      }
    })();
    return () => {
      batal = true;
      ctrl.abort();
    };
  }, [judulList]);
  return img;
}

function MateriModal({ materi, sudah, onToggle, onClose }) {
  const detail = DETAIL[materi.id];
  const img = useWikiImage(detail.wiki);
  const [imgRusak, setImgRusak] = useState(false);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const sebelumnya = document.activeElement;
    const overflowAwal = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (closeRef.current) closeRef.current.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const fokus = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled])'
      );
      if (!fokus.length) return;
      const awal = fokus[0];
      const akhir = fokus[fokus.length - 1];
      if (e.shiftKey && document.activeElement === awal) {
        e.preventDefault();
        akhir.focus();
      } else if (!e.shiftKey && document.activeElement === akhir) {
        e.preventDefault();
        awal.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflowAwal;
      if (sebelumnya && sebelumnya.focus) sebelumnya.focus();
    };
  }, []);

  return (
    <div
      className="edu-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="edu-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edu-modal-judul"
        ref={dialogRef}
        style={{ "--accent": materi.warna }}
      >
        <button
          ref={closeRef}
          className="edu-modal-x"
          onClick={onClose}
          aria-label="Tutup"
        >
          ×
        </button>

        <p className="edu-modal-meta">
          Materi {materi.id} · {materi.kategori}
        </p>
        <h2 id="edu-modal-judul">{materi.judul}</h2>

        {img && !imgRusak && (
          <figure className="edu-modal-fig">
            <img
              src={img.src}
              alt={"Gambar ilustrasi untuk materi " + materi.judul}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgRusak(true)}
            />
            <figcaption>
              Gambar:{" "}
              {img.page ? (
                <a href={img.page} target="_blank" rel="noopener noreferrer">
                  Wikipedia
                </a>
              ) : (
                "Wikipedia"
              )}
            </figcaption>
          </figure>
        )}

        {detail.ringkasan.map((p) => (
          <p className="edu-modal-p" key={p}>
            {p}
          </p>
        ))}

        <h3>Yang bisa kamu lakukan</h3>
        <ul>
          {detail.poin.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>

        <h3>Bacaan berita dan panduan</h3>
        <ul className="edu-links-list">
          {detail.berita.map((b) => (
            <li key={b.url}>
              <a className="edu-link" href={b.url} target="_blank" rel="noopener noreferrer">
                <b>{b.judul}</b>
                <span>{b.sumber} ↗</span>
              </a>
            </li>
          ))}
        </ul>

        <h3>Video</h3>
        <ul className="edu-links-list">
          <li>
            <a className="edu-link video" href={detail.video.url} target="_blank" rel="noopener noreferrer">
              <b>{detail.video.judul}</b>
              <span>YouTube ↗</span>
            </a>
          </li>
        </ul>

        <div className="edu-modal-foot">
          <button
            className={"edu-done-btn" + (sudah ? " undo" : "")}
            onClick={onToggle}
          >
            {sudah ? "Batalkan tanda selesai" : "Tandai selesai"}
          </button>
          <button className="edu-ghost" onClick={onClose}>
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Edukasi({ user }) {
  const storageKey = getEduStorageKey(user);
  const [filter, setFilter] = useState("Semua");
  const [selesai, setSelesai] = useState(() => readInitialDone(storageKey));
  const [aktifId, setAktifId] = useState(null);

  useEffect(() => {
    setSelesai(readInitialDone(storageKey));
  }, [storageKey]);

  const tampil =
    filter === "Semua" ? MATERI : MATERI.filter((m) => m.kategori === filter);

  const toggle = (id) => {
    setSelesai((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id];

      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
        window.dispatchEvent(new Event("jd-progress-update"));
      } catch {
        // abaikan jika storage tidak tersedia
      }

      return next;
    });
  };

  const persen = (selesai.length / MATERI.length) * 100;

  return (
    <div className="edu">
      <style>{CSS}</style>
      <main>
        {/* Hero + materi */}
        <section className="edu-wrap edu-hero">
          <p className="edu-kicker">Halaman edukasi</p>
          <h1>Cegah kebocoran data dari kebiasaan kecil</h1>
          <p className="edu-lead">
            Kebocoran data sering bermula dari sandi lemah, link palsu, atau
            postingan yang terlalu terbuka. Pelajari 6 materi inti dan trik
            praktisnya.
          </p>

          <div className="edu-progress">
            <div
              className="edu-bar"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={MATERI.length}
              aria-valuenow={selesai.length}
            >
              <span style={{ width: `${persen}%` }} />
            </div>
            <strong>
              {selesai.length} dari {MATERI.length} materi selesai
            </strong>
          </div>

          <div className="edu-filters" role="group" aria-label="Filter kategori">
            {KATEGORI.map((k) => (
              <button
                key={k}
                className="edu-chip"
                aria-pressed={filter === k}
                onClick={() => setFilter(k)}
              >
                {k}
              </button>
            ))}
          </div>

          <div className="edu-grid">
            {tampil.map((m) => {
              const sudah = selesai.includes(m.id);
              return (
                <button
                  key={m.id}
                  className="edu-card"
                  style={{ "--accent": m.warna }}
                  onClick={() => setAktifId(m.id)}
                  aria-haspopup="dialog"
                >
                  <span className="edu-card-status">
                    Materi {m.id} · {sudah ? "Selesai" : "Belum"}
                  </span>
                  <h3>{m.judul}</h3>
                  <p>{m.isi}</p>
                  <span className="edu-card-more">Baca materi →</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Tips dan trik */}
        <section className="edu-tips">
          <div className="edu-wrap">
            <p className="edu-kicker">Tips dan trik</p>
            <h2>Trik cepat yang bisa langsung dipakai</h2>
            <div className="edu-tips-grid">
              {TRIK.map((t, i) => (
                <div className="edu-tip" key={t}>
                  <b>Trik {i + 1}</b>
                  <p>{t}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mitos atau fakta */}
        <section className="edu-wrap edu-section">
          <h2>Mitos atau fakta?</h2>
          <div className="edu-myths">
            {MITOS.map((m) => (
              <article className="edu-myth" key={m.mitos}>
                <small>Mitos</small>
                <h3>{m.mitos}</h3>
                <p>
                  <b>Fakta:</b> {m.fakta}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Jika data bocor */}
        <section className="edu-wrap edu-section" style={{ paddingBottom: 56 }}>
          <h2>Jika datamu sudah bocor</h2>
          <ol className="edu-steps" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {LANGKAH.map((l, i) => (
              <li className="edu-step" key={l.judul}>
                <div className="edu-step-num">{i + 1}</div>
                <h3>{l.judul}</h3>
                <p>{l.isi}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      {aktifId !== null && (
        <MateriModal
          key={aktifId}
          materi={MATERI.find((m) => m.id === aktifId)}
          sudah={selesai.includes(aktifId)}
          onToggle={() => toggle(aktifId)}
          onClose={() => setAktifId(null)}
        />
      )}
    </div>
  );
}