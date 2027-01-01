/* ============================================================
   BOT TOKO. Jawaban tetap ada di data-toko.js (bagian "bot").
   File ini mengurus cara bot memahami kalimat, menghitung harga,
   dan menampilkan kartu produk. Semuanya berjalan di browser.
   ============================================================ */
(()=>{
const A=window.AUFA,{T,$,rp,esc,wa,P,C,IG}=A,log=$('log');
const ic=(n,c='')=>`<svg class="ic ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const KIT=T.produk.filter(p=>p.jenis==='produk'),JASA=T.produk.filter(p=>p.jenis==='jasa');

// ---------- memahami kalimat ----------
const SLANG={brp:'berapa',brapa:'berapa',brpa:'berapa',piro:'berapa',hrg:'harga',hrga:'harga',rego:'harga',regane:'harga',harganya:'harga',price:'harga',biaya:'harga',tarif:'harga',gmn:'bagaimana',gmna:'bagaimana',gimana:'bagaimana',piye:'bagaimana',caranya:'cara',bs:'bisa',iso:'bisa',gak:'tidak',ga:'tidak',nggak:'tidak',ngga:'tidak',enggak:'tidak',gk:'tidak',tdk:'tidak',ora:'tidak',dmn:'dimana',dmna:'dimana',mana:'dimana',endi:'dimana',ndi:'dimana',krm:'kirim',dikirim:'kirim',pengiriman:'kirim',ngirim:'kirim',diantar:'antar',anter:'antar',tf:'transfer',trf:'transfer',byr:'bayar',pembayaran:'bayar',bayarnya:'bayar',tuku:'beli',membeli:'beli',pembelian:'beli',ambil:'ambil',psn:'pesan',pesen:'pesan',memesan:'pesan',pemesanan:'pesan',order:'pesan',checkout:'pesan',sby:'surabaya',sda:'sidoarjo',jkt:'jakarta',mlg:'malang',adv:'advance',advanced:'advance',kpn:'kapan',print:'cetak',ngeprint:'cetak',printing:'cetak',nyetak:'cetak',mencetak:'cetak',dicetak:'cetak',cetakan:'cetak',ngeprin:'cetak',porto:'portofolio',portfolio:'portofolio',bikin:'buat',bikinin:'buat',buatkan:'buat',buatin:'buat',membuat:'buat',pembuatan:'buat',gawe:'buat',gawekno:'buat',bikinkan:'buat',dibuatkan:'buat',dibuat:'buat',bedanya:'beda',perbedaan:'beda',dibanding:'beda',vs:'beda',bandingkan:'beda',perbandingan:'beda',dgn:'dengan',utk:'untuk',klo:'kalau',kalo:'kalau',lek:'kalau',nak:'kalau',yg:'yang',sing:'yang',murid:'siswa',mhs:'mahasiswa',satu:'1',dua:'2',tiga:'3',empat:'4',lima:'5',enam:'6',tujuh:'7',delapan:'8',sembilan:'9',sepuluh:'10',selusin:'12',website:'website',web:'website',situs:'website',aplikasi:'aplikasi',app:'aplikasi',apk:'aplikasi',duit:'budget',bujet:'budget',dana:'dana',filamen:'filament',lemot:'lama'};
const UMUM=new Set('yang untuk dengan kalau saya kamu kami bisa tidak dalam lebih sudah belum masih sama juga atau dari pada akan punya harus kalian barang dapat dapet pakai pake tolong minta banget dulu nanti besok berapa bagaimana dimana kapan benar sangat warna putih hitam merah orang rumah sendiri semua setiap butuh ingin bantu'.split(' '));
const jarak=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const x=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]!==b[j-1]));p=x}}return d[b.length]};
const bersih=s=>s.toLowerCase().replace(/[“”"'’`?!;:()]/g,' ').replace(/(\d)[.](?=\d{3}\b)/g,'$1').replace(/,(?!\d)/g,' ').replace(/\.(?!\d)/g,' ').replace(/\bpre[- ]?order\b/g,'preorder').replace(/\bline[- ]?follower\b|\blinefollower\b/g,'line follower').replace(/\s+/g,' ').trim();
const KOSA=new Set();for(const i of T.bot)for(const k of [...(i.kata||[]),...(i.kuat||[])])k.split(' ').forEach(w=>KOSA.add(w));'basic advance robot follower trainer budget pemula kampus website aplikasi keranjang rekomendasi'.split(' ').forEach(w=>KOSA.add(w));
const akar=w=>w.length>6?w.replace(/(nya|kah|lah|ku|mu)$/,''):w;
function token(s){return bersih(s).split(' ').map(w=>{w=SLANG[w]||w;if(KOSA.has(w)||UMUM.has(w)||/\d/.test(w))return w;const a=SLANG[akar(w)]||akar(w);if(KOSA.has(a))return a;
 if(a.length>=5){let b,bd=9;for(const k of KOSA)if(k[0]===a[0]&&k.length>=5&&Math.abs(k.length-a.length)<2){const d=jarak(a,k);if(d<bd){bd=d;b=k}}if(bd<=(a.length>=8?2:1))return b}return a}).filter(Boolean)}
