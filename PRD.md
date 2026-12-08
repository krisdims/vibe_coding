# Product Requirements Document (PRD) — Interactive Memory & Time Gift Website

## 1. Gambaran Umum Produk

* **Nama Proyek (Sementara):** TimeCapsule / OurMoments

* **Konsep Utama:** Website hadiah (*digital gift*) interaktif, estetik, dan hangat yang dilindungi akses pembuka (*password gate*) di awal, mendukung pemilihan tema visual, serta memadukan penghitung waktu kenangan dinamis, pemutar musik latar persisten, galeri album foto, dan pesan kapsul waktu (*time-locked message*) yang tetap relevan lintas tahun, dilengkapi transisi antarhalaman yang ekspresif dengan animasi latar belakang dan *pop-up* karakter lucu beserta *caption*.

* **Target Pengguna:** Penerima hadiah khusus yang mengetahui kata sandi/kode rahasia pembuka, melalui perangkat mobile maupun desktop.

* **Nilai & Kesan yang Diinginkan:** Eksklusif, intim, personal, nostalgik, dan berkesan jangka panjang—terasa seperti membuka kotak kenangan pribadi yang terkunci khusus untuk penerimanya dan terus bertumbuh seiring berjalannya waktu.

## 2. Prinsip Desain & Arsitektur Halaman (Core UX Rules)

1. **Gerbang Pembuka Berbasis Password (Password Gate di Awal):**

   * Sebelum memasuki isi utama hadiah, pengguna harus memasukkan *password* atau kode rahasia (misalnya tanggal spesial, nama panggilan, atau kata kunci personal).

   * Konten utama, album foto, dan pesan waktu tidak dapat diakses sebelum *password* tervalidasi benar.

   * Dilengkapi fitur bantu yang manis: tombol *show/hide password*, petunjuk singkat (*hint*) yang bisa diklik, serta reaksi lucu dari karakter (misal: geleng kepala + *caption* petunjuk jika salah, atau melompat senang + membuka gembok jika benar).

   * Status terbuka disimpan sementara di sesi browser (`sessionStorage`) agar pengguna tidak diminta memasukkan ulang *password* saat berpindah halaman dalam satu sesi, namun tetap terkunci kembali saat tab/sesi baru dibuka (dengan opsi tombol kunci ulang manual bila diinginkan).

2. **Multi-Page / Step-by-Step View (Non-Long Scroll):**

   * Website **tidak** dibuat sebagai satu halaman panjang ke bawah (*single-page vertical scroll*).

   * Tampilan dibagi menjadi **halaman-halaman terpisah (per layar/view)** dengan navigasi *Next / Prev* atau menu ikon mungil.

3. **Pilihan Tema Visual (Theme Switcher / Theme Selector):**

   * Website menyediakan beberapa pilihan tema warna dan nuansa estetik yang dapat dipilih (misalnya *Warm Strawberry & Cream*, *Matcha Sage & Buttercream*, *Lavender Cloud & Moonlight*, *Sunset Apricot & Sky Mist*, *Mint Sorbet & Berry Milk*, atau *Caramel Latte & Dusty Blue*).

   * Pilihan tema dapat diatur sebagai tema *default* awal sekaligus diganti langsung oleh pengguna melalui kontrol pemilih tema (*theme picker*) yang mudah diakses (misalnya di halaman pembuka, menu/pengaturan, atau halaman penutup).

   * Saat tema diganti, warna latar belakang, permukaan kartu, aksen tombol/badge, tipografi/detail, serta elemen latar belakang/karakter menyesuaikan secara mulus tanpa mengganggu musik yang sedang berjalan maupun mereset halaman aktif.

   * Pilihan tema pengguna disimpan ke penyimpanan lokal (`localStorage`) agar tetap teringat di kunjungan berikutnya.

4. **Transisi Antarhalaman Ekspresif (Non-Rigid Transition):**

   * Pergantian halaman tidak sekadar potong langsung atau *fade* polos.

   * Saat berpindah halaman, muncul lapisan transisi lembut (misal: tirai/gelombang warna pastel, partikel melayang, atau efek *card/envelope transition*) yang menyatu dengan **animasi latar belakang**.

   * **Pop-Up Karakter Lucu + Caption:** Setiap transisi, validasi *password*, atau masuknya halaman memunculkan ilustrasi/karakter lucu (*bounce / pop-in / peek*) bersama balon *caption* singkat yang relevan (misal: *"Yeay! Kodenya benar, selamat datang..."* atau *"Cek dulu waktu yang sudah kita lewati!"*).

   * *Caption* pada karakter *pop-up* tampil singkat (1–2 kalimat pendek), mudah terbaca, dan otomatis menghilang setelah durasi tertentu atau saat pengguna mengetuknya agar tidak menutupi konten utama.

