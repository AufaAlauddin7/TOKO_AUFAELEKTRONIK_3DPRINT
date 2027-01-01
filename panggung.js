/* Studio 3D: printer di bagian atas halaman dan pratinjau file STL. */
{
const $=i=>document.getElementById(i),tenang=matchMedia('(prefers-reduced-motion:reduce)').matches,V=(x,y,z)=>new THREE.Vector3(x,y,z);
const kanvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
const warna=c=>new THREE.Color(c).convertSRGBToLinear();
const mat=(c,o)=>new THREE.MeshStandardMaterial({color:warna(c),roughness:.5,envMapIntensity:1,...o});
const kaca=(c,o)=>new THREE.MeshPhysicalMaterial({color:warna(c),roughness:.18,clearcoat:1,clearcoatRoughness:.05,...o});
const jalurBulat=(S,w,h,r)=>{const x=-w/2,y=-h/2;S.moveTo(x+r,y);S.lineTo(x+w-r,y);S.absarc(x+w-r,y+r,r,-Math.PI/2,0);S.lineTo(x+w,y+h-r);S.absarc(x+w-r,y+h-r,r,0,Math.PI/2);S.lineTo(x+r,y+h);S.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);S.lineTo(x,y+r);S.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return S};
const bayang=m=>{m.castShadow=m.receiveShadow=true;return m};
// kotak bersudut halus; r = radius sudut, b = lengkung tepi
function kotak(w,h,d,m,x=0,y=0,z=0,r=3,b=1){b=Math.min(b,w/3,h/3,d/3);const s=jalurBulat(new THREE.Shape(),w-2*b,h-2*b,Math.max(.05,Math.min(r,w/2,h/2)-b));const g=new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:10});g.translate(0,0,-(d-2*b)/2);const k=bayang(new THREE.Mesh(g,m));k.position.set(x,y,z);return k}
// pelat datar bersudut bulat, permukaan atas menghadap ke atas
function pelat(w,d,t,r,m,y,b=.5){const g=new THREE.ExtrudeGeometry(jalurBulat(new THREE.Shape(),w-2*b,d-2*b,r),{depth:t-2*b,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:14});g.rotateX(-Math.PI/2);const k=bayang(new THREE.Mesh(g,m));k.position.y=y+b;return k}
const tabung=(r1,r2,h,m,x,y,z,n=48)=>{const k=bayang(new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,n),m));k.position.set(x,y,z);return k};
const pipa=(p,r,m,n=80)=>bayang(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),n,r,12),m));

function Panggung(cv,o){
 const r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});r.setPixelRatio(innerWidth<700?Math.min(2,devicePixelRatio):Math.min(2.5,Math.max(1.75,devicePixelRatio)));r.localClippingEnabled=true;r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=.95;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,1,20,4000),g=new THREE.Group();sc.add(g);
 // pantulan studio: ruang terang dengan tiga lampu kotak
 const st=new THREE.Scene(),lampu=(w,h,x,y,z,k)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(k,k,k),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);st.add(m)};
 st.add(new THREE.Mesh(new THREE.SphereGeometry(50,24,16),new THREE.MeshBasicMaterial({color:new THREE.Color(.34,.42,.43),side:THREE.BackSide})));lampu(34,34,0,40,6,5);lampu(16,40,-38,14,20,3.2);lampu(12,34,40,10,8,2.2);
 const pm=new THREE.PMREMGenerator(r);sc.environment=pm.fromScene(st,.035).texture;pm.dispose();
 const l=new THREE.DirectionalLight(0xfff3e2,1.7);l.position.set(170,420,260);l.castShadow=true;const q=innerWidth<700?2048:4096;l.shadow.mapSize.set(q,q);l.shadow.radius=5;l.shadow.bias=-.0004;l.shadow.normalBias=.5;Object.assign(l.shadow.camera,{left:-230,right:230,top:260,bottom:-230,near:50,far:1000});sc.add(l);
 const tepi=new THREE.DirectionalLight(0xbff6ff,.5);tepi.position.set(-260,160,-220);sc.add(tepi);
 let yaw=o.yaw,p=o.pitch,ant=0;
 const S={lampu:l,tepi,sudut(a,b){yaw=a;p=b},r,sc,g,cam,jarak:o.jarak,t:o.t,rasio:o.rasio,kini(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const s=r.getSize(new THREE.Vector2());if(s.x!==w||s.y!==h)r.setSize(w,h,false);cam.aspect=w/h;const d=S.jarak*Math.max(1,S.rasio/cam.aspect);cam.position.set(S.t.x+Math.sin(yaw)*Math.cos(p)*d,S.t.y+Math.sin(p)*d,S.t.z+Math.cos(yaw)*Math.cos(p)*d);cam.lookAt(S.t);cam.updateProjectionMatrix();r.render(sc,cam)},draw(){if(!ant)ant=requestAnimationFrame(()=>{ant=0;S.kini()})}};
 let a=null;cv.onpointerdown=e=>{a=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!a)return;yaw-=(e.clientX-a[0])*.007;p=Math.min(1.4,Math.max(.08,p+(e.clientY-a[1])*.005));a=[e.clientX,e.clientY];S.saatGambar?S.saatGambar():S.draw()};cv.onpointerup=cv.onpointercancel=()=>a=null;
 const ro=new ResizeObserver(()=>S.kini());ro.observe(cv);return S}

