const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const SYM="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ");
const NAMA="Hidrogen Helium Litium Berilium Boron Karbon Nitrogen Oksigen Fluorin Neon Natrium Magnesium Aluminium Silikon Fosfor Belerang Klorin Argon Kalium Kalsium Skandium Titanium Vanadium Kromium Mangan Besi Kobalt Nikel Tembaga Seng Galium Germanium Arsen Selenium Bromin Kripton Rubidium Stronsium Itrium Zirkonium Niobium Molibdenum Teknesium Rutenium Rodium Paladium Perak Kadmium Indium Timah Antimon Telurium Iodin Xenon Sesium Barium Lantanum Serium Praseodimium Neodimium Prometium Samarium Europium Gadolinium Terbium Disprosium Holmium Erbium Tulium Iterbium Lutesium Hafnium Tantalum Wolfram Renium Osmium Iridium Platina Emas Raksa Talium Timbal Bismut Polonium Astatin Radon Fransium Radium Aktinium Torium Protaktinium Uranium Neptunium Plutonium Amerisium Kurium Berkelium Kalifornium Einsteinium Fermium Mendelevium Nobelium Lawrensium Rutherfordium Dubnium Seaborgium Bohrium Hasium Meitnerium Darmstadtium Roentgenium Kopernisium Nihonium Flerovium Moskovium Livermorium Tenesin Oganeson".split(" ");
const MASSA="1.008 4.0026 6.94 9.0122 10.81 12.011 14.007 15.999 18.998 20.180 22.990 24.305 26.982 28.085 30.974 32.06 35.45 39.95 39.098 40.078 44.956 47.867 50.942 51.996 54.938 55.845 58.933 58.693 63.546 65.38 69.723 72.630 74.922 78.971 79.904 83.798 85.468 87.62 88.906 91.224 92.906 95.95 [97] 101.07 102.91 106.42 107.87 112.41 114.82 118.71 121.76 127.60 126.90 131.29 132.91 137.33 138.91 140.12 140.91 144.24 [145] 150.36 151.96 157.25 158.93 162.50 164.93 167.26 168.93 173.05 174.97 178.49 180.95 183.84 186.21 190.23 192.22 195.08 196.97 200.59 204.38 207.2 208.98 [209] [210] [222] [223] [226] [227] 232.04 231.04 238.03 [237] [244] [243] [247] [247] [251] [252] [257] [258] [259] [266] [267] [268] [269] [270] [269] [278] [281] [282] [285] [286] [289] [290] [293] [294] [294]".split(" ");
const num=s=>s.split(",").map(x=>x===""?null:+x);
const RAD=num("31,28,128,96,84,76,71,66,57,58,166,141,121,111,107,105,102,106,203,176,170,160,153,139,139,132,126,124,132,122,122,120,119,120,120,116,220,195,190,175,164,154,147,146,142,139,145,144,142,139,139,138,139,140,244,215,207,204,203,201,199,198,198,196,194,192,192,189,190,187,187,175,170,162,151,144,141,136,136,132,145,146,148,140,150,150");
const EI=num("1312,2372,520,900,801,1086,1402,1314,1681,2081,496,738,578,787,1012,1000,1251,1521,419,590,633,659,651,653,717,762,760,737,745,906,579,762,947,941,1140,1351,403,550,600,640,652,684,702,710,720,804,731,868,558,709,834,869,1008,1170,376,503,538,534,527,533,540,545,547,593,566,573,581,589,597,603,524,659,761,770,760,840,880,870,890,1007,589,716,703,812,890,1037");
const AE=num("73,0,60,0,27,122,0,141,328,0,53,0,42,134,72,200,349,0,48,2,18,8,51,65,0,15,64,112,119,0,41,119,78,195,325,0,47,5,30,42,89,72,53,101,110,54,126,0,37,107,101,190,295,0,46,14,54,,,,,,,,,,,,,,,17,31,79,6,104,151,205,223,0,36,34,91,136,233,0");
const EN=num("2.20,,0.98,1.57,2.04,2.55,3.04,3.44,3.98,,0.93,1.31,1.61,1.90,2.19,2.58,3.16,,0.82,1.00,1.36,1.54,1.63,1.66,1.55,1.83,1.88,1.91,1.90,1.65,1.81,2.01,2.18,2.55,2.96,3.00,0.82,0.95,1.22,1.33,1.6,2.16,1.9,2.2,2.28,2.20,1.93,1.69,1.78,1.96,2.05,2.1,2.66,2.6,0.79,0.89,1.10,1.12,1.13,1.14,,1.17,,1.20,,1.22,1.23,1.24,1.25,,1.27,1.3,1.5,2.36,1.9,2.2,2.2,2.28,2.54,2.00,1.62,2.33,2.02,2.0,2.2,");

