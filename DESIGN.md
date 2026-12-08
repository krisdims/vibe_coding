# Design Document — TimeCapsule / OurMoments
**Interactive Memory & Time Gift Website**

Dokumen ini merupakan panduan sistem desain visual, token warna, tipografi, elemen estetika dekoratif, tata letak per halaman (*non-long scroll*), serta aturan animasi dan interaksi yang selaras dengan `product_requirements_document_prd.md`.

---

## 1. Filosofi Visual & Arah Estetika

* **Konsep Utama:** *Tactile Digital Keepsake* — memadukan kehangatan fisik seperti membuka kotak surat kayu, buku catatan *scrapbook*, dan foto Polaroid dengan kelembutan antarmuka digital yang halus dan hidup.
* **Prinsip Per-Layar (*Viewport-Locked*):** Setiap halaman dirancang pas dalam satu layar perangkat (`100dvh`) tanpa menggulir panjang ke bawah. Konten disusun secara terpusat dengan ruang bernapas (*whitespace*) yang lega.
* **Keterbacaan & Kontras:** Seluruh kombinasi warna memastikan rasio kontras teks utama (`--text-primary`) terhadap latar (`--bg-primary` dan `--surface-card`) memenuhi standar kenyamanan baca baik di siang hari maupun malam hari.

---

## 2. Sistem Token Warna & Konfigurasi Tema (17 Pilihan Tema)

Sistem menggunakan CSS Custom Properties pada elemen `:root` atau atribut `[data-theme="<id>"]` yang diperbarui secara instan saat pengguna mengganti tema melalui `ThemeSelector`.

### Struktur Token Standar per Tema
* `--bg-primary`: Warna latar kanvas utama.
* `--surface-card`: Warna permukaan kartu Polaroid, kotak input, dan kapsul pesan.
* `--accent-primary`: Warna tombol utama, gembok aktif, piringan pemutar musik, dan indikator fokus.
* `--accent-secondary`: Warna aksen pendukung, pita dekoratif, *badge* tanggal, dan latar balon *caption* karakter.
* `--text-primary`: Warna teks judul dan isi utama.
* `--text-secondary`: Warna subjudul, label waktu, dan teks petunjuk (*hint*).
* `--status-locked`: Warna lembut untuk status gembok/kapsul terkunci.
* `--status-unlocked`: Warna lembut untuk status gembok/kapsul terbuka.
* `--particle-color`: Warna partikel ambien dan ornamen latar.

---

### Daftar 17 Palet Tema & Elemen Estetika Pendukung

#### 1. Caramel Latte & Warm Cocoa *(Default — Hangat & Nostalgik)*
* **Token:** `--bg-primary: #FAF5EF` | `--surface-card: #FFFFFF` | `--accent-primary: #9C6B4E` | `--accent-secondary: #D9B89C` | `--text-primary: #3B281E` | `--text-secondary: #7A5C4B` | `--status-locked: #C8765B` | `--status-unlocked: #6E9B77` | `--particle-color: rgba(156, 107, 78, 0.22)`
* **Elemen Estetika & Latar:** Partikel debu emas tipis (*warm bokeh*), bingkai sudut stempel pos klasik, pita kertas *washi tape* krem di sudut kartu Polaroid.
* **Tipografi:** *Playfair Display* + *Plus Jakarta Sans* + *Caveat*.

#### 2. Warm Strawberry & Cream *(Manis, Romantis & Playful)*
* **Token:** `--bg-primary: #FFF6F7` | `--surface-card: #FFFFFF` | `--accent-primary: #E06D82` | `--accent-secondary: #F6C1CC` | `--text-primary: #4A252C` | `--text-secondary: #8F6069` | `--status-locked: #D96B78` | `--status-unlocked: #69A383` | `--particle-color: rgba(224, 109, 130, 0.20)`
* **Elemen Estetika & Latar:** Kelopak bunga sakura melayang diagonal, stiker segel lilin (*wax seal*) berbentuk hati, dan garis jahitan putus-putus (*stitch border*) di pinggir amplop pesan.
* **Tipografi:** *Lora* + *Nunito* + *Patrick Hand*.

