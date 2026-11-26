# RAINWATCH IOT

Dashboard PWA untuk ESP32 + Blynk IoT + Netlify.

## Datastream yang diharapkan
- V0: jarak HC-SR04 (cm, numeric)
- V1: analog FC-37 (0-4095, numeric)
- V2: digital FC-37 (0/1, numeric)
- V3: status hujan (string atau 0/1)
- V4: status peringatan (string)

Sesuaikan kode ESP32 agar mengirim nilai ke virtual pin di atas. `V3` dan `V4` dapat berupa teks status.

## Konfigurasi lokal
1. Install Node.js LTS dan Netlify CLI.
2. Buat file `.env` di folder proyek (jangan unggah ke Git):
   ```
   BLYNK_AUTH_TOKEN=TOKEN_DEVICE_BLYNK
   BLYNK_SERVER=blynk.cloud
   ```
3. Jalankan `npm install -g netlify-cli`, lalu `netlify dev`.
4. Buka URL lokal yang ditampilkan Netlify CLI.

## Deploy Netlify
1. Unggah folder proyek ke repository GitHub atau deploy melalui Netlify.
2. Di Netlify: Site configuration > Environment variables, tambahkan:
   - `BLYNK_AUTH_TOKEN` = Device Auth Token
   - `BLYNK_SERVER` = `blynk.cloud` (atau host server akun yang benar)
3. Pastikan variable tersedia untuk Functions, lalu trigger deploy ulang.
4. Buka URL HTTPS Netlify dan uji `/.netlify/functions/blynk-data`.

## Pengaturan tinggi air
Edit `config.js`, ubah `waterReferenceCm: 100` sesuai jarak vertikal sensor ke titik dasar acuan saat kondisi air berada di level nol. Nilai 100 cm hanya contoh, bukan hasil kalibrasi.

## Catatan
- FC-37 hanya menunjukkan kondisi basah/kering atau nilai analog relatif; tidak mengukur curah hujan mm.
- Riwayat pada versi awal disimpan di localStorage browser dan tidak tersinkron antar perangkat.
- Notifikasi browser versi awal muncul saat dashboard terbuka dan menerima status peringatan. Push notification saat aplikasi tertutup memerlukan layanan push tambahan.
- Jangan pernah menaruh Device Auth Token di `app.js`, HTML, atau repository publik.
