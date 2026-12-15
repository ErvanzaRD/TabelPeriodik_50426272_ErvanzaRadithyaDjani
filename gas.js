const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const R=0.082;
const f=x=>(+x.toPrecision(3)).toString().replace(".",",");

/* sejarah */
const TOKOH=[
["1662","Boyle","Robert Boyle","boyle","Robert Boyle (Inggris-Irlandia) meneliti pemampatan udara dan menemukan bahwa pada suhu tetap, volume gas berbanding terbalik dengan tekanannya (P₁V₁ = P₂V₂).","P₁V₁ = P₂V₂","Suhu (T) dan jumlah mol (n) tetap","P berbanding terbalik dengan V"],
["1787","Charles","Jacques Charles","charles","Jacques Charles (Prancis), perintis balon udara hidrogen, menemukan bahwa pada tekanan tetap, volume gas sebanding dengan suhu mutlaknya.","V₁/T₁ = V₂/T₂","Tekanan (P) dan jumlah mol (n) tetap","V sebanding dengan T (kelvin)"],
["1802","Gay-Lussac","Joseph Gay-Lussac","gay_lussac","Joseph Gay-Lussac (Prancis) menyatakan bahwa pada volume tetap, tekanan gas sebanding dengan suhu mutlaknya. Pada 1808 ia juga merumuskan hukum perbandingan volume gas yang bereaksi.","P₁/T₁ = P₂/T₂","Volume (V) dan jumlah mol (n) tetap","P sebanding dengan T (kelvin)"],
["1811","Avogadro","Amedeo Avogadro","avogadro","Amedeo Avogadro (Italia) mengemukakan bahwa gas bervolume sama pada tekanan dan suhu yang sama memuat jumlah molekul yang sama.","V₁/n₁ = V₂/n₂","Tekanan (P) dan suhu (T) tetap","V sebanding dengan n"]];
function pasangFoto(img,nama){
 const jenis=["jpg","jpeg","png"];let n=0;
 img.onerror=()=>{if(++n<jenis.length){img.src=`foto/${nama}.${jenis[n]}`;return}
  const kotak=document.createElement("div");kotak.className="kosong";kotak.textContent=`Taruh gambar: foto/${nama}.jpg`;img.replaceWith(kotak)};
 img.src=`foto/${nama}.${jenis[0]}`;
}
$("#tahun").innerHTML=TOKOH.map((t,i)=>`<button data-i="${i}" aria-pressed="${i===0}"><small>${t[0]}</small>${t[1]}</button>`).join("");
function kisah(i){const[th,,nm,file,isi,rm,tt,hb]=TOKOH[i];$$("#tahun button").forEach((b,k)=>b.setAttribute("aria-pressed",i===k));
 $("#kisah").innerHTML=`<div class="tokoh"><figure><img alt="Foto ${nm}"><figcaption>${nm}</figcaption></figure><div><h3>${th} · ${nm}</h3><p>${isi}</p><div class="box lambang" style="margin-top:10px"><span class="azx" style="font-size:1.6rem;padding:0">${rm}</span><ul><li>${tt}</li><li>${hb}</li></ul></div></div></div>`;
 pasangFoto($("#kisah img"),file)}
$$("#tahun button").forEach(b=>b.onclick=()=>kisah(+b.dataset.i));kisah(0);

