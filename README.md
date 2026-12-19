# Sertijab — Kenangan untuk Kak Laurita

Website kenang-kenangan satu halaman yang dibuat sebagai bentuk apresiasi dan ucapan terima kasih untuk Kak Laurita, mentor di **Lab Manajemen Lanjut**.

Website ini merangkum perjalanan, cerita kecil, foto, pelajaran, dan surat penutup dalam satu halaman yang dapat dibuka melalui desktop maupun perangkat mobile.

## ✨ Fitur

- **Hero section** — pembuka dengan foto dan pesan apresiasi.
- **Timeline kenangan** — rangkaian momen selama kegiatan di Lab Manajemen Lanjut.
- **Galeri foto interaktif** — galeri bergerak dengan kontrol jeda dan fitur lightbox untuk memperbesar foto.
- **Pelajaran berharga** — rangkuman hal-hal yang dipelajari selama kebersamaan di lab.
- **Surat penutup** — pesan terima kasih yang disusun khusus untuk Kak Laurita.
- **Musik latar opsional** — musik hanya diputar setelah pengunjung menekan tombol; tidak menggunakan autoplay.
- **Responsive layout** — dirancang agar nyaman dibuka melalui desktop, laptop, tablet, maupun smartphone.
- **Pengaturan mesin pencari** — dilengkapi meta robots, `robots.txt`, dan header `X-Robots-Tag` untuk meminta mesin pencari tidak mengindeks halaman.

## 🧰 Teknologi

| Teknologi | Kegunaan |
| --- | --- |
| React 19 | Library antarmuka |
| TypeScript | Type safety |
| Vite 6 | Development server dan build tool |
| Tailwind CSS 4 | Styling |
| Framer Motion | Animasi dan transisi |
| Lucide React | Ikon |
| Sharp | Pemrosesan dan kompresi gambar |
| Vercel | Opsi deployment |

## 📁 Struktur Project

```text
Sertijab/
├── public/
│   ├── images/             # Foto yang digunakan website
│   └── robots.txt          # Instruksi untuk crawler
├── scripts/
│   ├── compress-photos.mjs # Script kompresi foto
│   └── image-utils.mjs     # Utilitas pemrosesan gambar
├── src/
│   ├── components/
│   │   ├── ClosingLetterSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── LessonsSection.tsx
│   │   ├── LightboxModal.tsx
│   │   ├── MusicPlayer.tsx
│   │   ├── Navbar.tsx
│   │   └── TimelineSection.tsx
│   ├── data/
│   │   └── kenangan.ts     # Konten utama website
│   ├── utils/              # Utilitas pendukung
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── vercel.json
├── package.json
└── vite.config.ts
```

## 🚀 Menjalankan Project

Pastikan Node.js dan npm sudah terpasang.

1. Clone repository:

   ```bash
   git clone https://github.com/iPanX10/Sertijab.git
   ```

2. Masuk ke folder project:

   ```bash
   cd Sertijab
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Jalankan development server:

   ```bash
   npm run dev
   ```

5. Buka alamat lokal yang ditampilkan Vite di terminal (umumnya `http://localhost:5173`).

## 📝 Mengubah Konten Website

Sebagian besar konten website dipusatkan di:

```text
src/data/kenangan.ts
```

Di file tersebut kamu dapat mengubah:

- Nama mentor dan informasi website.
- Judul, deskripsi, serta foto pada hero section.
- Tanggal, judul, cerita, dan foto timeline.
- Foto, alt text, caption, dan rasio galeri.
- Kutipan serta daftar pelajaran.
- Isi surat penutup dan tanda tangan.
- Pengaturan musik latar.

Untuk mengganti foto, letakkan file di `public/images/`, lalu sesuaikan nilai `src` atau `photo` pada `src/data/kenangan.ts`. Contoh:

```ts
{
  id: 'gal-1',
  src: '/images/foto-bersama.webp',
  alt: 'Foto bersama anggota Lab Manajemen Lanjut',
  caption: 'Salah satu momen kebersamaan di lab',
  aspect: 'landscape',
}
```

