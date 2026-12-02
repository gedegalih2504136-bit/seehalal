# SeeHalal di Netlify (GPS, kamera, dan AI aktif)

Isi folder:
- `index.html`: aplikasinya
- `netlify/functions/ai.mjs`: server kecil yang menghubungkan aplikasi ke AI Google Gemini
- `netlify.toml`: pengaturan Netlify

Penting: jangan pakai Netlify Drop (seret file). Server AI hanya aktif kalau Netlify dihubungkan ke GitHub.

## 1. Upload ke GitHub
1. Buka https://github.com, klik **New** untuk membuat repository, beri nama `seehalal`, pilih **Public**, lalu klik **Create repository**.
2. Klik **uploading an existing file**.
3. Seret **isi** folder ini ke halaman itu, yaitu `index.html`, `netlify.toml`, `README.md`, dan folder `netlify`.
   Pastikan folder `netlify` ikut terupload, berikut isinya `functions/ai.mjs`.
4. Klik **Commit changes**.

## 2. Hubungkan ke Netlify
1. Buka https://app.netlify.com dan login pakai GitHub.
2. Klik **Add new project → Import an existing project → GitHub**, lalu pilih repo `seehalal`.
3. Biarkan pengaturan build kosong atau bawaan, lalu klik **Deploy**.

## 3. Isi kunci AI
1. Di Netlify, buka **Project configuration → Environment variables → Add a variable**.
2. Isi Key `GEMINI_API_KEY` dan Value dengan kunci dari Google AI Studio.
3. Buka **Deploys → Trigger deploy → Deploy site**. Kunci baru terbaca setelah deploy ulang.

## 4. Coba di HP
Buka link `https://….netlify.app` di HP, lalu tekan **Izinkan** saat diminta lokasi dan kamera.

Kalau ada masalah:
- **Scan error:** cek `GEMINI_API_KEY`, lalu deploy ulang. Log error ada di menu **Logs → Functions → ai**.
- **Model tidak ditemukan:** tambahkan variable `GEMINI_MODEL` berisi nama model gratis terbaru dari Google AI Studio, lalu deploy ulang.
- **Lokasi ditolak:** ketuk ikon gembok di samping alamat situs, lalu ubah Lokasi menjadi Izinkan.