/* hukum gas: grafik interaktif */
const HUKUM=[
{n:"Boyle",tetap:"T dan n tetap",rumus:"P₁V₁ = P₂V₂",hub:"Volume diperbesar, tekanan turun (berbanding terbalik). Grafik P–V berupa hiperbola.",kond:"n = 1 mol, T = 300 K",x:"V",ux:"L",y:"P",uy:"atm",lo:1,hi:10,st:.5,v:5,ym:24.6,fn:x=>24.6/x,tt:(x,y)=>`P × V = ${f(x*y)} atm·L (tetap)`},
{n:"Charles",tetap:"P dan n tetap",rumus:"V₁/T₁ = V₂/T₂",hub:"Suhu naik, volume ikut naik (sebanding). Garis lurus yang menuju V = 0 pada T = 0 K.",kond:"n = 1 mol, P = 1 atm",x:"T",ux:"K",y:"V",uy:"L",lo:100,hi:600,st:10,v:300,ym:49.2,fn:x=>.082*x,tt:(x,y)=>`V / T = ${f(y/x)} L/K (tetap)`},
{n:"Gay-Lussac",tetap:"V dan n tetap",rumus:"P₁/T₁ = P₂/T₂",hub:"Suhu naik, tekanan ikut naik (sebanding). Grafik P–T berupa garis lurus.",kond:"n = 1 mol, V = 5 L",x:"T",ux:"K",y:"P",uy:"atm",lo:100,hi:600,st:10,v:300,ym:9.84,fn:x=>.0164*x,tt:(x,y)=>`P / T = ${f(y/x)} atm/K (tetap)`},
{n:"Avogadro",tetap:"P dan T tetap",rumus:"V₁/n₁ = V₂/n₂",hub:"Jumlah mol bertambah, volume ikut bertambah (sebanding).",kond:"P = 1 atm, T = 300 K (1 mol = 24,6 L; pada STP 22,4 L)",x:"n",ux:"mol",y:"V",uy:"L",lo:.2,hi:2,st:.1,v:1,ym:49.2,fn:x=>24.6*x,tt:(x,y)=>`V / n = ${f(y/x)} L/mol (tetap)`}];
let hk=0;
function hukumGambar(){
 const H=HUKUM[hk],x=+$("#hx").value,y=H.fn(x),X=v=>40+v/H.hi*240,Y=p=>170-p/H.ym*150;
 const d=Array.from({length:61},(_,i)=>{const v=H.n==="Boyle"?1+i*9/60:i*H.hi/60;return (i?"L":"M")+X(v).toFixed(1)+" "+Y(H.fn(v)).toFixed(1)}).join("");
 $("#gsvg").innerHTML=`<svg class="gf" viewBox="0 0 300 200" role="img" aria-label="Grafik ${H.y} terhadap ${H.x} untuk hukum ${H.n}"><path d="M40 170H290M40 170V15" stroke="var(--fg)" fill="none"/><path d="${d}" stroke="var(--accent)" stroke-width="2.5" fill="none"/><circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="var(--mark)" stroke="var(--fg)"/><text x="165" y="196" text-anchor="middle" font-size="11" fill="var(--fg)">${H.x} (${H.ux})</text><text x="12" y="95" font-size="11" fill="var(--fg)" transform="rotate(-90 12 95)" text-anchor="middle">${H.y} (${H.uy})</text><text x="280" y="184" font-size="10" fill="var(--mute)" text-anchor="middle">${H.hi}</text><text x="36" y="24" font-size="10" fill="var(--mute)" text-anchor="end">${f(H.ym)}</text></svg>`;
 $("#hx").setAttribute("aria-valuetext",f(x)+" "+H.ux);
 $("#hb").textContent=`${H.x} = ${f(x)} ${H.ux}  →  ${H.y} = ${f(y)} ${H.uy}`;
 $("#ht").textContent=H.tt(x,y);
}
function hukumPilih(i){hk=i;const H=HUKUM[i];
 $$("#hukumBtn button").forEach((b,k)=>b.setAttribute("aria-pressed",k===i));
 $("#hukumInfo").innerHTML=`<h3>Hukum ${H.n}</h3><p class="cfg" style="font-size:1.2rem">${H.rumus}</p><p>${H.tetap}. ${H.hub}</p><p class="mute">Kondisi grafik: ${H.kond}</p>`;
 $("#hukumGraf").innerHTML=`<div id="gsvg"></div><div class="sl"><label for="hx">${H.x}</label><input id="hx" type="range" min="${H.lo}" max="${H.hi}" step="${H.st}" value="${H.v}"><b id="hb" style="min-width:12em"></b></div><p class="cfg" id="ht" aria-live="polite"></p>`;
 $("#hx").oninput=hukumGambar;hukumGambar();
}
$("#hukumBtn").innerHTML=HUKUM.map((H,i)=>`<button>${H.n}</button>`).join("");
$$("#hukumBtn button").forEach((b,i)=>b.onclick=()=>hukumPilih(i));hukumPilih(0);