#### 3. Matcha Sage & Buttercream *(Tenang, Segar & Organik)*
* **Token:** `--bg-primary: #F4F7F2` | `--surface-card: #FCFDFB` | `--accent-primary: #6B8E6E` | `--accent-secondary: #C7D8C6` | `--text-primary: #253528` | `--text-secondary: #5C7260` | `--status-locked: #C47A68` | `--status-unlocked: #5A8F69` | `--particle-color: rgba(107, 142, 110, 0.20)`
* **Elemen Estetika & Latar:** Ilustrasi siluet daun eukaliptus/pakis tertekan (*pressed botanicals*) di sudut layar dan titik embun melayang perlahan.
* **Tipografi:** *Fraunces* + *DM Sans* + *Indie Flower*.

#### 4. Lavender Cloud & Moonlight *(Puitis, Lembut & Magis)*
* **Token:** `--bg-primary: #F6F4FA` | `--surface-card: #FFFFFF` | `--accent-primary: #7E6BA8` | `--accent-secondary: #C8BFE0` | `--text-primary: #2D2440` | `--text-secondary: #6D6285` | `--status-locked: #B8708C` | `--status-unlocked: #689E8B` | `--particle-color: rgba(126, 107, 168, 0.22)`
* **Elemen Estetika & Latar:** Gumpalan awan lavender berlapis di bagian bawah layar, bulan sabit tipis, dan kelap-kelip bintang empat sudut (*twinkling sparkles*).
* **Tipografi:** *Cormorant Garamond* + *Quicksand* + *Caveat*.

#### 5. Sunset Apricot & Sky Mist *(Ceria, Hangat & Penuh Harapan)*
* **Token:** `--bg-primary: #FFF8F2` | `--surface-card: #FFFFFF` | `--accent-primary: #D97B54` | `--accent-secondary: #A7C4D4` | `--text-primary: #3A2A24` | `--text-secondary: #7D675E` | `--status-locked: #CC6B52` | `--status-unlocked: #689C84` | `--particle-color: rgba(217, 123, 84, 0.20)`
* **Elemen Estetika & Latar:** Gradasi halo matahari senja lembut, siluet burung kecil melintas jauh, dan kartu pos dengan cap tanggal bergaya tiket perjalanan.
* **Tipografi:** *Merriweather* + *Plus Jakarta Sans* + *Kalam*.

#### 6. Mint Sorbet & Berry Milk *(Segar, Manis & Ilustratif)*
* **Token:** `--bg-primary: #F1FAF7` | `--surface-card: #FFFFFF` | `--accent-primary: #4DA692` | `--accent-secondary: #F2A6B8` | `--text-primary: #1F3B36` | `--text-secondary: #577A73` | `--status-locked: #D9778B` | `--status-unlocked: #459E88` | `--particle-color: rgba(77, 166, 146, 0.20)`
* **Elemen Estetika & Latar:** Gelembung pastel transparan naik perlahan, stiker bintang/hati mini di sudut Polaroid, dan bingkai kartu bergaya *scalloped edge* (tepi bergelombang lembut).
* **Tipografi:** *Quicksand* + *Nunito* + *Patrick Hand*.

#### 7. Honey Oat & Terracotta *(Earthy, Dewasa & Intim)*
* **Token:** `--bg-primary: #F9F4E8` | `--surface-card: #FFFDF9` | `--accent-primary: #C26D4A` | `--accent-secondary: #E3B968` | `--text-primary: #362921` | `--text-secondary: #756356` | `--status-locked: #BF634B` | `--status-unlocked: #6B946E` | `--particle-color: rgba(227, 185, 104, 0.26)`
* **Elemen Estetika & Latar:** Cahaya kunang-kunang keemasan (*amber glow*), tekstur serat kertas katun tipis, dan penjepit kertas (*paperclip*) tembaga pada kartu catatan.
* **Tipografi:** *Libre Baskerville* + *Inter* + *Caveat*.

#### 8. Periwinkle Breeze & Vanilla *(Tenang & Melankolis Manis)*
* **Token:** `--bg-primary: #F4F6FC` | `--surface-card: #FFFDF8` | `--accent-primary: #647BB8` | `--accent-secondary: #B8C7EB` | `--text-primary: #232B42` | `--text-secondary: #5C6784` | `--status-locked: #B86E82` | `--status-unlocked: #5F9689` | `--particle-color: rgba(100, 123, 184, 0.20)`
* **Elemen Estetika & Latar:** Ilustrasi pesawat kertas lipat kecil melayang pelan dengan jejak garis putus-putus halus.
* **Tipografi:** *Lora* + *DM Sans* + *Homemade Apple*.

