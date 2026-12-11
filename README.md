# RafChat

Aplikasi chat web bergaya WhatsApp dengan tampilan modern (efek kaca, latar abstrak beranimasi, mode gelap/terang otomatis).

## Fitur
- Onboarding wajib: pengguna baru melengkapi profil dulu (nama, info, warna avatar)
- Daftar obrolan: pencarian, filter (Semua, Belum dibaca, Grup), badge belum dibaca
- Grup Umum dan chat pribadi lewat tab Kontak
- Tab Obrolan, Kontak, dan Profil (profil bisa diedit)
- Suara pesan ala iPhone: "swoosh" saat kirim, lonceng tiga nada saat terima (bisa dimatikan di Pengaturan > Bunyi)
- Caption (keterangan) untuk foto/video di obrolan dan di status/cerita
- Animasi bounce halus saat membuka obrolan

## Struktur
```
rafchat/
├── index.html          # halaman + latar SVG beranimasi
├── css/style.css       # gaya
├── js/app.js           # logika aplikasi
├── js/mock-backend.js  # backend lokal (localStorage + BroadcastChannel)
└── README.md
```

## Menjalankan
Buka `index.html` langsung di browser.

## Deploy ke Vercel
```bash
npm i -g vercel
vercel          # jalankan di folder ini, jawab pertanyaan dengan Enter
vercel --prod
```
Atau unggah folder ini ke GitHub lalu impor di vercel.com (Framework Preset: Other, tanpa build command). Ini situs statis, jadi tidak perlu konfigurasi tambahan.

## Mencoba chat
Buka beberapa tab pada browser yang sama. Setiap tab dianggap pengguna berbeda, jadi isi profil di tiap tab lalu saling kirim pesan. Data tersimpan di `localStorage`, sehingga hanya sinkron antar tab di satu browser.

## Agar bisa antar perangkat
`js/mock-backend.js` hanya simulasi. Untuk chat antar perangkat, ganti dengan backend sungguhan (misalnya Firebase, Supabase, atau WebSocket) yang menyediakan antarmuka yang sama dengan yang dipakai `app.js`:
- `claude.use('user')` → `{ id() }` mengembalikan ID pengguna
- `claude.use('db')` → `collection(name)` dengan `orderBy`, `limit`, `onSnapshot`, `add`, dan `doc(path).set`

Versi online (real-time antar pengguna yang login Claude) ada di artifact RafChat.

## Catatan
Pesan pribadi belum terenkripsi dan belum privat; semua data ada di satu penyimpanan bersama.
