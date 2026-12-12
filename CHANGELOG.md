# 📋 Changelog — Captura

Semua perubahan penting pada aplikasi didokumentasikan di file ini.
Format mengikuti [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]

## [0.15.0] — 2026-12-13

### ✨ Added
- **👁 Pratinjau potongan di editor screenshot** — tombol **👁 Pratinjau** muncul di toolbar saat alat ✂️ Potong Area aktif (atau saat ada potongan bebas): kanvas langsung menyusut menampilkan **hanya area hasil potong** — persis seperti hasil akhir, anotasi di luar area ikut tak terlihat, zoom tetap bisa dipakai untuk inspeksi. Matikan tombolnya (atau ganti alat) untuk kembali ke tampilan edit — gambar utuh dengan kotak merah area tetap di posisinya; selama pratinjau aktif editing terkunci agar tak ada anotasi tak sengaja. Potongan bebas ikut dipratinjau sesuai bentuk poligonnya.
- **💡 Tooltip semua ikon toolbar editor** — setiap ikon alat (↖ ✂️ ▓ ✏️ 🅣 ◇, undo ↩, bersihkan 🧹, zoom 🔍±, jenis bentuk 🙂▭◯╱↗) kini punya keterangan fungsi saat di-hover, termasuk tombol 👁 Pratinjau yang keterangan-nya menyesuaikan kondisi (belum ada area potong → petunjuk menggambar area dulu).

### ✨ Changed
- **🐞 Debug Log** — tab baru **⚙️ Background** menampung log service worker ekstensi yang sebelumnya tidak tampil di tab mana pun.
- **⚙️ Halaman Pengaturan ditata ulang** — grid tiga kolom yang mencampur topik diganti **navigasi kategori** di sisi kiri halaman (di layar sempit: strip horizontal yang bisa digeser): *🎥 Rekam Video* (Sumber · Video · Audio), *📸 Screenshot* (Editor · Panel Cepat), *📁 Penyimpanan* (Lokasi Simpan · Kelompok Simpan), *🔄 Update*, *💾 Cadangan* (backup pengaturan), *📜 Log*, dan *📖 Panduan*. Kategori yang sedang dibuka tercatat di alamat halaman (`options.html#rekam`, dst.) sehingga bertahan saat reload dan bisa ditautkan langsung. Tiap baris setting kini seragam — label + keterangan di kiri, kontrol di kanan, antar baris dalam satu kartu dipisah garis tipis. Warna dan tema tidak berubah.

### 🐛 Fixed
- **⚙️ Slider ukuran panel cepat** kini menyimpan **sekali** saat geser selesai (lepas mouse / tombol panah) — sebelumnya setiap langkah geser menyimpan dan memunculkan toast. Warna slider diubah dari ungu ke merah mengikuti aksen aplikasi.
- **⚙️ Halaman Pengaturan tidak lagi berkedip** menampilkan nilai default sesaat sebelum data tersimpan muncul saat halaman dibuka — berlaku juga untuk saklar di kartu 🐞 Debug Log.

## [0.14.0] — 2026-10-14

### ✨ Added
- **📁 Kelompok Simpan** — hasil screenshot & video bisa masuk **subfolder per konteks kerja** (mis. `tiket-123/` untuk tiket yang sedang dikerjakan), jadi file bukti testing tidak tercampur antar pekerjaan:
  - **Pilih/ganti kelompok** dari **popup** (dropdown 📁 Kelompok simpan + opsi "＋ Kelompok baru…"), dari **panel cepat** (item 📁 di atas menu — klik untuk membuka daftar grup + input grup baru), atau **Pengaturan → Lokasi Penyimpanan → 🗂️ Kelompok Simpan** (kelola daftar; ✕ menghapus grup dari daftar, foldernya aman).
  - **Kelompok di-stamp saat capture, bukan saat simpan** — skenario multi-tiket aman: screenshot tiket-123 yang masih terbuka di editornya tetap tersimpan ke folder tiket-123 walau kelompok aktif sudah berganti ke tiket-456.
  - **Editor screenshot** menampilkan kelompok asal di header sebagai dropdown **semua kelompok** (＋ opsi kelompok baru yang ikut tercatat global) — bisa dikoreksi sebelum menyimpan (hanya berlaku untuk jendela itu); **retake** tetap membawa kelompok jendelanya; **paste** & **layar/jendela** mengikuti kelompok aktif.
  - **Video ikut kelompok** (recorder biasa) — kelompok dibekukan **saat mulai merekam** dan ditampilkan di panel hasil.
  - Mode **💬 Dialog Save As**: dialog terbuka ke subfolder kelompok di bawah folder Downloads (Chrome membuat subfoldernya otomatis). Mode **📂 Folder Pilihan**: subfolder dibuat otomatis di dalam folder pilihanmu.
  - Nama kelompok **otomatis disanitasi** (karakter ilegal → `-`, nama cadangan Windows ditolak, maks 64 karakter); **10 kelompok terakhir diingat** untuk pilihan cepat, dan ikut dalam backup pengaturan.
