# www.mogodev.web.id

Landing page statis Mogodev — riset independen tentang digital marketing, SEO, e-commerce, dan teknologi.

Situs live: **https://www.mogodev.web.id/**

## Hosting

Situs ini di-host sepenuhnya oleh **GitHub Pages** dari repository `mogodev-id/www.mogodev.web.id`, branch `main`, root folder (`/`).

- Setiap push ke `main` langsung dipublikasikan oleh GitHub Pages — tidak ada step deploy manual dan tidak ada GitHub Actions.
- Custom domain `www.mogodev.web.id` terdaftar di GitHub Pages (file `CNAME` di root repo).
- DNS `www` diarahkan ke `mogodev-id.github.io` (DNS-only, tidak melalui proxy).

## Struktur

| File | Fungsi |
|---|---|
| `index.html` | Halaman utama (hero, tentang, layanan, statistik, riset, klien, FAQ, kontak, footer) |
| `404.html` | Halaman error custom |
| `CNAME` | Custom domain GitHub Pages |
| `styles.css` | CSS kustom: grid, glow, mockup, tema gelap, content-visibility |
| `tailwind.input.css` | Sumber Tailwind (`@tailwind` directives) |
| `tailwind.config.js` | Konfigurasi Tailwind (warna brand, font, darkMode: class) |
| `tailwind.css` | Hasil build Tailwind — jangan diedit manual |
| `scripts.js` | Logika: menu, tema, navbar, feed Blogger, form kontak, newsletter, analytics |
| `icons/sprite.svg` | Sprite 27 ikon Lucide (7 KB) |
| `icons/*.svg` | Ikon media sosial |
| `logos/*` | Logo klien/partner |
| `sitemap.xml`, `robots.txt` | File SEO |
| `ads.txt` | Verifikasi Google AdSense |

## Build Tailwind

```bash
npx --yes tailwindcss@3.4.17 -c tailwind.config.js -i tailwind.input.css -o tailwind.css --minify
```

Jalankan ulang setelah mengubah class Tailwind di `index.html`, `404.html`, atau `scripts.js`, lalu commit `tailwind.css` bersama perubahan tersebut.

## Konfigurasi yang bisa diisi pemilik

- `gaMeasurementId` di `scripts.js` — ID GA4 (`G-XXXXXXXXXX`). Analytics nonaktif selama kosong.
- `bookingUrl` di `scripts.js` — URL kalender booking; tombol akan muncul otomatis.
- Testimoni & case study — tambahkan bila sudah ada data klien asli.
- Langganan riset — saat ini membuka email ke `info@mogodev.web.id`; bisa diganti service newsletter.

## Blog

Artikel/blog: https://blog.mogodev.web.id. Halaman utama menarik 3 artikel terbaru otomatis via Blogger JSONP; bila gagal, ditampilkan 3 artikel fallback.