/* gambar tabung berpiston */
const diam=matchMedia("(prefers-reduced-motion:reduce)").matches;
const NS="http://www.w3.org/2000/svg",wadah=[];
function tabung(el,label){
 $(el).innerHTML=`<svg class="tabung" viewBox="0 0 160 220" role="img" aria-label="${label}"><rect class="isi" x="20" width="120" fill="var(--soft)"/><g class="titik"></g><rect class="piston" x="18" width="124" height="12" rx="3" fill="var(--accent)"/><rect class="pegang" x="60" width="40" height="10" rx="3" fill="var(--fg)"/><path d="M18 10V208Q18 214 24 214H136Q142 214 142 208V10" fill="none" stroke="var(--fg)" stroke-width="3"/></svg>`;
 const w={g:$(el+" .titik"),isi:$(el+" .isi"),piston:$(el+" .piston"),pegang:$(el+" .pegang"),atas:110,laju:1,p:[]};
 wadah.push(w);return w;
}
/* tinggi: 0..1, banyak: jumlah partikel, suhu: kelvin */
function atur(w,tinggi,banyak,suhu){
 w.atas=212-(28+160*Math.min(1,Math.max(0,tinggi)));w.laju=1.1*Math.sqrt(suhu/300);
 w.piston.setAttribute("y",w.atas-12);w.pegang.setAttribute("y",w.atas-22);
 w.isi.setAttribute("y",w.atas);w.isi.setAttribute("height",212-w.atas);
 while(w.p.length<banyak){const c=document.createElementNS(NS,"circle");c.setAttribute("r",4);c.setAttribute("fill","var(--accent)");w.g.append(c);
  w.p.push({c,x:25+Math.random()*110,y:w.atas+5+Math.random()*(207-w.atas),a:Math.random()*6.283})}
 while(w.p.length>banyak)w.p.pop().c.remove();
 gerak(w,0);
}
function gerak(w,k){
 for(const q of w.p){
  q.x+=Math.cos(q.a)*w.laju*k;q.y+=Math.sin(q.a)*w.laju*k;
  if(q.x<25||q.x>135){q.a=Math.PI-q.a;q.x=Math.min(135,Math.max(25,q.x))}
  if(q.y<w.atas+5||q.y>207){q.a=-q.a;q.y=Math.min(207,Math.max(w.atas+5,q.y))}
  q.c.setAttribute("cx",q.x);q.c.setAttribute("cy",q.y);
 }
}
function langkah(){if(!$("#simulasi").hidden)wadah.forEach(w=>gerak(w,1));requestAnimationFrame(langkah)}

/* gas gabungan */
const K1={P:1,V:12,T:300};
const w1=tabung("#w1","Wadah gas keadaan 1"),w2=tabung("#w2","Wadah gas keadaan 2");
atur(w1,K1.V/48,10,K1.T);
function gabungan(){
 const P=+$("#gP").value,T=+$("#gT").value,V=K1.P*K1.V*T/(K1.T*P);
 $("#vgP").textContent=f(P)+" atm";$("#vgT").textContent=T+" K";
 atur(w2,V/48,10,T);
 $("#ket2").innerHTML=`P₂ = ${f(P)} atm<br>V₂ = ${f(V)} L<br>T₂ = ${T} K`;
 $("#hitGab").innerHTML=`(1 × 12) / 300 = (${f(P)} × V₂) / ${T}<br><b>V₂ = ${f(V)} L</b>`;
 const suhu=T>K1.T?"Gas dipanaskan, partikel bergerak lebih cepat.":T<K1.T?"Gas didinginkan, partikel bergerak lebih lambat.":"Suhu tetap.";
 const vol=Math.abs(V-K1.V)<.05?"Volume tetap 12 L.":`Volume ${V>K1.V?"membesar":"mengecil"} dari 12 L menjadi ${f(V)} L.`;
 $("#amatiGab").innerHTML=`<b>Hasil pengamatan:</b> ${suhu} ${vol}`;
}
$("#gP").oninput=$("#gT").oninput=gabungan;gabungan();

