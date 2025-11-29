# KARTADU - Karang Taruna Dusun Website

Website modern untuk organisasi Karang Taruna yang dibangun dengan Vue 3, Vite, dan Tailwind CSS.

## 🚀 Fitur

- ✅ **Hero Section Full-Screen** dengan foto drone view
- ✅ **Vue Router** untuk navigasi multi-halaman
- ✅ **Responsive Design** untuk semua device
- ✅ **Leaflet Maps** untuk peta interaktif
- ✅ **Tailwind CSS** untuk styling modern
- ✅ **Component-Based Architecture** Vue 3 Composition API
- ✅ **Gradient Red-Yellow Theme** sesuai logo KARTADU

## 📋 Pages

1. **Beranda** - Hero section dengan statistik
2. **Tentang** - Visi, misi, dan sejarah
3. **Program** - Program unggulan organisasi
4. **Struktur** - Struktur organisasi
5. **Galeri** - Galeri kegiatan
6. **Peta** - Peta lokasi dengan Leaflet
7. **Kontak** - Form kontak dan informasi

## 🛠️ Tech Stack

- **Vue 3** - Progressive JavaScript Framework
- **Vite** - Next Generation Frontend Tooling
- **Vue Router** - Official Router for Vue.js
- **Tailwind CSS** - Utility-first CSS Framework
- **Leaflet** - Interactive Maps Library
- **Font Awesome** - Icon Library

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Kustomisasi

### 1. Ganti Foto Hero

Edit file `src/views/HomeView.vue`:

```vue
<style scoped>
.hero-photo {
  background-image: url('@/assets/images/hero-drone.jpg');
  background-size: cover;
  background-position: center;
}
</style>
```

### 2. Update Data Organisasi

Edit file `src/data/siteData.js`:

```javascript
export const siteData = {
  organization: {
    name: 'KARTADU',
    fullName: 'Karang Taruna Dusun',
    // ... update data disini
  }
}
```

### 3. Ganti Warna

Edit file `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: '#DC2626', // Merah utama
    // ...
  },
  accent: {
    DEFAULT: '#FCD34D', // Kuning accent
    // ...
  }
}
```

## 📁 Project Structure

```
kartadu-vuejs/
├── src/
│   ├── assets/
│   │   └── styles/
│   │       └── main.css          # Custom CSS & Tailwind
│   ├── components/
│   │   ├── Navbar.vue            # Navigation component
│   │   └── Footer.vue            # Footer component
│   ├── data/
│   │   └── siteData.js           # Website content data
│   ├── router/
│   │   └── index.js              # Vue Router config
│   ├── views/
│   │   ├── HomeView.vue          # Homepage
│   │   ├── TentangView.vue       # About page
│   │   ├── ProgramView.vue       # Programs page
│   │   ├── StrukturView.vue      # Structure page
│   │   ├── GaleriView.vue        # Gallery page
│   │   ├── PetaView.vue          # Map page
│   │   └── KontakView.vue        # Contact page
│   ├── App.vue                   # Root component
│   └── main.js                   # Entry point
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎯 Tips Development

1. **Hot Module Replacement (HMR)** aktif saat development
2. Semua data terpusat di `src/data/siteData.js`
3. Komponen reusable di folder `components/`
4. Setiap halaman punya route sendiri di `router/index.js`

## 📝 TODO / Enhancement Ideas

- [ ] Tambah animasi transisi antar page
- [ ] Implementasi dark mode
- [ ] Tambah loading state
- [ ] Integrasi dengan backend API
- [ ] Tambah image upload untuk galeri
- [ ] SEO optimization dengan meta tags
- [ ] PWA support

## 📸 Screenshots

*(Tambahkan screenshots website kamu disini)*

## 👨‍💻 Author

**Ale** - Electrical Engineering Student, UGM
- Portfolio Project: Vue.js Website Development
- Contact: [Your Contact Info]

## 📄 License

MIT License - Feel free to use this for your own projects!

---

Built with ❤️ using Vue 3 + Vite + Tailwind CSS
