# www.mogodev.web.id

Landing page statis Mogodev — riset independen tentang digital marketing, SEO, e-commerce, dan teknologi.

Situs live: **https://www.mogodev.web.id/**

## Struktur

| File | Fungsi |
|---|---|
| `index.html` | Halaman utama (hero, tentang, layanan, statistik, riset, klien, FAQ, kontak, footer) |
| `404.html` | Halaman error custom |
| `styles.css` | CSS kustom: grid, glow, mockup, tema gelap, content-visibility |
| `tailwind.input.css` | Sumber Tailwind (`@tailwind` directives) |
| `tailwind.config.js` | Konfigurasi Tailwind (warna brand, font, darkMode: class) |
| `tailwind.css` | Hasil build Tailwind — jangan diedit manual |
| `scripts.js` | Logika: menu mobile, tema, navbar, feed Blogger, form kontak, newsletter, analytics |
| `icons/sprite.svg` | Sprite 27 ikon Lucide (7 KB, self-host) |
| `icons/*.svg` | Ikon media sosial (self-host) |
| `logos/*` | Logo klien/partner (self-host) |
| `sitemap.xml`, `robots.txt` | File SEO |
| `ads.txt` | Verifikasi Google AdSense |
| `wrangler.jsonc` | Config deploy Cloudflare Worker |
| `.github/workflows/deploy.yml` | Auto-deploy saat push ke `main` |

## Build Tailwind

```bash
npx --yes tailwindcss@3.4.17 -c tailwind.config.js -i tailwind.input.css -o tailwind.css --minify
```

Jalankan ulang setelah menambah/mengubah class Tailwind di `index.html`, `404.html`, atau `scripts.js`.

## Deploy

Repo GitHub: `mogodev-id/www.mogodev.web.id` (branch `main`).

File `.github/workflows/deploy.yml` menyediakan auto-deploy: setiap push ke `main` akan build Tailwind dan deploy ke Worker `mogodev`. Untuk mengaktifkannya:

1. Agent/pemilik perlu scope OAuth GitHub `workflow` (`gh auth refresh -h github.com -s workflow`) agar file workflow bisa ter-push.
2. Tambahkan secret repo `CLOUDFLARE_API_TOKEN` (permission **Workers Scripts: Edit**, akun `fb2450b1...`).

Deploy manual (tanpa GitHub Actions):

```bash
wrangler deploy
```

Domain `www.mogodev.web.id` terikat langsung ke Worker (bukan GitHub Pages). GitHub Pages tetap aktif sebagai fallback.

## Konfigurasi yang perlu diisi pemilik

1. **GA4** — isi `gaMeasurementId` di `scripts.js` dengan ID seperti `G-XXXXXXXXXX`. Analytics tidak aktif selama nilai masih kosong.
2. **Testimoni/Booking** — tambahkan bila sudah tersedia data asli (jangan mengarang kutipan klien).
3. **Langganan riset** — saat ini membuka email ke `info@mogodev.web.id` (tanpa backend). Bisa diganti dengan service newsletter bila tersedia.

## Category

Artikel/blog berada di https://blog.mogodev.web.id. Halaman utama menarik 3 artikel terbaru otomatis via Blogger JSONP; bila gagal, ditampilkan 3 artikel fallback.
