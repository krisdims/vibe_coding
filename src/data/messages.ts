import { TimeCapsuleMessage } from '../types';

export function getSeedTimeCapsules(referenceNow: Date = new Date()): TimeCapsuleMessage[] {
  const yr = referenceNow.getFullYear();

  return [
    {
      id: 'seed-unlocked-1',
      sender_name: 'Aku di Masa Lalu',
      title: 'Surat Pembuka Kotak Kenangan',
      message_content:
        'Kalau kamu sedang membaca surat ini, berarti kuncinya sudah terbuka! Terima kasih sudah menjaga kenangan kita tetap hangat. Jangan lupa tersenyum hari ini, minum air yang cukup, dan ingat betapa berharganya perjalanan kecil kita.',
      theme_color: 'accent-primary',
      sticker: '💌',
      created_at: '2024-05-14T18:30:00.000Z',
      unlock_at: '2025-05-14T00:00:00.000Z',
    },
    {
      id: 'seed-locked-newyear',
      sender_name: 'Aku',
      title: `Catatan Awal Tahun ${yr + 1}`,
      message_content:
        `Selamat datang di tahun ${yr + 1}! Semoga semua langkah yang sempat ragu di tahun sebelumnya kini menemukan ritme yang tenang. Aku bangga sama kamu yang terus bertumbuh.`,
      theme_color: 'accent-secondary',
      sticker: '🎆',
      created_at: new Date(yr, 0, 15, 10, 0, 0).toISOString(),
      unlock_at: new Date(yr + 1, 0, 1, 0, 0, 0).toISOString(),
    },
    {
      id: 'seed-locked-future',
      sender_name: 'Penjelajah Waktu',
      title: `Kapsul untuk Mei ${yr + 2}`,
      message_content:
        `Hai kita di tahun ${yr + 2}! Coba lihat kembali halaman penghitung waktu—sudah berapa banyak hari yang bertambah sejak surat ini disegel? Semoga kita masih menertawakan hal-hal kecil yang sama.`,
      theme_color: 'accent-primary',
      sticker: '⏳',
      created_at: new Date(yr, 4, 14, 18, 30, 0).toISOString(),
      unlock_at: new Date(yr + 2, 4, 14, 18, 30, 0).toISOString(),
    },
  ];
}