// plastik hasil cetak: garis lapisan halus yang memudar kalau terlalu rapat di layar
function plastik(c,clip){const m=mat(c,{roughness:.48,side:THREE.DoubleSide,clippingPlanes:clip||[],clipShadows:true});m.extensions={derivatives:true};m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vH;').replace('#include <begin_vertex>','#include <begin_vertex>\nvH=(modelMatrix*vec4(position,1.)).y;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vH;').replace('#include <color_fragment>','#include <color_fragment>\nfloat lp=vH/1.;float pudar=1.-smoothstep(.22,.55,fwidth(lp));diffuseColor.rgb*=1.-.2*pudar*pow(abs(cos(lp*3.14159)),3.);')};return m}

const bintik=()=>kanvas(1024,1024,(c,w,h)=>{c.fillStyle='#c99334';c.fillRect(0,0,w,h);const d=c.getImageData(0,0,w,h);for(let i=0;i<d.data.length;i+=4){const n=(Math.random()-.5)*46;d.data[i]+=n;d.data[i+1]+=n*.85;d.data[i+2]+=n*.6}c.putImageData(d,0,0);c.strokeStyle='#8f641f';c.globalAlpha=.42;c.lineWidth=1.6;for(let i=1;i<18;i++){const q=i*w/18;c.beginPath();c.moveTo(q,18);c.lineTo(q,h-18);c.moveTo(18,q);c.lineTo(w-18,q);c.stroke()}c.globalAlpha=.75;c.lineWidth=3;c.strokeRect(18,18,w-36,h-36);c.globalAlpha=.85;c.fillStyle='#6d4a12';c.font='700 24px "Red Hat Display",sans-serif';c.fillText('180 × 180 mm',40,h-40)});
function alas(g){const t=bintik(),b=bintik();b.encoding=THREE.LinearEncoding;const m=mat('#ffffff',{map:t,bumpMap:b,bumpScale:.35,roughness:.7,metalness:.2,envMapIntensity:.42});
 g.add(pelat(188,188,3.4,7,mat('#2a3436',{roughness:.6,metalness:.4}),-5.6));const s=pelat(186,186,1.6,6,mat('#c08c30',{roughness:.55,metalness:.4}),-1.7,.3);g.add(s);
 const p=new THREE.Mesh(new THREE.PlaneGeometry(180,180),m);p.rotation.x=-Math.PI/2;p.position.y=.02;p.receiveShadow=true;g.add(p);g.add(kotak(44,1.6,14,mat('#c08c30',{metalness:.4}),0,-.9,96,.7,.3))}
function lantai(S,y,r){const t=kanvas(512,512,(c,w)=>{const q=c.createRadialGradient(w/2,w/2,w*.12,w/2,w/2,w/2);q.addColorStop(0,'rgba(3,38,42,.62)');q.addColorStop(.55,'rgba(3,38,42,.26)');q.addColorStop(1,'rgba(3,38,42,0)');c.fillStyle=q;c.fillRect(0,0,w,w)});const m=new THREE.Mesh(new THREE.PlaneGeometry(r,r),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;m.position.y=y;S.g.add(m);return m}

function casing(m){const g=new THREE.Group(),e=(s,d,y)=>{const q=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:16});q.rotateX(-Math.PI/2);const k=bayang(new THREE.Mesh(q,m));k.position.y=y;g.add(k);return k};
 const cincin=()=>{const s=jalurBulat(new THREE.Shape(),100,74,9);s.holes.push(jalurBulat(new THREE.Path(),94,68,6));return s};
 e(jalurBulat(new THREE.Shape(),100,74,9),2,0);e(cincin(),28,2);for(const x of[-41,41])for(const z of[-28,28])g.add(tabung(4,4,6,m,x,5,z,28));g.userData.cincin=cincin;return g}
