<div align="center">

# ✦ ARYAA.DEV ✦
### Personal Portfolio Website — Arya Dhimas

Website personal branding bertema *cyber / digital identity* — dibangun murni dengan **HTML, CSS, dan JavaScript** (vanilla, tanpa framework), lengkap dengan custom cursor, efek partikel, tilt 3D, dan animasi scroll.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)

[Live Demo](#) · [Laporkan Bug](#) · [Request Fitur](#)

</div>

---

## 📖 Tentang

**ARYAA.DEV** adalah website portfolio satu halaman (single-page) untuk menampilkan profil, tech stack, skills, project, pengalaman, layanan, dan form kontak — dengan nuansa visual bertema *cyberpunk / digital identity card*.

Semua konten (profil, skills, project) diatur lewat file data terpisah di folder `data/`, jadi bisa diubah tanpa perlu menyentuh HTML atau logic JavaScript-nya.

## ✨ Fitur

- 🎨 **Tema cyber/digital** — orbit skill icon berputar, digital identity card, grain/noise overlay
- 🖱️ **Custom cursor** dengan efek magnetic button (otomatis nonaktif di perangkat sentuh)
- ✨ **Particle network background** yang interaktif mengikuti gerakan mouse
- 🪄 **Tilt 3D effect** pada foto profil & kartu project
- ⌨️ **Typing animation** untuk role/jabatan di hero section
- 📊 **Progress bar tech stack** dengan animasi saat scroll
- 🗂️ **Filter kategori project** (All / Web / Software)
- 📩 **Contact form fungsional** — pesan terkirim langsung ke email lewat [FormSubmit](https://formsubmit.co/)
- 💬 **Tombol WhatsApp** (floating button + tombol di section contact)
- 📱 **Fully responsive** — dioptimalkan untuk desktop, tablet, dan mobile
- 🌀 **Scroll reveal animation** di setiap section

## 🛠️ Tech Stack

| Kategori | Teknologi |
|---|---|
| Struktur | HTML5 |
| Styling | CSS3 (custom properties, Grid, Flexbox, clamp untuk responsive typography) |
| Logic | JavaScript (Vanilla, ES6+, IIFE modules) |
| Font | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [Inter](https://fonts.google.com/specimen/Inter), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) via Google Fonts |
| Contact Form Backend | [FormSubmit](https://formsubmit.co/) (tanpa server sendiri) |

## 📁 Struktur Folder

```
ryaafixed/
├── index.html              # Halaman utama
├── css/
│   ├── style.css           # Styling utama (layout, komponen, tema)
│   ├── components.css      # Mobile nav, floating button, form state
│   ├── animations.css      # Semua keyframe & transisi
│   └── responsive.css      # Media query breakpoints
├── js/
│   ├── main.js              # Render konten dari data/profile.js
│   ├── skills.js            # Render tech stack & skill cards
│   ├── projects.js          # Render & filter project cards
│   ├── navigation.js        # Navbar, mobile menu, smooth scroll
│   ├── effects.js           # Scroll reveal, counter, contact form
│   ├── typing.js            # Animasi mengetik di hero
│   ├── particles.js         # Background particle network
│   ├── cursor.js            # Custom cursor & magnetic button
│   └── tilt.js               # Efek tilt 3D
└── data/
    ├── profile.js           # Identitas, sosial media, stats, kontak
    ├── skills.js             # Tech stack & skill cards
    └── projects.js           # Daftar project
```

## 🚀 Menjalankan Secara Lokal

Karena murni HTML/CSS/JS statis, tidak perlu instalasi atau build tool apa pun.

1. Extract/clone folder project ini
2. Buka `index.html` langsung di browser, **atau** jalankan local server (disarankan, supaya semua fitur relative path berjalan normal):

   ```bash
   # Pakai Python
   python -m http.server 5500

   # atau pakai Node.js (http-server)
   npx http-server . -p 5500
   ```
3. Buka `http://localhost:5500` di browser

## ⚙️ Kustomisasi

Semua konten diatur lewat file di folder `data/`, tidak perlu edit HTML:

| File | Isi yang bisa diubah |
|---|---|
| `data/profile.js` | Nama, tagline, identitas, statistik, sosial media, jasa/services, timeline pengalaman, email & lokasi kontak |
| `data/skills.js` | Daftar tech stack (dengan persentase level) dan kategori skill |
| `data/projects.js` | Daftar project — judul, deskripsi, kategori, gambar, link GitHub & live demo |

**Foto profil**: taruh gambar di `assets/images/profile.jpg` (fallback ikon otomatis muncul jika gambar tidak ditemukan).

**Gambar project**: taruh di `assets/images/project-1.png`, `project-2.png`, dst., sesuai path yang didefinisikan di `data/projects.js`.

### Mengaktifkan pengiriman email di contact form

Form kontak menggunakan [FormSubmit](https://formsubmit.co/) tanpa perlu backend sendiri. Saat pertama kali ada yang mengirim pesan lewat form, FormSubmit akan mengirim **email konfirmasi aktivasi** ke alamat tujuan — klik link di email tersebut sekali saja, setelah itu semua pesan berikutnya otomatis masuk ke inbox.

Untuk mengganti alamat email tujuan, edit `FORM_TARGET_EMAIL` di `js/effects.js`.

### Mengganti nomor WhatsApp

Edit variabel `WHATSAPP_NUMBER` di `js/effects.js` (format internasional tanpa `+`, contoh: `6281234567890`).

## 🌐 Deploy

Karena statis, bisa langsung di-deploy gratis ke:

- **[Vercel](https://vercel.com/)** — drag & drop folder atau connect repo GitHub
- **[Netlify](https://netlify.com/)** — drag & drop folder ke dashboard
- **[GitHub Pages](https://pages.github.com/)** — push ke repo, aktifkan Pages dari branch utama
- **[Cloudflare Pages](https://pages.cloudflare.com/)**

## 📄 Lisensi

Project ini bebas digunakan sebagai referensi atau basis portfolio pribadi. Mohon ganti konten profil, project, dan data pribadi di dalamnya sebelum digunakan.

---

<div align="center">

Dibuat oleh **Arya Dhimas** — [melonetsfy@gmail.com](mailto:melonetsfy@gmail.com)

</div>