5. **Animasi Latar Belakang (Living Background):**

   * Latar belakang memiliki gerakan ambien yang halus dan ringan (misal: awan tipis bergerak pelan, bintang/kelap-kelip lembut, gelembung/kelopak melayang, atau *gradient* warna yang bergeser sesuai halaman dan tema aktif).

   * Kecepatan dan kepadatan animasi dijaga tetap ringan agar tidak mengganggu kenyamanan membaca maupun performa perangkat *mobile*.

6. **Persistent Music Player (Musik Tidak Terputus):**

   * Pemutar musik tetap berjalan lancar saat pengguna berpindah antarhalaman (tanpa *full page reload* yang memutus audio).

   * Dilengkapi mini-player estetik di sudut layar (tombol *Play/Pause*, judul lagu, dan animasi piringan hitam atau gelombang suara kecil).

7. **Relevansi Lintas Tahun (Evergreen & Time-Adaptive):**

   * Seluruh tampilan tanggal, usia durasi, dan hitung mundur dihitung secara dinamis dari tanggal mulai dan waktu perangkat/server saat ini (`now`), tanpa *hardcode* tahun tertentu.

   * Mendukung peristiwa berulang tahunan (seperti hari jadi tahunan atau ulang tahun) sekaligus jadwal spesifik di tahun-tahun mendatang.

8. **Estetika & Interaktivitas:**

   * Nuansa visual: Warna lembut (*pastel / warm cream / soft pink / sage / mint / latte*), tipografi kombinasi *handwriting/serif* yang hangat dengan *sans-serif* yang bersih.

   * Elemen interaktif mikro: Efek klik beranimasi lembut, karakter atau stiker lucu yang merespons sentuhan/kursor, serta animasi pembuka gembok, amplop, atau kapsul.

## 3. Struktur Halaman & Fitur Utama (User Flow)

### Halaman 0: Gerbang Password Pembuka (`PasswordGatePage`)

* **Tujuan:** Melindungi privasi hadiah sekaligus menciptakan momen interaktif pembuka sebelum masuk ke isi utama.

* **Elemen & Interaksi:**

  * Latar belakang lembut dengan ilustrasi gembok/kotak rahasia yang lucu dan karakter penjaga kecil.

  * Opsi cepat pemilihan/pratinjau tema (*theme selector* ringkas) bila ingin menyesuaikan nuansa warna sejak awal.

  * Input *password* dengan tombol tampilkan/sembunyikan teks (*eye toggle*) dan tombol **"Buka Kunci"**.

  * Tombol **"Lihat Petunjuk (*Hint*)"** yang memunculkan balon *caption* bantuan dari karakter tanpa langsung membocorkan jawaban.

  * **Jika Password Salah:** Input bergetar lembut (*shake animation*), karakter menampilkan ekspresi bingung/lucu disertai *caption* penyemangat untuk mencoba lagi.

  * **Jika Password Benar:** Animasi gembok terbuka, karakter bersorak dengan *caption* sambutan, musik latar otomatis mulai berputar, dan transisi masuk ke Halaman 1 (`IntroPage`).

### Halaman 1: Landing / Cover Sambutan (`IntroPage`)

* **Tujuan:** Menyambut penerima setelah kunci terbuka dan memperkenalkan nuansa perjalanan kenangan.

* **Elemen & Interaksi:**

  * Judul singkat personal yang adaptif (misal: *"Untuk \[Nama\], ruang kecil penuh waktu & kenangan"*).

  * Ilustrasi pembuka dan balon *caption* sambutan hangat.

  * Akses ke pemilih tema (*theme switcher*) untuk mengganti palet warna sesuai selera.

  * Tombol utama: **"Mulai Perjalanan"** -> transisi masuk ke Halaman 2.

### Halaman 2: Penghitung Waktu Kebersamaan (`TimeCounterPage`)

* **Tujuan:** Menampilkan perjalanan waktu secara nyata (*real-time*) dan terus bertambah setiap tahun.