#### 9. Dusty Rose & Champagne *(Elegan, Klasik & Mewah Lembut)*
* **Token:** `--bg-primary: #FAF3F2` | `--surface-card: #FFFFFF` | `--accent-primary: #B56E75` | `--accent-secondary: #DFC3B4` | `--text-primary: #3D2629` | `--text-secondary: #7D5E62` | `--status-locked: #B8656E` | `--status-unlocked: #6B967D` | `--particle-color: rgba(223, 195, 180, 0.30)`
* **Elemen Estetika & Latar:** Serbuk kilau sampanye jatuh perlahan, garis bingkai ganda tipis (*double-line frame*), dan ornamen pita sutra minimalis.
* **Tipografi:** *Playfair Display* + *Plus Jakarta Sans* + *Caveat*.

#### 10. Midnight Stargaze *(Mode Gelap — Sinematik & Tenang)*
* **Token:** `--bg-primary: #181B2C` | `--surface-card: #23283E` | `--accent-primary: #E8B878` | `--accent-secondary: #5B6896` | `--text-primary: #F4EFE6` | `--text-secondary: #A9B1CC` | `--status-locked: #D97A7A` | `--status-unlocked: #78B896` | `--particle-color: rgba(232, 184, 120, 0.28)`
* **Elemen Estetika & Latar:** Langit malam bertabur bintang berkelip, garis konstelasi rasi bintang tipis di latar, dan efek pendar lembut (*soft golden halo*) pada gembok.
* **Tipografi:** *Cormorant Garamond* + *Plus Jakarta Sans* + *Caveat*.

---

### 7 Opsi Tema Tambahan dengan Variasi Elemen Estetika Khusus

#### 11. Sakura Rain & Washi Paper *(Nuansa Musim Semi Jepang)*
* **Token:** `--bg-primary: #FDF7F8` | `--surface-card: #FFFDFD` | `--accent-primary: #D47A8C` | `--accent-secondary: #EAD6D9` | `--text-primary: #3B282C` | `--text-secondary: #7D6469` | `--status-locked: #C96A7A` | `--status-unlocked: #6E9E82` | `--particle-color: rgba(212, 122, 140, 0.22)`
* **Elemen Estetika & Latar:** Kelopak sakura berputar pelan tertiup angin, motif gelombang Jepang halus (*Seigaiha* opasitas 4%), dan cap stempel persegi merah muda (*hanko stamp*) bertuliskan tahun kenangan.
* **Tipografi:** *Shippori Mincho* / *Lora* + *Plus Jakarta Sans* + *Caveat*.

#### 12. Seafoam & Sandy Shell *(Suasana Pesisir & Liburan Tenang)*
* **Token:** `--bg-primary: #F2F8F9` | `--surface-card: #FCFBF7` | `--accent-primary: #4E8D9C` | `--accent-secondary: #DFCBB0` | `--text-primary: #1F363D` | `--text-secondary: #58727A` | `--status-locked: #C7796B` | `--status-unlocked: #51998A` | `--particle-color: rgba(78, 141, 156, 0.20)`
* **Elemen Estetika & Latar:** Riak gelombang ombak pastel berlapis di tepi bawah layar, kilau cahaya air (*caustics* lembut), dan ornamen kerang/bintang laut minimalis.
* **Tipografi:** *Fraunces* + *DM Sans* + *Patrick Hand*.

#### 13. Peachy Gingham & Butter *(Piknik Hangat & Ceria)*
* **Token:** `--bg-primary: #FFF7EE` | `--surface-card: #FFFFFF` | `--accent-primary: #E3845D` | `--accent-secondary: #F5CE8E` | `--text-primary: #3D291E` | `--text-secondary: #806454` | `--status-locked: #D46C59` | `--status-unlocked: #6EA174` | `--particle-color: rgba(227, 132, 93, 0.20)`
* **Elemen Estetika & Latar:** Pola kotak-kotak piknik (*gingham*) sangat tipis di tepian kanvas, stiker daisy putih kecil, dan label tanggal berbentuk tiket bioskop/karcis antik.
* **Tipografi:** *Merriweather* + *Nunito* + *Kalam*.

