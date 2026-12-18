/**
 * ============================================================================
 * FILE DATA TUNGGAL — WEBSITE KENANGAN KAK LAURITA
 * ============================================================================
 * Seluruh teks, foto, cerita linimasa, galeri, pelajaran, surat penutup,
 * dan pengaturan musik latar tersimpan di satu file ini agar mudah diubah.
 *
 * Cara mengganti foto (mendukung .jpg, .jpeg, .png, .heic, .webp):
 * 1. Taruh foto asli Anda di folder `raw-photos/` lalu jalankan:
 *    `npm run compress-photos`
 *    (semua format termasuk .heic otomatis dikompres ke .webp di `public/images/`).
 * 2. Atau langsung taruh file foto (.jpg/.jpeg/.png/.heic/.webp) di `public/images/`
 *    lalu ubah nama filenya pada bagian `src` / `photo` di bawah ini.
 *
 * Cara mengganti musik latar:
 * Taruh file lagu (.mp3) di `public/audio/backsound.mp3` (atau ubah `audioSrc`).
 * Jika file belum ada, pemutar musik otomatis memakai melodi instrumen lembut
 * bawaan saat tombol ditekan (tidak pernah diputar otomatis).
 * ============================================================================
 */

export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  date?: string;
  aspect?: 'portrait' | 'landscape' | 'square';
}

export interface TimelineMoment {
  id: string;
  date: string;
  tag: string;
  title: string;
  story: string;
  photo: string;
  photoAlt: string;
  photoCaption?: string;
}

export interface LessonItem {
  number: string;
  title: string;
  description: string;
  highlight: string;
}