/* posisi */
function info(z){
 const ends=[2,10,18,36,54,86,118], per=ends.findIndex(e=>z<=e)+1;
 const start=per===1?0:ends[per-2], i=z-start;
 let gol,row=per,col;
 const f=(z>=57&&z<=71)||(z>=89&&z<=103);
 if(per===1) gol=z===1?1:18;
 else if(per<=3) gol=i<=2?i:i+10;
 else if(per<=5) gol=i;
 else gol=f?3:(i<=2?i:i-14);
 col=gol;
 if(f){row=per===6?9:10;col=3+z-(per===6?57:89)}
 const blok=f?"f":(gol<=2||z===2)?"s":gol<=12?"d":"p";
 return {z,per,gol,row,col,blok,f};
}
/* konfigurasi */
const ORDER="1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p".split(" ");
const CAP={s:2,p:6,d:10,f:14};
const EXC={24:[["3d",1],["4s",-1]],29:[["3d",1],["4s",-1]],41:[["4d",1],["5s",-1]],42:[["4d",1],["5s",-1]],44:[["4d",1],["5s",-1]],45:[["4d",1],["5s",-1]],46:[["4d",2],["5s",-2]],47:[["4d",1],["5s",-1]],57:[["5d",1],["4f",-1]],58:[["5d",1],["4f",-1]],64:[["5d",1],["4f",-1]],78:[["5d",1],["6s",-1]],79:[["5d",1],["6s",-1]],89:[["6d",1],["5f",-1]],90:[["6d",2],["5f",-2]],91:[["6d",1],["5f",-1]],92:[["6d",1],["5f",-1]],93:[["6d",1],["5f",-1]],96:[["6d",1],["5f",-1]],103:[["7p",1],["6d",-1]]};
function konfig(z,exc=true){
 const c={};let left=z;
 for(const s of ORDER){if(!left)break;const n=Math.min(left,CAP[s[1]]);c[s]=n;left-=n}
 if(exc&&EXC[z])for(const[s,d]of EXC[z])c[s]=(c[s]||0)+d;
 return ORDER.filter(s=>c[s]>0).map(s=>[s,c[s]]);
}
const sup=n=>String(n).split("").map(d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join("");
const tulis=a=>a.map(([s,n])=>s+sup(n)).join(" ");
function singkat(z){
 const core=[86,54,36,18,10,2].find(c=>c<z);
 if(!core)return tulis(konfig(z));
 const inti=konfig(core,false).map(x=>x[0]);
 return "["+SYM[core-1]+"] "+tulis(konfig(z).filter(([s])=>!inti.includes(s)));
}
function kulit(a){const k=[];for(const[s,n]of a)k[+s[0]-1]=(k[+s[0]-1]||0)+n;return Array.from(k,x=>x||0)}

/* gambar atom */
function atomSVG(shells,label){
 const step=shells.length?Math.min(34,128/shells.length):0;
 let h=`<svg class="atom" viewBox="0 0 320 320" role="img" aria-label="Model atom, elektron per kulit: ${shells.join(", ")}"><circle cx="160" cy="160" r="22" style="fill:var(--mark)"/><text x="160" y="166" text-anchor="middle" style="fill:var(--mark-ink);font-weight:700;font-size:16px">${label}</text>`;
 shells.forEach((n,i)=>{const r=26+step*(i+1);h+=`<circle class="ring" cx="160" cy="160" r="${r}"/><g class="spin" style="animation-duration:${6+i*4}s">`;
  for(let j=0;j<n;j++){const a=2*Math.PI*j/n;h+=`<circle class="e" cx="${160+r*Math.cos(a)}" cy="${160+r*Math.sin(a)}" r="4"/>`}h+="</g>"});
 return h+"</svg>";
}
function orbitalHTML(cfg,upto=999){
 let left=upto,h='<div class="orb">';
 for(const[s,n]of cfg){const m=CAP[s[1]]/2,k=Math.max(0,Math.min(n,left));left-=k;
  h+=`<div class="sub"><div>${Array.from({length:m},(_,i)=>`<span>${i<k?"↑":""}${i<k-m?"↓":""}</span>`).join("")}</div>${s}</div>`}
 return h+"</div>";
}

/* tabel */
function buatTabel(el){
 const host=$(el);
 for(let z=1;z<=118;z++){const i=info(z),b=document.createElement("button");
  b.className="el "+i.blok;b.dataset.z=z;b.style.gridArea=`${(i.row>7?i.row+1:i.row)+1} / ${i.col+1}`;
  b.innerHTML=`<small>${z}</small><b>${SYM[z-1]}</b>`;b.title=NAMA[z-1];b.setAttribute("aria-label",NAMA[z-1]+", nomor atom "+z);
  b.onclick=()=>detail(z);host.append(b)}
 const g=document.createElement("div");g.className="gap";g.style.gridRow=9;host.append(g);
 const label=(teks,baris,kolom,kelas)=>{const d=document.createElement("div");d.className="lbl "+kelas;d.textContent=teks;d.style.gridArea=`${baris} / ${kolom}`;host.append(d)};
 for(let n=1;n<=18;n++)label(n,1,n+1,"gol");
 for(let n=1;n<=7;n++)label(n,n+1,1,"per");
 label("57–71",7,4,"deret");label("89–103",8,4,"deret");label("6",11,3,"per");label("7",12,3,"per");
}
["#ptBlok","#ptSifat","#ptSim"].forEach(buatTabel);

let timer;
function detail(z){
 clearInterval(timer);
 const i=info(z),cfg=konfig(z),d=$("#dlg");
 const v=(a,u)=>a[z-1]==null?"data tidak tersedia":a[z-1]+" "+u;
 d.innerHTML=`<div class="row" style="justify-content:space-between"><h2 style="margin:0"><span>${SYM[z-1]} · ${NAMA[z-1]}</span></h2><button id="tutup">Tutup</button></div>
 <div class="grid"><div>${atomSVG(kulit(cfg),SYM[z-1])}<p class="mute" style="text-align:center">Elektron per kulit: ${kulit(cfg).join(" · ")}<br>Model Bohr (penyederhanaan)</p></div>
 <table class="t"><tr><th>Kategori</th><td><span class="cip kat k-${kategori(z)}">${KAT[kategori(z)]}</span></td></tr><tr><th>Sifat</th><td>${sifatUnsur(z)}</td></tr><tr><th>Wujud (suhu ruang)</th><td>${WUJUD[wujud(z)]}</td></tr><tr><th>Nomor atom</th><td>${z}</td></tr><tr><th>Massa atom relatif</th><td>${MASSA[z-1]}</td></tr><tr><th>Golongan</th><td>${i.f?(i.per===6?"Deret lantanida":"Deret aktinida"):i.gol}</td></tr><tr><th>Periode / blok</th><td>${i.per} / ${i.blok}</td></tr><tr><th>Jari-jari kovalen</th><td>${v(RAD,"pm")}</td></tr><tr><th>Energi ionisasi I</th><td>${v(EI,"kJ/mol")}</td></tr><tr><th>Afinitas elektron</th><td>${AE[z-1]===0?"≈ 0 atau negatif":v(AE,"kJ/mol")}</td></tr><tr><th>Elektronegativitas</th><td>${v(EN,"(Pauling)")}</td></tr></table></div>
 <p class="cfg">${singkat(z)}</p><button id="putar" class="main">Animasikan pengisian elektron</button><p class="mute" id="hit" aria-live="polite"></p><div id="orb">${orbitalHTML(cfg)}</div>${z>103?'<p class="mute">Konfigurasi unsur superberat adalah prediksi teori.</p>':""}`;
 $("#tutup").onclick=()=>d.close();
 $("#putar").onclick=()=>{clearInterval(timer);let n=0;const speed=Math.max(40,Math.min(350,5000/z));
  timer=setInterval(()=>{n++;$("#orb").innerHTML=orbitalHTML(cfg,n);$("#hit").textContent=`Elektron ${n} dari ${z}`;if(n>=z)clearInterval(timer)},speed)};
 if(!d.open)d.showModal();
}
$("#dlg").addEventListener("close",()=>clearInterval(timer));

/* sejarah */
const SEJARAH=[
["1789","Antoine Lavoisier","Antoine Lavoisier mendaftar 33 zat yang saat itu dianggap unsur, lalu membaginya menjadi empat kelompok, yaitu gas, logam, nonlogam, dan tanah. Ini merupakan salah satu pengelompokan unsur pertama yang sistematis, meskipun cahaya dan kalor masih dimasukkan sebagai unsur."],
["1817","Triade Döbereiner","Johann W. Döbereiner mengelompokkan tiga unsur yang sifatnya mirip, disebut triade. Massa atom unsur yang di tengah mendekati rata-rata massa atom dua unsur lainnya, contohnya Li, Na, dan K."],
["1864","Newlands","John Newlands mengurutkan unsur berdasarkan kenaikan massa atom. Ia menemukan bahwa sifat unsur berulang pada setiap unsur kedelapan, sehingga disebut Hukum Oktaf."],
["1869","Mendeleev","Dmitri Mendeleev menyusun tabel periodik berdasarkan kenaikan massa atom dan kemiripan sifat. Ia menyisakan tempat kosong untuk unsur yang belum ditemukan, misalnya galium dan germanium."],
["1913","Henry Moseley","Henry Moseley melakukan percobaan dengan sinar-X dan menunjukkan bahwa sifat unsur lebih tepat diurutkan berdasarkan nomor atom. Temuan ini menjadi dasar tabel periodik modern."],
["1945","Glenn T. Seaborg","Glenn T. Seaborg mengusulkan agar unsur aktinida ditempatkan sebagai deret terpisah di bawah tabel periodik, seperti deret lantanida."],
["2016","IUPAC","IUPAC (International Union of Pure and Applied Chemistry) meresmikan nama unsur nomor 113, 115, 117, dan 118, yaitu nihonium, moskovium, tenesin, dan oganeson. Dengan itu, periode 7 menjadi lengkap."]];
function pilih(container,items,fn,awal=0){
 const c=$(container);items.forEach((t,i)=>{const b=document.createElement("button");b.textContent=t;b.onclick=()=>{[...c.children].forEach(x=>x.setAttribute("aria-pressed",x===b));fn(i)};c.append(b)});c.children[awal].click();
}
/* foto: simpan di folder "foto" dengan nama di bawah (.jpg, .jpeg, atau .png) */
const FOTO=["lavoisier","dobereiner","newlands","mendeleev","moseley","seaborg","iupac"];
function pasangFoto(img,nama){
 const jenis=["jpg","jpeg","png"];let n=0;
 img.onerror=()=>{if(++n<jenis.length){img.src=`foto/${nama}.${jenis[n]}`;return}
  const kotak=document.createElement("div");kotak.className="kosong";kotak.textContent=`Taruh gambar: foto/${nama}.jpg`;img.replaceWith(kotak)};
 img.src=`foto/${nama}.${jenis[0]}`;
}
pilih("#tahun",SEJARAH.map(s=>s[1]),i=>{const[th,nm,isi]=SEJARAH[i];
 const file=FOTO[i];
 $("#kisah").innerHTML=`<div class="tokoh"><figure><img alt="${i===6?"Logo":"Foto"} ${nm}"><figcaption>${nm}</figcaption></figure><div><h3>${th} · ${nm}</h3><p>${isi}</p></div></div>`;
 pasangFoto($("#kisah img"),file)});
$$("#tahun button").forEach((b,i)=>b.insertAdjacentHTML("afterbegin",`<small>${SEJARAH[i][0]}</small>`));

/* blok */
const BLOK=[["Semua","Pilih sebuah blok (s,p,d,f ) untuk menyorot letaknya."],["s","Blok s: golongan 1–2 ditambah He. Elektron terakhir masuk subkulit s. Umumnya logam reaktif (kecuali H dan He)."],["p","Blok p: golongan 13–18 (kecuali He). Berisi logam, metaloid, nonlogam, dan gas mulia."],["d","Blok d: golongan 3–12, disebut logam transisi. Sering membentuk senyawa berwarna dan punya beberapa bilangan oksidasi."],["f","Blok f: lantanida dan aktinida, diletakkan di bawah tabel. Banyak aktinida bersifat radioaktif."]];
/* kategori sifat: [kelas warna, nama] */
const KAT={alkali:"Logam alkali",tanah:"Logam alkali tanah",transisi:"Logam transisi",lantanida:"Lantanida",aktinida:"Aktinida",miskin:"Logam miskin",metaloid:"Metaloid",nonlogam:"Nonlogam lainnya",mulia:"Gas mulia",belum:"Tidak diketahui"};
function kategori(z){
 const i=info(z);
 if(z>=109)return "belum";
 if(i.f)return i.per===6?"lantanida":"aktinida";
 if([5,14,32,33,51,52,85].includes(z))return "metaloid";
 if([1,6,7,8,9,15,16,17,34,35,53].includes(z))return "nonlogam";
 if(i.gol===18)return "mulia";
 if(i.gol===1)return "alkali";
 if(i.gol===2)return "tanah";
 return i.gol<=12?"transisi":"miskin";
}
const wujud=z=>z>=104?"w-belum":[1,2,7,8,9,10,17,18,36,54,86].includes(z)?"w-gas":[35,80].includes(z)?"w-cair":"w-padat";
$$("#ptBlok .el, #ptSim .el").forEach(e=>{const z=+e.dataset.z;e.insertAdjacentHTML("beforeend",`<i>${NAMA[z-1]}</i><i>${MASSA[z-1].replace("[","(").replace("]",")")}</i>`)});
$("#blokInfo").insertAdjacentHTML("afterend",'<div id="legenda" class="legenda"></div>');
pilih("#blokBtn",BLOK.map(b=>b[0]),i=>{
 const ada=new Set();
 $$("#ptBlok .el").forEach(e=>{const z=+e.dataset.z,blok=info(z).blok;
  e.className="el "+blok;
  if(!i)return;
  if(blok!==BLOK[i][0]){e.classList.add("dim");return}
  const k=kategori(z);ada.add(k);e.classList.add("kat","k-"+k,wujud(z))});
 $("#blokInfo").textContent=BLOK[i][1];
 $("#legenda").innerHTML=i?legendaKategori(ada):""});

const SIFAT_KAT={alkali:"Logam lunak, sangat reaktif (terutama dengan air), 1 elektron valensi, membentuk ion +1.",tanah:"Logam reaktif tetapi tidak sekuat alkali, 2 elektron valensi, membentuk ion +2.",transisi:"Logam kuat, penghantar listrik baik, sering membentuk senyawa berwarna, bilangan oksidasinya lebih dari satu.",lantanida:"Logam putih keperakan dengan sifat yang sangat mirip satu sama lain, banyak dipakai pada magnet kuat.",aktinida:"Logam radioaktif.",miskin:"Logam yang relatif lunak dengan titik leleh cukup rendah.",metaloid:"Sifatnya di antara logam dan nonlogam, banyak dipakai sebagai semikonduktor.",nonlogam:"Umumnya penghantar panas dan listrik yang buruk (kecuali grafit), cenderung menarik elektron.",mulia:"Gas tak berwarna, sangat stabil dan sukar bereaksi.",belum:"Unsur buatan yang sangat tidak stabil, sifatnya belum diketahui pasti."};
const WUJUD={"w-padat":"Padat","w-cair":"Cair","w-gas":"Gas","w-belum":"Tidak diketahui"};
const sifatUnsur=z=>SIFAT_KAT[kategori(z)]+([9,17,35,53].includes(z)?" Termasuk halogen yang reaktif.":"");

function legendaKategori(ada){
 return `<ul class="sifat">${Object.keys(KAT).filter(k=>ada.has(k)).map(k=>`<li><span class="cip kat k-${k}">${KAT[k]}</span><span>${SIFAT_KAT[k]}</span></li>`).join("")}</ul><div class="row">Warna simbol: <span class="cip kat k-belum w-padat"><b>Padat</b></span><span class="cip kat k-belum w-cair"><b>Cair</b></span><span class="cip kat k-belum w-gas"><b>Gas</b></span><span class="cip kat k-belum w-belum"><b>Tidak diketahui</b></span></div>`;
}

/* simulasi: pilihan warna */
pilih("#warnaBtn",["Warna blok (s p d f)","Warna unsur dan simbol"],i=>{
 $$("#ptSim .el").forEach(e=>{const z=+e.dataset.z;
  [...e.classList].filter(c=>c==="kat"||c.startsWith("k-")||c.startsWith("w-")).forEach(c=>e.classList.remove(c));
  if(i)e.classList.add("kat","k-"+kategori(z),wujud(z))});
 $("#legendaSim").innerHTML=i?legendaKategori(new Set(Object.keys(KAT))):`<div class="row">${["s","p","d","f"].map(b=>`<span class="cip" style="background:var(--${b})">Blok ${b}</span>`).join("")}</div>`});

/* lambang atom */
const CONTOH=[[1,1],[6,12],[11,23],[17,35],[26,56],[92,238]];
pilih("#azxBtn",CONTOH.map(([z])=>SYM[z-1]),i=>{const[z,a]=CONTOH[i];
 $("#azxInfo").innerHTML=`<span class="azx"><span><sup>${a}</sup><sub>${z}</sub></span><b>${SYM[z-1]}</b></span><p><b>${NAMA[z-1]}</b><br>Proton = Z = ${z}<br>Elektron = ${z} (atom netral)<br>Neutron = A − Z = ${a} − ${z} = ${a-z}<br>Nomor massa A = ${a}</p>`},2);

/* periode dan golongan dari spdf */
const GOL_A=["","IA","IIA","IIIA","IVA","VA","VIA","VIIA","VIIIA"];
const GOL_B={3:"IIIB",4:"IVB",5:"VB",6:"VIB",7:"VIIB",8:"VIIIB",9:"VIIIB",10:"VIIIB",11:"IB",12:"IIB"};
function letak(z){
 const i=info(z),cfg=konfig(z),isi=s=>(cfg.find(x=>x[0]===s)||[s,0])[1],n=i.per;
 let gol,cara;
 if(i.f){gol="IIIB";cara=`Masuk blok f (${n===6?"lantanida":"aktinida"}).`}
 else if(z===2){gol="VIIIA";cara="He adalah pengecualian: kulitnya sudah penuh (1s²)."}
 else if(i.blok==="s"){const s=isi(n+"s");gol=GOL_A[s];cara=`Berakhir di s: elektron ${n}s = ${s}.`}
 else if(i.blok==="p"){const s=isi(n+"s"),p=isi(n+"p");gol=GOL_A[s+p];cara=`Berakhir di p: ${s} + ${p} = ${s+p}.`}
 else{const s=isi(n+"s"),d=isi((n-1)+"d");gol=GOL_B[s+d];cara=`Blok d: ${n}s + ${n-1}d = ${s} + ${d} = ${s+d}.`+(z===46?" Pd pengecualian: 5s kosong, tetapi tetap periode 5.":"")}
 return {per:n,gol,cara,blok:i.blok};
}
function cekLetak(){
 const z=+$("#zCek").value,h=$("#hasilCek");
 if(!Number.isInteger(z)||z<1||z>118){h.innerHTML="<p>Masukkan angka 1 sampai 118.</p>";return}
 const r=letak(z);
 h.innerHTML=`<h3>${NAMA[z-1]} (${SYM[z-1]})</h3><p class="cfg">${singkat(z)}</p><p>${r.cara}<br><b>Periode ${r.per}, golongan ${r.gol}, blok ${r.blok}</b></p>`;
}
$("#zCek").oninput=cekLetak;cekLetak();

/* sifat */
const SIFAT=[
["Jari-jari atom",RAD,"pm","Jarak dari inti ke elektron di kulit terluar.",
 "Jumlah proton bertambah (Na 11 → Cl 17), sedangkan elektron baru masuk ke kulit yang sama (kulit ke-3), jadi jumlah kulit tetap. Inti makin positif menarik elektron terluar lebih kuat, sehingga atom mengecil.",
 "Jumlah kulit bertambah satu setiap periode (Li 2 kulit, Cs 6 kulit). Proton memang bertambah, tetapi elektron di kulit dalam menutupi tarikan inti dan elektron terluar makin jauh, sehingga atom membesar."],
["Energi ionisasi",EI,"kJ/mol","Energi untuk melepas satu elektron terluar dari atom dalam wujud gas.",
 "Proton bertambah, kulit tetap, jari-jari mengecil: elektron terluar makin kuat ditarik inti sehingga makin sulit dilepas, energi ionisasi naik. Penyimpangan: Be → B (elektron 2p lebih mudah lepas daripada 2s) dan N → O (ada pasangan elektron yang saling tolak di O).",
 "Jumlah kulit bertambah, elektron terluar makin jauh dari inti dan makin terlindung elektron kulit dalam. Elektron itu mudah dilepas, sehingga energi ionisasi turun."],
["Afinitas elektron",AE,"kJ/mol","Energi yang dilepaskan saat atom gas menerima satu elektron.",
 "Proton bertambah dan jari-jari mengecil, jadi inti makin kuat menarik elektron tambahan. Afinitas cenderung naik sampai halogen. Gas mulia kulit terluarnya sudah penuh sehingga hampir tidak menerima elektron.",
 "Jumlah kulit bertambah, elektron yang datang masuk ke kulit yang lebih jauh dari inti sehingga tarikannya lemah. Pengecualian: F lebih kecil daripada Cl karena atom F sangat kecil dan elektron-elektronnya saling tolak."],
["Elektronegativitas",EN,"skala Pauling","Kemampuan atom menarik pasangan elektron dalam ikatan.",
 "Proton bertambah, jumlah kulit tetap, dan jari-jari mengecil, sehingga atom makin kuat menarik pasangan elektron ikatan. Elektronegativitas naik; F paling tinggi (3,98).",
 "Jumlah kulit bertambah, pasangan elektron ikatan makin jauh dari inti dan terlindung elektron dalam. Tarikannya melemah, elektronegativitas turun."]];
pilih("#sifatBtn",SIFAT.map(s=>s[0]),i=>{const[n,a,u,arti,kanan,bawah]=SIFAT[i],vals=a.filter(x=>x!=null),mn=Math.min(...vals),mx=Math.max(...vals);
 $("#sifatInfo").innerHTML=`<b>${n}</b> (${u}). ${arti}<div class="grid" style="margin:10px 0"><div class="box"><h3>→ Satu periode ke kanan</h3>${kanan}</div><div class="box"><h3>↓ Satu golongan ke bawah</h3>${bawah}</div></div>`;
 $$("#ptSifat .el").forEach(e=>{const z=+e.dataset.z,x=a[z-1];e.className="el";
  e.style.background=x==null?"var(--card)":`color-mix(in srgb,var(--mark) ${Math.round(8+92*(x-mn)/(mx-mn))}%,var(--card))`;
  e.style.color=x!=null&&(x-mn)/(mx-mn)>.55?"var(--mark-ink)":"";
  e.innerHTML=`<b>${SYM[z-1]}</b><small>${x==null?"":x}</small>`})});

$("#cari").oninput=e=>{const q=e.target.value.trim().toLowerCase();
 $$("#ptSim .el").forEach(b=>{const z=+b.dataset.z;b.classList.toggle("dim",!!q&&!(String(z)===q||SYM[z-1].toLowerCase()===q||(q.length>1&&NAMA[z-1].toLowerCase().includes(q))))})};

/* kaidah Hund: elektron dimasukkan satu per satu */
let terisi=0;
function hund(){
 const e=atom.e,cfg=konfig(e,false);let sisa=terisi,pesan="",baru=null;
 $("#hundOrb").innerHTML=cfg.map(([s,n])=>{const m=CAP[s[1]]/2,k=Math.max(0,Math.min(n,sisa));
  if(sisa>0&&sisa<=n)baru={s,m,i:sisa-1};sisa-=n;
  return `<div class="sub"><div>${Array.from({length:m},(_,i)=>`<span class="${baru&&baru.s===s&&baru.i%m===i?"baru":""}">${i<k?"↑":""}${i<k-m?"↓":""}</span>`).join("")}</div>${s}</div>`}).join("");
 if(!e)pesan="Atom ini belum punya elektron. Tambahkan elektron di atas.";
 else if(!baru)pesan="Kotak masih kosong. Masukkan elektron pertama.";
 else{const{s,m,i}=baru,ke=i%m+1,tempat=m>1?`kotak ke-${ke} subkulit ${s}`:`kotak ${s}`;
  pesan=i<m?`Elektron ke-${terisi} mengisi ${tempat} sendirian dengan spin ↑.`:`Elektron ke-${terisi} berpasangan (↓) di ${tempat}, karena ${m>1?`semua kotak ${s} sudah berisi satu elektron`:`satu kotak muat 2 elektron berlawanan spin`}.`;
  if(terisi===e){const[sl,nl]=cfg[cfg.length-1],ml=CAP[sl[1]]/2,tunggal=nl<=ml?nl:2*ml-nl;
   pesan+=` Selesai: ${tulis(cfg)}, elektron tidak berpasangan = ${tunggal}.`}}
 $("#hundInfo").textContent=pesan;
 $("#hundHitung").textContent=`Elektron terisi: ${terisi} dari ${e}`;
 $("#hundTambah").disabled=terisi>=e;$("#hundKurang").disabled=$("#hundUlang").disabled=!terisi;
}
$("#hundTambah").onclick=()=>{terisi++;hund()};
$("#hundKurang").onclick=()=>{terisi--;hund()};
$("#hundUlang").onclick=()=>{terisi=0;hund()};

/* bangun atom */
const STABIL=[[0,1],[1,2],[3,4],[5],[5,6],[6,7],[7,8],[8,9,10],[10],[10,11,12],[12],[12,13,14],[14],[14,15,16],[16],[16,17,18,20],[18,20],[18,20,22],[20,22],[20,22,23,24,26]];
const atom={p:3,n:4,e:3};
function bangun(){
 const{p,n,e}=atom,q=p-e;$("#np").textContent=p;$("#nn").textContent=n;$("#ne").textContent=e;
 $("#hasil").innerHTML=`<h3>${NAMA[p-1]}-${p+n} <span class="mono">${SYM[p-1]}${q?sup(Math.abs(q)>1?Math.abs(q):"").replace("undefined","")+(q>0?"⁺":"⁻"):""}</span></h3>
 Nomor atom (Z) = ${p}<br>Nomor massa (A) = ${p+n}<br>${q===0?"Atom netral":q>0?"Kation (ion positif)":"Anion (ion negatif)"}<br>Inti ${STABIL[p-1].includes(n)?"stabil":"tidak stabil (radioaktif)"}<br><span class="cfg">${e?tulis(konfig(e,false)):"tanpa elektron"}</span>`;
 $("#atomBuild").innerHTML=atomSVG(kulit(konfig(e,false)),SYM[p-1])+`<p class="mute" style="text-align:center">Proton menentukan jenis unsur.</p>`;
 $("#hundNama").textContent=NAMA[p-1]+(q?" (ion)":"");
 hund();
}
$$(".stepper button").forEach(b=>b.onclick=()=>{const k=b.dataset.k,max={p:20,n:30,e:22}[k],min=k==="p"?1:0;atom[k]=Math.min(max,Math.max(min,atom[k]+ +b.dataset.v));if(k!=="n")terisi=0;bangun()});
bangun();

/* contoh soal: [soal, langkah, jawaban] */
/* lambang lengkap: N(nomor massa, nomor atom, simbol) */
const N=(a,z,x)=>`<span class="nu"><span><sup>${a}</sup><sub>${z}</sub></span>${x}</span>`;
const SOAL=[
[`Apa dasar penyusunan tabel periodik modern? Jelaskan mengapa ${N(40,18,"Ar")} diletakkan sebelum ${N(39,19,"K")}.`,["Tabel periodik modern disusun menurut kenaikan nomor atom.","Nomor atom Ar = 18 dan K = 19, walaupun massa Ar (40) lebih besar daripada K (39)."],"Disusun berdasarkan nomor atom, sehingga Ar (18) berada sebelum K (19)."],
[`Mengapa ${N(7,3,"Li")}, ${N(23,11,"Na")}, dan ${N(39,19,"K")} memiliki sifat kimia yang mirip?`,["Konfigurasinya berakhir pada 2s¹, 3s¹, dan 4s¹.","Ketiganya memiliki 1 elektron valensi, sehingga berada di golongan 1."],"Karena elektron valensinya sama, yaitu 1 (golongan alkali)."],
[`Tentukan pasangan isotop, isobar, dan isoton dari ${N(12,6,"C")}, ${N(13,6,"C")}, ${N(14,6,"C")}, dan ${N(14,7,"N")}.`,["Isotop: nomor atom sama. Isobar: nomor massa sama. Isoton: jumlah neutron sama.","Jumlah neutron: 6, 7, 8, dan 7."],"Isotop: C-12, C-13, C-14. Isobar: C-14 dan N-14. Isoton: C-13 dan N-14."],
[`Tentukan jumlah proton, neutron, elektron, periode, dan golongan atom ${N(35,17,"Cl")}.`,["Proton = 17, elektron = 17, neutron = 35 − 17 = 18.","Konfigurasi: [Ne] 3s² 3p⁵.","Kulit terbesar 3, elektron valensi 2 + 5 = 7."],"17 proton, 18 neutron, 17 elektron; periode 3, golongan 17 (VIIA)."],
["Ion X²⁺ memiliki 18 elektron dan 20 neutron. Tentukan nomor atom, nomor massa, dan letak unsur X.",["Ion 2+ berarti melepas 2 elektron, jadi proton = 18 + 2 = 20.","Nomor massa = 20 + 20 = 40.","Konfigurasi atom netral: [Ar] 4s²."],`X = ${N(40,20,"Ca")}: periode 4, golongan 2 (IIA).`],
[`Urutkan jari-jari atom ${N(23,11,"Na")}, ${N(24,12,"Mg")}, dan ${N(39,19,"K")} dari yang terbesar.`,["Na dan Mg di periode 3; K di periode 4, segolongan dengan Na.","K punya kulit paling banyak, jadi paling besar.","Na di kiri Mg, muatan intinya lebih kecil, jadi Na lebih besar."],"K > Na > Mg."],
[`Unsur Y di periode 3 memiliki energi ionisasi I–IV: 738, 1451, 7733, 10540 kJ/mol. Manakah Y: ${N(23,11,"Na")}, ${N(24,12,"Mg")}, ${N(27,13,"Al")}, atau ${N(28,14,"Si")}?`,["Lonjakan terbesar terjadi dari II (1451) ke III (7733).","Artinya Y memiliki 2 elektron valensi."],"Y adalah magnesium (Mg)."],
[`Tentukan jumlah proton, neutron, elektron, dan konfigurasi elektron ion dari ${N(56,26,"Fe")} yang bermuatan 3+.`,["Proton = 26, neutron = 56 − 26 = 30, elektron = 26 − 3 = 23.","Atom Fe: [Ar] 4s² 3d⁶.","Lepaskan 2 elektron dari 4s, lalu 1 elektron dari 3d."],"26 proton, 30 neutron, 23 elektron; [Ar] 3d⁵."],
[`Urutkan keelektronegatifan ${N(16,8,"O")}, ${N(19,9,"F")}, dan ${N(35,17,"Cl")} dari yang terbesar.`,["F dan Cl segolongan; F di atas Cl, jadi F > Cl.","O dan F seperiode; F di kanan O, jadi F > O.","Nilai Pauling: F 3,98; O 3,44; Cl 3,16."],"F > O > Cl."],
["Atom X memiliki nomor massa 31 dan 16 neutron. Ion apa yang cenderung dibentuk X, dan isoelektron dengan gas mulia apa?",["Nomor atom = 31 − 16 = 15, jadi X adalah fosfor.","Konfigurasi: [Ne] 3s² 3p³, elektron valensi 5.","Untuk mencapai oktet, X menerima 3 elektron: 15 + 3 = 18 elektron."],`X³⁻, isoelektron dengan ${N(40,18,"Ar")}.`]];
SOAL.forEach(([q,l,j],i)=>{const d=document.createElement("details");d.className="box";
 d.innerHTML=`<summary>Soal ${i+1}. ${q}</summary><button style="margin:10px 0">Lihat Pembahasan</button><div hidden><b>Penyelesaian:</b><ol>${l.map(x=>`<li>${x}</li>`).join("")}</ol><p><b>Jawaban: ${j}</b></p></div>`;
 const b=d.querySelector("button"),p=d.querySelector("div");b.onclick=()=>{p.hidden=!p.hidden;b.textContent=p.hidden?"Lihat Pembahasan":"Sembunyikan Pembahasan"};
 $("#daftarSoal").append(d)});

/* kuis: opsi pertama = benar, lalu diacak */
const KUIS=[
["Siapa yang menyisakan tempat kosong untuk unsur yang belum ditemukan?",["Mendeleev","Newlands","Döbereiner","Moseley"],"Mendeleev meramalkan sifat galium dan germanium."],
["Dalam satu periode dari kiri ke kanan, jari-jari atom cenderung …",["Mengecil","Membesar","Tetap","Menjadi nol"],"Muatan inti bertambah, sedangkan jumlah kulit tetap."],
["Menurut kaidah Hund, orbital yang setingkat diisi dengan cara …",["Satu per satu dengan spin searah, baru berpasangan","Langsung berpasangan pada orbital pertama","Satu per satu dengan spin berlawanan","Dimulai dari orbital paling kanan"],"Cara ini menghasilkan susunan yang lebih stabil."],
[`Atom ${N(32,16,"S")} terletak pada …`,["Periode 3, golongan 16","Periode 3, golongan 6","Periode 2, golongan 16","Periode 4, golongan 14"],"[Ne] 3s² 3p⁴: periode 3, elektron valensi 6 (VIA)."],
["Atom X memiliki nomor massa 39 dan 20 neutron. Unsur X terletak pada …",["Periode 4, golongan 1","Periode 3, golongan 1","Periode 4, golongan 2","Periode 3, golongan 17"],"Z = 39 − 20 = 19: [Ar] 4s¹."],
[`Jumlah proton, neutron, dan elektron ion Al³⁺ dari atom ${N(27,13,"Al")} adalah …`,["13, 14, 10","13, 14, 13","13, 27, 10","10, 14, 13"],"Neutron = 27 − 13 = 14; elektron = 13 − 3 = 10."],
[`Diketahui ${N(19,9,"F")}, ${N(23,11,"Na")}, ${N(24,12,"Mg")}, ${N(35,17,"Cl")}, dan ${N(40,20,"Ca")}. Pasangan yang isoelektron adalah …`,["Na⁺ dan F⁻","Na⁺ dan Cl⁻","Mg²⁺ dan Ca²⁺","F⁻ dan Cl⁻"],"Na⁺ dan F⁻ sama-sama memiliki 10 elektron."],
[`Di antara ${N(7,3,"Li")}, ${N(23,11,"Na")}, ${N(24,12,"Mg")}, dan ${N(39,19,"K")}, atom dengan jari-jari terbesar adalah …`,["K","Na","Mg","Li"],"K memiliki kulit paling banyak (4 kulit)."],
[`Di antara ${N(7,3,"Li")}, ${N(9,4,"Be")}, ${N(11,5,"B")}, dan ${N(39,19,"K")}, energi ionisasi pertama terbesar dimiliki …`,["Be","B","Li","K"],"Be (2s²) subkulitnya penuh, sehingga lebih sulit dilepas daripada elektron 2p pada B."],
["Atom X berkonfigurasi [Ar] 4s² 3d¹⁰ 4p⁵ dan memiliki 45 neutron. Nomor massa dan golongannya adalah …",["80 dan golongan 17","80 dan golongan 7","35 dan golongan 17","63 dan golongan 15"],"Z = 18 + 2 + 10 + 5 = 35; A = 35 + 45 = 80; elektron valensi 7."]];
const acak=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
let qs,idx,skor,jawab;
function mulai(){qs=acak(KUIS);idx=skor=0;jawab=[];tanya()}
function tanya(){const[q,o,why]=qs[idx],box=$("#quiz");
 box.innerHTML=`<p class="mute">Pertanyaan ${idx+1} dari ${qs.length} · Benar: ${skor}</p><h3>${q}</h3><div id="opsi"></div><p id="umpan"></p>`;
 acak(o).forEach(t=>{const b=document.createElement("button");b.className="opt";b.textContent=t;b.onclick=()=>{
  const ok=t===o[0];if(ok)skor++;jawab.push(t);
  $$("#opsi button").forEach(x=>{x.disabled=true;if(x.textContent===o[0])x.classList.add("benar")});if(!ok)b.classList.add("salah");
  $("#umpan").innerHTML=`<b style="color:var(--${ok?"ok":"bad"})">${ok?"✓ Benar.":"✗ Belum tepat."}</b> ${why}`;
  const n=document.createElement("button");n.className="main";n.textContent=idx+1<qs.length?"Pertanyaan berikutnya":"Lihat skor";n.onclick=()=>{++idx<qs.length?tanya():selesai()};box.append(n);n.focus()};
  $("#opsi").append(b)})}
function selesai(){
 const daftar=qs.map(([q,o,why],i)=>`<div class="box" style="margin-top:10px"><b>${i+1}. ${q}</b><p>Jawabanmu: <b style="color:var(--${jawab[i]===o[0]?"ok":"bad"})">${jawab[i]} ${jawab[i]===o[0]?"✓":"✗"}</b><br>Jawaban benar: <b>${o[0]}</b></p><p style="margin-bottom:0">Pembahasan: ${why}</p></div>`).join("");
 $("#quiz").innerHTML=`<h2><span>Skor: ${skor*10} / 100</span></h2><div class="row"><button class="main" id="ulang">Ulangi kuis</button><button id="bahas" aria-expanded="false">Lihat Pembahasan</button></div><div id="pembahasan" hidden>${daftar}</div>`;
 $("#ulang").onclick=mulai;
 $("#bahas").onclick=e=>{const p=$("#pembahasan");p.hidden=!p.hidden;e.target.setAttribute("aria-expanded",!p.hidden);e.target.textContent=p.hidden?"Lihat Pembahasan":"Sembunyikan Pembahasan"};
}
mulai();

/* navigasi */
const BAGIAN=[["pendahuluan","Pendahuluan"],["teori","Teori"],["simulasi","Simulasi"],["soal","Contoh Soal"],["kuis","Kuis"],["kesimpulan","Kesimpulan"]];
$("#nav").innerHTML=BAGIAN.map(([id,n],i)=>`<a href="#${id}">${i+1}. ${n}</a>`).join("");
let cur=-1;
function route(){
 const h=location.hash.slice(1);cur=BAGIAN.findIndex(b=>b[0]===h);
 if($("#dlg").open)$("#dlg").close();
 $("#home").hidden=cur>=0||h==="gas";$("#gas").hidden=h!=="gas";$("#pres").hidden=cur<0;
 $$(".page").forEach(p=>p.hidden=p.id!==h);
 $$("#nav a").forEach((a,i)=>i===cur?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 if(cur>=0){$("#prog").style.width=(cur+1)/6*100+"%";$("#prev").textContent=cur?"← Sebelumnya":"← Beranda";$("#next").textContent=cur<5?"Berikutnya →":"Selesai ✓"}
 scrollTo(0,0);
}
const geser=d=>{const t=cur+d;location.hash=t<0||t>5?"home":BAGIAN[t][0]};
$("#prev").onclick=()=>geser(-1);$("#next").onclick=()=>geser(1);
addEventListener("keydown",e=>{if(cur<0||$("#dlg").open||/INPUT|SELECT/.test(e.target.tagName)||e.target.closest(".scroll,nav,pre"))return;if(e.key==="ArrowRight")geser(1);if(e.key==="ArrowLeft")geser(-1)});
addEventListener("hashchange",route);route();