* **Elemen & Interaksi:**

  * Transisi masuk dengan karakter lucu bertema waktu dan *caption* terkait perjalanan waktu.

  * **Live Counter Dinamis:** Menghitung selisih waktu dari tanggal titik awal (`startDate`) hingga waktu berjalan (`now`) secara *real-time* dalam satuan **Tahun, Bulan, Hari, Jam, Menit, Detik**.

  * **Hitung Mundur Perayaan Tahunan (*Recurring Milestone*):** Menampilkan hitung mundur otomatis menuju hari jadi atau ulang tahun berikutnya pada tahun berjalan maupun tahun-tahun berikutnya.

  * **Milestone Kenangan:** Kartu kecil yang bisa diklik untuk melihat catatan pada tanggal penting, dengan urutan kronologis atau filter tahun/momen.

### Halaman 3: Album Kenangan Interaktif (`AlbumPage`)

* **Tujuan:** Menampilkan kumpulan foto lintas waktu dengan gaya penceritaan yang interaktif dan mudah diperbarui.

* **Elemen & Interaksi:**

  * Transisi masuk dengan karakter lucu dan *caption* pengantar album kenangan.

  * Tampilan bergaya **Polaroid Stack / Flipbook / Carousel Kartu** (bukan grid panjang ke bawah).

  * Setiap kartu foto menampilkan tanggal/tahun pengambilan, label momen, dan *caption* singkat.

  * **Interaksi:** Pengguna bisa menggeser (*swipe*), menekan tombol next/prev, atau mengklik kartu untuk membalik (*flip card*) dan membaca cerita di balik foto.

  * Data foto disimpan terstruktur (misal array data/JSON atau tabel database) agar kenangan dari tahun-tahun baru dapat ditambahkan dengan mudah.

### Halaman 4: Buat & Buka Pesan dengan Waktu (`TimeMessagePage`)

* **Tujuan:** Membaca pesan kapsul waktu sekaligus membuat pesan baru yang bisa dijadwalkan untuk bulan atau tahun mana pun di masa depan.

* **Elemen & Interaksi:**

  * Transisi masuk dengan karakter lucu bertema surat/kapsul dan *caption* pengantar pesan waktu.

  * **Bagian A — Pesan Terkunci Waktu (*Time-Locked Messages*):**

    * Daftar kapsul/amplop pesan dengan jadwal buka (`unlock_at`).

    * Jika `now < unlock_at` -> tampilkan hitung mundur dinamis (hari/jam/menit/detik menuju tanggal & tahun buka) dan status terkunci; saat diklik, karakter memunculkan *caption* pengingat sabar menunggu waktu buka.

    * Jika `now >= unlock_at` -> kapsul terbuka dengan animasi dan menampilkan isi pesan beserta tanggal pembuatannya.

  * **Bagian B — Buat Pesan Waktu Baru (*Create Time Message*):**

    * Form untuk menulis pesan, memilih tanggal, bulan, tahun, dan jam buka (`unlock_at` tanpa batas tahun selama didukung format tanggal/waktu), serta memilih tema warna atau stiker kartu.

    * Pesan tersimpan ke penyimpanan (`localStorage` atau database) dan tetap terjaga lintas sesi maupun pergantian tahun.

### Halaman 5: Penutup & Ucapan Akhir (`ClosingPage`)

* **Tujuan:** Memberikan penutup yang hangat dan tetap relevan kapan pun dibuka.

* **Elemen & Interaksi:**

  * Transisi masuk dengan karakter lucu penutup dan *caption* hangat.

  * Pesan penutup yang bersifat *evergreen* (tidak terpaku pada satu tanggal/tahun tertentu).

  * Opsi ganti tema (*theme switcher*) bila ingin mencoba suasana warna lain di akhir perjalanan.

  * Tombol interaktif (misal: tombol *"Kirim Peluk / Love"* yang memicu animasi hati/konfeti, gerakan karakter, dan *caption* balasan, tombol *"Ulangi dari Awal"*, atau tombol *"Kunci Kembali"* untuk kembali ke `PasswordGatePage`).

## 4. Kebutuhan Teknis & Aturan Pengembangan

* **Responsivitas:** *Mobile-first design* (pas per layar di HP tanpa *scroll* berlebih) sekaligus rapi di desktop.

* **Sistem Tema & Token Warna:**

  * Definisikan daftar tema dalam konfigurasi terstruktur/CSS variables (`--bg-primary`, `--surface-card`, `--accent-primary`, `--accent-secondary`, `--text-primary`, `--text-secondary`) agar pergantian tema berjalan instan dan konsisten di seluruh halaman serta komponen global.

  * Simpan pilihan tema aktif di `localStorage` dengan nilai *fallback* ke tema *default* bila belum pernah dipilih.

