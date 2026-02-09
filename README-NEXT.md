# Church Web - Next.js

Template HTML gereja ini sudah dikonversi ke **Next.js 14** (App Router) dengan React dan TypeScript.

## Cara menjalankan

**Pastikan kamu sudah install node version 24.5.0**

```bash
# Install dependencies (jika belum)
npm install

# Development
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Build production

```bash
npm run build
npm start
```

## Struktur yang dibuat

- **`app/`** – Halaman Next.js (App Router)
  - `page.tsx` – Homepage
  - `about-us/page.tsx` – About Us
  - `contact-us/page.tsx` – Contact Us
  - `layout.tsx` – Layout global + CSS template
- **`components/`** – Komponen React
  - `Header.tsx`, `Footer.tsx` – Navigasi & footer
  - `Preloader.tsx` – Loader awal
  - `HeroOne.tsx`, `Fellowship.tsx`, `AboutOne.tsx` – Section homepage
  - `RecentSermonsOne.tsx`, `DigitalMinistry.tsx`, `LiveStream.tsx`
  - `EventsCarousel.tsx`, `DonationSection.tsx`, `BlogSection.tsx`, `Sponsors.tsx`
  - `Scripts.tsx` – AOS & scroll-to-top
- **`public/assets/`** – Salinan dari `assets/` (CSS, JS, images, music, videos) untuk dipakai Next.js

## Fitur

- Navigasi dengan **Next.js Link** (tanpa reload)
- Slider dengan **react-slick** (Hero, Prayers, Events, Sponsors)
- Animasi dengan **AOS** (Animate On Scroll)
- Modal donasi & menu mobile di Header
- Halaman About Us dan Contact Us dengan banner & form

## Halaman lain dari template

Untuk menambah halaman seperti `sermons`, `events`, `blog`, `donation-page`, `our-ministries`, dll., buat file di `app/[nama]/page.tsx` dan gunakan komponen `Header` & `Footer` seperti di `about-us` dan `contact-us`.

## Catatan

- File HTML asli tetap ada di root (index.html, about-us.html, dll.) sebagai referensi.
- Gambar placeholder memakai `via.placeholder.com`; ganti dengan gambar asli atau path ke `/assets/images/`.
- Font Awesome dimuat dari CDN di `layout.tsx` untuk ikon (play, pause, volume, dll.).
