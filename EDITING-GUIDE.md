# 📖 Panduan Mengedit Portfolio - Untuk Pemula

Selamat datang! File ini menjelaskan cara mengedit website portfolio kamu dengan **bahasa yang sangat sederhana**.  
Kamu tidak perlu memahami coding untuk melakukan perubahan di bawah ini.

---

## 🗂️ Daftar Isi

1. [Cara Menjalankan Website](#cara-menjalankan-website)
2. [Cara Membuka Folder Project](#cara-membuka-folder-project)
3. [File Utama untuk Mengganti Data](#file-utama-untuk-mengganti-data)
4. [Mengganti Data Diri](#mengganti-data-diri)
5. [Mengganti Skills](#mengganti-skills)
6. [Mengganti Project Portfolio](#mengganti-project-portfolio)
7. [Mengganti Experience](#mengganti-experience)
8. [Mengganti Achievements](#mengganti-achievements)
9. [Mengganti Kontak & Sosial Media](#mengganti-kontak--sosial-media)
10. [Mengganti Foto Profil](#mengganti-foto-profil)
11. [Mengganti Gambar Project](#mengganti-gambar-project)
12. [Cara Menyimpan Perubahan](#cara-menyimpan-perubahan)
13. [Cara Build Website](#cara-build-website)
14. [Cara Mengatasi Error](#cara-mengatasi-error)
15. [Bagian yang JANGAN Diedit](#bagian-yang-jangan-diedit)

---

## 1. Cara Menjalankan Website

### Langkah-langkah:

1. Buka **Terminal** atau **Command Prompt** di folder project  
   *(Di VS Code: klik menu Terminal → New Terminal)*

2. Ketik perintah ini dan tekan Enter:
   ```
   npm run dev
   ```

3. Tunggu beberapa detik sampai ada tulisan seperti:
   ```
   ▲ Next.js 16.x.x
   - Local:        http://localhost:3000
   ```

4. Buka browser (Chrome, Firefox, dll) dan ketik:
   ```
   http://localhost:3000
   ```

5. Website kamu sudah berjalan! 🎉

> **Catatan:** Setiap kali kamu menyimpan perubahan, website akan otomatis update sendiri tanpa perlu restart.

---

## 2. Cara Membuka Folder Project

1. Buka **VS Code** (Visual Studio Code)
2. Klik **File** → **Open Folder**
3. Cari dan pilih folder: `portfolio allea/portfolio`
4. Klik **Select Folder**

Sekarang kamu bisa melihat semua file di panel kiri.

---

## 3. File Utama untuk Mengganti Data

> ⭐ **SATU FILE INI ADALAH TEMPAT UTAMA KAMU MENGEDIT SEMUA DATA:**

```
src/data/portfolio.ts
```

File ini berisi **semua data** yang tampil di website:
- Nama, role, bio
- Foto profil
- Skills
- Project portfolio
- Experience
- Achievements
- Kontak & sosial media

Cara membukanya di VS Code: klik `src` → `data` → `portfolio.ts`

---

## 4. Mengganti Data Diri

Buka file `src/data/portfolio.ts`

### Mengganti Nama

**BEFORE:**
```js
name: "Lena",
```

**AFTER:**
```js
name: "Nama Kamu",
```

### Mengganti Role

**BEFORE:**
```js
role: "Game Development Student",
```

**AFTER:**
```js
role: "Role / Pekerjaan Kamu",
```

### Mengganti Deskripsi Singkat (di halaman Home)

**BEFORE:**
```js
tagline: "Pelajar SMK yang tertarik pada game development...",
```

**AFTER:**
```js
tagline: "Tulis deskripsi singkat tentang diri kamu di sini.",
```

### Mengganti Deskripsi About Me

**BEFORE:**
```js
about: "Saya adalah siswi SMK yang sedang mempelajari...",
```

**AFTER:**
```js
about: "Tulis cerita tentang diri kamu yang lebih lengkap di sini.",
```

### Mengganti Lokasi

**BEFORE:**
```js
location: "Purwokerto, Indonesia",
```

**AFTER:**
```js
location: "Kota Kamu, Indonesia",
```

### Mengganti Pendidikan

**BEFORE:**
```js
education: "SMK - Pengembangan Gim",
```

**AFTER:**
```js
education: "Nama Sekolah - Jurusan Kamu",
```

---

## 5. Mengganti Skills

Temukan bagian `skills` di file `src/data/portfolio.ts`.

### Mengganti Nama Skill

**BEFORE:**
```js
name: "Unity",
```

**AFTER:**
```js
name: "Figma",
```

### Mengganti Persentase Skill (Level)

**BEFORE:**
```js
level: 75,
```

**AFTER:**
```js
level: 80,
```

> **Angka 0-100.** Contoh: `75` berarti 75%.  
> Jangan tulis lebih dari 100.

### Mengganti Deskripsi Skill

**BEFORE:**
```js
description: "Game engine untuk membuat game 2D dan 3D.",
```

**AFTER:**
```js
description: "Tools desain untuk UI/UX.",
```

### Mengganti Icon Skill (Emoji)

**BEFORE:**
```js
icon: "🎮",
```

**AFTER:**
```js
icon: "🖌️",
```

### Menambahkan Skill Baru

Copy satu blok skill dan tempel di bawahnya:

```js
{
  name: "Figma",
  icon: "🖌️",
  level: 70,
  description: "Tools desain untuk UI/UX.",
  color: "text-pink-500",
},
```

> **Pilihan warna (`color`):**
> - `text-purple-500`
> - `text-blue-500`
> - `text-pink-500`
> - `text-green-500`
> - `text-yellow-500`
> - `text-orange-500`
> - `text-teal-500`

### Menghapus Skill

Hapus seluruh blok `{ }` dari satu skill, termasuk koma di akhirnya.

---

## 6. Mengganti Project Portfolio

Temukan bagian `projects` di file `src/data/portfolio.ts`.

### Mengganti Nama Project

**BEFORE:**
```js
title: "Packet Rush",
```

**AFTER:**
```js
title: "Nama Project Kamu",
```

### Mengganti Deskripsi Project

**BEFORE:**
```js
description: "Game 2D bertema jaringan komputer...",
```

**AFTER:**
```js
description: "Deskripsi project kamu di sini.",
```

### Mengganti Gambar Project

**Langkah 1:** Simpan gambar kamu di folder `public/images/`  
**Langkah 2:** Ganti nama file di portfolio.ts:

**BEFORE:**
```js
image: "/images/project-packet-rush.jpg",
```

**AFTER:**
```js
image: "/images/nama-gambar-kamu.jpg",
```

> **Penting:** Nama file harus **sama persis** dengan nama file gambar yang kamu simpan, termasuk huruf besar/kecilnya.

### Menambahkan Link Project

Jika sudah punya link project:

**BEFORE:**
```js
link: "#",
hasLink: false,
```

**AFTER:**
```js
link: "https://link-project-kamu.com",
hasLink: true,
```

Jika belum punya link, biarkan seperti semula.

### Menambahkan Project Baru

Copy satu blok project dan tempel di bawahnya:

```js
{
  title: "Nama Project Baru",
  category: "Kategori Project",
  description: "Deskripsi singkat project kamu.",
  tools: ["Tool 1", "Tool 2"],
  image: "/images/nama-gambar-project.jpg",
  link: "#",
  hasLink: false,
},
```

### Menghapus Project

Hapus seluruh blok `{ }` dari satu project, termasuk koma di akhirnya.

---

## 7. Mengganti Experience

Temukan bagian `experiences` di file `src/data/portfolio.ts`.

### Mengganti Pengalaman

**BEFORE:**
```js
title: "Paskibra",
organization: "Kegiatan Sekolah",
period: "2023 - 2026",
description: "Berpartisipasi dalam kegiatan Paskibra...",
emoji: "🏳️",
```

**AFTER:**
```js
title: "Nama Kegiatan Kamu",
organization: "Nama Organisasi / Sekolah",
period: "2024 - 2025",
description: "Deskripsi kegiatan kamu.",
emoji: "🎓",
```

### Menambahkan Pengalaman Baru

```js
{
  title: "Nama Kegiatan Baru",
  organization: "Nama Organisasi",
  period: "2025",
  description: "Deskripsi kegiatan kamu.",
  emoji: "🎨",
},
```

### Menghapus Pengalaman

Hapus seluruh blok `{ }`, termasuk koma di akhirnya.

---

## 8. Mengganti Achievements

Temukan bagian `achievements` di file `src/data/portfolio.ts`.

### Mengganti Achievement

**BEFORE:**
```js
title: "Juara 1 Senam Kreasi",
description: "Meraih juara pertama dalam kegiatan senam kreasi bersama tim.",
emoji: "🏆",
year: "2024",
```

**AFTER:**
```js
title: "Nama Pencapaian Kamu",
description: "Deskripsi singkat pencapaian kamu.",
emoji: "🥇",
year: "2025",
```

### Menambahkan Achievement Baru

```js
{
  title: "Nama Pencapaian Baru",
  description: "Deskripsi pencapaian kamu.",
  emoji: "🌟",
  year: "2026",
},
```

### Menghapus Achievement

Hapus seluruh blok `{ }`, termasuk koma di akhirnya.

---

## 9. Mengganti Kontak & Sosial Media

⚠️ **Ini sangat penting! Ganti dengan akun asli kamu.**

Temukan bagian ini di file `src/data/portfolio.ts`:

### Mengganti Email

**BEFORE:**
```js
email: "lena@example.com",
```

**AFTER:**
```js
email: "emailkamu@gmail.com",
```

### Mengganti Instagram

**BEFORE:**
```js
instagram: "https://instagram.com/",
```

**AFTER:**
```js
instagram: "https://instagram.com/usernamekamu",
```

### Mengganti GitHub

**BEFORE:**
```js
github: "https://github.com/",
```

**AFTER:**
```js
github: "https://github.com/usernamekamu",
```

### Mengganti LinkedIn

**BEFORE:**
```js
linkedin: "https://linkedin.com/",
```

**AFTER:**
```js
linkedin: "https://linkedin.com/in/usernamekamu",
```

---

## 10. Mengganti Foto Profil

### Langkah-langkah:

1. Siapkan foto kamu (format JPG atau PNG)

2. Beri nama file yang mudah diingat, contoh: `foto-saya.jpg`

3. Simpan foto di folder: `public/images/`
   - Buka folder `public` di VS Code
   - Klik kanan → `New File` atau salin foto ke sana

4. Buka file `src/data/portfolio.ts`

5. Ganti nama file foto:

**BEFORE:**
```js
profileImage: "/images/profile.jpg",
aboutImage: "/images/profile.jpg",
```

**AFTER:**
```js
profileImage: "/images/foto-saya.jpg",
aboutImage: "/images/foto-saya.jpg",
```

6. Simpan file (Ctrl + S)

7. Buka browser dan refresh halaman

> **Catatan:** Kamu bisa menggunakan foto yang berbeda untuk `profileImage` (halaman Home) dan `aboutImage` (halaman About Me), atau bisa sama saja.

---

## 11. Mengganti Gambar Project

1. Siapkan gambar project kamu (format JPG atau PNG)

2. Beri nama yang jelas, contoh: `project-game-saya.jpg`

3. Simpan di folder: `public/images/`

4. Buka file `src/data/portfolio.ts`

5. Ganti nama gambar di bagian project yang sesuai:

**BEFORE:**
```js
image: "/images/project-packet-rush.jpg",
```

**AFTER:**
```js
image: "/images/project-game-saya.jpg",
```

---

## 12. Cara Menyimpan Perubahan

Setelah mengedit file:

1. Tekan **Ctrl + S** (Windows) atau **Cmd + S** (Mac)
2. Website di browser akan otomatis update dalam beberapa detik
3. Refresh browser jika belum update (Ctrl + R atau F5)

---

## 13. Cara Build Website

Build adalah proses menyiapkan website untuk dipasang di internet (deploy).

1. Buka Terminal di VS Code
2. Ketik dan tekan Enter:
   ```
   npm run build
   ```
3. Tunggu proses selesai (biasanya 1-3 menit)
4. Jika berhasil, akan muncul tulisan `✓ Compiled successfully`

Jika ada error, lihat bagian [Cara Mengatasi Error](#cara-mengatasi-error).

---

## 14. Cara Mengatasi Error

### Error: Salah tanda kutip

**SALAH:**
```js
name: "Nama Kamu,   ← koma di dalam kutip, kutip akhir hilang
```

**BENAR:**
```js
name: "Nama Kamu",  ← kutip dibuka dan ditutup, koma di luar
```

---

### Error: Salah koma

**SALAH:**
```js
{
  name: "Unity"     ← koma hilang
  level: 75,
}
```

**BENAR:**
```js
{
  name: "Unity",    ← setiap baris diakhiri koma
  level: 75,
}
```

---

### Error: Gambar tidak muncul

Periksa:
1. Apakah file gambar sudah ada di folder `public/images/`?
2. Apakah nama file **sama persis** (termasuk huruf besar/kecil) dengan yang ditulis di `portfolio.ts`?
3. Apakah format file sudah benar (`.jpg`, `.png`, `.webp`)?

---

### Error: Website tidak mau jalan

Coba urutan ini:
1. Hentikan server dengan menekan **Ctrl + C** di terminal
2. Ketik `npm run dev` lagi
3. Tunggu sampai muncul `Ready`

---

### Cara Melihat Error

Jika ada error, biasanya muncul:
- Di **Terminal** (layar hitam di VS Code) - teks berwarna merah
- Di **browser** - halaman error dengan pesan merah

Baca pesannya dengan teliti. Biasanya ada nama file dan nomor baris yang bermasalah.

---

## 15. Bagian yang JANGAN Diedit

Sebagai pemula, **hindari mengedit** file-file berikut:

| File | Kenapa |
|------|--------|
| `next.config.ts` | Konfigurasi Next.js |
| `tailwind.config.ts` | Konfigurasi Tailwind CSS |
| `tsconfig.json` | Konfigurasi TypeScript |
| `package.json` | Daftar dependencies |
| `src/app/globals.css` | Warna dan tema utama |
| `src/components/ui/CustomCursor.tsx` | Custom cursor |
| `src/components/ui/ThemeToggle.tsx` | Dark/Light mode |
| `src/components/theme-provider.tsx` | Provider tema |

Juga **jangan menghapus** bagian kode yang tidak kamu kenali di file komponen.

---

## ✅ Checklist Sebelum Deploy

Sebelum website dipasang di internet, pastikan:

- [ ] Nama sudah diganti dari "Lena" ke nama asli kamu
- [ ] Email sudah diganti ke email asli
- [ ] Instagram sudah diganti ke akun asli
- [ ] GitHub sudah diganti ke akun asli
- [ ] Foto profil sudah diganti
- [ ] Gambar project sudah diganti
- [ ] Data skills sudah disesuaikan
- [ ] Data experience sudah disesuaikan
- [ ] Data achievements sudah disesuaikan
- [ ] `npm run build` berhasil tanpa error

---

## 📁 Struktur Folder Penting

```
portfolio/
├── public/
│   └── images/          ← Tempat simpan semua gambar
│       ├── profile.jpg       ← Foto profil
│       ├── project-packet-rush.jpg
│       ├── project-tulip-treats.jpg
│       ├── project-portfolio.jpg
│       └── project-3d-asset.jpg
│
└── src/
    ├── data/
    │   └── portfolio.ts  ← ⭐ FILE UTAMA UNTUK EDIT DATA
    │
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.tsx
    │   │   └── Footer.tsx
    │   └── sections/
    │       ├── Hero.tsx          (Home)
    │       ├── AboutMe.tsx       (About)
    │       ├── Skills.tsx        (Skills)
    │       ├── Portfolio.tsx     (Portfolio)
    │       ├── Experience.tsx    (Experience)
    │       ├── Achievements.tsx  (Achievements)
    │       └── Contact.tsx       (Contact)
    │
    └── app/
        ├── page.tsx      ← Halaman utama (urutan section)
        ├── layout.tsx    ← Judul tab browser
        └── globals.css   ← Warna & tema
```

---

*Panduan ini dibuat khusus untuk memudahkan kamu yang baru belajar coding. Semangat! 🌟*