#### 14. Botanical Fern & Linen *(Arsip Herbarium & Surat Alam)*
* **Token:** `--bg-primary: #F5F4EE` | `--surface-card: #FDFCF8` | `--accent-primary: #52735B` | `--accent-secondary: #C4B998` | `--text-primary: #263028` | `--text-secondary: #616B63` | `--status-locked: #B86E5C` | `--status-unlocked: #528A66` | `--particle-color: rgba(82, 115, 91, 0.20)`
* **Elemen Estetika & Latar:** Tangkai daun pakis dan bunga liar kering ditempel dengan selotip transparan (*translucent tape*) di bingkai Polaroid, disertai garis penggaris arsip tipis.
* **Tipografi:** *Libre Baskerville* + *Inter* + *Caveat*.

#### 15. Berry Velvet & Dusk *(Mode Gelap Hangat — Romantis & Dalam)*
* **Token:** `--bg-primary: #211720` | `--surface-card: #2E202C` | `--accent-primary: #E28FA3` | `--accent-secondary: #7A546E` | `--text-primary: #F7EDF2` | `--text-secondary: #C2A8B8` | `--status-locked: #E07582` | `--status-unlocked: #78B899` | `--particle-color: rgba(226, 143, 163, 0.25)`
* **Elemen Estetika & Latar:** Pendar cahaya lilin hangat (*warm rose bokeh*), kilau bintang keemasan kecil, dan garis bingkai kartu bergaya klasik *art-nouveau* sederhana.
* **Tipografi:** *Cormorant Garamond* + *Plus Jakarta Sans* + *Caveat*.

#### 16. Lemon Cream & Chamomile *(Cerah, Optimis & Lembut)*
* **Token:** `--bg-primary: #FCFBF2` | `--surface-card: #FFFFFF` | `--accent-primary: #C79B3B` | `--accent-secondary: #DCE3C3` | `--text-primary: #332E1E` | `--text-secondary: #736C56` | `--status-locked: #C9765B` | `--status-unlocked: #6C9C72` | `--particle-color: rgba(199, 155, 59, 0.22)`
* **Elemen Estetika & Latar:** Bunga kamomil kecil melayang pelan, sorot cahaya pagi diagonal yang hangat, dan aksen benang rajut (*twine string*) pengikat kapsul pesan.
* **Tipografi:** *Lora* + *Nunito* + *Patrick Hand*.

#### 17. Vintage Postcard & Sepia *(Klasik, Sastra & Mesin Tik)*
* **Token:** `--bg-primary: #F4EDE2` | `--surface-card: #FAF6EE` | `--accent-primary: #7D5A44` | `--accent-secondary: #B8A590` | `--text-primary: #2E241D` | `--text-secondary: #6B5B4E` | `--status-locked: #B35C4B` | `--status-unlocked: #5E8768` | `--particle-color: rgba(125, 90, 68, 0.20)`
* **Elemen Estetika & Latar:** Ornamen garis udara pos (*airmail stripes* pudar), stempel cap pos bundar bertanggal dinamis, dan aksen label bergaya huruf mesin tik (*monospace*).
* **Tipografi:** *Playfair Display* + *IBM Plex Sans* + *Special Elite* / *Caveat*.

---

## 3. Sistem Tipografi & Hierarki Skala

| Peran | Gaya Font | Ukuran (Mobile / Desktop) | Ketebalan & Spasi | Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| **Display Title** | Serif Hangat (*Playfair / Lora*) | `26px` / `36px` | Weight `600–700`, Line-height `1.2` | Judul halaman utama & sambutan `IntroPage` |
| **Counter Digits** | Serif / Tabular Numeric | `24px` / `34px` | `font-variant-numeric: tabular-nums` | Angka waktu berjalan (`TimeCounterPage`) agar tidak bergeser tiap detik |
| **Card Heading** | Sans-Serif / Serif | `18px` / `20px` | Weight `600`, Line-height `1.3` | Judul kartu milestone, judul kapsul pesan |
| **Body Text** | Sans-Serif Bersih | `14px` / `16px` | Weight `400`, Line-height `1.6` | Isi pesan kapsul waktu, deskripsi cerita |
| **Handwriting Note** | Script / Tulisan Tangan | `18px` / `22px` | Weight `400`, Line-height `1.3` | *Caption* bawah foto Polaroid & balon ucapan karakter |
| **Badge / Caption** | Sans-Serif / Monospace | `11px` / `12px` | Weight `500`, Tracking `+0.04em` | Tanggal foto, label hitung mundur, status terkunci |

---

## 4. Pustaka Elemen Estetika & Dekorasi Mikro

