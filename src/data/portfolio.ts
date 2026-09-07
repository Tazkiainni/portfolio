// ================================================================
// FILE INI ADALAH TEMPAT UTAMA UNTUK MENGGANTI SEMUA DATA PORTFOLIO
// ================================================================
//
// CARA MENGEDIT FILE INI:
// - Ganti teks di dalam tanda kutip (" " atau ' ')
// - Jangan hapus tanda kutip, koma, titik dua, atau kurung kurawal
// - Setelah selesai, simpan file dengan Ctrl + S
//
// CONTOH:
//   BEFORE: name: "Lena",
//   AFTER:  name: "Nama Kamu",
//
// ================================================================

// ================================
// DATA DIRI - Ganti dengan info kamu
// ================================
export const personalInfo = {
  // Ganti dengan nama lengkap kamu
  name: "Allea Tazkiatul Ainni",

  // Ganti dengan nama pendek untuk logo navbar
  shortName: "Allea",

  // Ganti dengan role / pekerjaan kamu
  role: "Game Development Student",

  // Deskripsi singkat di halaman Home
  tagline: "Pelajar SMK yang tertarik pada game development, desain digital, dan teknologi kreatif. Saya senang mempelajari hal baru dan mengubah ide sederhana menjadi karya digital.",

  // ================================
  // ABOUT ME - Deskripsi lengkap tentang diri kamu
  // ================================
  about: "Saya adalah siswi SMK yang sedang mempelajari dunia pengembangan gim. Saya tertarik pada proses pembuatan game mulai dari konsep, desain aset, hingga implementasi di dalam game engine. Selain belajar teknologi, saya juga senang mengembangkan kreativitas melalui berbagai project sekolah dan kegiatan lainnya.",

  // Kota atau lokasi kamu
  location: "Purwokerto, Indonesia",

  // Nama sekolah / pendidikan kamu
  education: "SMK Telkom Purwokerto",

  // ================================================================
  // FOTO PROFIL
  // ================================================================
  // Ganti "profile.jpg" dengan nama file foto kamu
  // Foto harus disimpan di folder: public/images/
  // Contoh: jika foto kamu bernama "foto-saya.jpg",
  //         ganti menjadi: profileImage: "/images/foto-saya.jpg",
  profileImage: "/images/profile.jpg",

  // Gambar untuk section About Me (opsional, bisa sama dengan profileImage)
  aboutImage: "/images/profile.jpg",

  // ================================================================
  // MINAT / INTEREST
  // ================================================================
  // Tambah atau hapus item sesuai minat kamu
  interests: [
    { emoji: "🎮", label: "Game Development" },
    { emoji: "🎨", label: "UI/UX Design" },
    { emoji: "✏️", label: "Digital Art" },
    { emoji: "💻", label: "Technology" },
    { emoji: "🌟", label: "Creative Projects" },
  ],

  // ================================================================
  // KONTAK & MEDIA SOSIAL
  // ================================================================
  // ⚠️ GANTI SEMUA INFORMASI DI BAWAH INI DENGAN AKUN ASLI KAMU ⚠️

  // Ganti dengan email kamu yang asli
  email: "alleainni09@gmail.com",          // ← GANTI INI

  // Ganti dengan username Instagram kamu (tanpa @)
  instagram: "https://www.instagram.com/lleaainni?stkn=MW5kMnhoOWFkamRtdw==",  // ← GANTI INI dengan link IG kamu

  // Ganti dengan link GitHub kamu
  github: "@lleaaini.com/",       // ← GANTI INI dengan link GitHub kamu

  // Ganti dengan link LinkedIn kamu (hapus jika tidak punya)
  linkedin: "@lleaaini.com/",   // ← GANTI INI dengan link LinkedIn kamu
};

// ================================================================
// DATA SKILLS - Keahlian / kemampuan
// ================================================================
// Untuk setiap skill, kamu bisa mengubah:
//   - name: nama skill
//   - level: tingkat kemampuan (0-100). Contoh: 75 = 75%
//   - description: deskripsi singkat skill tersebut
//   - color: warna icon (pilih: text-purple-500, text-blue-500, text-pink-500, text-green-500, text-yellow-500, text-orange-500, text-teal-500)
//
// Untuk MENAMBAH skill baru, copy satu blok { } dan tempel di bawahnya
// Untuk MENGHAPUS skill, hapus seluruh blok { } beserta koma di akhirnya
//
export const skills = [
  {
    name: "Unity",
    icon: "🎮",
    level: 75,
    description: "Game engine untuk membuat game 2D dan 3D.",
    color: "text-blue-500",
  },
  {
    name: "Blender",
    icon: "🧊",
    level: 65,
    description: "Software 3D modeling dan animasi open-source.",
    color: "text-orange-500",
  },
  {
    name: "C#",
    icon: "⌨️",
    level: 60,
    description: "Bahasa pemrograman utama untuk Unity.",
    color: "text-purple-500",
  },
  {
    name: "HTML",
    icon: "🌐",
    level: 75,
    description: "Bahasa markup untuk struktur halaman web.",
    color: "text-orange-400",
  },
  {
    name: "CSS",
    icon: "🎨",
    level: 70,
    description: "Styling untuk tampilan halaman web.",
    color: "text-blue-400",
  },
  {
    name: "JavaScript",
    icon: "✨",
    level: 55,
    description: "Bahasa pemrograman untuk web interaktif.",
    color: "text-yellow-500",
  },
  {
    name: "UI/UX Design",
    icon: "🖌️",
    level: 65,
    description: "Merancang tampilan dan pengalaman pengguna.",
    color: "text-pink-500",
  },
  {
    name: "Game Design",
    icon: "🕹️",
    level: 70,
    description: "Merancang mekanik, level, dan konsep game.",
    color: "text-green-500",
  },
  {
    name: "Git & GitHub",
    icon: "🔀",
    level: 55,
    description: "Version control dan kolaborasi kode.",
    color: "text-gray-500",
  },
];

