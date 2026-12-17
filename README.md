# Website Kenangan untuk Kak Laurita — Lab Manajemen Lanjut

Website satu halaman (*single-page keepsake*) bertema hangat dan sederhana yang dirancang khusus agar mudah dibuka **Kak Laurita** melalui tautan di HP maupun laptop.

## Fitur Utama (Sesuai PRD)

- **Pembuka**: Judul hangat, nama **Kak Laurita**, serta satu foto utama dalam bingkai polaroid (bisa diperbesar).
- **Linimasa**: Catatan momen selama di **Lab Manajemen Lanjut** lengkap dengan tanggal, cerita singkat, dan foto.
- **Galeri Otomatis**: Deretan foto dalam bingkai yang berjalan otomatis (dua baris bergerak halus ke arah berlawanan), mendukung jeda otomatis saat disentuh/diarahkan kursor, tombol **Jeda/Lanjutkan Scroll**, dan **Lightbox** klik-untuk-memperbesar.
- **Pelajaran**: Kutipan serta poin-poin penting yang dipelajari dari Kak Laurita.
- **Surat Penutup**: Ucapan terima kasih personal yang nyaman dibaca di layar HP.
- **Musik Latar (Opsional)**: Tidak pernah diputar otomatis; hanya menyala saat tombol musik ditekan.
- **Privasi (`noindex`)**: Dilengkapi `<meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex">`, `public/robots.txt`, serta header HTTP `X-Robots-Tag` di `vercel.json` agar tidak diindeks mesin pencari.

---

## Cara Mengubah Konten & Foto

Seluruh teks, daftar momen, galeri, pelajaran, surat penutup, dan judul musik disimpan dalam **satu file data**:

- `src/data/kenangan.ts`

### Mengganti & Mengompres Foto

1. Taruh foto asli (`.jpg`, `.png`, `.jpeg`, `.webp`) ke dalam folder `raw-photos/` (buat folder ini di root proyek jika belum ada).
2. Jalankan perintah kompresi agar gambar diperkecil ke ukuran optimal (`.webp`, maks 1600px, kualitas 80):

   ```bash
   npm run compress-photos
   ```

3. Foto terkompres otomatis masuk ke `public/images/<nama-file>.webp`.
4. Sesuaikan jalur foto pada `src/data/kenangan.ts` (misalnya `/images/hero-utama.webp`, `/images/momen-1.webp`, `/images/galeri-1.webp`, dst.).

### Menambahkan Musik Latar Sendiri

1. Taruh file musik pilihan (`.mp3`) di `public/audio/backsound.mp3`.
2. Ubah judul/label di bagian `music` pada `src/data/kenangan.ts`.
3. Jika file `.mp3` belum ditaruh, pemutar musik otomatis memakai instrumen ambient lembut bawaan saat tombol ditekan.

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
npm run preview
```

---

## Hosting Privat di Vercel

1. Simpan proyek ini di **repository GitHub/GitLab privat**.
2. Hubungkan repository tersebut ke **Vercel** (Framework Preset: `Vite`, Build Command: `npm run build`, Output Directory: `dist`).
3. File `vercel.json` sudah otomatis menerapkan header `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet, noimageindex` bersama `public/robots.txt` dan tag meta di `index.html`.
4. Sebelum membagikan tautan, pastikan **Kak Laurita sudah mengizinkan** nama dan fotonya ditampilkan di website ini.