Untuk memperkuat kesan hadiah fisik yang penuh perhatian, setiap komponen kartu dan antarmuka dilengkapi opsi variasi dekorasi ringan berbasis CSS/SVG:

1. **Washi Tape (Selotip Kertas Motif):**
   * Ditempatkan miring (`rotate(-4deg)` atau `rotate(3deg)`) di bagian atas tengah atau sudut kartu Polaroid dan kartu kapsul waktu menggunakan warna `--accent-secondary` dengan opasitas `0.65`.
2. **Wax Seal (Segel Lilin Kapsul Waktu):**
   * Ikon stempel bundar timbul lembut menggunakan `--accent-primary` di bagian lipatan amplop `TimeMessagePage`. Saat `now >= unlock_at`, segel terbelah dengan animasi rotasi halus.
3. **Postmark & Stamp (Cap Pos & Perangko Dinamis):**
   * Bingkai bergerigi tipis (*perforated stamp border*) untuk menampilkan tanggal/tahun kenangan secara otomatis tanpa *hardcode*.
4. **Vinyl Mini-Player (`MusicPlayer`):**
   * Piringan hitam mini (`36px x 36px`) dengan label tengah berwarna `--accent-primary` yang berputar perlahan (`animation: spin 8s linear infinite`) saat audio aktif, disertai 3 batang gelombang suara (*equalizer bars*).
5. **Scalloped & Double-Line Borders:**
   * Bingkai kartu menggunakan kombinasi `border: 1px solid var(--accent-secondary)` dan bayangan lembut bertingkat (`box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05)`) agar kartu tampak melayang di atas latar animasi.

---

## 5. Spesifikasi Tata Letak & Komponen Per Halaman

Seluruh halaman berada di dalam kontainer utama `100dvh` (`overflow: hidden`) dengan struktur lapisan (*z-index*):
* `z-0`: `BackgroundLayer` (Gradien lembut + animasi partikel/awan/bintang sesuai tema).
* `z-10`: Konten Halaman Aktif (`max-width: 480px` di mobile, hingga `760px` di desktop).
* `z-20`: Komponen Global Persisten (`MusicPlayer` di pojok atas kiri, `ThemeSelector` + tombol kunci di pojok atas kanan, `PageNavigation` di bagian bawah).
* `z-30`: `CharacterPopup` (Karakter ilustrasi + balon *caption* interaktif).
* `z-40`: `PageTransition` (Tirai gelombang pastel / kelopak / partikel penutup saat berpindah halaman).

### A. Halaman 0: `PasswordGatePage`
* **Tata Letak:** Kartu terpusat vertikal dan horizontal dengan ilustrasi gembok/kotak rahasia di bagian atas.
* **Elemen:**
  * Pemilih tema cepat (*compact pill selector*) di bagian atas layar.
  * Kolom input kode rahasia dengan sudut membulat (`rounded-2xl`), tombol *eye toggle*, dan tombol utama **"Buka Kunci"**.
  * Tombol teks **"Butuh petunjuk?"** yang memicu `CharacterPopup` dengan petunjuk personal.
* **Interaksi & Feedback:**
  * *Password Salah:* Animasi getar horizontal (`translateX(-6px, 6px)` selama `400ms`), warna bingkai sementara menjadi `--status-locked`, karakter muncul dengan ekspresi bingung + *caption* penyemangat.
  * *Password Benar:* Tangkai gembok terangkat (`translateY(-6px) rotate(-15deg)`), partikel perayaan memancar, karakter bersorak, audio mulai diputar, lalu transisi ke `IntroPage`.

### B. Halaman 1: `IntroPage`
* **Tata Letak:** Komposisi editorial terpusat dengan bingkai ilustrasi pembuka, tipografi judul personal, dan tombol ajakan utama.
* **Elemen:**
  * Salam pembuka personal dan subjudul singkat.
  * Kartu kutipan pembuka dengan dekorasi *washi tape*.
  * Tombol **"Mulai Perjalanan →"** dengan efek *hover lift* dan kilau lembut.

