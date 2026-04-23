# Web Slot Simulator

Sebuah aplikasi simulasi permainan slot berbasis web yang interaktif. Proyek ini menggabungkan logika matematika sederhana dengan antarmuka pengguna yang responsif, memberikan pengalaman bermain simulasi kasino yang mulus langsung di peramban Anda.

## Fitur Utama

- Sistem Dompet & Saldo: Manajemen dana dua lapis menggunakan Wallet (penampung utama) dan Balance (saldo aktif untuk bermain).
- Mekanik Slot 4-Reel: Dilengkapi dengan algoritma acak untuk menentukan hasil putaran.
- Fitur Auto-Spin: Mode otomatis yang memungkinkan sistem melakukan putaran setiap detik hingga saldo habis atau dihentikan secara manual.
- Kalkulasi Kemenangan Dinamis: Hadiah dihitung berdasarkan angka yang muncul menggunakan pengali eksponensial.
- Desain Responsif: Tampilan yang tetap proporsional baik di perangkat mobile maupun desktop berkat implementasi CSS Grid dan Flexbox.

## Teknologi yang Digunakan

- HTML5: Untuk struktur semantik aplikasi.
- CSS3: Menggunakan variabel CSS (custom properties) dan Media Queries untuk desain modern dan responsif.
- JavaScript (Vanilla): Logika permainan murni tanpa ketergantungan library eksternal.

## Cara Bermain

1. Isi Dompet: Saat pertama kali masuk, masukkan jumlah modal awal Anda.
2. Deposit: Masukkan nominal dari dompet ke saldo bermain (Balance) melalui kolom input di bagian atas.
3. Pasang Taruhan: Masukkan jumlah taruhan (Bet) pada panel samping/bawah.
4. Spin & Menang:
   - Klik Spin untuk memutar satu kali.
   - Klik Auto untuk memutar secara otomatis.
   - Anda menang jika keempat angka di reel menunjukkan nilai yang sama.
     Aturan Kemenangan: > Semakin tinggi angka yang kembar, semakin besar pengali kemenangan Anda (Angka yang muncul akan dikuadratkan sebagai pengali taruhan).

> Catatan: Aplikasi ini murni bersifat hiburan dan simulasi. Tidak ada uang sungguhan yang digunakan dalam proyek ini.
