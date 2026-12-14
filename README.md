# Bali Startup Camp

Website Bali Startup Camp, dibuat dengan [Astro](https://astro.build) + React + Tailwind CSS. Hasil build berupa website statis yang di-hosting di Cloudflare Pages.

> Panel admin absensi (Laravel + Filament) tidak ada di branch ini. Kodenya tetap tersimpan di branch `main` dan `bsc2026`.

## Menjalankan di komputer

Butuh Node.js 22.23 atau lebih baru (disarankan 24, lihat `.node-version`).

```bash
npm install
npm run dev       # server lokal di http://localhost:4321
npm run build     # build ke folder dist/
npm run preview   # cek hasil build
```

## Mengubah isi website

Hampir semua isi diambil dari file JSON di `src/datas/`, jadi tidak perlu menyentuh kode:

| File            | Isi                                                                                                 |
| --------------- | --------------------------------------------------------------------------------------------------- |
| `event.json`    | Nama acara, tema, tanggal, lokasi, link pendaftaran (`registrationUrl`), kontak admin, sosial media |
| `people.json`   | Narasumber, mentor, juri, sharing session, sponsor, media partner                                   |
| `rundown.json`  | Jadwal Technical Meeting dan Day 1-3                                                                |
| `faq.json`      | Pertanyaan yang sering ditanyakan                                                                   |
| `benefits.json` | Kartu "Why Join"                                                                                    |

Catatan:

- Kalau `name` di `people.json` dikosongkan, kartunya tampil sebagai "Segera Diumumkan".
- Foto orang disimpan di `public/assets/nmj/`, isi `image` dengan path seperti `/assets/nmj/nama_file.webp`.
- Sponsor dan media partner ditulis sebagai `{ "name": "...", "logo": "/assets/sponsors/logo.png", "url": "https://..." }`.
- Selama `registrationUrl` kosong, tombol "Daftar Sekarang" membuka WhatsApp admin pertama di `event.json`.

## Deploy ke Cloudflare Pages

1. Di dashboard Cloudflare akun BSC: **Workers & Pages** → **Create** → **Pages** → **Connect to Git**, lalu pilih repo ini.
2. Pengaturan build:
    - Production branch: branch yang dipakai untuk website live
    - Framework preset: **Astro**
    - Build command: `npm run build`
    - Build output directory: `dist`
    - Environment variable: `NODE_VERSION` = `24` (atau biarkan, Cloudflare membaca file `.node-version`)
3. Setelah deploy pertama selesai, buka tab **Custom domains** di project Pages → tambahkan `balistartupcamp.com`.
4. DNS:
    - Kalau domain sudah ada di akun Cloudflare BSC, record DNS dibuat otomatis. Hapus record lama yang masih mengarah ke server sebelumnya kalau diminta.
    - Kalau belum, tambahkan domain ke akun Cloudflare BSC, lalu ganti nameserver di Hostinger dengan dua nameserver yang diberikan Cloudflare.

Setiap push ke production branch akan otomatis di-build dan di-deploy. Push ke branch lain menghasilkan link preview.
