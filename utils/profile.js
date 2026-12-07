// Data profil Hasan Amin — disalin dari hasanamin.my.id (Des 2026).
// Hanya fakta yang TIDAK bergantung bahasa di sini (nama, tahun, institusi,
// judul, URL, angka, level). Semua string tampilan yang bergantung bahasa
// (bio, label, deskripsi, peran) ada di locales/en.json & locales/id.json
// dan diakses lewat $t / tm('...') dengan `key` di bawah ini.
// Jangan ubah fakta/nama/tahun di sini.

export const profile = {
  name: 'Hasan Amin',
  suffix: 'S.T., M.Sc.',
  email: 'hasan0amin@gmail.com',
  socials: [
    { label: 'Blog', href: 'https://blog.hasanamin.my.id/', handle: 'blog.hasanamin.my.id', icon: 'globe' },
    { label: 'GitHub', href: 'https://github.com/hasan000amin', handle: 'hasan000amin', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hasan0amin/', handle: 'hasan0amin', icon: 'linkedin' },
    { label: 'Instagram', href: 'https://www.instagram.com/hasan8amin/', handle: 'hasan8amin', icon: 'instagram' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@hasan000amin', handle: '@hasan000amin', icon: 'tiktok' },
    { label: 'Google Scholar', href: 'https://scholar.google.co.id/citations?user=3y2ASAEAAAAJ&hl=id', handle: 'Hasan Amin', icon: 'scholar' }
  ]
}

export const stats = [
  { value: '10+', key: 'years' },
  { value: '6+', key: 'apps' },
  { value: '3', key: 'roles' },
  { value: '2', key: 'certs' }
]

export const education = [
  {
    key: 's2',
    degree: 'S2 Teknik Informatika',
    school: 'President University',
    period: '2019–2023'
  },
  {
    key: 's1',
    degree: 'S1 Teknik Informatika',
    school: 'STT Duta Bangsa',
    period: '2014–2019'
  }
]

// "Quest log" — pengalaman kerja
export const experience = [
  {
    key: 'lecturer',
    org: 'Universitas Pamulang',
    period: '2024–sekarang',
    status: 'active'
  },
  {
    key: 'remote',
    org: 'PT. Sinergi Sarana Teknologi',
    period: 'Mar 2019–sekarang',
    status: 'active'
  },
  {
    key: 'stt',
    org: 'STT Duta Bangsa',
    period: '2014–2024',
    status: 'done'
  }
]

export const certifications = [
  {
    key: 'bnsp',
    issuer: 'BNSP',
    year: '2025',
    level: 'Legendary'
  },
  {
    key: 'ccna',
    issuer: 'Cisco Academy',
    year: '2019',
    level: 'Epic'
  },
  {
    key: 'ielts',
    issuer: 'President University',
    year: '—',
    level: 'Rare'
  }
]

export const organizations = [
  { key: 'webinar', org: 'Universitas Pamulang', year: '2025' }
]

export const awards = [
  { key: 'dpmd', org: 'DPMD Kab. Bekasi', year: '2018' }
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

export const apps = [
  { key: 'library', name: 'SIM Perpustakaan', year: '2016' },
  { key: 'practicum', name: 'SIM Praktikum', year: '2017' },
  { key: 'stock', name: 'SIM Stock', year: '2019' },
  { key: 'repository', name: 'SIM Repository', year: '2020' },
  { key: 'fuel', name: 'Fuel Management', year: '2020' },
  { key: 'graduation', name: 'SIM Wisuda', year: '2023' }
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
    isLatest: true
  }
]

export const scholar = { citations: 10, hIndex: 2 }

export const research = [
  {
    title: 'Analisis Sentimen Ulasan Pengguna J&T Menggunakan Metode Support Vector Machine dan Decision Tree',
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
  { key: 'networks', sks: 3 },
  { key: 'practicum', sks: 3 },
  { key: 'cloud', sks: 3 },
  { key: 'security', sks: 3 }
]

export const trainings = [
  { title: 'Workshop Ubuntu Server', org: 'Intra Training', year: '2017' },
  { title: 'Wifi Corner 2.0', org: 'Univ. Bhayangkara', year: '2018' },
  { title: 'CCNA Routing & Switching', org: 'Cisco Academy', year: '2019' }
]