function board(){const g=new THREE.Group(),hj=kaca('#0b6b45',{roughness:.35}),ht=mat('#17191b',{roughness:.45}),pk=mat('#d5dada',{metalness:.95,roughness:.24}),pt=mat('#f2f1ea',{roughness:.4}),em=mat('#e3b04b',{metalness:.95,roughness:.25});
 const add=(w,h,d,m,x,y,z,r=.5,b=.25)=>{const k=kotak(w,h,d,m,x,y,z,r,b);g.add(k);return k};
 const sil=kanvas(1024,720,(c,w,h)=>{c.fillStyle='#0c7049';c.fillRect(0,0,w,h);c.strokeStyle='#159a68';c.lineWidth=5;c.lineJoin='round';for(let i=0;i<16;i++){const y=60+i*40;c.beginPath();c.moveTo(330,y);c.lineTo(420+i*9,y);c.lineTo(470+i*9,y+(i%2?46:-34));c.lineTo(960,y+(i%2?46:-34));c.stroke()}c.fillStyle='#e3b04b';for(let i=0;i<46;i++){c.beginPath();c.arc(380+(i*97)%600,40+(i*151)%640,5,0,7);c.fill()}c.fillStyle='#eafff6';c.font='700 40px "Red Hat Display",sans-serif';c.fillText('AUFA ESP32',560,682)});
 g.add(pelat(86,60,1.6,3,hj,8));const a=new THREE.Mesh(new THREE.PlaneGeometry(84,58),new THREE.MeshPhysicalMaterial({map:sil,roughness:.5,clearcoat:.25,envMapIntensity:.4}));a.rotation.x=-Math.PI/2;a.position.y=9.66;a.receiveShadow=true;g.add(a);
 for(const x of[-41,41])for(const z of[-28,28])g.add(tabung(2.1,2.1,1.4,pk,x*.98,10.3,z*.96,6));
 add(27,1,18,ht,-25,10.2,-13);add(17.5,3,15.5,pk,-21,12.1,-13,1,.4);for(let i=0;i<5;i++)add(1,.4,2.6,em,-36+(i%2)*2.4,10.9,-20+i*3.4,.1,.05);
 add(14,1.8,14,ht,9,10.8,2,.4,.25);const k=tabung(.7,.7,.1,mat('#8b9294'),4,11.76,-3,20);g.add(k);for(let i=0;i<10;i++)for(const s of[-1,1]){add(.55,.35,2.2,pk,3.6+i*1.2,9.95,2+s*8,.1,.05);add(2.2,.35,.55,pk,9+s*8,9.95,-3.4+i*1.2,.1,.05)}
 add(9.2,3.4,8,pk,-8,11.4,27,1.6,.4);add(6.6,1.5,.6,ht,-8,11.4,31,.7,.1);
 for(let i=0;i<3;i++){add(7.2,9,8.5,mat('#17875a',{roughness:.4}),19+i*7.4,14.1,-23,.6,.35);const u=tabung(1.9,1.9,.6,pk,19+i*7.4,18.7,-23,24);g.add(u);add(3,.35,.6,ht,19+i*7.4,19.05,-23,.1,.05)}
 for(let i=0;i<14;i++){add(2.3,2.4,2.4,ht,-35+i*2.54,10.9,15.5,.3,.2);add(.65,8,.65,em,-35+i*2.54,14,15.5,.1,.08)}
 for(const[c,i]of[['#ff4a3a',0],['#ffc23d',1],['#3be08a',2]]){const u=tabung(1.4,1.4,2.4,mat(c,{emissive:warna(c),emissiveIntensity:.7,roughness:.2}),-22+i*5,10.9,5,24);g.add(u);const b=new THREE.Mesh(new THREE.SphereGeometry(1.4,20,12),u.material);b.position.set(-22+i*5,12.1,5);g.add(b)}
 for(let i=0;i<10;i++)add(2.1,.8,1.2,i%2?ht:mat('#b48a5c'),-36+i*3.2,10.1,9.6,.2,.1);
 for(const[x,z]of[[31,8],[31,18]]){g.add(tabung(3.7,3.7,8.5,mat('#23465e',{roughness:.35}),x,14,z,36));g.add(tabung(3.3,3.3,.3,pk,x,18.35,z,36))}
 add(8,5.5,5,pt,16,12.4,24,.5,.3);return g}