/* gas ideal */
const BESAR={P:{u:"atm",lo:1,hi:5,st:.1},V:{u:"L",lo:5,hi:60,st:.1},n:{u:"mol",lo:.5,hi:3,st:.1},T:{u:"K",lo:200,hi:600,st:10}};
const G={P:1,V:24.6,n:1,T:300};let cari="V",sebelum=null;
const w3=tabung("#w3","Wadah gas ideal");
$("#ideal").innerHTML=Object.entries(BESAR).map(([k,b])=>`<div class="sl"><label><input type="radio" name="cari" value="${k}"${k===cari?" checked":""}>${k}</label><input id="s${k}" type="range" min="${b.lo}" max="${b.hi}" step="${b.st}" value="${G[k]}" aria-label="${k} (${b.u})"><b id="v${k}" style="min-width:6.5em"></b></div>`).join("");
function ideal(){
 const{P,V,n,T}=G;
 if(cari==="P")G.P=n*R*T/V;if(cari==="V")G.V=n*R*T/P;if(cari==="n")G.n=P*V/(R*T);if(cari==="T")G.T=P*V/(n*R);
 for(const k in BESAR){const s=$("#s"+k);s.disabled=k===cari;s.value=G[k];$("#v"+k).textContent=f(G[k])+" "+BESAR[k].u}
 const r={P:`P = nRT / V = (${f(G.n)} × 0,082 × ${f(G.T)}) / ${f(G.V)}`,V:`V = nRT / P = (${f(G.n)} × 0,082 × ${f(G.T)}) / ${f(G.P)}`,n:`n = PV / RT = (${f(G.P)} × ${f(G.V)}) / (0,082 × ${f(G.T)})`,T:`T = PV / nR = (${f(G.P)} × ${f(G.V)}) / (${f(G.n)} × 0,082)`}[cari];
 $("#hitIdeal").innerHTML=`${r}<br><b>${cari} = ${f(G[cari])} ${BESAR[cari].u}</b>`;
 atur(w3,Math.sqrt(G.V/150),Math.min(100,Math.round(G.n*12)),G.T);
}
function amati(k){
 const lama=sebelum;sebelum={...G};if(!lama)return;
 const ubah=x=>f(lama[x])===f(G[x])?"":`${x} ${G[x]>lama[x]?"naik":"turun"} dari ${f(lama[x])} menjadi ${f(G[x])} ${BESAR[x].u}`;
 $("#amati").innerHTML=`<b>Hasil pengamatan:</b> ${[ubah(k),ubah(cari)].filter(Boolean).join(", sehingga ")}.`;
}
for(const k in BESAR)$("#s"+k).oninput=e=>{sebelum={...G};G[k]=+e.target.value;ideal();amati(k)};
$$("#ideal input[type=radio]").forEach(r=>r.onchange=()=>{
 cari=r.value;
 /* besaran lain disesuaikan ke langkah penggeser */
 for(const k in BESAR)if(k!==cari){const b=BESAR[k];G[k]=+Math.min(b.hi,Math.max(b.lo,Math.round(G[k]/b.st)*b.st)).toFixed(2)}
 ideal();
});
ideal();if(!diam)requestAnimationFrame(langkah);