const cocok=(tk,k)=>{const w=k.split(' ');for(let i=0;i+w.length<=tk.length;i++)if(w.every((x,j)=>tk[i+j]===x))return w.length;return 0};
const ada=(tk,...k)=>k.some(x=>cocok(tk,x));

const FITUR=[['relay',['relay'],1],['LED',['led','lampu'],1],['tombol',['tombol','button'],1],['buzzer',['buzzer'],1],['layar OLED',['oled','layar','lcd'],1],['sensor suhu DHT11',['dht11','dht','suhu','kelembapan'],1],['sensor ultrasonik',['ultrasonik','ultrasonic','jarak'],1],['sensor cahaya LDR',['ldr','cahaya'],1],['sensor gerak PIR',['pir','gerak'],0],['mikrofon I²S',['mikrofon','mic','microphone'],0],['MPU-6050',['mpu6050','mpu-6050','mpu','gyro','akselerometer'],0],['servo',['servo'],0],['voice AI',['voice'],0]];
const KOTA='sidoarjo malang jakarta bandung semarang yogyakarta jogja solo lamongan mojokerto pasuruan jombang tuban kediri madiun jember banyuwangi bali denpasar madura bangkalan bekasi tangerang depok bogor medan makassar lombok kalimantan sumatra sulawesi papua probolinggo blitar bojonegoro'.split(' ');

function baca(s){const t=bersih(s),tk=token(s),j=tk.join(' '),e={t,tk,j};
 e.produk=[];if(ada(tk,'basic'))e.produk.push('kit-basic');if(ada(tk,'advance'))e.produk.push('kit-advance');if(ada(tk,'line follower','robot','follower'))e.produk.push('line-follower');e.produk=e.produk.filter(i=>P[i]);
 const g=t.match(/(\d+(?:[.,]\d+)?)\s*(kg|kilo|gram|gr|g)\b/);if(g)e.gram=Math.round(parseFloat(g[1].replace(',','.'))*(g[2][0]==='k'?1000:1));
 e.bahan=C.bahan.find(b=>tk.includes(b.id.toLowerCase()));
 const u=t.match(/(\d+(?:[.,]\d+)?)\s*(?:cm|mm)?\s*[x×*]\s*(\d+(?:[.,]\d+)?)\s*(?:cm|mm)?(?:\s*[x×*]\s*(\d+(?:[.,]\d+)?))?\s*(cm|mm)?/)||t.match(/(\d+(?:[.,]\d+)?)()()\s*(cm|mm)\b/)||t.match(/(\d+(?:[.,]\d+)?)()()\s*(meter)\b/);
 if(u){const k=u[4]==='mm'?1:u[4]==='meter'?1000:10;e.ukuran=[u[1],u[2],u[3]].filter(Boolean).map(x=>parseFloat(x.replace(',','.'))*k)}
 const b=t.match(/(\d+(?:[.,]\d+)?)\s*(rb|ribu|k|jt|juta)\b/)||t.match(/(?:rp\s*|budget\s*)(\d{5,})()/);if(b)e.uang=parseFloat(b[1].replace(',','.'))*({rb:1e3,ribu:1e3,k:1e3,jt:1e6,juta:1e6}[b[2]]||1);
 const sisa=tk.join(' ').replace(/\d+(?:[.,]\d+)?\s*(kg|kilo|gram|gr|g|rb|ribu|k|jt|juta|cm|mm|meter|hari|minggu|bulan|jam|tahun)\b/g,' ').replace(/\d+\s*[x×*]\s*\d+\S*/g,' ');
 const n=sisa.match(/(?:^| )(\d{1,3})(?= |$|pcs|unit|biji|buah|set|x)/);if(n&&+n[1]>0)e.n=+n[1];
 e.daftar=e.produk.map(id=>{const k={'kit-basic':'basic','kit-advance':'advance','line-follower':'(?:robot |line )*(?:follower|robot)'}[id],m=sisa.match(new RegExp('(\\d{1,3}) ?(?:unit |pcs |biji |buah |set |kit |trainer |esp32 )*'+k))||(e.produk.length<2&&n?[0,n[1]]:sisa.match(new RegExp(k+' (?:x ?)?(\\d{1,3})(?= |$)')));return{id,n:m?+m[1]:0}});
 e.fitur=FITUR.filter(f=>ada(tk,...f[1]));e.kota=KOTA.find(k=>tk.includes(k));return e}

