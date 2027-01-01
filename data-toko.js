/* ============================================================
   DATA TOKO: semua yang sering kamu ubah ada di file ini.
   ============================================================ */
window.TOKO = {
  nama: "Aufa Elektronik & 3D Print",
  wa: "62895414110601",              // nomor WhatsApp, format 62...
  email: "mukhammadaufaalauddin@gmail.com",
  instagram: "aufaelektronik3d",         // nama akun tanpa @

  // PEMBAYARAN. Isi "nomor" dan "atasNama" kalau mau tampil di situs.
  // Selama kosong, pembeli diberi tahu bahwa detailnya dikirim lewat WhatsApp.
  // Untuk QRIS: simpan gambarnya di folder foto, lalu isi gambar: "foto/qris.png"
  bayar: [
    { id: "qris",    nama: "QRIS",         ket: "Scan dari aplikasi bank atau e-wallet mana pun", nomor: "", atasNama: "AUFA 3DP, DIGITAL & KREATIF", gambar: "foto/qris.png" },
    { id: "bank",    nama: "Transfer BCA", ket: "Dari m-banking, internet banking, atau ATM", nomor: "7901635718", atasNama: "AUFA", gambar: "" },
    { id: "seabank", nama: "SeaBank",      ket: "Transfer ke rekening SeaBank", nomor: "901410278152", atasNama: "", gambar: "" },
    { id: "gopay",   nama: "GoPay",        ket: "Kirim saldo dari aplikasi Gojek atau GoPay", nomor: "0895414110601", atasNama: "", gambar: "" }
  ],

  // AREA LAYANAN: pilihan pengiriman saat checkout. alamat: true = pembeli wajib isi alamat.
  kirim: [
    { nama: "Diantar di Surabaya", alamat: true },
    { nama: "Diantar di Gresik", alamat: true },
    { nama: "Ambil sendiri", alamat: false }
  ],

  // PRODUK & JASA. harga: angka tanpa titik (contoh 350000), atau null = "Tanya harga".
  // mulai: true = harga terendah, tampil sebagai "Mulai Rp...". preorder: lama pembuatan. paket: isi yang diterima pembeli.
  // grosir: harga per unit kalau beli sejumlah "min" atau lebih dari produk yang sama.
  produk: [
    { id: "kit-basic", jenis: "produk", preorder: "sekitar 1 minggu", paket: "Alat, buku panduan, dan box", nama: "Trainer kit ESP32 Basic", harga: 450000, grosir: { min: 3, harga: 300000 }, foto: "foto/kit-basic.webp",
      ket: "Untuk mulai belajar ESP32. Berisi relay, 5 LED, 5 tombol, buzzer, layar OLED, sensor suhu DHT11, ultrasonik, dan sensor cahaya LDR.",
      cocok: "Pemula, SMK, praktikum dasar" },
    { id: "kit-advance", jenis: "produk", preorder: "sekitar 1 minggu", paket: "Alat, buku panduan, dan box", nama: "Trainer kit ESP32 Advance", harga: 700000, grosir: { min: 3, harga: 570000 }, foto: "foto/kit-advance.webp",
      ket: "Sudah ada voice AI: beri perintah lewat suara, alat menjalankannya. Juga ada sensor gerak PIR, mikrofon I²S, sensor gerak MPU-6050, dan servo.",
      cocok: "Kampus, lab, proyek IoT" },
    { id: "line-follower", jenis: "produk", preorder: "sekitar 1 minggu", paket: "Alat, buku panduan, dan box", nama: "Robot line follower ESP32", harga: 350000, foto: "foto/line-follower.webp",
      ket: "Robot dua roda pengikut garis dengan ESP32, sensor garis, layar OLED, dua tombol, dan tempat baterai isi ulang.",
      cocok: "Belajar robotika, lomba, workshop" },
    { id: "j-casing", jenis: "jasa", nama: "Desain casing 3D", harga: 50000, mulai: true, ket: "Kirim ukuran atau board-nya, kami gambar casing yang pas. Biaya cetak dihitung terpisah." },
    { id: "j-pcb", jenis: "jasa", nama: "Desain PCB custom", harga: 150000, mulai: true, ket: "Skematik, layout, daftar komponen, sampai file siap fabrikasi. Belum termasuk ongkos produksi PCB." },
    { id: "j-iot", jenis: "jasa", nama: "Rakit & program ESP32 / STM32", harga: 200000, mulai: true, ket: "Firmware, sensor, dashboard web, dan pengujian alat. Belum termasuk komponen." }
  ],

  // TARIF CETAK 3D (Bambu Lab A1 mini). Harga = berat (gram) x perGram.
  cetak: {
    maks: 180,        // mm, ukuran bidang cetak
    isi: 15,          // %, kepadatan isi untuk menghitung berat dari file STL
    bahan: [
      { id: "PLA",  perGram: 500, massa: 1.24, ket: "Pajangan, prototipe, casing dalam ruangan" },
      { id: "PETG", perGram: 700, massa: 1.27, ket: "Lebih kuat dan tahan panas, untuk komponen fungsional" },
      { id: "TPU",  perGram: 750, massa: 1.21, ket: "Lentur seperti karet, untuk pelindung dan bantalan" }
    ]
  },

  // CHATBOT. "kuat" = kata yang pasti tentang topik ini, "kata" = kata pendukung, "jawab" = balasan bot,
  // "tombol" = saran lanjutan. Ejaan santai (brp, gmn, tf) dan salah ketik ringan sudah dipahami otomatis.
  // utama: true = topik ini didahulukan dan dijawab sendirian.
  // kartu: "produk" | "bayar" | "beda". alur: "cetak" | "pilih" | "custom" memulai tanya jawab bertahap.
  bot: [
    { id: "pilih", kuat: ["pilihkan kit","pilihkan","rekomendasi","rekomendasikan","saran","bingung","cocok"], kata: ["pemula","belajar","smk","kampus","praktikum","siswa","mahasiswa","anak"], alur: "pilih" },
    { id: "custom", kuat: ["alat custom","pesan custom","skripsi","tugas akhir","buat alat","alat otomatis","proyek iot"], kata: ["custom","proyek","tugas","alat","otomatis","iot"], alur: "custom" },
    { id: "hitung", kuat: ["hitung cetak","hitung cetak 3d","hitung lagi","harga cetak","estimasi","kalkulator","per gram","pergram"], kata: ["hitung","gram"], alur: "cetak" },
    { id: "cetak", kuat: ["cetak 3d","3d cetak","jasa cetak"], kata: ["cetak","3d","miniatur","gantungan","casing"], jawab: "Bisa. Cetak 3D dihitung per gram:\n{gram}\n\nTidak ada biaya minimal. Kirim file STL di sini atau tulis beratnya, langsung saya hitung.", tombol: ["Hitung cetak 3D","Pilihan bahan","Ukuran maksimal","Belum punya file"] },
    { id: "ig", kuat: ["instagram","ig","medsos","media sosial","sosmed"], kata: ["akun"], jawab: "Instagram toko: @{ig}.", tombol: ["Buka Instagram","Lihat harga"] },
    { id: "voice", kuat: ["voice ai","voice","perintah suara","gemini"], kata: ["suara","ai"], jawab: "Voice AI ada di trainer kit Advance. Kamu bicara ke mikrofonnya, AI memahami perintahnya, lalu lampu, servo, atau relay bergerak. Alat harus tersambung ke WiFi.", tombol: ["Harga Advance","Beda Basic dan Advance"] },
    { id: "paket", kuat: ["isi paket","isi paketnya","isi paketnya apa","buku","panduan","box","dapat apa","kelengkapan","modul belajar"], kata: ["paket","isi","modul"], jawab: "Setiap trainer kit dan robot line follower datang dengan alatnya, buku panduan, dan box.", tombol: ["Lihat harga","Berapa lama jadinya?","Cara pesan"] },
    { id: "bayar", kuat: ["bayar","qris","transfer","gopay","seabank","rekening","bca","cara bayar"], kata: [], kartu: "bayar", jawab: "Ini pilihan pembayarannya. Transfer setelah Aufa mengonfirmasi total dan ongkir di WhatsApp, ya. Jangan bayar duluan.", tombol: ["Cara pesan","Buka keranjang"] },
    { id: "dana", utama: true, kuat: ["dana","ovo","shopeepay","linkaja"], jawab: "Bisa, lewat QRIS. Buka aplikasinya, lalu scan kode QRIS toko. Lakukan setelah total dikonfirmasi di WhatsApp, ya.", tombol: ["Cara bayar","Cara pesan"] },
    { id: "cod", utama: true, kuat: ["cod","bayar di tempat","dp","cicil"], jawab: "Belum ada ketentuan tertulis untuk COD, DP, atau cicilan. Pembayaran yang tersedia QRIS, transfer BCA, SeaBank, dan GoPay. Untuk pengecualian, tanyakan langsung ke Aufa.", tombol: ["Tanya Aufa langsung","Cara bayar"] },
    { id: "pesan", kuat: ["cara pesan","cara beli","cara"], kata: ["pesan","beli"], jawab: "1. Masukkan barang ke keranjang, bisa langsung dari chat ini.\n2. Isi nama dan alamat.\n3. Tekan kirim. Pesananmu tersusun otomatis di WhatsApp.\n4. Aufa konfirmasi total dan ongkir, baru kamu bayar.", tombol: ["Lihat harga","Buka keranjang","Cara bayar"] },
    { id: "bahan", kuat: ["bahan","filament","pla","petg","tpu","material"], kata: ["kuat","lentur","panas"], jawab: "{gram}\n\nPLA untuk pajangan dan prototipe. PETG untuk komponen yang harus kuat atau kena panas. TPU untuk yang lentur seperti karet.", tombol: ["Hitung cetak 3D","Ukuran maksimal"] },
    { id: "ukuran", kuat: ["ukuran maksimal","ukuran","dimensi","paling besar"], kata: ["maksimal","besar"], jawab: "Sekali cetak maksimal 18 × 18 × 18 cm. Benda yang lebih besar dibagi beberapa bagian lalu disambung. Tulis saja ukurannya, misalnya \"25 x 10 x 5 cm\", nanti saya cek.", tombol: ["Hitung cetak 3D","Pilihan bahan"] },
    { id: "file", kuat: ["stl","3mf","step","obj","belum punya file","belum punya","desain casing","sketsa"], kata: ["file","format","desain"], jawab: "File STL bisa dihitung langsung di sini lewat tombol klip. Untuk 3MF atau STEP, kirim ke WhatsApp.\n\nBelum punya file? Kirim foto, sketsa, atau ukurannya. Desain casing mulai Rp50.000, di luar biaya cetak.", tombol: ["Pilih file STL","Chat Aufa"] },
    { id: "harga", kuat: ["lihat harga","daftar harga","price list","pricelist","katalog"], kata: ["harga","berapa","murah"], kartu: "produk", jawab: "Ini harga satuannya. Trainer kit lebih murah mulai 3 unit dari tipe yang sama. Semua dibuat setelah dipesan, sekitar 1 minggu.", tombol: ["Pilihkan kit untuk saya","Hitung cetak 3D","Kisaran harga jasa"] },
    { id: "nego", kuat: ["diskon","nego","promo","potongan","kurang harga","kurangi","voucher","kemahalan","mahal","grosir","reseller"], kata: ["kurang"], jawab: "Potongan yang berlaku: beli 3 atau lebih trainer kit dari tipe yang sama.\n\nBasic Rp450.000 jadi Rp300.000 per unit.\nAdvance Rp700.000 jadi Rp570.000 per unit.\n\nUntuk jumlah besar, bicarakan langsung dengan Aufa.", tombol: ["3 basic berapa?","3 advance berapa?","Tanya Aufa langsung"] },
    { id: "kirim", kuat: ["kirim","ongkir","ekspedisi","jne","jnt","surabaya","gresik","area layanan","luar kota"], kata: ["alamat","ambil","lokasi","area","antar","dimana"], jawab: "Area layanan Surabaya dan Gresik, bisa diantar atau diambil sendiri. Ongkir dan titik ambil dikonfirmasi di WhatsApp sebelum kamu membayar.", tombol: ["Cara pesan","Cara bayar"] },
    { id: "waktu", kuat: ["berapa lama","lama","kapan jadi","kapan","preorder","stok","ready"], kata: ["selesai","jadi","cepat"], jawab: "Trainer kit dan robot dibuat setelah dipesan, sekitar 1 minggu. Cetak 3D tergantung ukuran benda dan antrean. Tanggal pastinya dikonfirmasi di WhatsApp.", tombol: ["Cara pesan","Lihat harga"] },
    { id: "jasa", kuat: ["kisaran harga jasa","harga jasa","pcb","stm32","desain pcb","rakit","program"], kata: ["jasa","board","firmware"], jawab: "{jasa}\n\nItu harga mulai. Angka akhirnya mengikuti kerumitan dan belum termasuk komponen atau ongkos produksi PCB.", tombol: ["Pesan alat custom","Lihat karya","Chat Aufa"] },
    { id: "garansi", utama: true, kuat: ["garansi","rusak","retur","refund","komplain","klaim"], kata: ["kembali"], jawab: "Ketentuan garansi belum tertulis di toko ini, jadi saya tidak mau menebak. Pastikan ke Aufa sebelum membayar. Kalau alatmu bermasalah, kirim foto atau videonya ke WhatsApp.", tombol: ["Tanya Aufa langsung"] },
    { id: "ide", kuat: ["arduino","arduino ide","micropython","platformio","bahasa pemrograman","coding","koding"], kata: ["bahasa","esp32"], jawab: "ESP32 bisa diprogram lewat Arduino IDE, PlatformIO, atau MicroPython. Sambungkan dengan kabel USB, lalu unggah programnya.", tombol: ["Pilihkan kit untuk saya","Isi paketnya apa?"] },
    { id: "siapa", kuat: ["siapa aufa","siapa","portofolio","pengalaman","karya","pemilik"], kata: ["aufa"], jawab: "Toko ini dikelola Aufa Alauddin, mahasiswa D4 Teknik Elektro Otomasi ITS. Flight controller rancangannya dipakai tim Bayucaraka ITS, juara umum KRTI 2026.", tombol: ["Lihat karya","Chat Aufa"] },
    { id: "bot", kuat: ["kamu ai","ini ai","chatgpt","kamu robot","kamu bot","if else","chatbot","pakai ai","kamu siapa","siapa kamu"], jawab: "Saya bot toko, bukan orang dan bukan ChatGPT. Jawaban saya disiapkan Aufa, dan harga dihitung dari tarif toko. Iya, isinya banyak if else, tapi hitungannya benar.", tombol: ["Hitung cetak 3D","Chat Aufa"] },
    { id: "hosting", kuat: ["hosting","website ini","hosting dimana","dihosting"], jawab: "Website ini dihosting di GitHub Pages. Bot-nya berjalan langsung di browser kamu, tanpa server.", tombol: ["Lihat karya","Chat Aufa"] },
    { id: "produk", kuat: ["jual apa","trainer kit","produk"], kata: ["trainer","kit","jual","barang"], kartu: "produk", jawab: "Ada dua trainer kit ESP32 dan satu robot line follower. Selain itu kami terima cetak 3D, desain PCB, dan alat custom.", tombol: ["Pilihkan kit untuk saya","Hitung cetak 3D","Pesan alat custom"] },
    { id: "sapa", ringan: true, kata: ["halo","hai","hi","hallo","helo","pagi","siang","sore","malam","assalamualaikum","p","permisi","min","kak","bang","mas","tes","test"], jawab: "Halo! Ada yang bisa dibantu?", tombol: ["Pilihkan kit untuk saya","Hitung cetak 3D","Lihat harga","Pesan alat custom"] },
    { id: "makasih", ringan: true, kata: ["terima kasih","makasih","thanks","suwun","nuwun","oke","ok","sip","siap","mantap"], jawab: "Sama-sama. Kalau ada yang lain, tulis saja di sini.", tombol: ["Buka keranjang","Chat Aufa"] }
  ]
};
