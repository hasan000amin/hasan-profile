// Data profil Hasan Amin — disalin dari hasanamin.my.id (Des 2026).
// Jangan ubah fakta/nama/tahun di sini; tampilan yang memakai data ini
// tinggal membaca dari file ini.

export const profile = {
  name: 'Hasan Amin',
  suffix: 'S.T., M.Sc.',
  roles: ['Fullstack Developer', 'Dosen', 'Network Specialist'],
  tagline: 'Fullstack Developer, Senior Software Developer, Dosen, Network Specialist',
  email: 'hasan0amin@gmail.com',
  location: 'Bandung, Jawa Barat',
  shortBio:
    'Fullstack Developer 10+ tahun di web development, IoT, dan keamanan sistem. Software Developer di STT Duta Bangsa 2014–2024, Remote Developer di PT. Sinergi Sarana Teknologi sejak 2019, Dosen Tetap di Universitas Pamulang sejak 2024.',
  fullBio:
    'Lulusan S1 Teknik Informatika STT Duta Bangsa (2019) dan S2 Teknik Informatika President University (2023). Mengembangkan berbagai SIM (Perpustakaan, Praktikum, Stock, Repository, Fuel Management, Wisuda), portal akademik, solusi IoT, serta berpengalaman di keamanan sistem dan penetration testing. Tersertifikasi Asesor BNSP Network Administrator (2025), CCNA, dan IELTS.',
  stats: [
    { value: '10+', label: 'Tahun Pengalaman' },
    { value: '6+', label: 'Aplikasi Dibangun' },
    { value: '3', label: 'Peran Aktif' },
    { value: '2', label: 'Sertifikasi' }
  ],
  socials: [
    { label: 'Blog', href: 'https://blog.hasanamin.my.id/', handle: 'blog.hasanamin.my.id', icon: 'globe' },
    { label: 'GitHub', href: 'https://github.com/hasan000amin', handle: 'hasan000amin', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hasan0amin/', handle: 'hasan0amin', icon: 'linkedin' },
    { label: 'Instagram', href: 'https://www.instagram.com/hasan8amin/', handle: 'hasan8amin', icon: 'instagram' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@hasan000amin', handle: '@hasan000amin', icon: 'tiktok' },
    { label: 'Google Scholar', href: 'https://scholar.google.co.id/citations?user=3y2ASAEAAAAJ&hl=id', handle: 'Hasan Amin', icon: 'scholar' }
  ]
}

export const education = [
  {
    degree: 'S2 Teknik Informatika',
    school: 'President University',
    period: '2019–2023',
    note: 'Magister Teknik Informatika'
  },
  {
    degree: 'S1 Teknik Informatika',
    school: 'STT Duta Bangsa',
    period: '2014–2019',
    note: 'Sarjana Teknik Informatika'
  }
]

// "Quest log" — pengalaman kerja
export const experience = [
  {
    role: 'Dosen Tetap',
    org: 'Universitas Pamulang',
    period: '2024–sekarang',
    status: 'active',
    desc: 'Dosen S1 Sistem Komputer — mengampu Jaringan Komputer, Praktikum Jaringan, Cloud Computing, dan Keamanan Komputer.'
  },
  {
    role: 'Remote Developer',
    org: 'PT. Sinergi Sarana Teknologi',
    period: 'Mar 2019–sekarang',
    status: 'active',
    desc: 'Pengembangan aplikasi web dan sistem informasi secara remote.'
  },
  {
    role: 'Software Developer',
    org: 'STT Duta Bangsa',
    period: '2014–2024',
    status: 'done',
    desc: 'Membangun berbagai SIM dan portal akademik: Perpustakaan, Praktikum, Stock, Repository, Fuel Management, dan Wisuda.'
  }
]

export const certifications = [
  {
    title: 'Asesor Kompetensi Network Administrator',
    issuer: 'BNSP',
    year: '2025',
    level: 'Legendary'
  },
  {
    title: 'CCNA Routing & Switching',
    issuer: 'Cisco Academy',
    year: '2019',
    level: 'Epic'
  },
  {
    title: 'IELTS English Course',
    issuer: 'President University',
    year: '—',
    level: 'Rare'
  }
]

export const organizations = [
  { title: 'Ketua Pelaksana Webinar Internasional', org: 'Universitas Pamulang', year: '2025' }
]

export const awards = [
  { title: 'Piagam Juara Harapan 1', org: 'DPMD Kab. Bekasi', year: '2018' }
]

// Level XP adalah interpretasi tampilan (stack favorit = Laravel, React.js,
// Node.js, Express.js, MySQL), bukan data dari sumber.
export const skills = {
  frontend: [
    { name: 'HTML5', level: 95 },
    { name: 'CSS3', level: 92 },
    { name: 'JavaScript', level: 90 },
    { name: 'React.js', level: 88 },
    { name: 'Nuxt.js', level: 85 },
    { name: 'Next.js', level: 82 },
    { name: 'Tailwind CSS', level: 90 },
    { name: 'Bootstrap', level: 85 }
  ],
  backend: [
    { name: 'Laravel', level: 92 },
    { name: 'Node.js', level: 88 },
    { name: 'Express.js', level: 86 },
    { name: 'PHP', level: 90 },
    { name: 'jQuery', level: 80 }
  ],
  databaseTools: [
    { name: 'MySQL', level: 90 },
    { name: 'MongoDB', level: 78 },
    { name: 'PostgreSQL', level: 80 },
    { name: 'Supabase', level: 75 },
    { name: 'InfluxDB', level: 72 },
    { name: 'Git', level: 88 },
    { name: 'VS Code', level: 92 },
    { name: 'Webpack', level: 78 }
  ]
}

export const coreSkills = [
  'Jaringan Komputer',
  'Cloud Computing',
  'Keamanan Sistem',
  'IoT',
  'SIM',
  'Ubuntu Server',
  'Network Admin',
  'Fullstack Dev'
]

export const apps = [
  { name: 'SIM Perpustakaan', year: '2016', tag: 'Sistem Informasi' },
  { name: 'SIM Praktikum', year: '2017', tag: 'Sistem Informasi' },
  { name: 'SIM Stock', year: '2019', tag: 'Sistem Informasi' },
  { name: 'SIM Repository', year: '2020', tag: 'Sistem Informasi' },
  { name: 'Fuel Management', year: '2020', tag: 'Sistem Informasi' },
  { name: 'SIM Wisuda', year: '2023', tag: 'Sistem Informasi' }
]

export const publications = [
  {
    title: 'Clustering Analysis of Admission of New Students Using K-Means and K-Medoids Algorithms',
    journal: 'Tech-E, Vol. 7(1)',
    year: '2023',
    authors: 'H Amin',
    citations: 7
  },
  {
    title: 'Analisis Penerimaan E-Learning sebagai Media Perkuliahan melalui Pendekatan TAM',
    journal: 'JURNAL LENTERA, Vol. 24(2)',
    year: '2025',
    authors: 'L Ana, H Amin',
    citations: 2
  },
  {
    title: 'Otomatisasi Deployment dan Manajemen Multi-Kontainer Docker untuk Skalabilitas dan Efisiensi Lingkungan Komputansi Terisolasi',
    journal: 'J-SISTEK, Vol. 5(1)',
    year: '2025',
    authors: 'Amin H, Ana L, Suhendi A',
    citations: 1
  },
  {
    title: 'Analisis Pemahaman Konsep Gerak Parabola melalui Media Pembelajaran Berbasis Sensor dengan Pendekatan Inkuiri',
    journal: 'IKRA-ITH Teknologi, Vol. 10(1)',
    year: '2026',
    authors: 'MAA Fathurohman, H Amin',
    citations: 0,
    badge: 'Terbaru'
  }
]

export const scholar = { citations: 10, hIndex: 2 }

export const research = [
  {
    title: 'Analisis Sentimen Ulasan Pengguna J&T Menggunakan Metode Support Vector Machine dan Decision Tree',
    type: 'Penelitian Mandiri',
    year: '2024'
  }
]

export const pkm = [
  {
    title: 'Implementasi Sistem Digital dalam Pengelolaan Kegiatan PHBI Maulid Nabi Muhammad SAW 1447H di Masjid Al-Husna Griya Sutera Balaraja',
    type: 'PKM',
    year: '2025'
  },
  {
    title: 'Penerapan Teknologi IoT Melalui Simulasi Wokwi untuk Pengembangan Alat Pengingat Hidrasi Lansia di SMKN 3 Kota Serang',
    type: 'PKM',
    year: '2025'
  },
  {
    title: 'Pengenalan Alat Pendeteksi Kebocoran Gas LPG Berbasis Beaglebone',
    type: 'PKM',
    year: '2024'
  }
]

export const teaching = [
  { course: 'Jaringan Komputer', sks: 3 },
  { course: 'Praktikum Jaringan', sks: 3 },
  { course: 'Cloud Computing', sks: 3 },
  { course: 'Keamanan Komputer', sks: 3 }
]

export const teachingMeta = {
  semester: 'Semester Genap 2024/2025',
  program: 'S1 Sistem Komputer, Universitas Pamulang'
}

export const trainings = [
  { title: 'Workshop Ubuntu Server', org: 'Intra Training', year: '2017' },
  { title: 'Wifi Corner 2.0', org: 'Univ. Bhayangkara', year: '2018' },
  { title: 'CCNA Routing & Switching', org: 'Cisco Academy', year: '2019' }
]