- **🖊️ Saklar "Rekam semua log" di kartu 🐞 Debug Log** — satu saklar di Pengaturan mengaktifkan perekaman log verbose **semua fitur sekaligus** (rekam video, screenshot, background); saklar verbose per fitur tetap tersedia. **Error & peringatan tetap selalu terekam dan tampil di kartu ini apa pun saklarnya** (maks. 500 entri per fitur), dan saklar ini ikut backup pengaturan.
- **📂 Tombol buka lokasi hasil di editor screenshot** — setelah **💾 Simpan PNG** muncul tombol satu-klik biar file-nya gampang ditemukan: mode **Dialog Save As** → tombol **📂 Buka Foldernya** membuka file manager dengan file yang barusan disimpan **langsung disorot**; mode **Folder Pilihan** → tombol **📂 Buka Folder** membuka dialog file Chrome **persis di folder tempat file disimpan** (isi folder & alamatnya langsung terlihat — Esc untuk menutup; Chrome tidak mengizinkan extension membuka file manager OS langsung untuk file non-download) dan tombol **🖼️ Lihat Gambar** membuka gambar hasil di tab baru.

- **📊 Panel progress Full Page + hitung mundur 3-2-1 + kontrol Jeda/Stop** — saat mode 📄 Full Page dijalankan, muncul panel khusus (overlay di halaman target + kartu di popup) dengan bar yang maju per segmen screenshot: **hitung mundur 3-2-1** dulu sebelum capture dimulai, tiap layar yang diambil menggerakkan bar ("Segmen N / ±M"), lalu bar penuh saat selesai. **⏸ Jeda** membekukan proses di antara segmen (▶ Lanjut untuk meneruskan), **⏹ Stop** mengambil hasil gabungan semua segmen yang sudah terlanjur diambil (gambar parsial langsung dibuka di editor); Stop saat hitung mundur membatalkan total tanpa membuka editor. Popup boleh ditutup kapan saja — proses tetap jalan dan panel overlay di halaman tetap bisa mengendalikan.




## [0.12.0] — 2026-09-14

### ✨ Added
- **🅣 Teks di editor screenshot** — klik posisi, ketik, **Enter** simpan (**Shift+Enter** baris baru, **Escape** batal, tombol ✓ Simpan / ✕ Batal). Teks bisa dipindah, di-resize (pegangan sisi = atur lebar, pegangan sudut = **skala bebas dua sumbu** — kata-kata mengikuti kotak), diedit ulang lewat klik dua kali / ✏️ Edit, dan dihapus. Ukuran font **per-teks** (stepper A−/A+ + ketik persen manual 1–100%), slider ukuran default teks baru 1–100% di panel.
- **◇ Shapes ala Snipping Tool** — emoji 🙂 (12 pilihan), persegi ▭, elips ◯, garis ╱, dan panah ↗ dengan opsi **isi (fill)**; warna & tebal outline memakai panel Alat Gambar. Garis/panah punya **dua titik ujung** yang bisa ditarik bebas untuk **memutar arah** (panah ke kanan bisa diubah jadi ke kiri). Semua shape bisa dipindah, di-resize, dihapus, di-undo, dan ikut draft pemulihan; tetap di alat ◇ untuk menggambar berturut-turut.
- **🗂️ Multi-sesi screenshot** — tiap capture membuka jendela editor sendiri; screenshot di halaman lain **tidak lagi menimpa** sesi yang sedang terbuka. Retake & panel capture tetap pulang ke jendelanya sendiri; draft pemulihan juga per-sesi.
- **🧭 Pengaturan sesi screenshot** (Pengaturan → Screenshot) — pilih **Timpa sesi aktif** (default) atau **Sesi baru**; saat menimpa bisa dipilih **Langsung timpa** (default) atau **Tanya dulu** (dialog peringatan bila sesi belum disimpan; sesi kosong otomatis diterima).
- **🔍 Debug Log yang benar-benar merekam** — level **error & warning kini selalu terekam** apa pun togglenya (kapasitas 500 entri); error tak tertangani di semua halaman ikut tertangkap; kegagalan MediaRecorder di tengah rekaman dan sumber layar yang mendadak berakhir juga tercatat. Toggle Debug Log kini berarti mode verbose (mencatat pula langkah sukses).