// ---------- ingatan percakapan ----------
let ing={produk:null,salah:0,alur:null,tanya:''};
const unit=(p,q)=>A.unit(p,q);
const tHarga=(p,n=1)=>{const h=unit(p,n);return p.grosir?(n>=p.grosir.min?`${n} unit ${p.nama}: ${rp(h)} per unit, total ${rp(h*n)}. Hemat ${rp((p.harga-h)*n)} dari harga satuan.`:n>1?`${n} unit ${p.nama}: ${rp(h)} per unit, total ${rp(h*n)}.`:`${p.nama} ${rp(p.harga)} per unit. Mulai ${p.grosir.min} unit jadi ${rp(p.grosir.harga)} per unit.`):n>1?`${n} unit ${p.nama}: ${rp(h)} per unit, total ${rp(h*n)}.`:`${p.nama} ${rp(p.harga)} per unit.`};
const tips=(p,n)=>{const g=p.grosir;if(!g||n>=g.min||n<2)return'';const s=g.harga*g.min-p.harga*n;return s<=0?` Ambil ${g.min} sekalian: totalnya ${s?'malah '+rp(-s)+' lebih murah':'sama, '+rp(g.harga*g.min)}.`:` Tambah ${g.min-n} lagi, harganya turun jadi ${rp(g.harga)} per unit.`};
const MENU=['Pilihkan kit untuk saya','Hitung cetak 3D','Lihat harga','Pesan alat custom'];

// ---------- alur bertahap ----------
const ALUR={
 cetak:{
  awal:()=>({teks:'Kita hitung harganya. Sudah punya file STL, atau sudah tahu beratnya?',tombol:['Pilih file STL','Saya tahu beratnya','Belum punya file']}),
  terima(e,d){
   if(!d.g&&!d.file){
    if(ada(e.tk,'belum punya','tidak punya','tidak ada'))return ing.alur=null,{teks:'Tidak apa-apa. Kirim foto, sketsa, atau ukuran bendanya ke Aufa. Desain casing mulai '+rp(P['j-casing']?.harga||0)+', biaya cetaknya dihitung terpisah per gram.',tombol:['Chat Aufa','Pilihan bahan']};
    if(ada(e.tk,'tahu beratnya','tahu berat'))return{teks:'Berapa gram beratnya? Tulis angkanya saja.',tombol:['20 gram','50 gram','100 gram']};
    const g=e.gram||(/^\d+$/.test(e.t)?+e.t:0);if(!g)return null;if(g>5000)return{teks:'Di atas 5 kg perlu dihitung langsung oleh Aufa, karena pasti dicetak per bagian. Tulis berat lain kalau tadi salah ketik.',tombol:['Chat Aufa']};d.g=g;if(e.bahan)d.b=e.bahan.id}
   else if(!d.b){if(!e.bahan)return ada(e.tk,'bingung','terserah','tidak tahu','bebas')?{teks:'Untuk pajangan dan casing dalam ruangan, PLA sudah cukup dan paling murah.',tombol:C.bahan.map(b=>b.id)}:null;d.b=e.bahan.id}
   else if(!d.n){const n=e.n||(/^\d+$/.test(e.t)?+e.t:0);if(!n)return null;d.n=Math.min(500,n)}
   if(!d.b)return{teks:`${d.file?'File terbaca: '+d.file+'. ':d.g+' gram, oke. '}Mau pakai bahan apa?\n\n`+C.bahan.map(b=>`${b.id}, ${rp(b.perGram)}/gram: ${b.ket.toLowerCase()}`).join('\n'),tombol:C.bahan.map(b=>b.id)};
   if(!d.n)return{teks:'Berapa buah?',tombol:['1 buah','2 buah','5 buah','10 buah']};
   ing.alur=null;const h=A.cetak({g:d.file?0:d.g,b:d.b,n:d.n});return h?{teks:'Ini perkiraannya. Berat akhir dicek lagi sebelum kamu membayar.',kartu:kCetak(h,d),tombol:['Hitung lagi','Cara pesan','Chat Aufa']}:{teks:'Hitungannya gagal. Coba lewat kalkulator di halaman, ya.',tombol:['Buka kalkulator']}}},
 pilih:{
  awal:()=>({teks:'Alatnya mau dipakai untuk apa?',tombol:['Baru belajar ESP32','Praktikum sekolah','Proyek IoT atau skripsi','Robotika dan lomba']}),
  terima(e,d){
   if(!d.p){
    if(ada(e.tk,'robotika','lomba','robot','garis','follower'))d.p='line-follower';
    else if(ada(e.tk,'iot','skripsi','kampus','mahasiswa','lab','voice','suara','servo','proyek','advance','kuliah','tugas akhir'))d.p='kit-advance';
    else if(ada(e.tk,'belajar','pemula','sekolah','smk','praktikum','siswa','anak','dasar','basic','baru','hobi','sma'))d.p='kit-basic';
    if(!d.p)return null;
    const s={'kit-basic':'Pilih Basic. Sensor dan output dasarnya lengkap, jadi materi awalnya tidak langsung berat.','kit-advance':'Pilih Advance. Ada voice AI, sensor gerak, MPU-6050, dan servo, jadi bahannya cukup untuk proyek.','line-follower':'Pilih robot line follower. Kamu belajar sensor garis, motor, dan kontrol PID sekaligus.'}[d.p];
    d.s=s;if(!P[d.p].grosir){ing.alur=null;ing.produk=d.p;return{teks:s,kartu:kProduk(d.p,1),tombol:['Isi paketnya apa?','Berapa lama jadinya?','Cara pesan']}}
    return{teks:s+'\n\nButuh berapa unit?',tombol:['1 unit','3 unit','10 unit']}}
   const n=e.n||(/^\d+$/.test(e.t)?+e.t:0);if(!n)return null;ing.alur=null;ing.produk=d.p;return{teks:tHarga(P[d.p],n)+tips(P[d.p],n),kartu:kProduk(d.p,n),tombol:['Isi paketnya apa?','Berapa lama jadinya?','Cara pesan']}}},
 custom:{
  awal:()=>({teks:'Saya catat dulu kebutuhannya supaya Aufa langsung paham. Alatnya harus bisa apa?',tombol:['Batal'],contoh:'Contoh: siram tanaman otomatis, dipantau dari HP'}),
  terima(e,d,asli){
   if(!d.f){if(asli.length<6)return{teks:'Ceritakan sedikit lebih lengkap. Misalnya sensor yang dipakai dan apa yang harus digerakkan.',tombol:['Batal']};d.f=asli;return{teks:'Dicatat. Kapan alatnya dibutuhkan?',tombol:['Kurang dari 2 minggu','Sekitar 1 bulan','Santai']}}
   if(!d.w){d.w=asli;return{teks:'Kira-kira budgetnya berapa?',tombol:['Di bawah Rp500.000','Rp500.000 sampai 1 juta','Di atas 1 juta','Belum tahu']}}
   d.u=asli;ing.alur=null;return{teks:'Siap. Periksa dulu, lalu kirim ke Aufa. Harga pasti dibicarakan di WhatsApp.',kartu:kBrief(d),tombol:['Kisaran harga jasa','Lihat karya']}}}
};
const mulaiAlur=n=>{ing.alur={n,d:{}};return ALUR[n].awal()};

