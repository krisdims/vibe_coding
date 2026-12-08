# OurMoments — Interactive Memory & Time Gift Website

Website hadiah digital (*digital gift*) interaktif yang hangat, personal, dan tetap relevan lintas tahun—dibangun sesuai spesifikasi [PRD.md](./PRD.md) dan [DESIGN.md](./DESIGN.md), serta terintegrasi dengan **Supabase API**.

## Cara Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Untuk *build* produksi:

```bash
npm run build
```

## Kode Rahasia Default

* **Passcode default:** `21122025` (21 Desember 2025)
* Validasi menggunakan perbandingan hash SHA-256 (`passwordHash` di `src/data/config.ts`).

## Setup Supabase (Sekali Saja)

1. Buka **Supabase Dashboard → SQL Editor**.
2. Salin dan jalankan seluruh isi file `supabase/schema.sql` untuk membuat tabel (`time_capsules`, `photo_memories`, `custom_songs`) beserta *Storage buckets* (`photos`, `music`).
3. Kredensial lokal sudah tersimpan aman di `.env` (dan diabaikan oleh `.gitignore`).

## Setup Auto Push & Auto Deploy ke GitHub

Repository Git lokal sudah diinisialisasi dengan *hook* `.git/hooks/post-commit` yang otomatis melakukan `git push` setiap kali ada `git commit`, serta *workflow* `.github/workflows/deploy.yml` untuk *auto-build* dan *deploy* ke GitHub Pages.

1. Hubungkan ke repository GitHub Anda:
   ```bash
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   ```
2. Untuk commit + auto-push sekaligus, jalankan:
   ```bash
   bash scripts/auto-push.sh "pesan commit"
   ```
3. Di **GitHub Repository → Settings → Secrets and variables → Actions**, tambahkan dua *secrets* berikut agar *build* otomatis terhubung ke Supabase:
   * `VITE_SUPABASE_URL`
   * `VITE_SUPABASE_ANON_KEY`
4. Di **Settings → Pages**, pilih **Source: GitHub Actions** (atau hubungkan repo ke Vercel/Netlify dengan dua env var yang sama).