window.ALAT3D={Panggung,kotak,tabung,pipa,mat,kaca,kanvas,jalurBulat,bayang,warna,lantai,V};
let h;try{h=Panggung($('cv'),{yaw:.5,pitch:.33,jarak:1010,rasio:1.08,t:V(4,112,0)})}catch(e){console.warn(e)}
if(!h){$('stage').innerHTML='<img src="foto/kit-advance.webp" alt="Trainer kit ESP32">'}
else{
 const pth=mat('#f1f4f3',{roughness:.42}),abu=mat('#c9d1d1',{roughness:.45}),gel=mat('#1c2426',{roughness:.42,metalness:.25}),logam=mat('#dfe3e4',{metalness:1,roughness:.22}),tos=mat('#0fa3a9',{roughness:.4}),kc=kaca('#0a1214');
 const pl=new THREE.Plane(V(0,-1,0),30),bed=new THREE.Group();h.g.add(bed);alas(bed);bed.add(casing(plastik('#f4f5f1',[pl])));bed.add(board());
 const cap=new THREE.Mesh(new THREE.ShapeGeometry(casing(pth).userData.cincin(),16),mat('#f4f5f1',{roughness:.4}));cap.rotation.x=-Math.PI/2;cap.receiveShadow=true;bed.add(cap);
 // badan bawah
 h.g.add(kotak(196,24,176,pth,0,-27,0,9,3));h.g.add(kotak(150,3,220,gel,0,-13.4,0,1.4,.6));for(const x of[-38,38])h.g.add(kotak(9,4,212,logam,x,-10.6,0,1,.5));bed.add(kotak(110,5,70,gel,0,-8.4,0,2,.8));
 for(const x of[-78,78])for(const z of[-68,68])h.g.add(tabung(11,13,5,gel,x,-41,z));
 lantai(h,-43.4,460);
 // layar
 const layar=kanvas(640,400,()=>{}),lc=layar.image.getContext('2d'),panel=new THREE.Group();panel.add(kotak(74,48,7,pth,0,0,0,6,2));panel.add(kotak(67,42,1.4,kc,0,0,3.4,4,.4));const lm=new THREE.Mesh(new THREE.PlaneGeometry(62,38),new THREE.MeshBasicMaterial({map:layar,toneMapped:false}));lm.position.z=4.3;panel.add(lm);panel.position.set(146,-4,52);panel.rotation.set(-.3,.12,0);h.g.add(panel);h.g.add(kotak(56,9,16,gel,118,-24,44,3,1.4));
 const gambar=n=>{lc.fillStyle='#071c1f';lc.fillRect(0,0,640,400);lc.fillStyle='#fff';lc.font='700 44px "Red Hat Display",sans-serif';lc.fillText(n>=150?'Selesai':'Mencetak casing',44,82);lc.font='800 128px "Red Hat Display",sans-serif';lc.fillText(Math.round(n/1.5)+'%',40,226);lc.fillStyle='#234a4e';lc.fillRect(44,268,552,26);lc.fillStyle='#f5b52e';lc.fillRect(44,268,552*n/150,26);lc.fillStyle='#8fd6d8';lc.font='500 36px "Red Hat Text",sans-serif';lc.fillText(`Lapisan ${Math.round(n)} dari 150`,44,350);layar.needsUpdate=true};
 // tiang, rel, ulir
 h.g.add(kotak(42,30,62,pth,-124,-25,-30,8,3));h.g.add(kotak(34,226,40,pth,-124,98,-30,8,3));h.g.add(kotak(13,204,3,gel,-124,98,-9.6,1.4,.5));h.g.add(kotak(5,204,3,logam,-124,98,-8,1,.4));h.g.add(tabung(2.4,2.4,200,logam,-113.5,98,-8.5));h.g.add(kotak(36,9,43,gel,-124,212,-30,4,1.6));
 // lengan mendatar
 const lengan=new THREE.Group();lengan.add(kotak(238,20,17,pth,-10,0,-14,5,2));lengan.add(kotak(204,5.5,2.4,logam,4,3,-4.8,.8,.3));lengan.add(kotak(204,1.6,1.6,gel,4,-5,-4.7,.5,.2));lengan.add(kotak(40,40,31,gel,-124,0,-13,5,2));lengan.add(kotak(12,24,21,gel,109,0,-14,4,1.6));h.g.add(lengan);
 // kepala cetak
 const kp=new THREE.Group();kp.add(kotak(40,48,31,pth,0,12,15,7,2.6));kp.add(kotak(32,38,2.4,kc,0,13,30.6,5,.8));kp.add(kotak(30,30,7,gel,0,8,-2,3,1));
 const kipas=new THREE.Group();kipas.add(bayang(new THREE.Mesh(new THREE.TorusGeometry(9.6,1.1,12,48),tos)));for(let i=0;i<9;i++){const b=kotak(2.6,7,.7,gel,0,5.2,0,1,.2);const w=new THREE.Group();b.rotation.y=.6;w.add(b);w.rotation.z=i*Math.PI*2/9;kipas.add(w)}const poros=tabung(2.6,2.6,2,tos,0,0,.4);poros.rotation.x=Math.PI/2;kipas.add(poros);kipas.position.set(0,5,32.6);kp.add(kipas);
 const im=new Image();im.onload=()=>{const t=kanvas(256,256,(c)=>c.drawImage(im,0,0,256,256)),m=new THREE.Mesh(new THREE.PlaneGeometry(13,13),new THREE.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));m.position.set(0,24.5,32.1);kp.add(m);h.draw()};im.src=document.querySelector('.logo img')?.src||'logo.svg';
 kp.add(kotak(24,8,20,gel,0,-15.5,14,3,1.4));kp.add(kotak(11,6,11,mat('#38474a'),0,-21,14,2,1));kp.add(tabung(4.2,4.2,3,mat('#d9a13c',{metalness:1,roughness:.25}),0,-25,14,6));kp.add(tabung(4,.75,4.6,mat('#d9a13c',{metalness:1,roughness:.25}),0,-28.7,14,32));kp.add(tabung(4,4.6,6,gel,0,38,12));h.g.add(kp);
 // gulungan filamen di atas tiang
 const gul=new THREE.Group(),fil=mat('#f4f5f1',{roughness:.35,bumpMap:kanvas(8,256,(c)=>{for(let i=0;i<256;i++){c.fillStyle=`hsl(0 0% ${50+45*Math.sin(i*Math.PI/4)}%)`;c.fillRect(0,i,8,1)}}),bumpScale:.8});gul.add(tabung(43,43,34,fil,0,0,0,96));for(const s of[-1,1]){const f=new THREE.Shape();f.absarc(0,0,54,0,Math.PI*2);const l0=new THREE.Path();l0.absarc(0,0,12,0,Math.PI*2);f.holes.push(l0);for(let i=0;i<6;i++){const a=i*Math.PI/3,q=new THREE.Path();q.absarc(Math.cos(a)*29,Math.sin(a)*29,8.5,0,Math.PI*2);f.holes.push(q)}const q=new THREE.ExtrudeGeometry(f,{depth:2,bevelThickness:.7,bevelSize:.7,bevelSegments:3,curveSegments:48});q.translate(0,0,-1);q.rotateX(Math.PI/2);const k=bayang(new THREE.Mesh(q,gel));k.position.y=s*18.5;gul.add(k)}
 gul.rotation.z=Math.PI/2;gul.position.set(-124,262,-78);h.g.add(gul);const as=tabung(8,8,58,abu,-124,262,-78);as.rotation.z=Math.PI/2;h.g.add(as);h.g.add(kotak(7,64,18,gel,-96,234,-70,3,1));h.g.add(kotak(36,8,54,gel,-112,205,-58,3,1));
 let slang,kabel,n=60,jalan=!tenang,t0,s0=0;const L=2*(97+71);
 const set=(v,s)=>{n=v;const jadi=n>=150,y=Math.max(.2,n*.2);pl.constant=y;cap.position.y=y+.01;cap.visible=y>2;s=(s??n*47.3)%L;let x,z;if(s<97)[x,z]=[-48.5+s,35.5];else if(s<168)[x,z]=[48.5,35.5-(s-97)];else if(s<265)[x,z]=[48.5-(s-168),-35.5];else[x,z]=[-48.5,-35.5+(s-265)];let up=0;if(jadi)[x,z,up]=[-62,-26,46];
  bed.position.z=-z+0;kp.position.set(x,y+up+31,-14);lengan.position.y=y+up+43;
  for(const o of[slang,kabel])if(o){h.g.remove(o);o.geometry.dispose()}const ky=y+up+70;slang=pipa([V(-118,219,-62),V(-96,236,-30),V((x-96)/2,Math.max(215,ky+70),-6),V(x-3,ky+52,-3),V(x,ky,-2)],1.7,mat('#eef3f3',{roughness:.25,transparent:true,opacity:.92}));kabel=pipa([V(-124,y+up+62,-26),V(-104,ky+42,-24),V((x-90)/2,ky+44,-14),V(x-6,ky-14,-4)],2.6,gel,60);h.g.add(slang,kabel);
  $('lapis').value=n;$('lapisN').textContent=Math.round(n)+' / 150';gambar(n)};
 let lalu=0;const lgk=t=>{if(!jalan)return;t0??=t;if(scrollY>innerHeight){t0+=t-lalu;lalu=t;return void setTimeout(()=>requestAnimationFrame(lgk),300)}lalu=t;const v=Math.min(150,60+(t-t0)/150);set(v,(t-t0)*.11);h.kini();if(v<150)requestAnimationFrame(lgk)};
 $('lapis').addEventListener('input',e=>{jalan=false;set(+e.target.value);h.draw()});set(60);h.kini();if(jalan)requestAnimationFrame(lgk);document.fonts?.ready.then(()=>{gambar(n);h.draw()})}

