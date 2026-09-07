# Allea's Portfolio Website

Website portofolio personal yang elegan, minimalis, dan modern. Dibangun menggunakan **Next.js 15 (App Router)**, **Tailwind CSS v4**, dan **Framer Motion**.

## Struktur Folder

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css        # Konfigurasi Tailwind & Variabel Warna
│   │   ├── layout.tsx         # Layout utama & Font
│   │   └── page.tsx           # Halaman utama yang memuat semua section
│   ├── components/
│   │   ├── layout/            # Komponen layout (Navbar, Footer)
│   │   ├── sections/          # Bagian halaman (Hero, AboutMe, Skills, dll.)
│   │   └── ui/                # Komponen interaktif (CustomCursor, ThemeToggle)
├── public/                    # Simpan foto dan CV di sini (misal: cv.pdf, foto-profil.png)
├── package.json
└── tailwind.config.ts         # (Konfigurasi tambahan jika diperlukan)
```

## Cara Menjalankan Project

1. **Install dependensi:**
   Buka terminal di folder project dan jalankan:
   ```bash
   npm install
   ```

2. **Jalankan local server:**
   ```bash
   npm run dev
   ```
   Buka browser dan akses [http://localhost:3000](http://localhost:3000).

3. **Build untuk Production:**
   ```bash
   npm run build
   npm run start
   ```

1q q## Panduan Kustomisasi

### 1. Cara Mengganti Nama
Untuk mengganti nama di berbagai tempat, cari file berikut dan ubah teksnya:
- **`src/app/layout.tsx`**: Ubah judul meta tag (`title: "Allea Tazkiatul Ainni | Portfolio"`).
- **`src/components/layout/Navbar.tsx`**: Ubah tulisan logo Allea di bagian atas.
- **`src/components/sections/Hero.tsx`**: Ubah tulisan "Allea Tazkiatul Ainni".
- **`src/components/sections/AboutMe.tsx`**: Ubah detail nama dan biodata.
- **`src/components/layout/Footer.tsx`**: Ubah logo dan tulisan copyright.

### 2. Cara Mengganti Foto
Secara default, project ini menggunakan kotak *placeholder*. Untuk menggunakan foto aslimu:
1. Masukkan foto aslimu ke dalam folder `public/` (contoh: `public/profile.jpg`).
2. Buka `src/components/sections/Hero.tsx`.
3. Ganti elemen placeholder dengan tag `<img>` atau komponen `<Image>` dari Next.js:
   ```tsx
   <img src="/profile.jpg" alt="Foto Profil" className="w-full h-full object-cover" />
   ```
4. Lakukan hal yang sama untuk gambar About Me di `src/components/sections/AboutMe.tsx` dan gambar-gambar karya di `src/components/sections/FeaturedProjects.tsx`.

### 3. Cara Mengganti Warna
Warna tema diatur menggunakan CSS Variables di dalam file **`src/app/globals.css`**. 

Buka file tersebut dan cari bagian `:root` untuk Light Mode, dan `.dark` untuk Dark Mode:
```css
:root {
  --background: #FDF1E2; /* Linen - Ubah untuk warna latar belakang utama */
  --foreground: #2D2A32; /* Warna teks utama */
  --primary: #655A7C;    /* Dolphin - Warna aksen utama */
  --secondary: #AB92BF;  /* Amethyst - Warna aksen kedua */
}

.dark {
  --background: #15131A; /* Warna latar belakang mode gelap */
  /* Ubah variabel lain sesuai selera */
}
```
Ganti kode warna HEX (`#...`) sesuai dengan *color palette* yang baru. Perubahan akan otomatis diaplikasikan ke seluruh website!
