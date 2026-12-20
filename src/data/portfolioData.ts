import type { PortfolioData } from '../types/portfolio';

/**
 * ============================================================================
 * PUSAT DATA PERSONAL INTRODUCTION WEBSITE (BILINGUAL ID / EN)
 * ============================================================================
 * Seluruh teks, foto, pendidikan, minat, perjalanan belajar, galeri, dan kontak
 * dikelola terpusat di sini agar mudah dikembangkan kapan saja.
 *
 * Catatan:
 * - Item dengan `isPlaceholder: true` adalah slot siap isi untuk konten pribadi
 *   Anda di masa mendatang (foto kegiatan, workshop, atau catatan belajar).
 */
export const portfolioData: PortfolioData = {
  profile: {
    fullName: 'Teuku Muhammad Revi',
    monogram: 'TR',
    brandTagline: {
      id: 'Teknik Mesin • Pengelasan',
      en: 'Mechanical • Welding',
    },
    heroBadge: {
      id: 'D4 Teknik Mesin • Angkatan 2024',
      en: 'Applied Bachelor (D4) • Class of 2024',
    },
    heroGreeting: {
      id: 'Halo, Saya',
      en: "Hello, I'm",
    },
    heroRole: {
      id: 'Mahasiswa Rekayasa Pengelasan dan Fabrikasi',
      en: 'Welding and Fabrication Engineering Student',
    },
    heroSummary: {
      id: 'Mahasiswa D4 Teknik Mesin pada Program Studi Rekayasa Pengelasan dan Fabrikasi di Politeknik Negeri Lhokseumawe (Angkatan 2024). Ruang personal ini memperkenalkan perjalanan belajar, minat teknik, serta dokumentasi aktivitas saya.',
      en: 'Applied Bachelor (D4) Mechanical Engineering student majoring in Welding and Fabrication Engineering at Politeknik Negeri Lhokseumawe (Class of 2024). This personal space introduces my learning journey, engineering interests, and activity highlights.',
    },
    profileImage: '/images/profile.webp.jpeg',
    heroHighlights: [
      {
        value: { id: 'D4 • 2024', en: 'D4 • 2024' },
        label: { id: 'Rekayasa Pengelasan', en: 'Welding Engineering' },
      },
      {
        value: { id: 'PNL • Aceh', en: 'PNL • Aceh' },
        label: { id: 'Teknik Mesin', en: 'Mechanical Eng.' },
      },
      {
        value: { id: 'UNS-API 2025', en: 'UNS-API 2025' },
        label: { id: 'Kompetisi & Workshop', en: 'Contest & Workshop' },
      },
    ],
  },

  navigation: [
    { id: 'about', label: { id: 'Tentang', en: 'About' } },
    { id: 'education', label: { id: 'Pendidikan', en: 'Education' } },
    { id: 'interests', label: { id: 'Minat', en: 'Interests' } },
    { id: 'journey', label: { id: 'Perjalanan', en: 'My Journey' } },
    { id: 'gallery', label: { id: 'Galeri', en: 'Gallery' } },
    { id: 'contact', label: { id: 'Kontak', en: 'Connect' } },
  ],

  about: {
    sectionNumber: '01',
    sectionLabel: { id: 'TENTANG SAYA', en: 'ABOUT ME' },
    title: {
      id: 'Mengenal Perjalanan Belajar Saya di Dunia Teknik Mesin & Pengelasan',
      en: 'Getting to Know My Learning Journey in Mechanical & Welding Engineering',
    },
    paragraphs: [
      {
        id: 'Saya Teuku Muhammad Revi, mahasiswa D4 Teknik Mesin pada Program Studi Rekayasa Pengelasan dan Fabrikasi angkatan 2024 di Politeknik Negeri Lhokseumawe, Aceh, Indonesia.',
        en: 'I am Teuku Muhammad Revi, an Applied Bachelor (D4) student in Mechanical Engineering, majoring in Welding and Fabrication Engineering (Class of 2024) at Politeknik Negeri Lhokseumawe, Aceh, Indonesia.',
      },
      {
        id: 'Saya memiliki ketertarikan besar untuk terus belajar dan berkembang dalam dunia rekayasa teknik, khususnya teknologi pengelasan, fabrikasi logam, serta penerapan ilmu teknik mesin melalui kegiatan perkuliahan dan workshop.',
        en: 'I have a strong passion for continuous learning and personal growth in engineering, particularly welding technology, metal fabrication, and mechanical engineering fundamentals through campus coursework and hands-on workshops.',
      },
      {
        id: 'Keikutsertaan saya sebagai peserta National Welding Contest and Workshop UNS-API 2025 di Universitas Sebelas Maret menjadi salah satu pengalaman berharga dalam memperluas wawasan, mengasah ketelitian, dan mengenal komunitas teknik lebih luas.',
        en: 'Participating in the National Welding Contest and Workshop UNS-API 2025 at Universitas Sebelas Maret has been a meaningful experience in broadening my perspective, refining precision, and connecting with the wider engineering community.',
      },
    ],
    facts: [
      {
        label: { id: 'Institusi', en: 'Institution' },
        value: {
          id: 'Politeknik Negeri Lhokseumawe',
          en: 'Politeknik Negeri Lhokseumawe',
        },
      },
      {
        label: { id: 'Program Studi', en: 'Study Program' },
        value: {
          id: 'D4 Teknik Mesin — Rekayasa Pengelasan & Fabrikasi',
          en: 'D4 Mechanical Eng. — Welding & Fabrication',
        },
      },
      {
        label: { id: 'Tahun Masuk', en: 'Cohort' },
        value: {
          id: 'Angkatan 2024',
          en: 'Class of 2024',
        },
      },
      {
        label: { id: 'Domisili', en: 'Location' },
        value: {
          id: 'Aceh, Indonesia',
          en: 'Aceh, Indonesia',
        },
      },
    ],
  },

  education: {
    sectionNumber: '02',
    sectionLabel: { id: 'PENDIDIKAN', en: 'EDUCATION TIMELINE' },
    title: {
      id: 'Latar Belakang Pendidikan',
      en: 'Educational Background',
    },
    subtitle: {
      id: 'Perjalanan pendidikan vokasi sarjana terapan yang memadukan pemahaman konseptual teknik mesin dengan praktik rekayasa pengelasan dan fabrikasi.',
      en: 'An applied bachelor vocational path blending mechanical engineering theory with practical welding and fabrication engineering.',
    },
    items: [
      {
        id: 'pnl-d4-2024',
        yearBadge: { id: '2024 — Sekarang', en: '2024 — Present' },
        degree: {
          id: 'D4 Teknik Mesin (Sarjana Terapan)',
          en: 'Applied Bachelor (D4) in Mechanical Engineering',
        },
        major: {
          id: 'Program Studi Rekayasa Pengelasan dan Fabrikasi',
          en: 'Study Program: Welding and Fabrication Engineering',
        },
        institution: 'Politeknik Negeri Lhokseumawe',
        location: { id: 'Aceh, Indonesia', en: 'Aceh, Indonesia' },
        summary: {
          id: 'Sedang menempuh pendidikan vokasi jenjang Sarjana Terapan (D4) dengan fokus pembelajaran pada dasar teknik mesin, teknologi pengelasan, serta proses fabrikasi logam.',
          en: 'Currently pursuing an Applied Bachelor (D4) vocational degree focusing on mechanical engineering foundations, welding technology, and metal fabrication processes.',
        },
        focusAreas: [
          { id: 'Teknik Mesin', en: 'Mechanical Engineering' },
          { id: 'Rekayasa Pengelasan', en: 'Welding Engineering' },
          { id: 'Fabrikasi Logam', en: 'Metal Fabrication' },
          { id: 'Aktivitas Perkuliahan Vokasi', en: 'Vocational Coursework' },
        ],
        // [EDIT] Opsional: tambahkan catatan mata kuliah favorit atau organisasi kampus Anda
        editableNote: {
          id: '[Opsional: Anda dapat menambahkan mata kuliah favorit atau aktivitas himpunan mahasiswa di portfolioData.ts]',
          en: '[Optional: You can add favorite courses or student organization activities in portfolioData.ts]',
        },
      },
    ],
  },

  interests: {
    sectionNumber: '03',
    sectionLabel: { id: 'MINAT & FOKUS BELAJAR', en: 'INTERESTS & LEARNING FOCUS' },
    title: {
      id: 'Bidang yang Sedang Saya Dalami',
      en: 'Areas I Explore & Study',
    },
    subtitle: {
      id: 'Gambaran topik pembelajaran, rasa ingin tahu teknis, dan fokus pengembangan diri selama menempuh studi di bangku kuliah.',
      en: 'An overview of study topics, technical curiosity, and personal development areas I actively explore during university life.',
    },
    items: [
      {
        id: 'welding-tech',
        icon: 'flame',
        title: {
          id: 'Rekayasa Pengelasan',
          en: 'Welding Engineering',
        },
        description: {
          id: 'Mempelajari prinsip dasar penyambungan logam, ketelitian teknik, serta wawasan mengenai standar dan perkembangan dunia pengelasan melalui kuliah dan workshop.',
          en: 'Learning metal joining fundamentals, technical precision, and insights into welding standards and modern practices through classes and workshops.',
        },
        tags: [
          { label: { id: 'Fokus Studi D4', en: 'D4 Core Study' } },
          { label: { id: 'Workshop UNS-API 2025', en: 'UNS-API 2025 Workshop' } },
        ],
      },
      {
        id: 'fabrication-systems',
        icon: 'layers',
        title: {
          id: 'Fabrikasi & Rekayasa Mekanikal',
          en: 'Fabrication & Mechanical Systems',
        },
        description: {
          id: 'Mendalami bagaimana komponen logam dirancang, dibentuk, dan dirakit secara sistematis sebagai bagian dari fondasi Teknik Mesin vokasi.',
          en: 'Exploring how metal components are designed, shaped, and systematically assembled as part of applied mechanical engineering foundations.',
        },
        tags: [
          { label: { id: 'Teknik Mesin', en: 'Mechanical Engineering' } },
          { label: { id: 'Fabrikasi Logam', en: 'Metal Fabrication' } },
        ],
      },
      {
        id: 'self-growth',
        icon: 'sparkles',
        title: {
          id: 'Pengembangan Diri & Komunitas',
          en: 'Personal Growth & Community',
        },
        description: {
          id: 'Terbuka pada ruang belajar baru melalui kompetisi mahasiswa, seminar, diskusi akademik, dan bertukar wawasan dengan sesama pembelajar teknik.',
          en: 'Embracing new learning spaces through student competitions, seminars, academic discussions, and sharing insights with fellow engineering learners.',
        },
        tags: [
          { label: { id: 'Kompetisi Nasional', en: 'National Contest' } },
          { label: { id: 'Pembelajaran Berkelanjutan', en: 'Continuous Learning' } },
        ],
      },
      {
        id: 'future-interest-slot',
        icon: 'cpu',
        isPlaceholder: true,
        // [EDIT] Ganti dengan minat teknologi atau hobi personal Anda lainnya
        title: {
          id: '[Slot Minat & Eksplorasi Tambahan]',
          en: '[Additional Interest & Exploration Slot]',
        },
        description: {
          id: 'Ruang fleksibel untuk menambahkan topik teknologi, desain, hobi, atau bidang ketertarikan pribadi lainnya kapan saja melalui file data.',
          en: 'A flexible slot to add technology topics, design interests, hobbies, or other personal curiosities anytime via the data file.',
        },
        tags: [
          { label: { id: '[+ Tambah Topik Minat]', en: '[+ Add Interest Topic]' }, isPlaceholder: true },
        ],
      },
    ],
  },

  journey: {
    sectionNumber: '04',
    sectionLabel: { id: 'PERJALANAN & PENGALAMAN BELAJAR', en: 'MY JOURNEY' },
    title: {
      id: 'Perjalanan & Pengalaman Belajar',
      en: 'My Learning Journey & Experiences',
    },
    subtitle: {
      id: 'Catatan langkah pembelajaran sebagai mahasiswa, aktivitas perkuliahan, keikutsertaan workshop, dan proses bertumbuh dari waktu ke waktu.',
      en: 'Milestones of my student journey, campus learning activities, workshops, and personal growth over time.',
    },
    items: [
      {
        id: 'journey-uns-api-2025',
        year: { id: '2025', en: '2025' },
        category: { id: 'Kompetisi & Workshop Nasional', en: 'National Contest & Workshop' },
        title: {
          id: 'Peserta National Welding Contest and Workshop UNS-API 2025',
          en: 'Participant — National Welding Contest and Workshop UNS-API 2025',
        },
        organization: {
          id: 'Universitas Sebelas Maret (UNS) — API',
          en: 'Universitas Sebelas Maret (UNS) — API',
        },
        location: {
          id: 'Universitas Sebelas Maret',
          en: 'Universitas Sebelas Maret',
        },
        summary: {
          id: 'Mengikuti kompetisi dan workshop pengelasan tingkat nasional UNS-API 2025 sebagai bagian dari pengalaman belajar langsung di luar ruang kelas.',
          en: 'Participated in the national-level UNS-API 2025 welding contest and workshop as a direct hands-on learning experience beyond the classroom.',
        },
        details: [
          {
            text: {
              id: 'Memperluas wawasan mengenai standar, teknik, dan dinamika dunia pengelasan di tingkat nasional.',
              en: 'Broadened understanding of welding standards, practices, and national-level engineering perspectives.',
            },
          },
          {
            text: {
              id: 'Menjadi sarana melatih mental belajar, ketelitian, serta bertukar pengalaman dengan peserta dan praktisi dari berbagai daerah.',
              en: 'Served as a valuable space to sharpen learning discipline, attention to detail, and exchange experiences with peers nationwide.',
            },
          },
        ],
      },
      {
        id: 'journey-pnl-2024',
        year: { id: '2024 — Sekarang', en: '2024 — Present' },
        category: { id: 'Aktivitas Perkuliahan', en: 'Campus Learning' },
        title: {
          id: 'Memulai Studi D4 Rekayasa Pengelasan dan Fabrikasi',
          en: 'Starting D4 Welding and Fabrication Engineering Studies',
        },
        organization: {
          id: 'Politeknik Negeri Lhokseumawe',
          en: 'Politeknik Negeri Lhokseumawe',
        },
        location: {
          id: 'Aceh, Indonesia',
          en: 'Aceh, Indonesia',
        },
        summary: {
          id: 'Memasuki jenjang pendidikan tinggi vokasi D4 Teknik Mesin di Politeknik Negeri Lhokseumawe sebagai fondasi utama perjalanan pengembangan diri di bidang pengelasan dan fabrikasi.',
          en: 'Began higher vocational education in D4 Mechanical Engineering at Politeknik Negeri Lhokseumawe as the main foundation of my growth in welding and fabrication.',
        },
        details: [
          {
            text: {
              id: 'Menjalani perkuliahan teori dan praktik vokasi pada Program Studi Rekayasa Pengelasan dan Fabrikasi.',
              en: 'Engaging in theoretical coursework and applied vocational studies within the Welding and Fabrication Engineering program.',
            },
          },
          {
            // [EDIT] Tambahkan aktivitas perkuliahan / praktikum / organisasi mahasiswa yang pernah Anda ikuti
            text: {
              id: '[Opsional: Tambahkan catatan praktikum, kegiatan kampus, atau organisasi mahasiswa Anda di sini]',
              en: '[Optional: Add your lab sessions, campus activities, or student organization highlights here]',
            },
            isPlaceholder: true,
          },
        ],
      },
      {
        id: 'journey-next-milestone',
        year: { id: 'Berikutnya', en: 'Next' },
        category: { id: 'Slot Pengembangan Diri', en: 'Future Milestone Slot' },
        isPlaceholder: true,
        // [EDIT] Tambahkan workshop, seminar, atau pengalaman belajar baru Anda di sini
        title: {
          id: '[Tambahkan Perjalanan Belajar / Workshop Berikutnya]',
          en: '[Add Your Next Learning Milestone / Workshop]',
        },
        organization: {
          id: '[Institusi / Penyelenggara Kegiatan]',
          en: '[Institution / Event Organizer]',
        },
        summary: {
          id: 'Slot ini disiapkan agar Anda dapat terus mendokumentasikan seminar, pelatihan, organisasi, atau pencapaian belajar baru secara rapi.',
          en: 'This slot is prepared so you can continuously document seminars, workshops, campus organizations, or new learning milestones cleanly.',
        },
        details: [
          {
            text: {
              id: '[Edit item ini di src/data/portfolioData.ts dan hapus properti isPlaceholder saat siap ditampilkan]',
              en: '[Edit this entry in src/data/portfolioData.ts and remove isPlaceholder when ready]',
            },
            isPlaceholder: true,
          },
        ],
      },
    ],
  },

  gallery: {
    sectionNumber: '05',
    sectionLabel: { id: 'GALERI PERSONAL', en: 'PERSONAL GALLERY' },
    title: {
      id: 'Galeri Aktivitas & Momen Personal',
      en: 'Interactive Personal Gallery',
    },
    subtitle: {
      id: 'Ruang visual untuk mengabadikan potret personal, suasana perkuliahan, dan dokumentasi kegiatan workshop.',
      en: 'A visual space capturing personal portraits, campus moments, and workshop documentation.',
    },
    categories: [
      { key: 'all', label: { id: 'Semua', en: 'All' } },
      { key: 'personal', label: { id: 'Personal', en: 'Personal' } },
      { key: 'campus', label: { id: 'Perkuliahan', en: 'Campus Life' } },
      { key: 'workshop', label: { id: 'Workshop & Kegiatan', en: 'Workshops & Events' } },
    ],
    items: [
      {
        id: 'gallery-portrait-revi',
        category: 'personal',
        year: '2025',
        image: '/images/profile.webp.jpeg',
        title: {
          id: 'Potret Personal — Teuku Muhammad Revi',
          en: 'Personal Portrait — Teuku Muhammad Revi',
        },
        caption: {
          id: 'Potret pribadi Teuku Muhammad Revi, mahasiswa D4 Teknik Mesin (Rekayasa Pengelasan dan Fabrikasi) Politeknik Negeri Lhokseumawe, Aceh.',
          en: 'Personal portrait of Teuku Muhammad Revi, D4 Mechanical Engineering (Welding & Fabrication Engineering) student at Politeknik Negeri Lhokseumawe, Aceh.',
        },
        location: { id: 'Aceh, Indonesia', en: 'Aceh, Indonesia' },
      },
      {
        id: 'gallery-slot-workshop',
        category: 'workshop',
        year: '2025',
        visualVariant: 'workshop',
        isPlaceholder: true,
        // [EDIT] Taruh foto kegiatan UNS-API 2025 di public/images/ lalu isi `image: '/images/nama-file.jpg'`
        title: {
          id: '[Slot Galeri] Dokumentasi UNS-API 2025',
          en: '[Gallery Slot] UNS-API 2025 Moments',
        },
        caption: {
          id: 'Siap diisi dengan foto dokumentasi keikutsertaan Anda pada National Welding Contest and Workshop UNS-API 2025 di Universitas Sebelas Maret.',
          en: 'Ready for your documentation photos from the National Welding Contest and Workshop UNS-API 2025 at Universitas Sebelas Maret.',
        },
        location: { id: 'Universitas Sebelas Maret', en: 'Universitas Sebelas Maret' },
      },
      {
        id: 'gallery-slot-campus',
        category: 'campus',
        year: '2024',
        visualVariant: 'campus',
        isPlaceholder: true,
        // [EDIT] Taruh foto aktivitas kampus/bengkel PNL di public/images/ lalu isi properti `image`
        title: {
          id: '[Slot Galeri] Aktivitas Perkuliahan PNL',
          en: '[Gallery Slot] Campus & Study Moments',
        },
        caption: {
          id: 'Ruang khusus untuk menampilkan foto kegiatan kuliah, diskusi kelas, atau suasana belajar di Politeknik Negeri Lhokseumawe.',
          en: 'Dedicated slot for showcasing university classes, study sessions, or campus life at Politeknik Negeri Lhokseumawe.',
        },
        location: { id: 'Politeknik Negeri Lhokseumawe', en: 'Politeknik Negeri Lhokseumawe' },
      },
      {
        id: 'gallery-slot-personal-2',
        category: 'personal',
        year: '2025',
        visualVariant: 'spark',
        isPlaceholder: true,
        // [EDIT] Tambahkan momen personal, hobi, atau aktivitas komunitas Anda
        title: {
          id: '[Slot Galeri] Momen & Pengembangan Diri',
          en: '[Gallery Slot] Personal Highlights',
        },
        caption: {
          id: 'Tambahkan dokumentasi kegiatan mahasiswa, seminar, atau momen pribadi lainnya langsung melalui src/data/portfolioData.ts.',
          en: 'Add student activities, seminars, or other personal moments directly via src/data/portfolioData.ts.',
        },
        location: { id: 'Aceh, Indonesia', en: 'Aceh, Indonesia' },
      },
    ],
  },

  contact: {
    sectionNumber: '06',
    sectionLabel: { id: 'KONTAK', en: 'CONNECT' },
    title: {
      id: 'Mari Terhubung & Berdiskusi',
      en: "Let's Connect & Say Hello",
    },
    subtitle: {
      id: 'Jangan ragu untuk menyapa, berdiskusi seputar perkuliahan, berbagi wawasan teknik pengelasan, atau menjalin pertemanan baru.',
      en: 'Feel free to say hello, discuss university studies, exchange insights on welding engineering, or connect as peers.',
    },
    info: {
      email: 'donododi878@gmail.com',
      whatsappDisplay: '+6283139298804',
      whatsappNumber: '6283139298804',
      // [EDIT] Isi URL LinkedIn bila suatu saat tersedia (biarkan kosong agar tidak tampil tautan palsu)
      linkedinUrl: '',
      linkedinDisplay: '',
      location: {
        id: 'Aceh, Indonesia',
        en: 'Aceh, Indonesia',
      },
      // [EDIT] Opsional: masukkan URL Formspree / Web3Forms untuk pengiriman pesan otomatis di latar belakang
      formEndpoint: '',
    },
  },

  ui: {
    navCta: { id: 'Kenali Saya', en: 'About Me' },
    heroPrimaryCta: { id: 'Kenali Saya', en: 'About Me' },
    heroSecondaryCta: { id: 'Lihat Galeri', en: 'Explore Gallery' },
    editableBadge: { id: 'Slot Siap Diisi', en: 'Ready to Fill' },
    expandDetails: { id: 'Lihat Detail', en: 'View Details' },
    collapseDetails: { id: 'Sembunyikan', en: 'Hide Details' },
    openLightbox: { id: 'Lihat Pratinjau', en: 'Open Preview' },
    close: { id: 'Tutup', en: 'Close' },
    copyEmail: { id: 'Salin Email', en: 'Copy Email' },
    emailCopied: { id: 'Tersalin', en: 'Copied' },
    backToTop: { id: 'Kembali ke Atas', en: 'Back to Top' },
    footerNote: {
      id: 'Website Perkenalan Personal — D4 Teknik Mesin, Rekayasa Pengelasan & Fabrikasi.',
      en: 'Personal Introduction Website — D4 Mechanical Engineering, Welding & Fabrication.',
    },
    form: {
      nameLabel: { id: 'Nama Anda', en: 'Your Name' },
      namePlaceholder: {
        id: 'Contoh: Ahmad (Mahasiswa / Dosen / Teman)',
        en: 'e.g. Ahmad (Student / Lecturer / Friend)',
      },
      emailLabel: { id: 'Alamat Email', en: 'Email Address' },
      emailPlaceholder: { id: 'nama@email.com', en: 'name@email.com' },
      topicLabel: { id: 'Topik Pesan', en: 'Topic' },
      topicOptions: [
        { value: 'greeting', label: { id: 'Sapaan / Perkenalan', en: 'Say Hello / Introduction' } },
        { value: 'academic', label: { id: 'Diskusi Perkuliahan & Akademik', en: 'Academic & Study Discussion' } },
        { value: 'community', label: { id: 'Berbagi Pengalaman / Komunitas', en: 'Experience Sharing / Community' } },
        { value: 'other', label: { id: 'Lainnya', en: 'Other' } },
      ],
      messageLabel: { id: 'Pesan', en: 'Message' },
      messagePlaceholder: {
        id: 'Tuliskan sapaan atau topik yang ingin Anda diskusikan di sini...',
        en: 'Write your greeting or topic you would like to discuss here...',
      },
      submitButton: { id: 'Kirim Pesan', en: 'Send Message' },
      submittingButton: { id: 'Mengirim...', en: 'Sending...' },
      successTitle: { id: 'Pesan Berhasil Terkirim', en: 'Message Sent Successfully' },
      successDescription: {
        id: 'Terima kasih sudah menyapa! Pesan Anda telah terkirim.',
        en: 'Thank you for saying hello! Your message has been delivered.',
      },
      directDeliveryNote: {
        id: 'Aplikasi email Anda dibuka untuk mengirim pesan langsung ke donododi878@gmail.com. Anda juga bisa mengirim pesan ini langsung lewat WhatsApp.',
        en: 'Your email client has been opened to send your message directly to donododi878@gmail.com. You can also send this exact message via WhatsApp.',
      },
      errorRequired: {
        id: 'Mohon lengkapi nama, email, dan pesan Anda terlebih dahulu.',
        en: 'Please fill in your name, email, and message first.',
      },
      errorInvalidEmail: {
        id: 'Format alamat email belum valid.',
        en: 'Please enter a valid email address.',
      },
    },
  },
};