### 🔄 Changed
- **📄 Full Page dirombak ke scroll-and-stitch ala FireShot** — capture per layar lalu dijahit jadi satu gambar, **tanpa debugger**: layout tampil persis seperti aslinya, scroll halaman tersentuh minimal (posisi awal dipulihkan), banner "debugging" tidak muncul lagi, kuota capture browser aman lewat pacing + auto-retry, dan lazy-load tetap terkejar per layar. Halaman internal browser (chrome://) kini diarahkan ke mode Penuh.
- **Editor screenshot** — scrollbar hasil jahitan dibuang otomatis; tinggi halaman diukur ulang saat lazy-load menambah konten.

### 🐛 Fixed
- **Status "MEREKAM" tidak lagi nyangkut** saat jendela perekam ditutup paksa di tengah sesi — badge & status popup kini otomatis diakhiri.
- **Halaman extension yang yatim pasca reload** (popup, editor, pengaturan) kini pulih sendiri — tanpa error "Extension context invalidated" / "No SW" memenuhi konsol; overlay seleksi membersihkan diri sendiri.

## [0.11.0] — 2026-09-14

### ✨ Added
- **🎥 Webcam (camera bubble)** — wajah ikut terekam bersama layar: bubble kamera tampil di atas rekaman dan **ter-bake permanen** ke video hasil (MP4 & WebM).
  - **Bentuk**: *Bubble* (lingkaran), *Kotak* (persegi bersudut membulat), atau *Full* — mode Full hanya untuk pratinjau besar di panel sumber; sesi tidak bisa dimulai selama masih Full (wajib pilih Bubble/Kotak dulu).
  - **Bebas digeser & di-resize langsung di preview** — bahkan **selama rekaman berjalan**; posisi & ukuran dijamin identik antara preview dan hasil (WYSIWYG).
  - **Mirror & ring** — wajah tidak tampil terbalik dan bingkai putih tipis, keduanya bisa dimatikan; ukuran awal pilihan Kecil/Sedang/Besar.
  - **Pratinjau live di panel sumber** — kartu pratinjau webcam mengikuti bentuk & mirror pilihan; izin kamera diminta di sini sehingga saat merekam sudah tidak ada prompt.
  - Aman saat kamera bermasalah: izin ditolak / kamera tidak ada → rekaman tetap jalan normal dengan status "🎥 Kamera tidak aktif" di bar info preview, dan lampu kamera selalu mati otomatis begitu sesi selesai.

### 🔄 Changed
- **Editor screenshot 3 kolom** — card **📖 Panduan Cepat** pindah ke kolom ketiga (sejajar panel Hasil), halaman dilebarkan; di **halaman utama screenshot** kolom panel & panduan disembunyikan sehingga hanya menu sumber yang tampil, dan muncul kembali saat editor terbuka.

### 🐛 Fixed
- **Blur kini bisa digambar di dalam kotak area** — sebelumnya tarikan blur di dalam ✂️ area justru memindahkan area, jadi area harus dikecilkan dulu. (Editor screenshot sudah benar sejak awal; kini editor rekam mengikuti.)


## [0.6.0] — 2026-09-13

### ✨ Added
- **Watermark video (🏷️)** — section baru di jendela rekam untuk mengatur watermark **sebelum** mulai merekam, khusus **teks** (mode gambar tidak tersedia untuk video), lengkap dengan **pratinjau langsung** di atas contoh frame 16:9. Begitu **⏺ Mulai Rekam** ditekan, konfigurasi di-*freeze* dan watermark **ter-bake permanen ke setiap frame** — tidak bisa diubah saat merekam maupun sesudahnya. Preview WYSIWYG juga tampil di atas preview video (mengikuti ✂️ area bila dipasang).
- **Watermark screenshot (🏷️)** — panel *Watermark* di editor screenshot yang muncul **setelah screenshot berhasil** (teks atau gambar upload); begitu diaktifkan, watermark **langsung tampil di preview** dan bebas diedit sampai 💾 Simpan / 📋 Copy — ikut potongan & anotasi terkini serta 🛟 draf otomatis.
- **Mode teks** — teks multi-baris, 5 jenis huruf, **ukuran berbasis persen** (slider % tinggi hasil), gaya **B / I / U** (tebal, miring, garis bawah), warna teks & background, opasitas background + teks (persen), 9 posisi (grid pojok/tengah).
- **Mode gambar** (khusus screenshot) — upload PNG/JPG/WEBP/GIF; cukup atur **letak & ukuran** (slider % lebar hasil) — tanpa opsi warna/opasitas, sesuai kebutuhan watermark.

## [0.5.2] — 2026-09-12

### ✨ Added
- Opsi frame rate **60 fps** di Pengaturan (15/24/30/60) — dilengkapi pengingat memakai Kualitas Sedang/Tinggi agar bitrate cukup.

### 📝 Note
- Default frame rate untuk instalasi baru sudah **30 fps** sejak 0.5.1; pengaturan yang sudah tersimpan di browser tidak berubah otomatis.

## [0.5.1] — 2026-09-12

### 🐛 Fixed
- **Video MP4 hasil rekaman terlihat patah-patah/lompat-lompat** — captureStream dengan fps eksplisit hanya mengambil frame saat canvas digambar rAF (interval tak beraturan / VFR), dan muxer MP4 sensitif terhadap itu. Kini perekaman memakai laju frame **konstan**: `captureStream(0)` + `requestFrame()` berkala via timer, sehingga timing frame stabil untuk muxer MP4 (WebM juga ikut lebih halus).

### 🔄 Changed
- Default **frame rate 15 → 30 fps** untuk instalasi baru (pengaturan yang sudah tersimpan tidak berubah — naikkan manual ke 24/30 bila hasil masih terasa patah).

## [0.5.0] — 2026-09-12

### ✨ Added
- **Pilihan format output video** di ⚙️ Pengaturan → Rekam Video:
  - **MP4** (default, disarankan) — H.264/AAC via muxer MP4 MediaRecorder (Chrome 126+); hasil langsung seekable & kompatibel di semua player.
  - **WebM** (VP9/VP8 + Opus) — file cenderung lebih kecil; otomatis fallback ke format lain bila browser tidak mendukung.
  - MKV tidak tersedia karena MediaRecorder di semua browser tidak memiliki muxer Matroska.

### 🐛 Fixed
- **Preview hasil rekaman tidak bisa di-seek** — WebM dari MediaRecorder tidak menyimpan durasi & indeks Cues sehingga bar playback mati. Preview kini memicu pemindaian durasi otomatis (seek dipaksa ke akhir lalu kembali ke awal) sehingga bisa ditarik. Untuk file yang seekable secara native, pilih format MP4.

## [0.4.1] — 2026-09-12

### 🐛 Fixed
- **Rekaman menghasilkan file 0 MB** — panggilan `applyConstraints` pada track capture layar membuat track berhenti mengirim frame sehingga rekaman otomatis selesai tanpa data. Pendekatan itu dihapus seluruhnya.

### 🔄 Changed
- Default **"Sembunyikan kursor di video"** kini **nonaktif**.
- Fitur sembunyikan kursor kini memakai constraint `cursor: 'never'` hanya bila browser benar-benar mendukung (dicek via `getSupportedConstraints`). Chromium saat ini belum mengimplementasikannya ([issue #394133543](https://issues.chromium.org/issues/394133543)) — kursor tetap terekam, dan halaman Pengaturan menampilkan peringatan bila fitur diaktifkan di browser yang belum mendukung. Pengaturan tersimpan & otomatis berfungsi saat Chromium mendukung.

## [0.4.0] — 2026-09-12

### ✨ Added
- **Lokasi penyimpanan** — pilih folder tujuan lewat ⚙️ Pengaturan → Lokasi Penyimpanan. File video & screenshot bisa ditulis langsung ke folder pilihan tanpa dialog Save As (File System Access API, handle tersimpan di IndexedDB; otomatis fallback ke dialog bila izin tidak berlaku).
- **Backup & pulihkan pengaturan** — Export semua preferensi ke file JSON dan Import untuk memulihkannya (⚙️ Pengaturan → Backup Pengaturan).
- **Sembunyikan kursor di hasil rekaman video** — toggle di ⚙️ Pengaturan → Rekam Video (default **aktif**), memakai constraint `cursor: 'never'` Screen Capture API; otomatis diabaikan bila browser/OS tidak mendukung.

## [0.3.2] — 2026-09-12

### 🔄 Changed
- **Screenshot mode Area kini langsung terpotong di editor** — editor terbuka sudah menampilkan hasil area terpilih saja (bukan gambar penuh dengan kotak area lagi). Kotak area yang tampak di 0.3.1 diganti: potongan diterapkan langsung ke kanvas sebelum masuk editor. Crop manual dengan ✂️ tetap tersedia.

## [0.3.1] — 2026-09-12

### 🐛 Fixed
- **Screenshot mode Area menampilkan gambar penuh di editor** — seleksi rect dari overlay tidak pernah diteruskan ke editor (`region` selalu null), sehingga hasil tampil/simpan penuh alih-alih sesuai area yang dipilih. Kini seleksi area menjadi potongan awal di editor (tetap bisa digeser/di-resize), termasuk penyesuaian koordinat saat scrollbar halaman dibuang dari hasil.

## [0.3.0] — 2026-09-12

### ✨ Added
- **Toggle aktif/nonaktif cek update otomatis** di ⚙️ Pengaturan → Update Otomatis (default **nonaktif**):
  - Nonaktif → alarm periodik dibersihkan, badge NEW & banner update tidak tampil (cek manual tetap tersedia).
  - Aktif → cek berjalan tiap 12 jam + saat browser dibuka.
  - Perubahan toggle langsung berefek tanpa restart browser (sinkron via `chrome.storage.onChanged`).

### 🔄 Changed
- Status update kini memperhitungkan toggle — bila fitur dimatikan, badge NEW, banner recorder, dan indikator popup tidak tampil meski ada hasil cek lama.

## [0.2.0] — 2026-09-12

### ✨ Added
- **Screenshot 4 mode** untuk tab aktif (langsung tanpa picker): Penuh, Area (drag kotak), Bebas (gambar bentuk bebas), dan **Full Page** (seluruh tinggi halaman via debugger protocol + pre-scroll otomatis untuk lazy-load).
- **Editor screenshot** — potong area, blur/mosaik, coretan multi-warna, teks, zoom 25%–400% (Ctrl+scroll), undo/clear, **📋 Copy ke clipboard**, dan **💾 Simpan PNG**.
- **Draf otomatis** — perubahan tersimpan sementara; jendela tertutup tanpa sengaja tetap bisa dipulihkan.
- **Debug Log** — dua tab terpisah (ScreenRecord & Screenshot), checkbox rekam on/off (default nonaktif), maks. 200 entri per fitur.
- **Halaman Pengaturan 3 kolom** — Rekam Video, Panduan Cepat (collapsible), Pengaturan Screenshot (opsi maximize jendela editor).
- **Area recording** bisa digeser & di-resize (termasuk handle resize), konsisten dengan kotak blur.
- **Kursor custom** untuk mode menggambar (terlihat jelas di background terang/gelap).
- Opsi **"kunci ke Jendela & Tab saja"** pada pemilihan sumber.
- Shortcut **Alt+Shift+R** untuk membuka jendela rekam.

### 🔄 Changed
- Nama aplikasi resmi: **Captura** (versi mengikuti file `VERSION`).
- Dialog konfirmasi tutup kini juga aktif di layar hasil yang belum disimpan.
- Scrollbar halaman otomatis dibuang dari hasil screenshot tab.
- Layout halaman pengaturan dua kolom → tiga kolom (rekam video / panduan / screenshot).

### 🐛 Fixed
- Scroll halaman "stuck" setelah full page capture (ganti teknik ke emulasi metrik + clear override).
- Warning `modulepreload` cross-world di console Chrome 130+.
- Retake screenshot kini selalu menargetkan tab sumber yang sama.

## [0.1.0] — 2026-09-11

### ✨ Added
- Rekam layar dasar: pilih sumber (jendela/tab/layar) dengan default **Jendela**, pause/resume, output WebM (VP9).
- **Area recording** dan **blur/mosaik titik tertentu** saat merekam (WYSIWYG).
- Audio opsional: microphone, audio sistem/tab, atau keduanya.
- Badge REC, timer, dan penyimpanan melalui dialog Save As.
- Halaman pengaturan dengan penyimpanan lokal (chrome.storage.local).