/* contoh soal: [jenis, soal, diketahui, ditanya, rumus, langkah, jawaban] */
const SOAL=[
["Konversi satuan","Gas bertekanan 2 atm menempati volume 500 mL pada suhu 27 °C. Nyatakan ketiganya dalam Pa, m³, dan K.","P = 2 atm; V = 500 mL; t = 27 °C","P (Pa), V (m³), T (K)","1 atm = 101.325 Pa; 1 L = 10⁻³ m³; T = t + 273",["P = 2 × 101.325 = 202.650 Pa.","V = 500 mL = 0,5 L = 0,5 × 10⁻³ = 5 × 10⁻⁴ m³.","T = 27 + 273 = 300 K."],"P = 202.650 Pa; V = 5 × 10⁻⁴ m³; T = 300 K."],
["Hukum Boyle","Gas 6 L bertekanan 1 atm ditekan pada suhu tetap hingga volumenya 2 L. Berapa tekanan akhirnya?","V₁ = 6 L; P₁ = 1 atm; V₂ = 2 L; T tetap","P₂","P₁V₁ = P₂V₂",["1 × 6 = P₂ × 2.","P₂ = 6 / 2 = 3."],"P₂ = 3 atm."],
["Hukum Boyle","Pompa sepeda berisi udara 600 mL pada 1 atm. Udara dimampatkan pada suhu tetap sampai tekanannya 3 atm. Berapa volumenya sekarang?","V₁ = 600 mL; P₁ = 1 atm; P₂ = 3 atm","V₂","P₁V₁ = P₂V₂",["1 × 600 = 3 × V₂.","V₂ = 600 / 3 = 200."],"V₂ = 200 mL."],
["Hukum Charles","Balon berisi 3 L udara pada 27 °C dan tekanan tetap. Balon dipanaskan sampai 87 °C. Berapa volume akhirnya?","V₁ = 3 L; T₁ = 27 + 273 = 300 K; T₂ = 87 + 273 = 360 K; P tetap","V₂","V₁/T₁ = V₂/T₂",["3 / 300 = V₂ / 360.","V₂ = 3 × 360 / 300 = 3,6."],"V₂ = 3,6 L."],
["Hukum Charles","Gas 10 L pada 127 °C didinginkan menjadi 27 °C pada tekanan tetap. Berapa volume akhirnya?","V₁ = 10 L; T₁ = 400 K; T₂ = 300 K; P tetap","V₂","V₁/T₁ = V₂/T₂",["10 / 400 = V₂ / 300.","V₂ = 10 × 300 / 400 = 7,5."],"V₂ = 7,5 L."],
["Hukum Gay-Lussac","Tabung tertutup berisi gas 2 atm pada 27 °C. Berapa tekanannya setelah dipanaskan sampai 177 °C?","P₁ = 2 atm; T₁ = 300 K; T₂ = 177 + 273 = 450 K; V tetap","P₂","P₁/T₁ = P₂/T₂",["2 / 300 = P₂ / 450.","P₂ = 2 × 450 / 300 = 3."],"P₂ = 3 atm."],
["Hukum gas gabungan","Gas 4 L pada 1 atm dan 27 °C diubah keadaannya menjadi 2 atm dan 127 °C. Berapa volume akhirnya?","V₁ = 4 L; P₁ = 1 atm; T₁ = 300 K; P₂ = 2 atm; T₂ = 400 K","V₂","P₁V₁/T₁ = P₂V₂/T₂",["(1 × 4) / 300 = (2 × V₂) / 400.","V₂ = (4 × 400) / (300 × 2) = 1600 / 600 = 2,67."],"V₂ ≈ 2,67 L."],
["Persamaan gas ideal","Berapa tekanan 0,5 mol gas ideal dalam wadah 4 L pada 27 °C?","n = 0,5 mol; V = 4 L; T = 300 K; R = 0,082","P","PV = nRT",["P = nRT / V = (0,5 × 0,082 × 300) / 4.","P = 12,3 / 4 = 3,075."],"P ≈ 3,08 atm."],
["Persamaan gas ideal","Berapa mol gas dalam wadah 12,3 L pada tekanan 2 atm dan suhu 27 °C?","V = 12,3 L; P = 2 atm; T = 300 K; R = 0,082","n","PV = nRT",["n = PV / RT = (2 × 12,3) / (0,082 × 300).","n = 24,6 / 24,6 = 1."],"n = 1 mol."],
["Soal penerapan (ban mobil)","Pagi hari tekanan udara dalam ban mobil 2,0 atm pada 27 °C. Setelah perjalanan jauh suhu udara dalam ban menjadi 57 °C. Anggap volume ban tetap. Berapa tekanan ban sekarang?","P₁ = 2,0 atm; T₁ = 300 K; T₂ = 57 + 273 = 330 K; V tetap","P₂","P₁/T₁ = P₂/T₂ (Gay-Lussac)",["2,0 / 300 = P₂ / 330.","P₂ = 2,0 × 330 / 300 = 2,2."],"P₂ = 2,2 atm. Tekanan ban naik karena udara memanas, jadi cek tekanan ban saat dingin."]];
SOAL.forEach(([jenis,q,dik,dit,rum,l,jw],i)=>{const d=document.createElement("details");d.className="box";
 d.innerHTML=`<summary>Soal ${i+1} (${jenis}). ${q}</summary><button style="margin:10px 0">Lihat Pembahasan</button><div hidden><p><b>Diketahui:</b> ${dik}<br><b>Ditanya:</b> ${dit}<br><b>Rumus:</b> <span class="cfg">${rum}</span></p><b>Penyelesaian:</b><ol>${l.map(x=>`<li>${x}</li>`).join("")}</ol><p><b>Jawaban: ${jw}</b></p></div>`;
 const b=d.querySelector("button"),p=d.querySelector("div");b.onclick=()=>{p.hidden=!p.hidden;b.textContent=p.hidden?"Lihat Pembahasan":"Sembunyikan Pembahasan"};
 $("#daftarSoal").append(d)});

