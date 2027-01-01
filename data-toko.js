/* ============================================================
   DATA TOKO: semua yang sering kamu ubah ada di file ini.
   ============================================================ */
window.TOKO = {
  nama: "Aufa Elektronik & 3D Print",
  wa: "62895414110601",              // nomor WhatsApp, format 62...
  email: "mukhammadaufaalauddin@gmail.com",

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

  // CHATBOT. "kata" = kata kunci, "jawab" = balasan bot, "tombol" = saran lanjutan.
  bot: [
    { kata: ["voice ai","voice","suara","gemini","asisten"], jawab: "Trainer kit Advance punya voice AI. Kamu bicara ke mikrofonnya, AI memahami perintahnya, lalu alat menjalankan lampu, servo, atau relay. Fitur ini perlu koneksi WiFi.", tombol: ["Harga produk","Chat Aufa"] },
    { kata: ["buku","panduan","box","kotak","isi paket","paket","dapat apa","kelengkapan","modul belajar"], jawab: "Setiap trainer kit dan robot line follower sudah termasuk buku panduan dan box.", tombol: ["Harga produk","Cara pesan"] },
    { kata: ["bayar","pembayaran","qris","transfer","gopay","seabank","rekening","bca","dana","ovo"], jawab: "Bisa pakai QRIS, transfer BCA, SeaBank, atau GoPay. Nomor dan kode QRIS ada di bagian Pembayaran. Bayar setelah total dan ongkir dikonfirmasi di WhatsApp, ya.", tombol: ["Cara pesan","Hitung cetak 3D"] },
    { kata: ["cara pesan","cara order","cara beli","pesan","order","beli","checkout"], jawab: "Masukkan barang ke keranjang, isi nama dan alamat, lalu pilih cara bayar. Pesananmu tersusun otomatis di WhatsApp, tinggal tekan kirim.", tombol: ["Lihat produk","Cara bayar"] },
    { kata: ["bahan","filament","pla","petg","tpu","material"], jawab: "{gram}\n\nPLA untuk pajangan dan prototipe, PETG untuk komponen yang butuh kuat, TPU untuk yang lentur. Kalau ragu, ceritakan saja dipakai untuk apa.", tombol: ["Ukuran maksimal","Hitung cetak 3D"] },
    { kata: ["ukuran","maksimal","besar","dimensi","cm","mm"], jawab: "Bidang cetaknya 180 × 180 × 180 mm. Benda yang lebih besar masih bisa dibagi beberapa bagian lalu disambung.", tombol: ["Pilihan bahan","Hitung cetak 3D"] },
    { kata: ["stl","file","format","step","3mf","obj","tidak punya","belum punya","desain"], jawab: "File STL bisa langsung dihitung di halaman ini. Untuk 3MF atau STEP, kirim lewat WhatsApp. Belum punya file? Kirim foto, sketsa, atau ukurannya, nanti dibantu desain.", tombol: ["Hitung cetak 3D","Chat Aufa"] },
    { kata: ["hitung","harga cetak","biaya cetak","per gram","pergram","gram","cetak","print","3d","estimasi"], jawab: "Cetak 3D dihitung per gram.\n{gram}\n\nMasukkan file STL di kalkulator, atau tulis di sini beratnya, misalnya \"50 gram PETG\".", tombol: ["Buka kalkulator","Pilihan bahan"] },
    { kata: ["harga","berapa","murah","diskon","nego"], jawab: "{harga}\n\nHarga cetak 3D bisa dihitung di kalkulator.", tombol: ["Lihat produk","Hitung cetak 3D"] },
    { kata: ["kirim","ongkir","ekspedisi","jne","jnt","alamat","ambil","lokasi","area","surabaya","gresik","antar","cod"], jawab: "Melayani area Surabaya dan Gresik. Pesanan bisa diantar atau diambil sendiri. Ongkir dan titik ambil dikonfirmasi di WhatsApp sebelum kamu membayar.", tombol: ["Cara pesan","Chat Aufa"] },
    { kata: ["lama","kapan","selesai","jadi","estimasi waktu","pre order","preorder","pre-order","ready","stok","po"], jawab: "Trainer kit dan robot line follower dibuat setelah dipesan, kira-kira 1 minggu. Untuk cetak 3D, lamanya tergantung ukuran benda dan antrean. Jadwal pastinya dikonfirmasi di WhatsApp.", tombol: ["Hitung cetak 3D","Chat Aufa"] },
    { kata: ["esp32","trainer","kit","basic","advance","line follower","robot","produk","jual"], jawab: "{harga}", tombol: ["Lihat produk","Chat Aufa"] },
    { kata: ["pcb","board","stm32","iot","skripsi","tugas akhir","tugas","custom","jasa"], jawab: "{jasa}\n\nBisa dibantu desain PCB, rakit dan program ESP32 atau STM32, juga konsultasi alat untuk proyek belajar. Ceritakan kebutuhannya di WhatsApp.", tombol: ["Chat Aufa"] },
    { kata: ["siapa","aufa","portofolio","portfolio","pengalaman"], jawab: "Aufa Alauddin, mahasiswa D4 Teknik Elektro Otomasi ITS. Flight controller rancangannya dipakai tim Bayucaraka ITS, juara umum KRTI 2026.", tombol: ["Lihat karya","Chat Aufa"] },
    { kata: ["halo","hai","hi","hallo","pagi","siang","sore","malam","assalamualaikum","p"], jawab: "Halo! Mau cetak 3D atau cari trainer kit ESP32 atau robot?", tombol: ["Harga produk","Hitung cetak 3D","Cara bayar"] },
    { kata: ["terima kasih","makasih","thanks","oke","ok"], jawab: "Sama-sama. Kalau ada yang lain, tulis saja di sini.", tombol: ["Chat Aufa"] }
  ]
};