let k;try{k=Panggung($('cv2'),{yaw:-.55,pitch:.55,jarak:560,rasio:1.15,t:V(0,8,0)})}catch(e){}
if(k){alas(k.g);k.g.add(pelat(196,196,7,9,mat('#eef2f1',{roughness:.4}),-13,1.6));const lt=lantai(k,-13.4,330);let isi=casing(plastik('#f4f5f1'));k.g.add(isi);let r0=null;
 const skala=()=>{const s=Math.min(500,Math.max(10,+$('skala').value||100))/100;isi.scale.setScalar(s);const t=r0?r0.d:[100,74,30],m=Math.max(1,Math.max(...t)*s/185);k.jarak=560*m;k.t.y=Math.max(4,t[2]*s*.38);k.kini()};
 window.tampilSTL=r=>{k.g.remove(isi);const q=new THREE.BufferGeometry(),p=new Float32Array(r.p.length),cx=(r.lo[0]+r.hi[0])/2,cy=(r.lo[1]+r.hi[1])/2;for(let i=0;i<p.length;i+=3){p[i]=r.p[i]-cx;p[i+1]=r.p[i+2]-r.lo[2];p[i+2]=-(r.p[i+1]-cy)}q.setAttribute('position',new THREE.BufferAttribute(p,3));q.computeVertexNormals();isi=bayang(new THREE.Mesh(q,plastik('#f4f5f1')));k.g.add(isi);r0=r;skala()};
 $('skala').addEventListener('input',skala);skala()}
}
