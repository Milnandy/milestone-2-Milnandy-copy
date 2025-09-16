# YourGames: Portal Mini-Game Interaktif

[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/pUNCiVii)

Selamat datang di repository "YourGames", sebuah portal web yang menampilkan koleksi mini-game interaktif yang dibangun menggunakan teknologi front-end modern. Proyek ini berfungsi sebagai demonstrasi pengembangan aplikasi halaman tunggal (SPA) dengan React, TypeScript, dan routing sisi klien.

**🎮 [Lihat Live Demo di Vercel](https://milestone-2-milnandy.vercel.app/) 🎮**

---

### Tampilan Proyek

![Tampilan Proyek YourGames](src/assets/project-image.webp)
_Tampilan halaman utama dengan carousel game yang interaktif._

## 📜 Deskripsi Proyek

"YourGames" adalah sebuah Single Page Application (SPA) yang dirancang untuk menjadi pusat bagi berbagai game sederhana berbasis browser. Pengguna dapat menavigasi antar game tanpa perlu me-refresh halaman, memberikan pengalaman pengguna yang mulus dan cepat. Setiap game memiliki logikanya sendiri dan dirancang untuk menjadi ringan dan menyenangkan.

## ✨ Fitur Utama

- **Game Carousel Dinamis**: Halaman utama menampilkan daftar game yang tersedia dalam format carousel yang menarik.
- **Routing Sisi Klien**: Navigasi yang lancar antar halaman (Home dan Game) menggunakan `react-router-dom` tanpa reload halaman.
- **Koleksi Mini-Game**:
  - **Number Guessing Game**: Tebak angka rahasia yang dipilih komputer dengan jumlah percobaan terbatas.
  - **Rock, Paper, Scissors**: Bermain Batu, Gunting, Kertas klasik melawan komputer, lengkap dengan pelacakan skor.
  - **Clicker Game**: Uji kecepatan klik Anda dalam batas waktu yang ditentukan.
- **Desain Responsif**: Tampilan yang optimal di berbagai perangkat, dari desktop hingga mobile, berkat Tailwind CSS.
- **Toggle Tema (Dark/Light Mode)**: Pengguna dapat mengganti tema tampilan sesuai preferensi.

## 🛠️ Teknologi yang Digunakan

Proyek ini dibangun dengan tumpukan teknologi modern yang berfokus pada kinerja dan pengalaman pengembang:

- **Framework**: [React](https://reactjs.org/)
- **Bahasa**: [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Komponen UI**: [shadcn/ui](https://ui.shadcn.com/) (untuk Carousel & Button)
- **Ikon**: [Lucide React](https://lucide.dev/)
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Deployment**: [Vercel](https://vercel.com/)

## 🚀 Memulai Proyek

Bagian ini dibagi menjadi dua: cara cepat untuk menjalankan proyek yang sudah ada, dan panduan langkah demi langkah untuk membangun ulang proyek dari awal.

### Menjalankan Proyek yang Sudah Ada Secara Lokal

Cara tercepat untuk melihat proyek ini berjalan di mesin Anda.

1.  **Clone Repository**

    ```bash
    git clone https://github.com/nama-anda/nama-repository-anda.git
    cd nama-repository-anda
    ```

2.  **Instal Dependensi**

    ```bash
    npm install
    ```

3.  **Jalankan Server Development**

    ```bash
    npm run dev
    ```

4.  **Buka di Browser**
    Buka `http://localhost:5173` (atau alamat lain yang muncul di terminal).

---

### Membangun Ulang Proyek dari Awal

Panduan ini untuk Anda yang ingin memahami proses penyiapan proyek ini dari nol.

#### 1. Buat Proyek React Baru

Mulai dengan membuat proyek React baru menggunakan `vite` dengan template **React + TypeScript**.

```bash
npm create vite@latest
```

#### 2. Tambahkan Tailwind CSS

Instal dependensi yang diperlukan.

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Konfigurasikan file `tailwind.config.js` dan ganti konten di `src/index.css` dengan arahan Tailwind.

```css
@import "tailwindcss";
```

#### 3. Konfigurasi Path Alias (`@/*`)

Untuk impor yang lebih bersih, kita akan mengatur path alias.

**Instal dependensi @types/node:**

```bash
npm install -D @types/node
```

**Edit `tsconfig.json`:**
Tambahkan `baseUrl` dan `paths` ke `compilerOptions`.

```json
// tsconfig.json
{
  // ...
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

**Edit `tsconfig.app.json`:**
Lakukan hal yang sama di file ini.

```json
// tsconfig.app.json
{
  "compilerOptions": {
    // ...
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
    // ...
  }
}
```

**Update `vite.config.ts`:**
Beri tahu Vite cara me-resolve path alias.

```typescript
// vite.config.ts
import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

#### 4. Instal Komponen UI dan Ikon

Proyek ini menggunakan **shadcn/ui** untuk komponen dan **Lucide** untuk ikon.

**Instal Lucide React:**

```bash
npm install lucide-react
```

**Inisialisasi `shadcn/ui`:**
Jalankan perintah init dan ikuti petunjuk di terminal.

```bash
npx shadcn-ui@latest init
```

**Tambahkan komponen yang dibutuhkan:**

```bash
npx shadcn-ui@latest add carousel
npx shadcn-ui@latest add button
```

#### 5. Tambahkan Routing

Instal `react-router-dom` untuk menangani navigasi antar halaman.

```bash
npm install react-router-dom
```

#### 6. Import Google Font

import pada index.css.

```bash
@import url('https://fonts.googleapis.com/css2?family=Bungee&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');

```

## 📁 Struktur Proyek

Struktur folder proyek ini diatur untuk menjaga skalabilitas dan keterbacaan kode.

```
/
├── public/
├── src/
│   ├── assets/         # Aset statis seperti gambar
│   ├── components/     # Seluruh Komponen UI (Header, Footer, Layout, dll.)
│   │   └── ui/         # Komponen dari shadcn/ui
│   ├── App.tsx         # Konfigurasi router utama
│   ├── main.tsx        # Titik masuk utama aplikasi React
│   └── ...
├── .gitignore
├── package.json
├── README.md
├── tailwind.config.js
└── vercel.json         # Konfigurasi penting untuk deployment SPA di Vercel
```

## 🌐 Deployment

Proyek ini di-deploy di **Vercel** dan terintegrasi langsung dengan repository GitHub.

- **CI/CD Otomatis**: Setiap `git push` ke branch `main` akan secara otomatis memicu proses build dan deployment baru.
- **Konfigurasi SPA**: File `vercel.json` digunakan untuk menangani routing sisi klien di lingkungan produksi. Ini memastikan bahwa refresh halaman di rute seperti `/games/clicker` tidak menghasilkan error 404.

```json
// vercel.json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

## 🧑‍💻 Author

- **Nama**: Milnandy
- **GitHub**: [[Link ke profil GitHub Anda](https://github.com/Milnandy/milestone-2-Milnandy)]

---