export interface KenanganData {
  siteMeta: {
    brandLabel: string;
    targetRelease: string;
    labName: string;
    mentorName: string;
    authorName: string;
    footerNote: string;
  };
  hero: {
    eyebrow: string;
    titlePrefix: string;
    mentorName: string;
    subtitle: string;
    period: string;
    ctaLabel: string;
    photo: PhotoItem;
  };
  timeline: {
    eyebrow: string;
    title: string;
    subtitle: string;
    moments: TimelineMoment[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    hint: string;
    photos: PhotoItem[];
  };
  lessons: {
    eyebrow: string;
    title: string;
    subtitle: string;
    quote: string;
    quoteContext: string;
    items: LessonItem[];
  };
  letter: {
    eyebrow: string;
    title: string;
    dateLabel: string;
    salutation: string;
    paragraphs: string[];
    closingWish: string;
    signature: {
      closing: string;
      name: string;
      role: string;
    };
  };
  music: {
    enabled: boolean;
    title: string;
    artist: string;
    audioSrc: string;
    buttonLabelIdle: string;
    buttonLabelPlaying: string;
  };
}

export const kenanganData: KenanganData = {
  siteMeta: {
    brandLabel: 'Untuk Kak Laurita',
    targetRelease: 'Januari 2027',
    labName: 'Lab Manajemen Lanjut',
    mentorName: 'Kak Laurita',
    authorName: 'Audhril Dwi Van Dharma Pranata',
    footerNote:
      'Dibuat dengan rasa hormat & terima kasih · Khusus untuk Kak Laurita di Lab Manajemen Lanjut.',
  },

  hero: {
    eyebrow: 'Kenang-Kenangan · Lab Manajemen Lanjut',
    titlePrefix: 'Terima Kasih,',
    mentorName: 'Kak Laurita',
    subtitle:
      'Satu halaman sederhana untuk menyimpan jejak waktu, cerita kecil di ruang lab, dan semua pelajaran berharga selama Kakak membimbing kami.',
    period: 'Lab Manajemen Lanjut · Menuju Januari 2027',
    ctaLabel: 'Baca Cerita Kita',
    photo: {
      id: 'hero-main',
      src: '/raw-photos/DSCF4748.JPG',
      alt: 'Foto utama kenangan bersama Kak Laurita di Lab Manajemen Lanjut',
      caption: 'Kak Laurita — Mentor yang sabar membimbing kami di Lab Manajemen Lanjut.',
      date: 'Lab Manajemen Lanjut',
      aspect: 'portrait',
    },
  },

  timeline: {
    eyebrow: 'Linimasa',
    title: 'Momen Kecil yang Selalu Diingat',
    subtitle:
      'Beberapa potongan waktu dari hari-hari di Lab Manajemen Lanjut—dari diskusi awal yang canggung sampai tawa menjelang akhir periode.',
    moments: [
      {
        id: 'moment-1',
        date: 'Awal Pertemuan',
        tag: 'Pertama Kali Jaga',
        title: 'Hari Pertama Jadi Asisten & Programmer Di Lab Manajemen Lanjut',
        story:
          'Masih ingat pertama kali jaga lab sebagai asisten & programmer, sedikit canggung tapi juga merasa bangga bisa membantu. Terlebih di sini saya juga belajar banyak hal baru, mulai dari isi kartu praktikum, menilai Laporan Pendahuluan dan Laporan Akhir.',
        photo: '/raw-photos/ujian1.jpeg',
        photoAlt: 'Suasana awal perkenalan di ruang Lab Manajemen Lanjut',
        photoCaption: 'Foto pertama setelah ujian',
      },
      {
        id: 'moment-2',
        date: 'Day 1 Pake Batik ManLan',
        tag: 'Full Tim Sesuai Jadwal',
        title: 'Coretan Catatan dan Diskusi Panjang yang Mencerdaskan',
        story:
          'Setiap kali kami bingung menyusun alur analisis atau laporan manajemen, Kak Laurita tidak pernah langsung memberi jalan pintas. Kakak selalu mengajak kami berpikir runtut sampai akhirnya kami menemukan jawabannya sendiri.',
        photo: '/raw-photos/batik1.jpeg',
        photoAlt: 'Catatan diskusi dan bimbingan materi manajemen',
        photoCaption: 'Kak Marissa pertama kali ga backup.',
      },
      {
        id: 'moment-3',
        date: 'Momen Deadline',
        tag: 'Kerja Bersama',
        title: 'Belajar Tetap Tenang di Tengah Revisi dan Tenggat Waktu',
        story:
          'Ada masa-masa ketika jadwal terasa padat dan revisi datang bertubi-tubi. Di saat kami mulai panik, kehadiran Kakak yang tenang dan solutif selalu jadi pengingat untuk menarik napas dan membereskan satu hal pada satu waktu.',
        photo: '/raw-photos/1.jpeg',
        photoAlt: 'Momen mengerjakan tugas lab bersama di sore hari',
        photoCaption: 'Sore menjelang tenggat, ditemani kopi dan arahan sabar.',
      },
      {
        id: 'moment-4',
        date: 'Sela Kesibukan',
        tag: 'Kebersamaan',
        title: 'Obrolan Ringan yang Membuat Lab Terasa Seperti Rumah',
        story:
          'Di luar urusan modul dan target lab, obrolan santai di sela istirahat tentang kuliah, rencana ke depan, dan cerita sehari-hari selalu jadi bagian yang paling dirindukan. Kakak tidak cuma mentor, tapi juga kakak yang mau mendengar.',
        photo: '/raw-photos/day1.jpeg',
        photoAlt: 'Suasana hangat bercerita bersama di sela kegiatan lab',
        photoCaption: 'Obrolan ringan yang selalu mengisi ulang energi.',
      },
      {
        id: 'moment-5',
        date: 'Training Terakhir · Sep 2026',
        tag: 'Terima Kasih',
        title: 'Melangkah ke Babak Baru dengan Bekal dari Kakak',
        story:
          'Sebentar lagi masa kebersamaan di periode ini akan berlanjut ke langkah masing-masing. Semua kesabaran, ketelitian, dan kepercayaan yang Kak Laurita berikan akan terus kami bawa jauh setelah keluar dari pintu lab.',
        photo: '/raw-photos/t1.jpeg',
        photoAlt: 'Kenangan penutup periode di Lab Manajemen Lanjut',
        photoCaption: 'Sampai jumpa di cerita-cerita baik berikutnya, Kak.',
      },
    ],
  },

  gallery: {
    eyebrow: 'Galeri Kenangan',
    title: 'Bingkai-Bingkai Kecil dari Lab',
    subtitle:
      'Potongan gambar yang terus berjalan pelan seperti ingatan. Ketuk salah satu bingkai untuk melihat lebih dekat.',
    hint: 'Ketuk foto untuk memperbesar · Arahkan kursor atau tekan jeda untuk berhenti sejenak',
    photos: [
      {
        id: 'gal-1',
        src: '/raw-photos/t1.jpeg',
        alt: 'Bingkai kenangan diskusi pagi di Lab Manajemen Lanjut',
        caption: 'Diskusi pagi sebelum praktikum dimulai',
        date: 'Lab Manajemen Lanjut',
        aspect: 'portrait',
      },
      {
        id: 'gal-2',
        src: '/raw-photos/batik1.jpeg',
        alt: 'Bingkai kenangan catatan dan materi bimbingan',
        caption: 'Coretan konsep yang pelan-pelan jadi paham',
        date: 'Catatan Bimbingan',
        aspect: 'landscape',
      },
      {
        id: 'gal-3',
        src: '/raw-photos/ujian1.jpeg',
        alt: 'Bingkai kenangan suasana meja kerja lab sore hari',
        caption: 'Cahaya sore di dekat jendela ruang lab',
        date: 'Sore di Kampus',
        aspect: 'square',
      },
      {
        id: 'gal-4',
        src: '/raw-photos/day1.jpeg',
        alt: 'Bingkai kenangan evaluasi bersama mentor',
        caption: 'Sesi evaluasi yang penuh masukan berharga',
        date: 'Evaluasi Mingguan',
        aspect: 'portrait',
      },
      {
        id: 'gal-5',
        src: '/raw-photos/11.jpeg',
        alt: 'Bingkai kenangan istirahat dan tawa bersama',
        caption: 'Secangkir hangat di sela jadwal yang padat',
        date: 'Istirahat Sejenak',
        aspect: 'landscape',
      },
      {
        id: 'gal-6',
        src: '/raw-photos/14.jpeg',
        alt: 'Bingkai kenangan persiapan presentasi akhir',
        caption: 'Persiapan terakhir sebelum hari presentasi',
        date: 'Menjelang Akhir',
        aspect: 'square',
      },
      {
        id: 'gal-7',
        src: '/raw-photos/3.jpeg',
        alt: 'Bingkai kenangan dokumentasi tim Lab Manajemen Lanjut',
        caption: 'Momen kebersamaan yang tak terasa cepat berlalu',
        date: 'Dokumentasi Tim',
        aspect: 'portrait',
      },
      {
        id: 'gal-8',
        src: '/raw-photos/13.jpeg',
        alt: 'Bingkai kenangan penutup untuk Kak Laurita',
        caption: 'Terima kasih untuk setiap waktu yang diluangkan',
        date: 'Januari 2027',
        aspect: 'landscape',
      },
    ],
  },

  lessons: {
    eyebrow: 'Pelajaran Berharga',
    title: 'Hal-Hal yang Kami Pelajari dari Kak Laurita',
    subtitle:
      'Bukan hanya soal teori dan manajemen di atas kertas, tapi juga cara bersikap, bekerja rapi, dan memanusiakan proses.',
    quote:
      '“Pelan-pelan saja, pahami akarnya dulu. Kalau dasarnya kuat, masalah serumit apa pun pasti ketemu jalan keluarnya.”',
    quoteContext: 'Hal yang paling sering terasa dari cara Kak Laurita membimbing',
    items: [
      {
        number: '01',
        title: 'Berpikir Runtut Sebelum Menarik Kesimpulan',
        description:
          'Kakak selalu mengajarkan untuk tidak terburu-buru menghakimi data atau masalah. Kami belajar memetakan akar persoalan, mengecek ulang asumsi, baru menyusun langkah yang jelas.',
        highlight: 'Ketelitian & Logika',
      },
      {
        number: '02',
        title: 'Tetap Tenang Saat Rencana Tidak Sesuai Harapan',
        description:
          'Setiap kali ada revisi mendadak atau kendala di tengah jalan, sikap Kak Laurita yang tidak panik menular ke kami. Dari situ kami belajar bahwa ketenangan adalah setengah dari solusi.',
        highlight: 'Ketenangan Sikap',
      },
      {
        number: '03',
        title: 'Mendengar dengan Utuh Sebelum Memberi Arahan',
        description:
          'Kakak tidak pernah memotong cerita saat kami mencoba menjelaskan kesulitan. Cara Kakak mendengarkan membuat kami merasa dihargai dan lebih berani menyampaikan ide.',
        highlight: 'Empati Mentor',
      },
      {
        number: '04',
        title: 'Merawat Detail Kecil dalam Setiap Pekerjaan',
        description:
          'Dari kerapian laporan sampai cara menyampaikan presentasi, Kak Laurita membiasakan kami untuk peduli pada kualitas. Hasil yang rapi adalah bentuk penghargaan pada diri sendiri dan orang lain.',
        highlight: 'Standar Kualitas',
      },
      {
        number: '05',
        title: 'Membimbing Tanpa Membuat Merasa Kecil',
        description:
          'Koreksi dari Kakak selalu datang dengan niat membangun, bukan menyalahkan. Pelajaran terbesarnya: menjadi orang yang lebih tahu bukan berarti berhenti menjadi ramah dan sabar.',
        highlight: 'Kepemimpinan Hangat',
      },
    ],
  },

  letter: {
    eyebrow: 'Surat Penutup',
    title: 'Catatan Terima Kasih untuk Kakak',
    dateLabel: 'Lab Manajemen Lanjut · Menuju Januari 2027',
    salutation: 'Untuk Kak Laurita yang baik,',
    paragraphs: [
      'Terima kasih banyak sudah menjadi mentor yang begitu sabar, hangat, dan tulus selama menemani kami di Lab Manajemen Lanjut. Halaman kecil ini mungkin tidak cukup untuk merangkum semua waktu, tenaga, dan perhatian yang sudah Kakak luangkan, tapi kami ingin semua momen baik ini punya tempat pulang yang rapi.',
      'Banyak hal yang awalnya terasa berat dan membingungkan pelan-pelan jadi bisa kami lalui karena cara Kakak membimbing. Terima kasih sudah selalu meluangkan waktu untuk membaca catatan kami, menjawab pertanyaan yang kadang berulang, dan tetap tersenyum bahkan saat jadwal sama-sama sedang padat.',
      'Lebih dari sekadar ilmu manajemen dan urusan laboratorium, kami belajar banyak dari ketenangan, ketekunan, dan kebaikan hati Kakak dalam memperlakukan orang-orang di sekitar. Kehadiran Kakak membuat perjalanan di lab ini terasa jauh lebih ringan dan berarti.',
      'Memasuki awal tahun 2027 dan langkah-langkah Kakak selanjutnya, semoga segala rencana baik yang sedang Kakak perjuangkan dimudahkan jalannya, selalu diberi kesehatan, dan dikelilingi oleh orang-orang yang tulus mendukung seperti Kakak mendukung kami.',
    ],
    closingWish:
      'Terima kasih sekali lagi, Kak Laurita. Semoga halaman ini bisa menjadi pengingat kecil bahwa kehadiran Kakak di lab pernah sangat berarti bagi kami.',
    signature: {
      closing: 'Dengan penuh hormat dan terima kasih,',
      name: 'Ayam Warna-Warni Karawaci',
      role: 'Lab Manajemen Lanjut',
    },
  },

  music: {
    enabled: true,
    title: 'Sore di Ruang Lab',
    artist: 'Musik Latar Hangat',
    // Taruh file .mp3 Anda di public/audio/backsound.mp3 lalu isi '/audio/backsound.mp3'.
    // Jika dikosongkan (''), instrumen ambient hangat bawaan akan diputar saat tombol ditekan.
    audioSrc: '',
    buttonLabelIdle: 'Putar Musik',
    buttonLabelPlaying: 'Jeda Musik',
  },
};