/* kuis: opsi pertama = benar, lalu diacak */
const KUIS=[
["(Konversi satuan) Gas bertekanan 3 atm menempati 250 mL pada 47 °C. Nilainya dalam Pa, m³, dan K adalah …",["303.975 Pa; 2,5 × 10⁻⁴ m³; 320 K","303.975 Pa; 2,5 × 10⁻¹ m³; 320 K","30.397,5 Pa; 2,5 × 10⁻⁴ m³; 320 K","303.975 Pa; 2,5 × 10⁻⁴ m³; 47 K"],"P = 3 × 101.325 Pa; V = 0,25 L = 2,5 × 10⁻⁴ m³; T = 47 + 273 = 320 K."],
["(Hukum Boyle) Gas 8 L bertekanan 1,5 atm ditekan pada suhu tetap hingga volumenya 3 L. Tekanan akhirnya …",["4 atm","0,56 atm","2 atm","12 atm"],"P₁V₁ = P₂V₂ → 1,5 × 8 = P₂ × 3, jadi P₂ = 4 atm."],
["(Hukum Boyle) Udara 900 mL pada 1 atm dimampatkan pada suhu tetap sampai 2,5 atm. Volumenya menjadi …",["360 mL","2.250 mL","450 mL","300 mL"],"P₁V₁ = P₂V₂ → 1 × 900 = 2,5 × V₂, jadi V₂ = 360 mL."],
["(Hukum Charles) Balon berisi 4 L udara pada 27 °C dipanaskan sampai 127 °C pada tekanan tetap. Volume akhirnya …",["5,33 L","18,8 L","3 L","6 L"],"V₁/T₁ = V₂/T₂ → 4/300 = V₂/400, jadi V₂ ≈ 5,33 L."],
["(Hukum Charles) Gas 12 L pada 177 °C didinginkan menjadi 27 °C pada tekanan tetap. Volume akhirnya …",["8 L","1,83 L","18 L","6 L"],"V₁/T₁ = V₂/T₂ → 12/450 = V₂/300, jadi V₂ = 8 L."],
["(Hukum Gay-Lussac) Tabung tertutup berisi gas 3 atm pada 27 °C dipanaskan sampai 127 °C. Tekanannya menjadi …",["4 atm","14,1 atm","2,25 atm","3 atm"],"P₁/T₁ = P₂/T₂ → 3/300 = P₂/400, jadi P₂ = 4 atm."],
["(Hukum gas gabungan) Gas 6 L pada 2 atm dan 27 °C diubah menjadi 1 atm dan 77 °C. Volume akhirnya …",["14 L","34,2 L","3,5 L","10,3 L"],"P₁V₁/T₁ = P₂V₂/T₂ → (2 × 6)/300 = (1 × V₂)/350, jadi V₂ = 14 L."],
["(Persamaan gas ideal) Tekanan 2 mol gas ideal dalam wadah 10 L pada 27 °C adalah … (R = 0,082)",["4,92 atm","0,44 atm","2,46 atm","49,2 atm"],"P = nRT/V = (2 × 0,082 × 300)/10 = 4,92 atm."],
["(Persamaan gas ideal) Jumlah mol gas dalam wadah 16,4 L pada 3 atm dan 27 °C adalah … (R = 0,082)",["2 mol","22,2 mol","0,5 mol","3 mol"],"n = PV/RT = (3 × 16,4)/(0,082 × 300) = 2 mol."],
["(Penerapan) Kaleng semprot bertekanan 3 atm pada 27 °C tertinggal di mobil panas sampai 87 °C. Volume kaleng tetap. Tekanannya menjadi …",["3,6 atm","9,67 atm","2,5 atm","3 atm"],"P₁/T₁ = P₂/T₂ → 3/300 = P₂/360, jadi P₂ = 3,6 atm. Karena itu kaleng semprot tidak boleh kena panas."]];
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
 $("#quiz").innerHTML=`<h2><span>Skor: ${Math.round(skor/qs.length*100)} / 100</span></h2><div class="row"><button class="main" id="ulang">Ulangi kuis</button><button id="bahas" aria-expanded="false">Lihat Pembahasan</button></div><div id="pembahasan" hidden>${daftar}</div>`;
 $("#ulang").onclick=mulai;
 $("#bahas").onclick=e=>{const p=$("#pembahasan");p.hidden=!p.hidden;e.target.setAttribute("aria-expanded",!p.hidden);e.target.textContent=p.hidden?"Lihat Pembahasan":"Sembunyikan Pembahasan"};
}
mulai();