// ================================================================
// DATA PORTFOLIO - Project yang pernah kamu buat
// ================================================================
// Untuk setiap project, kamu bisa mengubah:
//   - title: nama project
//   - category: kategori project
//   - description: deskripsi singkat project
//   - tools: tools yang digunakan (pisahkan dengan koma)
//   - image: nama file gambar di folder public/images/
//   - link: link ke project (isi "#" jika belum ada link)
//   - hasLink: true jika ada link, false jika tidak ada link
//
// Untuk MENAMBAH project baru, copy satu blok { } dan tempel di bawahnya
// Untuk MENGHAPUS project, hapus seluruh blok { } beserta koma di akhirnya
//
export const projects = [
  {
    title: "Packet Rush",
    category: "Game Development",
    description: "Game 2D bertema jaringan komputer dengan konsep petualangan dan pengiriman data.",
    tools: ["Unity", "C#"],
    // Gambar harus ada di folder public/images/
    // Ganti "project-packet-rush.jpg" dengan nama file gambar kamu
    image: "/images/project-packet-rush.jpg",
    link: "#",          // ← Ganti "#" dengan link project kamu jika ada
    hasLink: false,     // ← Ganti false menjadi true jika sudah ada link
  },
  {
    title: "Tulip & Treats",
    category: "Branding & Design",
    description: "Konsep brand dessert mochi dengan identitas visual yang lembut, feminin, dan modern.",
    tools: ["Canva", "Graphic Design"],
    image: "/images/project-tulip-treats.jpg",
    link: "#",
    hasLink: false,
  },
  {
    title: "Personal Portfolio",
    category: "Web Development",
    description: "Website portfolio personal yang menampilkan profil, skills, project, experience, dan achievements.",
    tools: ["HTML", "CSS", "JavaScript"],
    image: "/images/project-portfolio.jpg",
    link: "#",
    hasLink: false,
  },
  {
    title: "3D Asset Project",
    category: "3D Design",
    description: "Project pembuatan aset 3D sederhana untuk kebutuhan pengembangan game.",
    tools: ["Blender"],
    image: "/images/project-3d-asset.jpg",
    link: "#",
    hasLink: false,
  },
];

// ================================================================
// DATA EXPERIENCE - Pengalaman
// ================================================================
// Untuk setiap pengalaman, kamu bisa mengubah:
//   - title: nama kegiatan / pengalaman
//   - organization: nama organisasi / tempat
//   - period: periode (contoh: "2023 - 2026" atau "2025")
//   - description: deskripsi kegiatan
//   - emoji: emoji untuk visual (opsional)
//
// Untuk MENAMBAH pengalaman baru, copy satu blok { } dan tempel
// Untuk MENGHAPUS pengalaman, hapus seluruh blok { }
//
export const experiences = [
  {
    title: "Paskibra",
    organization: "Kegiatan Sekolah",
    period: "2023 - 2026",
    description: "Berpartisipasi dalam kegiatan Paskibra selama masa sekolah dan belajar mengenai kedisiplinan, tanggung jawab, kerja sama, dan konsistensi.",
    emoji: "🏳️",
  },
  {
    title: "Project Pengembangan Gim",
    organization: "SMK - Jurusan Pengembangan Gim",
    period: "2025 - 2026",
    description: "Mengerjakan berbagai project game development sebagai bagian dari pembelajaran di jurusan Pengembangan Gim.",
    emoji: "🎮",
  },
  {
    title: "Event & Creative Project",
    organization: "Kegiatan Sekolah",
    period: "2025 - 2026",
    description: "Berpartisipasi dalam berbagai kegiatan sekolah yang melibatkan kreativitas, kerja sama tim, desain, dan produksi media.",
    emoji: "🎨",
  },
];

// ================================================================
// DATA ACHIEVEMENTS - Pencapaian / Prestasi
// ================================================================
// Untuk setiap achievement, kamu bisa mengubah:
//   - title: nama penghargaan / pencapaian
//   - description: deskripsi singkat
//   - emoji: emoji untuk visual
//   - year: tahun pencapaian (opsional)
//
// Untuk MENAMBAH achievement baru, copy satu blok { } dan tempel
// Untuk MENGHAPUS achievement, hapus seluruh blok { }
//
export const achievements = [
  {
    title: "Juara 1 Senam Kreasi",
    description: "Meraih juara pertama dalam kegiatan senam kreasi bersama tim.",
    emoji: "🏆",
    year: "2024",
  },
  {
    title: "Project Game Development",
    description: "Mengembangkan project game sebagai bagian dari pembelajaran dan eksplorasi game development.",
    emoji: "🎮",
    year: "2025",
  },
  {
    title: "Partisipasi Kegiatan Sekolah",
    description: "Aktif berpartisipasi dalam berbagai kegiatan sekolah dan project kolaboratif.",
    emoji: "⭐",
    year: "2023 - 2026",
  },
];
