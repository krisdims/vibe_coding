export interface CelebrationConfig {
  id: string;
  label: string;
  month: number; // 1-12
  day: number; // 1-31
  originYear: number;
  emoji: string;
}

export const GIFT_CONFIG = {
  projectName: 'OurMoments',
  recipientName: 'Kamu',
  senderName: 'Aku',
  introTitlePrefix: 'Untuk',
  introSubtitle: 'Ruang kecil penuh waktu, tawa, dan kenangan yang terus bertumbuh.',
  introQuote:
    '“Beberapa momen terlalu hangat untuk sekadar diingat sepintas—mereka pantas punya kotak kecilnya sendiri agar bisa kita buka kembali, tahun demi tahun.”',
  // Tanggal mulai kenangan (YYYY-MM-DDTHH:mm:ss) — mudah diubah kapan saja
  startDate: '2025-12-21T00:00:00',
  // SHA-256 hash dari passcode "21122025" (21 Desember 2025)
  // Ubah hash ini jika ingin mengganti kata sandi tanpa menaruh teks asli di kode
  passwordHash: '277128afb60691c0327c94ef3b1644ad26ee972f1c577ce098e72efdbaaa8f5c',
  passwordHint:
    'Sst... coba 8 angka tanggal jadian kita: 21 Desember 2025 (DDMMYYYY).',
  celebrations: [
    {
      id: 'anniversary',
      label: 'Hari Jadi Kita',
      month: 12,
      day: 21,
      originYear: 2025,
      emoji: '✨',
    },
    {
      id: 'newyear-memory',
      label: 'Malam Tahun Baru Bersama',
      month: 1,
      day: 1,
      originYear: 2023,
      emoji: '🎆',
    },
  ] as CelebrationConfig[],
  closingTitle: 'Terima Kasih Sudah Berjalan Sejauh Ini',
  closingMessage:
    'Entah di tahun ke berapa kamu membuka halaman ini lagi, semoga rasa hangat di kotak kecil ini tetap sama. Waktu akan terus bergerak maju, musim berganti, dan cerita baru terus ditulis—tapi setiap detik yang sudah kita lewati akan selalu tinggal dengan manis di sini.',
};