/* navigasi */
const BAGIAN=[["pendahuluan","Pendahuluan"],["teori","Teori"],["simulasi","Simulasi"],["soal","Contoh Soal"],["kuis","Kuis"],["kesimpulan","Kesimpulan"]];
$("#nav").innerHTML=BAGIAN.map(([id,n],i)=>`<a href="#${id}">${i+1}. ${n}</a>`).join("");
let cur=0;
function route(){
 const h=location.hash.slice(1);cur=Math.max(0,BAGIAN.findIndex(b=>b[0]===h));
 $$(".page").forEach(p=>p.hidden=p.id!==BAGIAN[cur][0]);
 $$("#nav a").forEach((a,i)=>i===cur?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 $("#prog").style.width=(cur+1)/6*100+"%";
 $("#prev").textContent=cur?"← Sebelumnya":"← Beranda";$("#next").textContent=cur<5?"Berikutnya →":"Selesai ✓";
 scrollTo(0,0);
}
const geser=d=>{const t=cur+d;if(t<0||t>5)location.href="index.html";else location.hash=BAGIAN[t][0]};
$("#prev").onclick=()=>geser(-1);$("#next").onclick=()=>geser(1);
addEventListener("keydown",e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||e.target.closest(".scroll,nav,pre"))return;if(e.key==="ArrowRight")geser(1);if(e.key==="ArrowLeft")geser(-1)});
addEventListener("hashchange",route);route();
