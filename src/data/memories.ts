import { MilestoneItem, PhotoMemory } from '../types';

export const MILESTONES: MilestoneItem[] = [
  {
    id: 'm1',
    date: '2022-05-14',
    title: 'Obrolan Pertama di Sore Hujan',
    category: 'Awal Mula',
    note: 'Dua cangkir hangat, gerimis di luar jendela, dan percakapan yang tidak terasa sudah berjam-jam.',
  },
  {
    id: 'm2',
    date: '2022-11-20',
    title: 'Perjalanan Spontan ke Pesisir',
    category: 'Petualangan',
    note: 'Berangkat tanpa rencana rapi, pulang membawa suara ombak dan tawa yang masih teringat.',
  },
  {
    id: 'm3',
    date: '2023-05-14',
    title: 'Merayakan Tahun Pertama',
    category: 'Hari Jadi',
    note: 'Satu putaran kalender penuh belajar saling memahami hal-hal kecil.',
  },
  {
    id: 'm4',
    date: '2024-02-29',
    title: 'Catatan Hari Kabisat Langka',
    category: 'Momen Unik',
    note: 'Tanggal yang hanya mampir empat tahun sekali—kita merayakannya dengan menulis harapan kecil.',
  },
  {
    id: 'm5',
    date: '2025-08-17',
    title: 'Piknik Senja & Lentera Kecil',
    category: 'Kenangan Hangat',
    note: 'Langit berwarna aprikot, selimut piknik, dan daftar lagu favorit yang diputar berulang.',
  },
  {
    id: 'm6',
    date: '2026-05-14',
    title: 'Babak Baru yang Makin Tenang',
    category: 'Hari Jadi',
    note: 'Semakin banyak cerita yang tidak perlu dijelaskan panjang—cukup tatapan dan senyum kecil.',
  },
];

export const PHOTO_MEMORIES: PhotoMemory[] = [
  {
    id: 'p1',
    date: '2022-05-14',
    label: 'Hari Pertama',
    location: 'Kedai Sudut Jalan',
    caption: 'Sore hujan yang mengubah segalanya',
    story:
      'Awalnya hanya niat berteduh sebentar sambil minum cokelat panas. Ternyata obrolan ringan soal buku dan lagu kesukaan malah jadi awal dari perjalanan panjang ini.',
    scene: 'rainy-cafe',
  },
  {
    id: 'p2',
    date: '2022-11-20',
    label: 'Pesisir Selatan',
    location: 'Pantai Angin Tenang',
    caption: 'Jejak kaki sebelum matahari tenggelam',
    story:
      'Sandal tertinggal di pinggir pasir dan kamera hampir kehabisan baterai, tapi langit sore hari itu warnanya terlalu cantik untuk dilewatkan.',
    scene: 'seaside',
  },
  {
    id: 'p3',
    date: '2023-07-08',
    label: 'Piknik Taman',
    location: 'Bukit Rumput Hijau',
    caption: 'Roti lapis, buah beri, dan angin siang',
    story:
      'Berbekal tikar kotak-kotak dan termos kecil, kita menghabiskan sore dengan menebak bentuk awan dan tertawa gara-gara burung yang penasaran.',
    scene: 'picnic',
  },
  {
    id: 'p4',
    date: '2024-01-01',
    label: 'Malam Bintang',
    location: 'Balkon Atap',
    caption: 'Menyambut tahun baru dengan tenang',
    story:
      'Bukan keramaian kembang api yang paling diingat, melainkan doa-doa pelan di bawah langit malam yang penuh bintang.',
    scene: 'starry-night',
  },
  {
    id: 'p5',
    date: '2025-05-14',
    label: 'Langkah Senja',
    location: 'Jalan Pepohonan',
    caption: 'Berjalan pelan tanpa buru-buru',
    story:
      'Menyusuri trotoar dengan bayangan panjang matahari sore. Momen sederhana yang membuat kita sadar betapa nyamannya berjalan berdampingan.',
    scene: 'sunset-walk',
  },
  {
    id: 'p6',
    date: '2026-09-21',
    label: 'Festival Lentera',
    location: 'Taman Kota Lama',
    caption: 'Seribu cahaya kecil untuk harapan kita',
    story:
      'Setiap lentera yang naik ke langit membawa satu catatan harapan untuk tahun-tahun mendatang—semoga semuanya menemukan jalannya.',
    scene: 'lanterns',
  },
];