// ---------- kartu ----------
function kProduk(id,n=1,ringkas){const p=P[id],h=unit(p,n);return `<div class="kp" data-id="${id}"><img src="${esc(p.foto)}" alt="${esc(p.nama)}" loading="lazy"><div><b>${esc(p.nama)}</b><span>${n>1?`${n} × ${rp(h)}`:p.grosir?`Mulai ${p.grosir.min} unit: ${rp(p.grosir.harga)}`:'Lengkap dengan buku dan box'}</span><strong>${rp(h*n)}</strong></div><div class="kb"><button type="button" data-b="tambah" data-n="${n}">${ic('keranjang')}${n>1?`Tambah ${n} unit`:'Tambah'}</button><button type="button" class="s" data-b="tiga">${ic('kubus')}Lihat 3D</button></div></div>`}
const kSemua=()=>KIT.map(p=>kProduk(p.id)).join('');
function kCetak(h,d){return `<div class="kc"><div class="kh">${ic('nozzle')}<b>Cetak 3D ${esc(d.b)}</b></div><dl><dt>Berat</dt><dd>${h.g} gram</dd><dt>Tarif</dt><dd>${rp(h.per)}/gram</dd><dt>Jumlah</dt><dd>${h.n} buah</dd></dl><p><span>Perkiraan</span><strong>${rp(h.harga)}</strong></p><div class="kb"><button type="button" data-b="cetak">${ic('keranjang')}Masukkan keranjang</button></div></div>`}
function kBrief(d){const s=`Halo Aufa, saya mau pesan alat custom.\n\nFungsi: ${d.f}\nDibutuhkan: ${d.w}\nBudget: ${d.u}`;return `<div class="kc"><div class="kh">${ic('chip')}<b>Ringkasan alat custom</b></div><dl class="pj"><dt>Fungsi</dt><dd>${esc(d.f)}</dd><dt>Dibutuhkan</dt><dd>${esc(d.w)}</dd><dt>Budget</dt><dd>${esc(d.u)}</dd></dl><div class="kb"><a href="${esc(wa(s))}" target="_blank" rel="noopener">${ic('chat')}Kirim ke WhatsApp</a></div></div>`}
const kBayar=()=>`<div class="kc by">${T.bayar.map(b=>`<div>${ic({qris:'qr',bank:'bank',seabank:'bank',gopay:'dompet'}[b.id]||'dompet')}<span><b>${esc(b.nama)}</b>${b.nomor?esc(b.nomor):'Scan kode'}${b.nomor&&b.atasNama?' a.n. '+esc(b.atasNama):''}</span>${b.nomor?`<button type="button" data-salin="${esc(b.nomor)}" aria-label="Salin nomor ${esc(b.nama)}">${ic('salin')}</button>`:`<button type="button" data-b="qris" aria-label="Tampilkan kode QRIS">${ic('qr')}</button>`}</div>`).join('')}</div>`;
const kBeda=()=>`<div class="kc tb"><table><thead><tr><th></th><th>Basic</th><th>Advance</th></tr></thead><tbody>${[['Harga satuan',rp(P['kit-basic'].harga),rp(P['kit-advance'].harga)],['Mulai 3 unit',rp(P['kit-basic'].grosir.harga),rp(P['kit-advance'].grosir.harga)],['Sensor dasar',1,1],['Layar OLED',1,1],['Voice AI',0,1],['Sensor gerak, servo',0,1]].map(r=>`<tr><th>${r[0]}</th>${r.slice(1).map(x=>`<td>${x===1?ic('centang')+'<span class="vh">Ada</span>':x===0?'<span aria-label="Tidak ada">–</span>':x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
function kCart(){const c=A.cart();return `<div class="kc"><div class="kh">${ic('keranjang')}<b>Isi keranjang</b></div><dl class="pj lb">${c.map(i=>{const f=A.info(i);return `<dt>${esc(f.nama)} × ${i.q}</dt><dd>${f.mulai?'mulai ':''}${rp((f.harga||0)*i.q)}</dd>`}).join('')}</dl><p><span>Total sementara</span><strong>${rp(A.total())}</strong></p><div class="kb"><button type="button" data-b="buka">${ic('keranjang')}Buka keranjang</button></div></div>`}

// ---------- memilih jawaban ----------
const isi=s=>s.replace('{ig}',T.instagram).replace('{gram}',C.bahan.map(b=>`${b.id}: ${rp(b.perGram)} per gram`).join('\n')).replace('{jasa}',JASA.map(p=>`${p.nama}: ${p.mulai?'mulai ':''}${rp(p.harga)}`).join('\n'));
const KARTU={produk:kSemua,bayar:kBayar,beda:kBeda};
function niat(e){return T.bot.map(i=>{let s=0;for(const k of i.kuat||[]){const n=cocok(e.tk,k);if(n)s+=3+n}for(const k of i.kata||[]){const n=cocok(e.tk,k);if(n)s+=n>1?2+n:1.5}return{i,s:s&&i.utama?s+20:s}}).filter(x=>x.s>0).sort((a,b)=>b.s-a.s)}
const dariNiat=i=>i.alur?mulaiAlur(i.alur):{teks:isi(i.jawab),kartu:i.kartu?KARTU[i.kartu]():'',tombol:i.tombol};

const langkah=a=>{const d=a.d;return a.n==='cetak'?d.b&&(d.g||d.file)?['Berapa buah?',['1 buah','2 buah','5 buah']]:d.g||d.file?['Mau pakai bahan apa?',C.bahan.map(b=>b.id)]:['Pilih file STL, atau tulis beratnya, misalnya 50 gram.',['Pilih file STL','Saya tahu beratnya']]:d.p?['Butuh berapa unit?',['1 unit','3 unit','10 unit']]:['Alatnya mau dipakai untuk apa?',ALUR.pilih.awal().tombol]};
function pikir(asli){
 const e=baca(asli),{tk}=e;
 if(ing.alur){
  if(ada(tk,'batal','tidak jadi','ulang','stop','cancel')){ing.alur=null;return{teks:'Oke, dibatalkan. Ada yang lain?',tombol:MENU}}
  const a=ing.alur,r=ALUR[a.n].terima(e,a.d,asli.trim());if(r){a.jeda=0;return r}
  const lain=jawab(e,asli);if(ing.alur!==a)return lain;
  const l=langkah(a);if(lain.kosong)return{teks:'Saya belum menangkap jawabannya. '+l[0],tombol:[...l[1],'Batal']};
  if(!e.produk.length&&!a.jeda&&(a.n==='cetak'||!lain.kartu)){a.jeda=1;ing.alur=a;return{...lain,teks:lain.teks+'\n\nLanjut yang tadi, ya. '+l[0],tombol:[...l[1],'Batal']}}
  ing.alur=null;return lain}
 return jawab(e,asli)}

function jawab(e,asli){
 const {tk}=e,mau=ada(tk,'buat','jasa','butuh','mau','pesan','bisa','minta','terima','joki','tolong','servis','service','jual','beli');
 const alat=ada(tk,'esp32','stm32','arduino','sensor','iot','alat','mikrokontroler','monitoring','pantau','kendali','kontrol','otomatis','smart','pcb');
 // di luar layanan toko
 if(ada(tk,'website','aplikasi','android','landing')&&mau&&!ada(tk,'website ini','hosting')){
  if(alat)return{teks:`Bisa. Dashboard website untuk memantau atau mengendalikan alat termasuk jasa rakit dan program ESP32/STM32, mulai ${rp(P['j-iot'].harga)}.`,tombol:['Pesan alat custom','Lihat karya','Chat Aufa']};
  return{teks:`Jasa pembuatan ${ada(tk,'website','landing')?'website':'aplikasi'}${ada(tk,'portofolio')?' portofolio':''} tidak ada di daftar layanan toko ini.\n\nYang kami kerjakan: trainer kit ESP32, robot, cetak 3D, desain PCB, dan alat custom. Dashboard website hanya dibuat sebagai bagian dari alat IoT.`,tombol:['Pesan alat custom','Lihat harga','Tanya Aufa langsung']}}
 const asing=['logo','video','skin','akun','pulsa','laptop','hp','ac','motor','mobil','baju','kaos','undangan','banner','stiker','makanan'].find(k=>tk.includes(k));
 if(asing&&mau&&!ada(tk,'cetak','casing','holder','dudukan','3d')&&!alat&&!ada(tk,'instagram'))return{teks:`Untuk ${asing==='hp'||asing==='ac'?asing.toUpperCase():asing}, toko ini tidak menyediakan. Kalau yang kamu butuhkan bendanya, misalnya casing atau dudukan, itu bisa dicetak 3D.`,tombol:['Hitung cetak 3D','Lihat harga','Tanya Aufa langsung']};
 // keranjang
 if(ada(tk,'keranjang','total belanja','totalku'))return A.cart().length?{teks:'Ini isi keranjangmu sekarang. Ongkir belum termasuk.',kartu:kCart(),tombol:['Cara bayar','Cara pesan']}:{teks:'Keranjangmu masih kosong.',tombol:['Lihat harga','Pilihkan kit untuk saya','Hitung cetak 3D']};
 // cetak: berat dan ukuran
 if(e.gram){const b=e.bahan||null;if(e.gram>5000)return{teks:'Di atas 5 kg perlu dihitung langsung oleh Aufa.',tombol:['Chat Aufa']};
  ing.alur={n:'cetak',d:{g:e.gram,b:b?.id}};if(b){ing.alur.d.n=e.n||1;return ALUR.cetak.terima(e,ing.alur.d)}
  return{teks:`${e.gram.toLocaleString('id-ID')} gram jadi segini:\n`+C.bahan.map(x=>`${x.id}: ${rp(A.biaya(e.gram,x))}`).join('\n')+'\n\nMau pakai bahan yang mana?',tombol:C.bahan.map(x=>x.id)}}
 if(e.ukuran&&!e.produk.length){const m=Math.max(...e.ukuran),u=e.ukuran.map(x=>(x/10).toLocaleString('id-ID')).join(' × ')+' cm';return m<=C.maks?{teks:`${u} muat sekali cetak. Batasnya ${C.maks/10} cm di tiap sisi.\n\nHarganya ikut berat, jadi saya perlu file STL atau perkiraan gramnya.`,tombol:['Hitung cetak 3D','Belum punya file','Pilihan bahan']}:{teks:`${u} lebih besar dari bidang cetak (${C.maks/10} cm per sisi). Tetap bisa: dicetak jadi ${Math.ceil(m/C.maks)} bagian atau lebih, lalu disambung.`,tombol:['Hitung cetak 3D','Chat Aufa']}}
 // budget
 if(e.uang&&(ada(tk,'budget','punya','uang','cuma','hanya','dapat','ada')||!e.produk.length)&&!ada(tk,'cetak')){const m=KIT.filter(p=>p.harga<=e.uang).sort((a,b)=>b.harga-a.harga);return m.length?{teks:`Dengan ${rp(e.uang)} kamu bisa ambil ${m.length>1?'salah satu dari ini':'ini'}. Ongkir belum termasuk.`,kartu:m.map(p=>kProduk(p.id)).join(''),tombol:['Pilihkan kit untuk saya','Cara bayar']}:{teks:`${rp(e.uang)} belum cukup untuk kit atau robot. Yang paling terjangkau ${KIT.reduce((a,b)=>a.harga<b.harga?a:b).nama}, ${rp(Math.min(...KIT.map(p=>p.harga)))}.\n\n${e.uang>=P['kit-basic'].grosir.harga?`Kalau patungan 3 orang, Basic jadi ${rp(P['kit-basic'].grosir.harga)} per orang. `:''}Untuk cetak 3D, ${rp(e.uang)} dapat sekitar ${Math.floor(e.uang/C.bahan[0].perGram).toLocaleString('id-ID')} gram PLA.`,tombol:['Lihat harga','Hitung cetak 3D']}}
 // perbandingan dan fitur
 const dua=e.produk.includes('kit-basic')&&e.produk.includes('kit-advance'),jml=e.daftar.some(d=>d.n);
 if((dua&&!jml)||(ada(tk,'beda')&&!ada(tk,'pla','petg','tpu'))){ing.produk='kit-advance';return{teks:'Basic untuk belajar dasar. Advance menambah voice AI, mikrofon, sensor gerak, MPU-6050, dan servo.',kartu:kBeda(),tombol:['Pilihkan kit untuk saya','Harga Basic','Harga Advance']}}
 if(e.fitur.length&&!ada(tk,'cetak','casing','buat')&&(e.produk.length||ada(tk,'ada','punya','kit','trainer','pakai','dapat')||tk.length<4)&&!e.produk.includes('line-follower')&&!(e.fitur.length===1&&e.fitur[0][0]==='voice AI'&&!e.produk.includes('kit-basic'))){const f=e.fitur[0];if(e.produk[0])ing.produk=e.produk[0];return f[2]?{teks:`Ada. ${f[0][0].toUpperCase()+f[0].slice(1)} terpasang di Basic maupun Advance.`,tombol:['Beda Basic dan Advance','Lihat harga']}:{teks:`${f[0][0].toUpperCase()+f[0].slice(1)} hanya ada di Advance. Di Basic tidak ada.`,kartu:kProduk('kit-advance'),tombol:['Beda Basic dan Advance','Cara pesan']}}
 // harga atau pesan produk tertentu
 const konteks=!e.produk.length&&ing.produk&&e.n&&(ada(tk,'kalau','beli','harga','berapa','ambil','jadi','unit','pcs','total')||tk.length<3);
 if(konteks)e.daftar=[{id:ing.produk,n:e.n}],e.produk=[ing.produk];
 if(!e.produk.length&&ing.produk&&ada(tk,'harga','berapa')&&tk.length<3&&!ada(tk,'cetak'))e.daftar=[{id:ing.produk,n:1}],e.produk=[ing.produk];
 const lain=niat(e),topik=lain.find(x=>!['harga','produk','pesan','sapa','cetak'].includes(x.i.id)&&x.s>=3);
 if(e.produk.length&&!(topik&&!jml&&!ada(tk,'harga','berapa'))){ing.produk=e.produk[e.produk.length-1];
  if(e.daftar.length>1&&jml){const d=e.daftar.map(x=>({...x,n:x.n||1}));return{teks:d.map(x=>`${x.n} × ${P[x.id].nama}: ${rp(unit(P[x.id],x.n)*x.n)}`).join('\n')+`\n\nTotal ${rp(d.reduce((a,x)=>a+unit(P[x.id],x.n)*x.n,0))}, belum termasuk ongkir.`,kartu:d.map(x=>kProduk(x.id,x.n)).join(''),tombol:['Buka keranjang','Cara bayar']}}
  const x=e.daftar[0],p=P[x.id],n=x.n||1,tambah=topik&&topik.i.jawab?'\n\n'+isi(topik.i.jawab):'';
  return{teks:(x.n||ada(tk,'harga','berapa','beli','pesan')?tHarga(p,n)+tips(p,n):p.ket)+tambah,kartu:kProduk(x.id,n),tombol:x.id==='line-follower'?['Isi paketnya apa?','Berapa lama jadinya?','Cara pesan']:['Beda Basic dan Advance','Isi paketnya apa?','Cara pesan']}}
 // kota di luar area
 if(e.kota)return{teks:`Saat ini area layanan kami Surabaya dan Gresik. Untuk ${e.kota[0].toUpperCase()+e.kota.slice(1)}, tanyakan dulu ke Aufa apakah bisa dikirim dan berapa ongkirnya.`,tombol:['Tanya Aufa langsung','Lihat harga']};
 if(lain.length&&lain[0].s>=1.5){ing.salah=0;const a=lain[0],r=dariNiat(a.i),b=lain[1];
  if(!a.i.alur&&!a.i.utama&&b&&b.s>=4&&!['pesan','cetak','harga','produk','pilih'].includes(b.i.id)&&a.i.id!=='pesan'&&!b.i.alur&&!b.i.ringan&&!a.i.ringan){r.teks+='\n\n'+isi(b.i.jawab);r.kartu=r.kartu||(b.i.kartu?KARTU[b.i.kartu]():'')}
  if(a.i.ringan&&b&&b.s>=3)return dariNiat(b.i);return r}
 // tidak dipahami
 ing.salah++;return ing.salah>1?{kosong:1,teks:'Maaf, yang ini di luar jawaban yang saya punya. Aufa bisa membalasnya langsung, pertanyaanmu sudah saya siapkan di tombol ini.',tombol:['Tanya Aufa langsung',...MENU.slice(0,2)]}:{kosong:1,teks:'Saya belum paham maksudnya. Coba tulis dengan kata lain, atau mulai dari salah satu ini:',tombol:[...MENU,'Tanya Aufa langsung']}}

// ---------- tampilan ----------
const KE={'Lihat produk':'produk','Buka kalkulator':'cetak','Lihat karya':'karya'},WA=['Chat Aufa','Tanya Aufa langsung'];
const IKT={'Chat Aufa':'chat','Tanya Aufa langsung':'chat','Hitung cetak 3D':'hitung','Hitung lagi':'hitung','Buka kalkulator':'hitung','Pilih file STL':'klip','Lihat harga':'label','Pilihkan kit untuk saya':'chip','Pesan alat custom':'alat','Buka keranjang':'keranjang','Buka Instagram':'kamera','Cara bayar':'dompet'};
const turun=()=>{const m=[...log.querySelectorAll('.msg.me')].pop();log.scrollTop=m?Math.max(0,m.offsetTop-12):1e6};
function msg(s,me){const d=document.createElement('div');d.className='msg'+(me?' me':'');d.textContent=s;log.append(d);return d}
function saran(a=[]){const d=document.createElement('div');d.className='sar';for(const s of a){const w=WA.includes(s),ig=s==='Buka Instagram',b=document.createElement(w||ig?'a':'button');b.innerHTML=(IKT[s]?ic(IKT[s]):'')+esc(s==='Chat Aufa'?'Chat Aufa di WhatsApp':s);
 if(w||ig){b.href=ig?IG:wa('Halo Aufa, '+(ing.tanya?'saya mau tanya: '+ing.tanya:'saya mau tanya soal pesanan.'));b.target='_blank';b.rel='noopener'}
 else{b.type='button';b.onclick=()=>s==='Pilih file STL'?$('stlBot').click():s==='Buka keranjang'?(tutup(),A.buka()):KE[s]?(innerWidth<700&&tutup(),$(KE[s]).scrollIntoView()):kirim(s,1)}d.append(b)}log.append(d)}
let antre=Promise.resolve();const tunggu=ms=>new Promise(r=>setTimeout(r,ms));
function balas(r){return antre=antre.then(async()=>{const k=msg('');k.classList.add('ketik');k.innerHTML='<i></i><i></i><i></i><span class="vh">Bot sedang menulis</span>';log.scrollTop=1e6;await tunggu(matchMedia('(prefers-reduced-motion:reduce)').matches?120:Math.min(1100,380+r.teks.length*3));k.remove();log.querySelectorAll('.sar').forEach(x=>x.remove());msg(r.teks);if(r.kartu){const d=document.createElement('div');d.className='kartu';d.innerHTML=r.kartu;log.append(d)}saran(r.tombol);$('tx').placeholder=r.contoh||'Tulis pertanyaan';turun()})}
function kirim(s,dariTombol){s=s.trim();if(!s)return;if(!dariTombol)ing.tanya=s;msg(s,1);log.scrollTop=1e6;const r=pikir(s);if(!r.kosong)ing.salah=0;return balas(r)}
const sudah=()=>balas({teks:`Sudah masuk keranjang. Total sementara ${rp(A.total())}, belum termasuk ongkir.`,tombol:['Buka keranjang','Lihat harga','Cara bayar']});
log.addEventListener('click',ev=>{const b=ev.target.closest('[data-b]');if(!b)return;const x=b.dataset.b,id=b.closest('[data-id]')?.dataset.id;
 if(x==='tambah'){A.add({id,q:+b.dataset.n});ing.produk=id;sudah()}
 if(x==='cetak'){const h=A.hasil();if(h){A.add({...h});b.disabled=true;sudah()}}
 if(x==='buka'){tutup();A.buka()}
 if(x==='tiga'){if(innerWidth<1000)tutup();document.querySelector(`[data-3d="${id}"]`)?.click()}
 if(x==='qris'){const q=T.bayar.find(y=>y.id==='qris');const d=document.createElement('div');d.className='kartu';d.innerHTML=`<div class="kc"><img class="qr" src="${esc(q.gambar)}" alt="Kode QRIS a.n. ${esc(q.atasNama)}"><small>Bayar setelah total dikonfirmasi di WhatsApp.</small></div>`;const s=log.querySelector('.sar');s?s.before(d):log.append(d);d.scrollIntoView({block:'nearest'})}});
$('stlBot').onchange=async ev=>{const f=ev.target.files[0];ev.target.value='';if(!f)return;msg(f.name,1);const r=await A.muat(f);if(!r.ok){ing.alur={n:'cetak',d:{}};return balas({teks:r.pesan,tombol:['Pilih file STL','Saya tahu beratnya','Chat Aufa']})}
 ing.alur={n:'cetak',d:{file:`${r.nama}, ${r.ukur}`}};balas({teks:`File terbaca: ${r.nama}, ${r.ukur}.\n\nMau pakai bahan apa?\n`+C.bahan.map(b=>`${b.id}, ${rp(b.perGram)}/gram: ${b.ket.toLowerCase()}`).join('\n'),tombol:C.bahan.map(b=>b.id)})};
const tutup=()=>{$('chat').hidden=true;$('chatB').style.display='';document.documentElement.classList.remove('chat-buka');$('chatB').focus()};
function sapa(){const j=new Date().getHours(),w=j<4?'malam':j<11?'pagi':j<15?'siang':j<18?'sore':'malam',n=A.cart().length;log.replaceChildren();ing={produk:null,salah:0,alur:null,tanya:''};msg(`Selamat ${w}! Saya bot toko, bisa bantu pilih kit, hitung harga, dan susun pesanan.`);msg(n?`Keranjangmu berisi ${n} jenis barang, total sementara ${rp(A.total())}.`:'Tulis seperti chat biasa. Contoh: "3 basic berapa?" atau "50 gram PETG".');saran(n?['Buka keranjang',...MENU.slice(0,3)]:MENU);$('tx').placeholder='Tulis pertanyaan'}
$('chatB').onclick=()=>{$('chat').hidden=false;$('chatB').style.display='none';document.documentElement.classList.add('chat-buka');if(!log.children.length)sapa();if(innerWidth>700)$('tx').focus()};
$('chatX').onclick=tutup;$('chatU').onclick=()=>antre.then(sapa);$('klipB').onclick=()=>$('stlBot').click();
$('chat').onkeydown=ev=>{if(ev.key==='Escape')tutup()};$('say').onsubmit=ev=>{ev.preventDefault();kirim($('tx').value);$('tx').value=''};
window.BOT={pikir:s=>pikir(s),reset:()=>ing={produk:null,salah:0,alur:null,tanya:''}};
})();
