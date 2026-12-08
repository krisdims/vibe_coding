import { CharacterEventPayload, PageId } from '../types';

export const PAGE_ENTRY_REACTIONS: Record<Exclude<PageId, 'gate'>, CharacterEventPayload> = {
  intro: {
    mood: 'celebrate',
    caption: 'Yeay! Kotaknya terbuka! Selamat datang di ruang kecil penuh kenangan~',
  },
  album: {
    mood: 'camera',
    caption: 'Ketuk foto Polaroid-nya buat membalik kartu dan baca cerita di baliknya!',
  },
  messages: {
    mood: 'letter',
    caption: 'Ada surat yang sudah siap dibuka, dan kamu juga bisa segel pesan untuk masa depan!',
  },
  closing: {
    mood: 'love',
    caption: 'Terima kasih sudah melihat semua kenangan ini. Coba tekan tombol peluk di bawah!',
  },
};

export const PASSWORD_WRONG_CAPTIONS = [
  'Ups, gemboknya masih malu-malu nih! Coba cek lagi angkanya atau intip petunjuk ya~',
  'Belum pas nih kodenya! Tenang, aku bantuin jaga kotaknya sambil nunggu kamu ingat.',
  'Hampir! Klik tombol "Butuh petunjuk?" kalau mau sedikit bocoran manis.',
];

export const HINT_REACTION: CharacterEventPayload = {
  mood: 'hint',
  caption: 'Sst... coba 6 angka tanggal pertemuan pertama kita: 14 Mei 2022 (DDMMYY) ✨',
};

export const LOCKED_CAPSULE_CAPTIONS = [
  'Sabar ya, segel lilinnya masih menjaga pesan ini sampai waktunya tiba!',
  'Belum waktunya dibuka nih~ Biarkan kapsul ini menua dengan manis dulu ya.',
  'Sst! Pesan masa depan paling seru dibuka tepat saat hitung mundurnya habis!',
];

export const LOVE_BURST_CAPTIONS = [
  'Peluk hangat diterima! Semoga harimu selembut secangkir cokelat hangat ✨',
  'Yeay! Energi sayang +100! Terima kasih sudah selalu hadir dan bertahan sejauh ini 💛',
  'Hati kecil terkirim ke seluruh penjuru kotak kenangan! Kamu selalu berharga 🌸',
  'Peluk balik erat-erat! Sampai ketemu di halaman-halaman kenangan berikutnya~',
];