Gunakan deskripsi yang jelas pada `alt` untuk membantu aksesibilitas. `caption` adalah teks yang terlihat oleh pengunjung.

### Kompresi Foto

Project menyediakan script untuk mengubah foto menjadi WebP dengan ukuran maksimal 1600 px.

1. Buat folder `raw-photos/` di root project jika belum tersedia.
2. Masukkan foto asli ke folder tersebut. Format yang didukung mengikuti ekstensi yang ditangani script, termasuk JPG, JPEG, PNG, WebP, dan HEIC/HEIF.
3. Jalankan:

   ```bash
   npm run compress-photos
   ```

4. Hasil kompresi akan disimpan di `public/images/`.

Pastikan nama file hasil kompresi sesuai dengan path foto yang digunakan di `src/data/kenangan.ts`. Jangan memasukkan foto mentah atau foto pribadi ke repository jika belum mendapat izin untuk membagikannya.

### Musik Latar

Pemutar musik tidak melakukan autoplay. Pengunjung harus menekan tombol musik terlebih dahulu.

Untuk menggunakan file audio sendiri:

1. Buat folder `public/audio/`.
2. Simpan file audio yang penggunaannya telah diizinkan sebagai `backsound.mp3`.
3. Atur konfigurasi `music` di `src/data/kenangan.ts`:

   ```ts
   music: {
     enabled: true,
     title: 'Judul Musik',
     artist: 'Nama Artis',
     audioSrc: '/audio/backsound.mp3',
     buttonLabelIdle: 'Putar Musik',
     buttonLabelPlaying: 'Jeda Musik',
   }
   ```

Jika `audioSrc` dikosongkan, pemutar menggunakan ambient synth bawaan project.

## 🏗️ Build untuk Production

Jalankan pemeriksaan TypeScript sekaligus build Vite:

```bash
npm run build
```

Untuk melihat hasil build secara lokal:

```bash
npm run preview
```

Hasil build berada di folder `dist/`.

## ☁️ Deployment ke Vercel

Repository ini menggunakan Vite dan sudah memiliki konfigurasi header melalui `vercel.json`.

1. Push perubahan terbaru ke GitHub.
2. Buka [vercel.com/new](https://vercel.com/new).
3. Import repository `iPanX10/Sertijab`.
4. Pastikan konfigurasi project:

   | Pengaturan | Nilai |
   | --- | --- |
   | Framework Preset | Vite |
   | Root Directory | `./` |
   | Build Command | `npm run build` |
   | Output Directory | `dist` |
   | Install Command | `npm install` |

5. Klik **Deploy**.

Setelah deployment berhasil, Vercel akan memberikan URL website. Deployment berikutnya dapat berjalan otomatis setiap ada push ke branch yang terhubung.

## 🔒 Privasi dan Penggunaan Foto

Website ini dibuat untuk keperluan kenang-kenangan personal. Beberapa hal penting sebelum membagikan website:

- Pastikan sudah memperoleh persetujuan dari orang yang nama atau fotonya ditampilkan.
- Pastikan musik, foto, dan aset lain memiliki izin atau lisensi penggunaan yang sesuai.
- Konfigurasi `noindex`, `robots.txt`, dan `X-Robots-Tag` hanya meminta crawler mesin pencari untuk tidak mengindeks halaman. **Pengaturan tersebut bukan sistem keamanan dan tidak membatasi orang yang memiliki URL untuk membuka website.**
- Repository GitHub saat ini bersifat publik. File foto dan source code yang ada di repository dapat dilihat publik. Mengubah repository menjadi private tidak otomatis membuat website Vercel yang sudah di-deploy menjadi privat.

Jika konten harus benar-benar terbatas untuk orang tertentu, gunakan mekanisme proteksi akses yang sesuai sebelum membagikan URL.

---

Dibuat dengan rasa hormat dan terima kasih untuk Kak Laurita dan keluarga **Lab Manajemen Lanjut**.
