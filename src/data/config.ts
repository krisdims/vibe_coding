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
  startDate: '2022-05-14T18:30:00',
  // SHA-256 hash dari passcode default "140522" (14 Mei 2022)
  // Ubah hash ini jika ingin mengganti kata sandi tanpa menaruh teks asli di kode
  passwordHash: '3e630e2f5c779bffc4df32158afb383534332efe0361c37bd92977e123f0881b',
  passwordHint:
    'Sst... coba 6 angka tanggal pertemuan pertama kita: 14 Mei 2022 (DDMMYY).',
  celebrations: [
    {
      id: 'anniversary',
      label: 'Hari Jadi Kita',
      month: 5,
      day: 14,
      originYear: 2022,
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
