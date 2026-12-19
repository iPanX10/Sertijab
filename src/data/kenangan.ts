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
      src: '/images/hero.jpeg',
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
        date: '30 Maret 2026',
        tag: 'Pertama Kali Jaga',
        title: 'Hari Pertama Jadi Asisten & Programmer Di Lab Manajemen Lanjut',
        story:
          'Awal jaga masih pada malu-malu kucing, masih canggung dan masih jaim apalagi pas sesi nungguin bis. Untungnya ada Kak Laurita yang crewet, bawel, dan berisik jadi suasana nya lebih aktif terus juga jadi akrab satu sama lain. Dan juga Kak Laurita ngajarin ngisi kartu praktikum.',
        photo: '/images/day1.webp',
        photoAlt: 'Suasana awal perkenalan di ruang Lab Manajemen Lanjut',
        photoCaption: 'Day 1 Akt 33 Naik Bis Gundar',
      },
      {
        id: 'moment-2',
        date: '13 April 2026',
        tag: 'Pertama Kali Minggu Ujian',
        title: 'Serba Serbi Selama Jaga Di Karawaci',
        story:
          'Inget ga Kak, Rakha ngajar 2 bab selama 15 menit demi ngejar bis, udah gitu masih kena sinis dosen sama supir bis bahkan Alvi aja sampe mau di tinggalin sama bis nya.',
        photo: '/images/ujian1.webp',
        photoAlt: 'Catatan diskusi dan bimbingan materi manajemen',
        photoCaption: 'Kena Sinis Dosen & Supir.',
      },
      {
        id: 'moment-3',
        date: '27 April 2026',
        tag: 'Ada Akamsi Karawaci',
        title: 'Jaga Setelah LDKA',
        story:
          'Jujur disini masih pada kecapean karena minggu baru pada pulang dari LDKA dan masih pada tepar, rasanya masih mau istirahat dari pulang kegiatan LDKA, meskipun gitu harus tetep profesional dan juga sebelum praktikum mulai kita cerita-cerita selama di LDKA dan jadi ga bosen.',
        photo: '/images/1.webp',
        photoAlt: 'Momen mengerjakan tugas lab bersama di sore hari',
        photoCaption: 'Tepar Setelah LDKA.',
      },
      {
        id: 'moment-4',
        date: '13 Juli 2026',
        tag: 'Kebersamaan',
        title: 'Day 1 Full Tim Jaga',
        story:
          'Akhirnya setelah sekian lama, Kak Marisa jaga juga, rasanya tetap senang bisa melihat Kak Marisa kembali bertugas. Hari pertama ini jadi momen yang cukup berkesan, mulai dari suasana jaga, kesibukan yang datang silih berganti, sampai obrolan kecil yang bikin suasana jadi lebih menyenangkan. Semoga ini jadi awal dari banyak cerita seru lainnya. Semangat terus, Kak Marisa! Jangan lupa istirahat di tengah kesibukan.',
        photo: '/images/batik1.webp',
        photoAlt: 'Suasana hangat bercerita bersama di sela kegiatan lab',
        photoCaption: 'Ada Kak Marisa Cuyy.',
      },
      {
        id: 'moment-5',
        date: '07 September 2026',
        tag: 'Terima Kasih',
        title: 'Melangkah ke Babak Baru',
        story:
          'Training Terakhir ketemu sama Kak Laurita. Udah ga kerasa yaa Kak sekarang udah jadi budak korporat tapi kalau kangen kita-kita tinggal chat aja, mau makan-makan atau ajak main juga boleh (bayarin tapi), Sukses buat Kak Lau kedepannya, kalau udah sukses jangan lupa beli laptop biar ga kejadian pas di bis.',
        photo: '/images/t1.webp',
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
        src: '/images/t1.webp',
        alt: 'Bingkai kenangan diskusi pagi di Lab Manajemen Lanjut',
        caption: 'Diskusi pagi sebelum praktikum dimulai',
        date: 'Lab Manajemen Lanjut',
        aspect: 'portrait',
      },
      {
        id: 'gal-2',
        src: '/images/batik1.webp',
        alt: 'Bingkai kenangan catatan dan materi bimbingan',
        caption: 'Coretan konsep yang pelan-pelan jadi paham',
        date: 'Catatan Bimbingan',
        aspect: 'landscape',
      },
      {
        id: 'gal-3',
        src: '/images/ujian1.webp',
        alt: 'Bingkai kenangan suasana meja kerja lab sore hari',
        caption: 'Cahaya sore di dekat jendela ruang lab',
        date: 'Sore di Kampus',
        aspect: 'square',
      },
      {
        id: 'gal-4',
        src: '/images/day1.webp',
        alt: 'Bingkai kenangan evaluasi bersama mentor',
        caption: 'Sesi evaluasi yang penuh masukan berharga',
        date: 'Evaluasi Mingguan',
        aspect: 'portrait',
      },
      {
        id: 'gal-5',
        src: '/images/11.webp',
        alt: 'Bingkai kenangan istirahat dan tawa bersama',
        caption: 'Secangkir hangat di sela jadwal yang padat',
        date: 'Istirahat Sejenak',
        aspect: 'landscape',
      },
      {
        id: 'gal-6',
        src: '/images/14.webp',
        alt: 'Bingkai kenangan persiapan presentasi akhir',
        caption: 'Persiapan terakhir sebelum hari presentasi',
        date: 'Menjelang Akhir',
        aspect: 'square',
      },
      {
        id: 'gal-7',
        src: '/images/3.webp',
        alt: 'Bingkai kenangan dokumentasi tim Lab Manajemen Lanjut',
        caption: 'Momen kebersamaan yang tak terasa cepat berlalu',
        date: 'Dokumentasi Tim',
        aspect: 'portrait',
      },
      {
        id: 'gal-8',
        src: '/images/13.webp',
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
    'Bukan cuma tentang pekerjaan di lab, modul, atau urusan praktikum. Ada banyak hal sederhana dari Kakak yang tanpa sadar menjadi pelajaran berharga buat kami.',
  quote:
    '“Jangan jaim sama rekan jaga, nanti ga dapet moment serunya.”',
  quoteContext: 'Salah satu pengingat yang paling melekat selama di lab',
  items: [
    {
      number: '01',
      title: 'Chill Tapi Tetap Tegas',
      description:
        'Jadi KP itu ternyata tidak harus selalu serius dan kaku. Bisa tetap santai, bercanda, dan menikmati suasana, tetapi tahu kapan harus tegas, terutama saat menjalankan tanggung jawab dan menghadapi praktikan.',
      highlight: 'Leadership',
    },
    {
      number: '02',
      title: 'Jangan Terlalu Ja’im, Nikmati Kebersamaan',
      description:
        'Awalnya mungkin masih ada rasa canggung dengan rekan jaga. Tapi dari Kakak kami belajar bahwa hubungan yang akrab justru membuat suasana kerja lebih nyaman. Jangan sampai terlalu menjaga image hingga melewatkan momen-momen seru yang mungkin tidak terulang.',
      highlight: 'Kebersamaan',
    },
    {
      number: '03',
      title: 'Tanggung Jawab Tetap Nomor Satu',
      description:
        'Sesantai apa pun suasana di lab, tugas dan tanggung jawab tetap harus diselesaikan. Mulai dari urusan praktikum, laporan, hingga pekerjaan lainnya. Kami belajar bahwa profesional bukan berarti harus selalu terlihat serius, tetapi tahu apa yang harus dikerjakan.',
      highlight: 'Tanggung Jawab',
    },
    {
      number: '04',
      title: 'Saling Backup dan Jangan Egois',
      description:
        'Ada kalanya jadwal padat, ada yang berhalangan, atau pekerjaan datang bersamaan. Dari kebersamaan selama jaga, kami belajar pentingnya saling membantu, memahami kondisi satu sama lain, dan tidak membiarkan rekan berjuang sendirian.',
      highlight: 'Teamwork',
    },
    {
      number: '05',
      title: 'Ciptakan Momen, Bukan Sekadar Menjalankan Jadwal',
      description:
        'Pada akhirnya, yang akan diingat bukan hanya berapa banyak pekerjaan yang selesai, tetapi juga obrolan random, candaan, cerita di sela-sela jaga, dan kebersamaan yang tercipta. Karena ternyata, hal-hal sederhana itulah yang membuat pengalaman di lab terasa berkesan.',
      highlight: 'Memori & Apresiasi',
    },
  ],
  },
  
  letter: {
    eyebrow: 'Sedikit Kata Sebelum Berpisah',
    title: 'Sampai Bertemu di Cerita Berikutnya, Kak!',
    dateLabel: 'Lab Manajemen Lanjut · Januari 2027',
    salutation: 'Untuk Kak Laurita,',

    paragraphs: [
      'Rasanya baru kemarin kita mulai mengenal Kakak, menjalani hari-hari di lab, belajar banyak hal, dan melewati berbagai kesibukan bersama. Tidak terasa, sekarang sudah sampai di bagian ketika kami harus menuliskan ucapan terima kasih untuk Kakak.',

      'Terima kasih sudah menjadi bagian dari perjalanan kami di Lab Manajemen Lanjut. Terima kasih untuk setiap arahan, bantuan, teguran, candaan, obrolan random, dan waktu yang Kakak luangkan. Bahkan hal-hal kecil yang mungkin bagi Kakak biasa saja, ternyata menjadi kenangan tersendiri bagi kami.',

      'Kami sadar, selama bersama pasti ada banyak tingkah, pertanyaan, kesalahan, bahkan mungkin hal-hal yang membuat Kakak geleng-geleng kepala. Maaf kalau selama ini kami pernah merepotkan atau membuat Kakak kesal. Tapi dari semua itu, kami benar-benar bersyukur pernah mendapat kesempatan untuk belajar dan menghabiskan waktu bersama Kakak.',

      'Semoga setelah ini perjalanan Kakak semakin menyenangkan. Semoga semua rencana dan impian yang sedang Kakak perjuangkan bisa tercapai, selalu diberi kesehatan, dilancarkan segala urusannya, dan dipertemukan dengan banyak hal baik.',
    ],

    closingWish:
      'Mungkin kebersamaan kita di lab punya batas waktu, tetapi cerita dan kenangannya akan tetap kami simpan. Terima kasih sudah pernah menjadi bagian dari cerita kami. Sampai bertemu di kesempatan dan cerita baik berikutnya, Kak Laurita!',

    signature: {
      closing: 'Dari kami yang akan selalu mengingat cerita ini,',
      name: 'Ayam Warna-Warni Karawaci',
      role: 'Alvi - Gloria - Ivan',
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