* **Keamanan & Validasi Password:**

  * **Mode Statis / Ringan:** Gunakan perbandingan *hash* (misal SHA-256) alih-alih menaruh teks *password* polos secara langsung di tampilan, dan simpan status terautentikasi di `sessionStorage`.

  * **Mode Dinamis (Jika memakai backend):** Validasi *password* melalui endpoint server/API dan simpan token/sesi autentikasi secara aman.

  * Pastikan halaman utama (`IntroPage` hingga `ClosingPage`) tidak dirender sebelum status autentikasi bernilai valid (`isAuthenticated === true`).

* **Manajemen State Halaman:** Pergantian halaman berbasis *state* atau *client-side router* agar elemen `<audio>` dan elemen latar belakang/transisi tidak ter-reset saat berpindah halaman.

* **Sistem Transisi, Latar Belakang & Karakter Pop-Up:**

  * Pisahkan konfigurasi transisi, animasi latar belakang, dan daftar karakter + *caption* per halaman/peristiwa (termasuk event *password* salah/benar) agar mudah dikustomisasi.

  * Gunakan animasi berbasis CSS transform/opacity (`translate`, `scale`, `rotate`, `opacity`) atau pustaka animasi yang ringan agar *frame rate* tetap halus di HP.

  * Hormati preferensi aksesibilitas (`prefers-reduced-motion`) dengan menyediakan mode animasi yang lebih pelan/ringkas bila diaktifkan pengguna.

* **Kalkulasi Waktu Lintas Tahun:**

  * Gunakan perhitungan selisih kalender yang akurat untuk tahun/bulan/hari serta *timestamp* / ISO datetime (`YYYY-MM-DDTHH:mm`) untuk perbandingan `unlock_at` dan *countdown* agar tidak keliru saat melewati pergantian tahun (*New Year*) atau tahun kabisat.

* **Penyimpanan Data Fitur "Buat Pesan dengan Waktu":**

  * **Mode Statis / Ringan:** `localStorage` (dengan opsi ekspor/impor JSON/kode agar data tidak hilang saat ganti browser/perangkat atau dibersihkan).

  * **Mode Dinamis:** Database (misal MySQL / Supabase / Firebase) dengan field `id`, `sender_name`, `message_content`, `theme_color`, `created_at`, `unlock_at`.

* **Konvensi Kode:**

  * Pisahkan komponen tiap halaman (`PasswordGatePage`, `IntroPage`, `TimeCounterPage`, `AlbumPage`, `TimeMessagePage`, `ClosingPage`) dan komponen global (`MusicPlayer`, `PageNavigation`, `BackgroundLayer`, `PageTransition`, `CharacterPopup`, `ThemeSelector`).

  * Pisahkan data konten (daftar tema, konfigurasi *password/hint*, daftar foto, *milestone*, daftar lagu, serta karakter & *caption* transisi) ke berkas/struktur data terpisah agar mudah ditambah atau diubah tanpa mengubah logika tampilan.

  * Gunakan alur logika yang datar, jelas, dan modular.

## 5. Kriteria Keberhasilan (Acceptance Criteria)

* \[ \] Tersedia pilihan tema warna/nuansa yang dapat diganti dan tersimpan preferensinya tanpa mengganggu pemutaran musik maupun halaman aktif.

* \[ \] Website terkunci di awal (`PasswordGatePage`) dan hanya membuka akses ke halaman utama setelah *password* benar dimasukkan.

* \[ \] Tersedia umpan balik interaktif (animasi gembok, petunjuk/*hint*, serta reaksi dan *caption* karakter) baik saat *password* salah maupun benar.

* \[ \] Seluruh halaman tampil per layar (*per-page view*) tanpa *long-scroll* ke bawah.

* \[ \] Transisi antarhalaman berjalan mulus dengan animasi latar belakang serta *pop-up* karakter lucu dan *caption* yang tidak menutupi inti halaman secara permanen.

* \[ \] Musik latar berjalan mulus setelah *password* terbuka dan tetap menyala saat berpindah halaman.

* \[ \] Penghitung waktu dan hitung mundur bekerja dinamis lintas tahun (termasuk saat melewati pergantian tahun dan tahun kabisat).

* \[ \] Album foto dapat digeser/diklik/dibalik dengan animasi yang halus dan mudah ditambah item barunya.

* \[ \] Pesan dengan waktu dapat dibuat untuk tanggal & tahun masa depan, tetap terkunci sebelum `unlock_at`, dan terbuka otomatis setelah waktu tercapai.