### C. Halaman 2: `TimeCounterPage`
* **Tata Letak:** Grid 2 bagian tanpa *scroll* — bagian atas untuk penghitung waktu berjalan (*Live Counter*), bagian bawah untuk hitung mundur perayaan tahunan & kartu *milestone* horizontal.
* **Elemen:**
  * **6 Kotak Satuan Waktu:** Tahun, Bulan, Hari, Jam, Menit, Detik dalam kartu mini `tabular-nums`.
  * **Kartu Hitung Mundur Tahunan:** Menampilkan sisa hari menuju perayaan tahunan berikutnya secara dinamis.
  * **Carousel Milestone Singkat:** Kartu-kartu kecil yang dapat digeser menyamping dan diklik untuk membuka detail catatan pada modal mini.

### D. Halaman 3: `AlbumPage`
* **Tata Letak:** Tumpukan kartu Polaroid (*interactive card stack*) di tengah layar dengan tombol navigasi kiri/kanan dan indikator halaman (misal `3 / 12`).
* **Interaksi 3D Flip Card:**
  * *Sisi Depan:* Foto rasio `4:5` atau `1:1`, bingkai putih krem khas Polaroid, stempel tanggal/tahun, dan *caption* tulisan tangan singkat.
  * *Sisi Belakang (saat diklik/tap):* Kartu berputar `rotateY(180deg)` menampilkan cerita lengkap di balik foto, lokasi, dan stiker dekoratif tema aktif.

### E. Halaman 4: `TimeMessagePage`
* **Tata Letak:** Switcher tab segmen di bagian atas untuk beralih antara **"Kapsul Waktu"** dan **"Tulis Pesan Baru"** agar tetap pas dalam satu layar tanpa *scroll* panjang.
* **Elemen:**
  * **Daftar Kapsul Waktu:** Tampilan amplop/kapsul geser horizontal. Kapsul terkunci menampilkan segel lilin (`--status-locked`) dan *countdown* dinamis hingga `unlock_at`; kapsul terbuka menampilkan tombol **"Baca Surat"**.
  * **Form Pesan Baru:** Input pesan ringkas, pemilih tanggal & waktu (`datetime-local` / pemilih tahun-bulan-tanggal bebas lintas tahun), pilihan warna amplop, dan tombol **"Segel & Simpan Kapsul"** (dilengkapi opsi ekspor/impor cadangan JSON).

### F. Halaman 5: `ClosingPage`
* **Tata Letak:** Kartu surat penutup hangat di tengah layar dengan tombol interaktif di bagian bawah.
* **Elemen:**
  * Pesan penutup *evergreen* yang relevan di setiap tahun.
  * Tombol **"Kirim Peluk / Love"** yang memicu hujan partikel hati/bintang sesuai tema dan balasan *caption* baru dari karakter setiap kali ditekan.
  * Tombol sekunder: **"Ulangi Perjalanan"** (kembali ke `IntroPage`) dan **"Kunci Kembali"** (menghapus sesi dan kembali ke `PasswordGatePage`).

---

## 6. Sistem Transisi, Latar Belakang & Karakter Pop-Up

### A. Transisi Antarhalaman (`PageTransition`)
* Menggunakan lapisan gelombang SVG atau tirai kartu lembut berwarna `--accent-secondary` dan `--bg-primary`.
* Durasi total transisi: `650ms` (`cubic-bezier(0.22, 1, 0.36, 1)`), memastikan pergantian halaman terasa mulus dan menyembunyikan proses perpindahan tampilan.

### B. Karakter Pop-Up & Balon Caption (`CharacterPopup`)
* **Posisi:** Muncul dari sudut kanan bawah atau kiri bawah layar (`translateY(100%)` ke `translateY(0)` dengan kurva *spring/bounce* ringan).
* **Perilaku:**
  * Muncul otomatis saat: gagal/berhasil membuka *password*, pertama kali masuk ke suatu halaman, mengetuk kapsul waktu yang belum saatnya dibuka, atau menekan tombol interaktif di halaman penutup.
  * Balon *caption* dibatasi maksimal 2 baris singkat dengan tombol tutup kecil atau otomatis menghilang setelah `4.5 detik` agar tidak menghalangi interaksi utama pengguna.

### C. Aksesibilitas & Performa (`prefers-reduced-motion`)
* Ketika sistem pengguna mengaktifkan `prefers-reduced-motion: reduce`:
  * Animasi partikel `BackgroundLayer` diperlambat atau diubah menjadi ilustrasi statis lembut.
  * Transisi antarhalaman diganti menjadi *cross-fade* singkat (`200ms`).
  * Efek *bounce* pada karakter dan *3D flip* disederhanakan menjadi transisi opasitas halus.