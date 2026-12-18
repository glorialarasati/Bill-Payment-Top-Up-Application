# BayarKita – Simulasi Pembayaran Tagihan & Pulsa

Aplikasi web frontend (HTML5, CSS3, Vanilla JS ES6+) tanpa backend. Semua transaksi hanya simulasi.

## Cara Menjalankan
1. Simpan `index.html`, `style.css`, `data.js`, `app.js` dalam satu folder.
2. Buka `index.html` di browser (atau pakai Live Server di VS Code). Butuh internet untuk font dan qrcode.js (CDN).

## Struktur File
- `index.html` – kerangka halaman (6 section SPA)
- `style.css` – tema (Custom Properties), Grid/Flexbox, media query, print
- `data.js` – data dummy: PLN, PDAM, Internet, Event, NIM/SPP, provider, paket
- `app.js` – state + localStorage, validasi, checkout, struk, riwayat

## Fitur
- Beranda, Bayar Tagihan (PLN/PDAM/Internet/Event), SPP/Kuliah (via NIM & kode tagihan), Pulsa & Paket, Riwayat, Tutorial
- 3 metode bayar: Virtual Account, QRIS (timer 5 menit), Teller/Kasir
- Validasi real-time, loading state, toast, modal, struk cetak (window.print)
- Riwayat dengan pencarian & filter, dark/light mode, responsif

## Data Demo
Nomor pelanggan, NIM, kode tagihan, dan nomor HP untuk pengujian ada di DATA_DEMO.md.
