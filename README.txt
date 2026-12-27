PERSONAL PORTFOLIO — MUHAMMAD FADLI JUNIOR
===========================================

STRUKTUR
- index.html       : halaman utama
- css/style.css    : desain desktop, tablet, dan mobile
- js/data.js       : daftar akun dan dokumentasi
- js/script.js     : filter, detail akun, galeri, lightbox, menu mobile
- assets/          : foto profil, logo, dan bukti performa

CARA MENJALANKAN
1. Ekstrak folder portofolio_website.
2. Pastikan struktur assets sesuai dengan path di js/data.js.
3. Buka index.html di browser, atau jalankan melalui VS Code Live Server.
4. Internet diperlukan untuk memuat Google Fonts; website tetap memakai font cadangan jika offline.

MENAMBAHKAN AKUN
1. Buat folder akun di assets/datajutaan/instagram/namaakun/ atau assets/datajutaan/tiktok/namaakun/.
2. Simpan logo dan dokumentasi performa di folder tersebut.
3. Buka js/data.js.
4. Tambahkan satu objek akun ke dalam array PORTFOLIO_ACCOUNTS.
5. Isi id unik, name, handle, platform, logo, description, highlights, dan evidence.
6. Simpan. Akun baru akan muncul otomatis di bagian Portfolio.

CATATAN DATA AWAL
Data awal hanya memasukkan Responiv pada Instagram dan TikTok berdasarkan contoh aset yang tersedia.
Akun lain belum ditambahkan karena nama dan dokumentasinya belum diberikan.
Pastikan path pada js/data.js sama persis dengan nama file dan folder di komputer Anda.
Ganti alamat email hello@example.com pada index.html dengan email kontak yang akan digunakan.


MENAMBAHKAN LINK MEDIA SOSIAL
1. Buka js/data.js.
2. Cari konstanta SOCIAL_LINKS di bagian paling bawah.
3. Ganti yourusername dengan username atau URL profil asli pada masing-masing platform.
4. Link akan muncul otomatis di Hero, Contact, dan Footer.
5. Setiap link terbuka di tab baru. Baris dengan URL placeholder tidak akan ditampilkan.


ICON SOSIAL MEDIA
Letakkan file logo SVG/PNG di assets/icons/ dengan nama:
twitter.svg, instagram.svg, facebook.svg, linkedin.svg, tiktok.svg, gmail.svg, whatsapp.svg.
Jika ekstensi atau nama file berbeda, sesuaikan properti icon pada SOCIAL_LINKS di js/data.js.
Ganti URL placeholder dengan link akun, email, dan nomor WhatsApp Anda.

SOCIAL ICONS
Letakkan logo PNG pada assets/icons/ dengan nama twitter.png, instagram.png, facebook.png, linkedin.png, tiktok.png, gmail.png, dan whatsapp.png.
Atur URL akun dan alamat email/nomor telepon pada array SOCIAL_LINKS di js/data.js.


PEMBARUAN PERSONAL BRANDING
- Palet visual diperbarui menjadi warm white, charcoal, deep navy, dan muted blue.
- Ditambahkan section My Approach dan bidang Business Development.
- Metadata share preview dan favicon ditambahkan.
- SOCIAL_LINKS hanya menampilkan tautan yang sudah terisi; tambahkan URL profil X, Facebook, LinkedIn, atau TikTok yang benar jika ingin menampilkannya.
