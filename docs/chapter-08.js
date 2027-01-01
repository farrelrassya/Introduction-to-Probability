'use strict'
// Chapter 8. Transformations, convolutions, Beta, Gamma and order statistics. Everything stays inside this block.
{
const BIRU='#35708c',JINGGA='#e9955f',HIJAU='#48aa90',MUDA='#dcefe7',ABU='#d9e0dd'
const W=316

// Numbers. Minus signs use the proper character and never print -0.
const num=(x,d=2)=>number(+x.toFixed(d)||0,d).replace('-','−')
const P=x=>+x.toFixed(2)
const batas=(x,a,b)=>Math.min(b,Math.max(a,x))
const dekat=(a,b)=>Math.abs(a-b)<1e-9
const acakU=()=>{let u=0;while(!u)u=Math.random();return u}
const acakZ=()=>Math.sqrt(-2*Math.log(acakU()))*Math.cos(2*Math.PI*Math.random())
const rerata=a=>sum(a)/a.length
const naik=n=>[...String(n)].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('')
// "= 0,8" for an exact value and "≈ 0,71" for a rounded one.
const kira=(x,d=2)=>(Math.abs(x-+x.toFixed(d))<1e-9?'= ':'≈ ')+num(x,d)
const faktorial=n=>{let r=1;for(let i=2;i<=n;i++)r*=i;return r}
const acakE=rata=>-rata*Math.log(acakU())
// Correlation of two equally long lists.
const korel=(a,b)=>{
  const p=rerata(a),q=rerata(b)
  let s=0,t=0,u=0
  a.forEach((x,i)=>{s+=(x-p)*(b[i]-q);t+=(x-p)**2;u+=(b[i]-q)**2})
  return s/Math.sqrt(t*u)
}
// Times between 12.00 and 13.00.
const jam=m=>`${12+Math.floor(m/60)}.${String(m%60).padStart(2,'0')}`
// Standard Normal. The tail is computed directly so small areas stay accurate.
const phi=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI)
const ekorSeri=z=>{
  let s=z,t=z
  for(let k=3;t>1e-17*s;k+=2){t*=z*z/k;s+=t}
  return .5-phi(z)*s
}
const ekor=z=>z<0?1-ekor(-z):z===0?.5:z<5?ekorSeri(z):phi(z)/z*(1-1/z**2+3/z**4-15/z**6)
const Phi=z=>ekor(-z)
// Percentages for places where "<" would be read aloud or misread.
const tulisP=p=>pct(p).replace('&lt;','kurang dari ').replace('&gt;','lebih dari ')

// Drawing helpers. X and Y map data to pixels.
const skalaX=(lo,hi,l=16,r=16)=>x=>l+(x-lo)/(hi-lo)*(W-l-r)
const skalaY=(top,dasar,puncak)=>y=>dasar-y/top*(dasar-puncak)
const garis=(f,a,b,X,Y,n=110)=>'M'+seq(n+1,i=>{const x=a+(b-a)*i/n;return P(X(x))+' '+P(Y(f(x)))}).join('L')
const daerah=(f,a,b,X,Y,n=110)=>b>a?garis(f,a,b,X,Y,n)+`L${P(X(b))} ${P(Y(0))}L${P(X(a))} ${P(Y(0))}Z`:''
const jalur=(d,o='')=>d?`<path d="${d}" ${o}/>`:''
const isi=(d,warna,o='')=>jalur(d,`fill="${warna}" ${o}`)
const lekuk=(d,warna='var(--green)',o='')=>jalur(d,`fill="none" stroke="${warna}" stroke-width="2.4" stroke-linejoin="round" ${o}`)
const kotak=(x,y,w,h,warna,o='')=>`<rect x="${P(x)}" y="${P(y)}" width="${P(Math.max(0,w))}" height="${P(Math.max(0,h))}" fill="${warna}" ${o}/>`
const titik=(x,y,r,warna,o='')=>`<circle cx="${P(x)}" cy="${P(y)}" r="${r}" fill="${warna}" ${o}/>`
const ruas=(x1,y1,x2,y2,warna='var(--rust)',o='')=>`<path d="M${P(x1)} ${P(y1)}L${P(x2)} ${P(y2)}" fill="none" stroke="${warna}" stroke-width="1.8" ${o}/>`
const PUTUS='stroke-dasharray="4 4"'
// A thin white outline keeps text readable when a line passes behind it.
const teks=(x,y,s,warna='var(--quiet)',jangkar='middle',o='')=>`<text x="${P(x)}" y="${P(y)}" font-size="13" text-anchor="${jangkar}" fill="${warna}" ${warna==='#fff'?'':'paint-order="stroke" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"'} ${o}>${esc(s)}</text>`
const TEBAL='font-weight="650"'
// Keep a label inside the picture when its line is close to an edge.
const label=(x,y,s,warna='var(--rust)')=>{
  const w=String(s).length*3.7+4
  return teks(batas(x,w,W-w),y,s,warna,'middle',TEBAL)
}
const sumbu=(X,y,ticks,tulis=v=>num(v))=>ruas(X(ticks[0]),y,X(ticks[ticks.length-1]),y,'#879b98')+ticks.map(v=>ruas(X(v),y,X(v),y+4,'#879b98')+teks(X(v),y+19,tulis(v))).join('')
const segitiga=(x,y,warna='var(--deep)')=>isi(`M${P(x)} ${P(y-.5)}l-5 7h10z`,warna)
const batang=(x,y0,y,lebar,warna,o='')=>kotak(x-lebar/2,Math.min(y,y0),lebar,Math.abs(y0-y),warna,o)

const segitigaKanan=(x,y,warna='var(--quiet)')=>isi(`M${P(x+2)} ${P(y)}l-7 -5v10z`,warna)
// A small seeded generator. Every first sample is the same for all readers, and the buttons draw new ones.
const acakan=benih=>()=>{
  benih=benih+0x6D2B79F5|0
  let t=Math.imul(benih^benih>>>15,1|benih)
  t=t+Math.imul(t^t>>>7,61|t)^t
  return ((t^t>>>14)>>>0)/4294967296||1e-9
}
const sembarang=()=>acakan(randomInt(2**31))
// Logarithm of the Gamma function.
const LANCZOS=[676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7]
const logGamma=a=>{
  if(a<.5)return Math.log(Math.PI/Math.sin(Math.PI*a))-logGamma(1-a)
  let s=.99999999999980993;const x=a-1
  LANCZOS.forEach((c,i)=>s+=c/(x+i+1))
  const t=x+7.5
  return .5*Math.log(2*Math.PI)+(x+.5)*Math.log(t)-t+Math.log(s)
}
const fGamma=a=>Math.exp(logGamma(a))
const logBeta=(a,b)=>logGamma(a)+logGamma(b)-logGamma(a+b)
const TEPI=1e-9
const pdfBeta=(a,b)=>{const k=logBeta(a,b);return x=>{const u=batas(x,TEPI,1-TEPI);return Math.exp((a-1)*Math.log(u)+(b-1)*Math.log1p(-u)-k)}}
const pdfGamma=(a,l)=>{const k=a*Math.log(l)-logGamma(a);return y=>{const u=Math.max(y,TEPI);return Math.exp(k+(a-1)*Math.log(u)-l*u)}}
// Whole-number parameters, so these use finite sums.
const cdfBeta=(a,b,x)=>sum(seq(b,i=>bin(a+b-1,x,a+i)))
const cdfGamma=(n,l,t)=>1-sum(seq(n,k=>pois(l*t,k)))
const integral=(f,a,b,n=400)=>{
  const h=(b-a)/n
  return sum(seq(n+1,i=>(i===0||i===n?1:i%2?4:2)*f(a+h*i)))*h/3
}

// ---------------------------------------------------------------- cover
const NILAI8=[(a,b)=>a+b,(a,b)=>Math.max(a,b)]
const cocok8=(m,t)=>sum(seq(36,i=>+(NILAI8[m](1+Math.floor(i/6),1+i%6)===t)))
const simpul8=t=>{
  const a=cocok8(0,t),b=cocok8(1,t)
  if(t===1)return 'Jumlahnya tidak mungkin 1, karena dua dadu paling sedikit berjumlah 2. Angka tertingginya 1 hanya kalau kedua dadu menunjukkan 1.'
  if(t>6)return `Angka tertingginya tidak mungkin ${t}, karena angka di satu dadu paling besar 6. Jumlahnya ${t} di ${a} dari 36 hasil.`
  return `Angka tertinggi ${t} lebih mungkin. Ada ${b} hasil yang cocok, sedangkan jumlah ${t} hanya punya ${a}.`
}
labs.dadu8=root=>{
  root.innerHTML=`<div class="kicker">Dua dadu seimbang, 36 hasil yang sama mungkin</div><div class="pilih8"><button type="button" data-m="0"><b></b><span></span><em></em></button><button type="button" data-m="1"><b></b><span></span><em></em></button></div><div class="dadu8" role="status" aria-atomic="true"></div>${range('t','Angka yang dicari',1,12,6)}`
  const geser=$('input',root),kartu=$$('.pilih8 button',root)
  let m=0
  function tampil(){
    const t=+geser.value,w=44,tg=23,x0=44,y0=40
    $('output',root).textContent=t
    kartu.forEach((k,i)=>{
      const n=cocok8(i,t)
      $('b',k).textContent=(i?'Angka tertingginya ':'Jumlahnya ')+t
      $('span',k).textContent=n+' dari 36'
      $('em',k).textContent=tulisP(n/36)
      k.setAttribute('aria-pressed',i===m)
    })
    let s=teks(W/2,13,m?'Isi kotak adalah angka tertinggi':'Isi kotak adalah jumlah kedua dadu','var(--deep)','middle',TEBAL)
    s+=seq(6,i=>teks(x0+w*(i+.5),33,i+1)+teks(24,y0+tg*i+16,i+1)).join('')
    s+=seq(36,i=>{
      const r=Math.floor(i/6),c=i%6,v=NILAI8[m](r+1,c+1),kena=v===t
      return kotak(x0+w*c+1,y0+tg*r+1,w-2,tg-2,kena?'var(--rust)':'#e6efea','rx="4"')+`<text x="${x0+w*(c+.5)}" y="${y0+tg*r+16}" font-size="13" text-anchor="middle" fill="${kena?'#fff':'var(--deep)'}" font-weight="${kena?700:500}">${v}</text>`
    }).join('')
    $('.dadu8',root).innerHTML=svg(W,180,s,`Tabel 36 hasil dua dadu. ${m?'Angka tertingginya':'Jumlahnya'} ${t} di ${cocok8(m,t)} hasil`)+hint('Baris untuk dadu pertama, kolom untuk dadu kedua. Kotak jingga berisi angka yang dicari.')+`<p class="rinci8"><span>${simpul8(t)}</span>${seq(12,i=>`<i data-t="${simpul8(i+1)}" aria-hidden="true"></i>`).join('')}</p>`
  }
  geser.oninput=tampil
  kartu.forEach((k,i)=>k.onclick=()=>{m=i;tampil()})
  tampil()
}

// ---------------------------------------------------------------- 8.1
define('sisi','8.1',0,'Sisi dan luas','Sisinya harus di bawah berapa cm?','Atur batas luasnya. Persegi hijau menunjukkan batas itu, dan persegi yang lebih kecil memenuhi syarat. Batang atas menunjukkan sisi yang memenuhi syarat, dan batang bawah luasnya. Peluang dibaca dari batang sisi, karena sisinya yang tersebar merata.',[
  [{c:25},'Luas di bawah 25 cm²','Sisinya harus di bawah 5 cm. Itu separuh dari rentang 0 sampai 10 cm, jadi peluangnya 50%. Di batang luas, 25 hanya seperempat dari 100.','Naikkan batasnya ke 50 cm²'],
  [{c:50},'Luas di bawah 50 cm²','Batas luasnya dua kali lipat, tapi batas sisinya hanya naik dari 5 ke sekitar 7,07 cm. Peluangnya sekitar 70,7%.','Turunkan batasnya ke 1 cm²'],
  [{c:1},'Luas di bawah 1 cm²','Sisinya di bawah 1 cm, yaitu 10% dari semua pilihan. Jadi peluang 10% terkumpul di luas 0 sampai 1 cm².']
],()=>[range('c','Batas luas',1,100,25,' cm²'),({c})=>{
  const r=Math.sqrt(c),u=10.4,X=v=>142+v*16
  let s=kotak(10,14,10*u,10*u,'#edf2f0','stroke="#9fb5ad"')+kotak(10,14+(10-r)*u,r*u,r*u,HIJAU)+teks(10+5*u,14+10*u+18,'Sisi 10 cm')
  const baris=(y,nama,p,ujung)=>teks(142,y-7,nama,'var(--deep)','start',TEBAL)+kotak(142,y,160,16,'#edf2f0','rx="3"')+kotak(142,y,160*p,16,HIJAU,'rx="3"')+teks(142,y+32,0,'var(--quiet)','start')+teks(302,y+32,ujung,'var(--quiet)','end')
  s+=baris(28,'Sisi (cm)',r/10,10)+baris(94,'Luas (cm²)',c/100,100)
  return [svg(W,142,s,`Luas di bawah ${c} sentimeter persegi kalau sisinya di bawah ${num(r)} sentimeter`)+metrics(['Sisi di bawah',num(r)+' cm'],['Peluang',pct(r/10)]),c===100?'Hanya sisi yang tepat 10 cm yang memberi luas tepat 100 cm², jadi tidak memenuhi syarat. Peluang sisinya tepat 10 cm adalah nol, jadi peluangnya tetap 100%.':`Sisinya harus di bawah √${c} ${kira(r)} cm. Dibagi panjang rentang 10 cm, peluangnya ${dekat(r*1000,Math.round(r*1000))?'':'sekitar '}${pct(r/10)}. Padahal ${c} cm² hanya ${c}% dari luas terbesar.`]
}])

define('potongan','8.1',2,'Sepuluh potongan','Di mana peluang 10% paling rapat?','Sisi 0 sampai 10 cm dibagi menjadi sepuluh potongan 1 cm. Setiap potongan punya peluang 10%. Pilih satu potongan untuk melihat rentang luas perseginya. Di grafik bawah, setiap kotak mewakili peluang 10%, jadi kotak yang lebih lebar harus lebih pendek.',[
  [{k:1},'Potongan pertama','Sisi 0 sampai 1 cm memberi luas 0 sampai 1 cm². Peluang 10% ada di rentang selebar 1 cm², jadi kotaknya paling tinggi.','Lihat potongan kedua'],
  [{k:2},'Potongan kedua','Sisi 1 sampai 2 cm memberi luas 1 sampai 4 cm². Peluangnya tetap 10%, tapi rentangnya sekarang 3 cm².','Lihat potongan terakhir'],
  [{k:10},'Potongan terakhir','Sisi 9 sampai 10 cm memberi luas 81 sampai 100 cm². Peluang 10% tersebar di rentang selebar 19 cm². Kotaknya paling pendek.']
],()=>[range('k','Potongan sisi ke-',1,10,1),({k})=>{
  const X=v=>14+v*2.88,Y=skalaY(10.4,118,26),l=2*k-1,f=y=>Math.min(10.4,50/Math.sqrt(Math.max(y,.01))/10)
  let s=teks(14,13,'Kerapatan (% per cm²)','var(--quiet)','start')+seq(10,i=>kotak(X(i*i),Y(10/(2*i+1)),X((i+1)**2)-X(i*i),118-Y(10/(2*i+1)),i===k-1?'var(--rust)':HIJAU,'stroke="#fff" stroke-width=".6"')).join('')
  s+=lekuk(garis(f,.2315,100,X,Y,220),'var(--deep)')+sumbu(X,118,[0,20,40,60,80,100])
  s+=teks(14,162,'Sisi (cm)','var(--deep)','start',TEBAL)+seq(10,i=>kotak(14+28.8*i,169,28.8,15,i===k-1?'var(--rust)':HIJAU,'stroke="#fff"')).join('')+[0,5,10].map(v=>teks(14+28.8*v,200,v,'var(--quiet)',v?v===10?'end':'middle':'start')).join('')
  return [svg(W,204,s,`Sisi ${k-1} sampai ${k} sentimeter memberi luas ${(k-1)**2} sampai ${k*k} sentimeter persegi`)+hint('Grafik pertama untuk luas (cm²). Di dekat 0 kurvanya naik tanpa batas, jadi puncaknya dipotong.')+metrics(['Rentang luas',`${(k-1)**2} sampai ${k*k} cm²`],['Lebar rentang',l+' cm²'],['Kerapatan rata-rata',num(10/l)+'%','per cm²']),`Peluang potongan ini 10%. Dibagi lebar rentangnya, 10% ÷ ${l} ${kira(10/l)}% per cm². Itu tinggi kotaknya, yaitu kerapatan rata-rata di seluruh rentang. Garis gelap adalah PDF. Tingginya berubah dari titik ke titik di dalam rentang yang sama.`]
}])

define('satuan','8.1',4,'Ganti satuan','Kenapa kurvanya lebih rendah dalam Fahrenheit?','Suhu pagi mengikuti N(25, 2²) dalam °C. Kedua grafik memakai lebar yang sama untuk satu derajat. Atur jarak dari suhu tengah untuk membandingkan peluang yang sama dalam dua satuan.',[
  [{h:2},'Dua derajat dari tengah','Suhu 23 sampai 27 °C sama dengan 73,4 sampai 80,6 °F. Peluangnya sama, sekitar 68,3%. Rentang 1 °C sama dengan 1,8 °F, jadi kurva Fahrenheit lebih lebar dan lebih rendah.','Perlebar jaraknya jadi 4 °C'],
  [{h:4},'Empat derajat dari tengah','Peluangnya naik menjadi sekitar 95,4% di kedua grafik. Tinggi kurvanya tidak berubah, karena yang berubah hanya rentang yang dihitung.','Persempit jaraknya jadi 1 °C'],
  [{h:1},'Satu derajat dari tengah','Rentang 2 °C sama dengan 3,6 °F. Tinggi kurva kedua dibagi 1,8 dan lebar rentangnya dikali 1,8. Hasil kalinya tetap.']
],()=>[range('h','Jarak dari 25 °C',.5,6,2,' °C',.5),({h})=>{
  const X1=skalaX(7,43,12,12),X2=skalaX(59,95,12,12),f1=x=>phi((x-25)/2)/2,f2=x=>phi((x-77)/3.6)/3.6,Y1=skalaY(.21,88,22),Y2=skalaY(.21,186,120)
  let s=isi(daerah(f1,25-h,25+h,X1,Y1),'#9fd0c0')+lekuk(garis(f1,7,43,X1,Y1,150))+sumbu(X1,88,[10,20,30,40])+ruas(12,88,W-12,88,'#879b98')+teks(12,16,'Dalam °C','var(--deep)','start',TEBAL)
  s+=isi(daerah(f2,77-1.8*h,77+1.8*h,X2,Y2),'#f3c9a8')+lekuk(garis(f2,59,95,X2,Y2,150),'var(--rust)')+sumbu(X2,186,[60,70,80,90])+ruas(12,186,W-12,186,'#879b98')+teks(12,126,'Dalam °F','var(--deep)','start',TEBAL)
  const p=1-2*ekor(h/2)
  return [svg(W,210,s,`Peluang suhu dalam jarak ${num(h)} derajat Celsius dari 25 adalah ${tulisP(p)} di kedua satuan`)+metrics(['Tinggi di 25 °C',num(f1(25),3),'per °C'],['Tinggi di 77 °F',num(f2(77),3),'per °F'],['Peluang rentang',pct(p)]),`Rentangnya ${num(25-h)} sampai ${num(25+h)} °C, atau ${num(77-1.8*h)} sampai ${num(77+1.8*h)} °F. Peluangnya ${pct(p)} di kedua satuan, karena kejadiannya sama.`]
}])

define('cabang','8.1',6,'Dua cabang','Apa yang hilang kalau sisi kiri dilupakan?','Grafik pertama menunjukkan N(0, 1) untuk X. Grafik kedua menunjukkan Y = X². Geser batas y untuk melihat nilai X yang kuadratnya paling besar y. Pilih apakah kedua cabang dihitung atau hanya cabang kanan.',[
  [{y:1,m:0},'Kuadratnya paling besar 1','X boleh ada di antara −1 dan 1. Peluangnya sekitar 68,3%, sama dengan luas berwarna di grafik kedua.','Naikkan batas y ke 4'],
  [{y:4,m:0},'Kuadratnya paling besar 4','Sekarang X boleh dari −2 sampai 2. Titik −2 dan 2 sama-sama memberi Y = 4, jadi keduanya menyumbang ke tinggi kurva di y = 4.','Hitung cabang kanan saja'],
  [{y:4,m:1},'Cabang kiri tidak dihitung','Tinggi kurva kedua turun menjadi separuh. Luas seluruh kurvanya hanya 0,5, padahal PDF harus punya luas 1. Jadi hasil ini salah.']
],()=>[range('y','Batas y',.25,9,1,'',.25)+pick('m','Yang dihitung',['Kedua cabang','Hanya kanan']),({y,m})=>{
  const r=Math.sqrt(y),bagi=m?.5:1,X=skalaX(-3.3,3.3,12,12),Y=skalaY(.42,82,20),U=skalaX(0,9.4,16,12),V=skalaY(1.15,192,126),g=v=>Math.min(1.15,bagi*phi(Math.sqrt(Math.max(v,1e-6)))/Math.sqrt(Math.max(v,1e-6)))
  let s=isi(daerah(phi,m?0:-r,r,X,Y),'#9fd0c0')+lekuk(garis(phi,-3.3,3.3,X,Y))+sumbu(X,82,[-3,-2,-1,0,1,2,3])+teks(12,14,'X','var(--deep)','start',TEBAL)+titik(X(r),Y(phi(r)),4.5,'var(--rust)')+(m?'':titik(X(-r),Y(phi(r)),4.5,'var(--rust)'))
  s+=isi(daerah(g,0,y,U,V,200),'#f3c9a8')+lekuk(garis(g,.01,9.4,U,V,300),'var(--rust)')+sumbu(U,192,[0,1,2,3,4,5,6,7,8,9])+ruas(U(y),124,U(y),192,'var(--deep)',PUTUS)+teks(W-12,116,'Y = X²','var(--deep)','end',TEBAL)
  const p=(1-2*ekor(r))*bagi,t=bagi*phi(r)/r
  return [svg(W,214,s,`Peluang kuadrat X paling besar ${num(y)} terhitung ${tulisP(p)}`)+hint('Di dekat 0 kurva kedua naik tanpa batas, jadi puncaknya dipotong. Luasnya dihitung dari CDF lengkap.')+metrics(['Luas sampai y',num(p,3)],['Tinggi di y',num(t,3)],['Luas seluruh kurva',m?'0,5':'1']),m?`Tanpa cabang kiri, luas sampai ${num(y)} terhitung ${num(p,3)}. Yang benar ${num(2*p,3)}, yaitu dua kalinya.`:`X ada di antara −${num(r)} dan ${num(r)}, jadi peluangnya ${pct(p)}. Tinggi kurva kedua di y = ${num(y)} adalah jumlah sumbangan dari kedua nilai itu.`]
}])

define('suar','8.1',7,'Mercusuar','Seberapa jauh cahayanya jatuh?','Putar lampunya. Di sudut 0°, lampu menghadap lurus ke laut. Jarak diukur di sepanjang garis dari titik 0, bukan dari mercusuar. Garis tipis menunjukkan sudut setiap 10°. Sudutnya berjarak sama, tapi titik jatuhnya makin renggang di kedua sisi.',[
  [{u:0},'Lurus ke laut','Cahaya jatuh di titik terdekat, yaitu titik 0. Titik itu berjarak 1 km dari mercusuar.','Putar ke 45°'],
  [{u:45},'Miring 45°','Cahaya jatuh 1 km di kanan titik 0. Separuh dari semua sudut ada di antara −45° dan 45°, jadi peluang cahaya jatuh paling jauh 1 km dari titik 0 adalah 50%.','Putar ke 70°'],
  [{u:70},'Miring 70°','Sudutnya bertambah 25°, tapi cahayanya jatuh sekitar 2,75 km dari titik 0.','Putar ke 85°'],
  [{u:85},'Hampir sejajar pantai','Cahayanya jatuh sekitar 11,43 km dari titik 0, jauh di luar gambar. Peluang jatuh lebih jauh lagi masih sekitar 5,56%. Peluang ini turun sangat lambat kalau jaraknya ditambah, sampai rata-rata jaraknya tak hingga.']
],()=>[range('u','Sudut lampu',-85,85,0,'°',5),({u})=>{
  const px=56,cx=W/2,dasar=108,laut=dasar-px,t=Math.tan(u*Math.PI/180),x=u?t:0,jauh=Math.abs(u)
  const ujung=(a)=>{const k=Math.tan(a*Math.PI/180),lim=146/px;return Math.abs(k)<=lim?[cx+k*px,laut]:[cx+Math.sign(k)*146,dasar-146/Math.abs(k)]}
  let s=kotak(0,0,W,dasar,'#e4f0f4')+kotak(0,dasar,W,26,'#eadfca')+seq(17,i=>{const a=-80+10*i,[p,q]=ujung(a);return ruas(cx,dasar-10,p,q-(q===laut?0:10),'#b9cfd6','style="stroke-width:1"')+(q===laut?titik(p,q,2,'#6f97a6'):'')}).join('')
  s+=ruas(6,laut,W-6,laut,'var(--deep)')+[-2,-1,0,1,2].map(v=>ruas(cx+v*px,laut-4,cx+v*px,laut+4,'var(--deep)')+teks(cx+v*px,laut-11,num(v))).join('')+teks(W-8,20,'km','var(--quiet)','end')
  const [p,q]=ujung(u),dalam=q===laut
  s+=ruas(cx,dasar-10,p,dalam?q:q-10,'var(--rust)','style="stroke-width:3"')+(dalam?titik(p,q,5.5,'var(--rust)'):'')
  s+=isi(`M${cx-7} ${dasar+8}L${cx-4.5} ${dasar-12}H${cx+4.5}L${cx+7} ${dasar+8}Z`,'#fff','stroke="var(--deep)" stroke-width="1.5"')+teks(12,dasar+18,'Pantai','#6f6245','start')
  const di=u===0?'0 km':`${num(Math.abs(x))} km`
  return [svg(W,134,s,u?`Sudut ${u} derajat, cahaya jatuh ${num(Math.abs(x))} kilometer di ${u>0?'kanan':'kiri'} titik nol`:'Cahaya jatuh di titik nol')+metrics(['Cahaya jatuh di',di,u?(u>0?'di kanan titik 0':'di kiri titik 0'):'tepat di titik 0'],['Peluang lebih jauh',pct(1-jauh/90),'dari titik 0']),u?`Posisinya tan(${num(u)}°) ${kira(x)} km. Peluang cahaya jatuh lebih jauh dari ${num(Math.abs(x))} km, di kedua sisi, adalah (90 − ${jauh}) ÷ 90 = ${pct(1-jauh/90)}.${dalam?'':' Titik jatuhnya di luar gambar.'}`:'Sudut yang tepat 0° punya peluang nol. Jadi untuk sudut acak, peluang cahaya jatuh di luar titik 0 adalah 100%.']
}])

define('petak','8.1',8,'Kotak kecil','Kalau luasnya dua kali lipat, apa yang terjadi pada kerapatannya?','Titik (X, Y) tersebar merata di kotak kiri yang luasnya 1, jadi kerapatannya 1. Kotak itu diubah menjadi bentuk di kanan. Atur tarikan mendatar, tarikan tegak, dan kemiringannya.',[
  [{a:2,b:1,c:0},'Ditarik mendatar dua kali','Luasnya menjadi 2. Semua titik tetap ada, tapi sekarang tersebar di daerah dua kali lebih luas. Kerapatannya menjadi 0,5.','Tarik juga ke atas 1,5 kali'],
  [{a:2,b:1.5,c:0},'Ditarik ke dua arah','Luasnya 2 × 1,5 = 3, jadi kerapatannya 1/3. Luas dikali kerapatan tetap 1.','Miringkan tanpa tarikan'],
  [{a:1,b:1,c:1},'Hanya dimiringkan','Bentuknya berubah menjadi jajaran genjang, tapi alas dan tingginya tetap 1. Luasnya tetap 1, jadi kerapatannya juga tetap 1.']
],()=>[range('a','Tarikan mendatar',.5,2,2,' kali',.5)+range('b','Tarikan tegak',.5,2,1,' kali',.5)+range('c','Geser sisi atas ke kanan',0,1,0,'',.5),({a,b,c})=>{
  const u=58,dasar=140,x0=12,x1=118,n=7
  const titik2=(f,w)=>seq(n*n,i=>{const p=(i%n+.5)/n,q=(Math.floor(i/n)+.5)/n,[g,h]=f(p,q);return titik(g,h,2.1,w)}).join('')
  let s=kotak(x0,dasar-u,u,u,MUDA,'stroke="var(--green)" stroke-width="1.5"')+titik2((p,q)=>[x0+p*u,dasar-q*u],'var(--green)')+teks(x0+u/2,dasar+19,'(X, Y)')
  s+=isi(`M${x1} ${dasar}h${a*u}l${c*u} ${-b*u}h${-a*u}Z`,'#fbeadd','stroke="var(--rust)" stroke-width="1.5"')+titik2((p,q)=>[x1+(a*p+c*q)*u,dasar-b*q*u],'var(--rust)')+teks(x1+(a*u)/2,dasar+19,'(Z, W)')
  s+=ruas(x0+u+10,dasar-u/2,x1-12,dasar-u/2,'var(--quiet)')+segitigaKanan(x1-12,dasar-u/2)
  const L=a*b
  return [svg(W,166,s,`Kotak seluas 1 berubah menjadi jajaran genjang seluas ${num(L)}`)+hint('Kedua gambar memuat 49 titik yang sama')+metrics(['Luas baru',num(L)],['Kerapatan baru',num(1/L)],['Luas × kerapatan','1']),`Z = ${a===1?'':num(a)}X${c?` + ${c===1?'':num(c)}Y`:''} dan W = ${b===1?'':num(b)}Y. Luasnya ${num(a)} × ${num(b)} ${kira(L)}, jadi kerapatannya 1 ÷ ${num(L)} ${kira(1/L)}.${c?' Kemiringan tidak mengubah luas.':''}`]
}])

define('boxmuller','8.1',9,'Box-Muller','Dari satu sudut dan satu nilai T ke satu titik','Gambar kiri menunjukkan pasangan sudut U dan nilai T. Gambar kanan menunjukkan titik (X, Y) yang dihasilkan. T adalah setengah kuadrat jarak titik itu dari pusat. Atur satu pasangan dan ikuti titik jingganya. Titik kecil adalah 300 pasangan acak yang diubah dengan cara yang sama.',[
  [{u:45,t:.5},'Sudut 45° dan T = 0,5','Jarak titiknya dari pusat adalah akar dari 2 × 0,5, yaitu 1. Arahnya 45°, jadi X dan Y sama-sama sekitar 0,71.','Naikkan T jadi 2'],
  [{u:45,t:2},'T naik jadi 2','Arahnya tetap 45°. T = 2 berarti setengah kuadrat jaraknya 2, jadi jaraknya √4 = 2. Jadi T menentukan jarak dan U menentukan arah.','Putar sudutnya ke 225°'],
  [{u:225,t:2},'Sudut 225°','Titiknya pindah ke arah sebaliknya dengan jarak yang sama. Di kiri, 300 pasangan tersebar merata menurut sudut dan makin jarang ke atas. Di kanan, semuanya membentuk awan bulat di sekitar 0.']
],()=>{
  const ambil=n=>seq(300,()=>[360*n(),-Math.log(n())])
  let data=ambil(acakan(811))
  return [range('u','Sudut U',0,355,45,'°',5)+range('t','Nilai T',.1,5,.5,'',.1)+button('ulang','Undi 300 pasangan lagi'),({u,t},aksi)=>{
    if(aksi==='ulang')data=ambil(sembarang())
    const X=v=>30+v/360*104,Y=v=>146-Math.min(5.2,v)/5.2*122,cx=234,cy=84,k=20,ke=(a,b)=>[Math.sqrt(2*b)*Math.cos(a*Math.PI/180),Math.sqrt(2*b)*Math.sin(a*Math.PI/180)]
    let s=kotak(30,24,104,122,'#f3f7f5')+data.map(([a,b])=>titik(X(a),Y(b),1.7,HIJAU,'opacity=".75"')).join('')+ruas(30,146,134,146,'#879b98')+ruas(30,24,30,146,'#879b98')+[0,180,360].map(v=>teks(X(v),165,v+'°','var(--quiet)',v===360?'end':v?'middle':'start')).join('')+[0,2,4].map(v=>teks(24,Y(v)+4,v,'var(--quiet)','end')).join('')+teks(30,15,'T menurut sudut U','var(--deep)','start',TEBAL)
    s+=ruas(160,cy,308,cy,'#b7c4c0')+ruas(cx,24,cx,146,'#b7c4c0')+data.map(([a,b])=>{const [x,y]=ke(a,Math.min(b,4.6));return titik(cx+k*x,cy-k*y,1.7,HIJAU,'opacity=".75"')}).join('')+[-3,3].map(v=>teks(cx+k*v,165,num(v))).join('')+teks(cx,165,'X')+teks(cx,15,'Titik (X, Y)','var(--deep)','middle',TEBAL)
    const [x,y]=ke(u,t)
    s+=ruas(cx,cy,cx+k*x,cy-k*y,'var(--rust)')+titik(X(u),Y(t),5,'var(--rust)','stroke="#fff" stroke-width="1.5"')+titik(cx+k*x,cy-k*y,5,'var(--rust)','stroke="#fff" stroke-width="1.5"')
    const luar=data.filter(d=>d[1]>4.6).length
    return [svg(W,172,s,`Sudut ${u} derajat dan T ${num(t)} menjadi X ${num(x)} dan Y ${num(y)}`)+metrics(['Jarak dari pusat',num(Math.sqrt(2*t))],['X',num(x)],['Y',num(y)]),`Jaraknya √(2 × ${num(t)}) ${kira(Math.sqrt(2*t))}. X = jarak × cos ${u}° ${kira(x)}, dan Y = jarak × sin ${u}° ${kira(y)}.${luar?` Ada ${luar} titik yang terlalu jauh. Titik itu ditaruh di tepi gambar.`:''}`]
  }]
})

// ---------------------------------------------------------------- 8.2
define('halte','8.2',0,'Dua halte','Berapa peluangnya setelah bus pertama datang?','Setiap titik di persegi adalah satu pasangan waktu menunggu. Sebelum kamu mulai menunggu, semua titik masih mungkin. Bagi luas hijau dengan 100, luas seluruh persegi. Setelah bus pertama datang, waktu pertama sudah pasti, jadi tinggal satu garis tegak yang mungkin. Bagi panjang bagian jingga dengan 10, panjang seluruh garis. Waktu di dalam bus tidak dihitung.',[
  [{x:3,t:5},'Bus pertama datang setelah 3 menit','Supaya totalnya kurang dari 5 menit, kamu harus menunggu bus kedua kurang dari 2 menit. Waktu kedua bisa 0 sampai 10 menit, jadi peluangnya 2 ÷ 10 = 20%. Sebelum kamu mulai menunggu, peluangnya 12,5%, yaitu luas segitiga hijau 12,5 dibagi luas persegi 100.','Ubah 3 menit jadi 1'],
  [{x:1,t:5},'Bus pertama datang setelah 1 menit','Sekarang kamu boleh menunggu bus kedua sampai hampir 4 menit, jadi peluangnya 40%. Angka 12,5% tidak berubah, karena angka itu dihitung sebelum kamu mulai menunggu.','Ubah 1 menit jadi 6'],
  [{x:6,t:5},'Bus pertama datang setelah 6 menit','Waktu pertama saja sudah lebih dari 5 menit, jadi sekarang peluangnya 0%. Angka 12,5% hanya berlaku sebelum kamu tahu waktu pertama.','Naikkan batas total ke 10 menit'],
  [{x:6,t:10},'Batas total jadi 10 menit','Sekarang yang dicari total kurang dari 10 menit, dan bus pertama tetap datang setelah 6 menit. Kamu harus menunggu bus kedua kurang dari 4 menit, jadi peluangnya 40%. Sebelum kamu mulai menunggu, peluangnya 50%, karena daerah hijaunya separuh persegi.']
],()=>[range('x','Bus pertama datang setelah',0,10,3,' menit')+range('t','Batas total',1,20,5,' menit'),({x,t})=>{
  const k=13,X=v=>38+v*k,Y=v=>146-v*k,sisa=batas(t-x,0,10),L=t<=10?t*t/2:100-(20-t)**2/2
  const d=t<=10?`M${X(0)} ${Y(0)}L${X(t)} ${Y(0)}L${X(0)} ${Y(t)}Z`:`M${X(0)} ${Y(0)}H${X(10)}V${Y(t-10)}L${X(t-10)} ${Y(10)}H${X(0)}Z`
  let s=kotak(X(0),Y(10),10*k,10*k,'#edf2f0')+isi(d,'#9fd0c0')+kotak(X(0),Y(10),10*k,10*k,'none','stroke="#879b98"')+ruas(X(x),Y(0),X(x),Y(10),'var(--quiet)',PUTUS)+(sisa?ruas(X(x),Y(0),X(x),Y(sisa),'var(--rust)','style="stroke-width:5"'):titik(X(x),Y(0),4.5,'var(--rust)'))
  s+=[0,5,10].map(v=>teks(X(v),163,v)+(v?teks(32,Y(v)+4.5,v,'var(--quiet)','end'):'')).join('')+teks(X(5),180,'Halte pertama')+`<text x="12" y="${Y(5)}" font-size="13" text-anchor="middle" fill="var(--quiet)" transform="rotate(-90 12 ${Y(5)})">Halte kedua</text>`
  s+=[['Luas hijau',num(L),'dari 100'],['Garis jingga',num(sisa),'dari 10 menit']].map(([a,b,c],i)=>teks(188,36+64*i,a,'var(--quiet)','start')+`<text x="188" y="${58+64*i}" font-size="20" font-weight="650" fill="${i?'var(--rust)':'var(--green)'}">${b}</text>`+teks(188,76+64*i,c,'var(--quiet)','start')).join('')
  return [svg(W,184,s,`Luas daerah dengan total kurang dari ${t} menit adalah ${num(L)} dari 100`)+hint('Kedua sumbu dalam menit')+metrics(['Sebelum mulai menunggu',pct(L/100),'luas hijau ÷ 100'],[`Waktu pertama ${x} menit`,pct(sisa/10),'garis jingga ÷ 10']),`Yang dihitung adalah total kurang dari ${t} menit. ${t<x?`Waktu pertama saja sudah lebih dari ${t} menit, jadi totalnya pasti lewat.`:t===x?`Waktu pertama tepat ${t} menit, jadi totalnya tidak mungkin kurang dari ${t} menit.`:t-x>10?`Waktu kedua paling lama 10 menit, jadi totalnya pasti kurang dari ${t} menit.`:t-x===10?`Totalnya baru sampai ${t} menit kalau waktu kedua tepat 10 menit, dan peluangnya nol. Jadi peluangnya 100%.`:`Bus pertama datang setelah ${x} menit, jadi waktu kedua harus kurang dari ${t} − ${x} = ${t-x} menit. Itu ${t-x} dari 10 menit yang mungkin.`}`]
}])

define('jumlahdadu','8.2',2,'Dua dadu','Bagaimana kalau dadu kedua meniru dadu pertama?','Pilih apakah kedua dadu dilempar terpisah atau dadu kedua selalu disamakan dengan dadu pertama. Geser jumlahnya. Batang menunjukkan peluang setiap jumlah.',[
  [{m:0,t:5},'Saling bebas, jumlahnya 5','Ada empat pasangan, yaitu (1, 4), (2, 3), (3, 2), dan (4, 1). Setiap pasangan punya peluang 1/36.','Ubah jumlahnya jadi 7'],
  [{m:0,t:7},'Jumlah 7 paling mungkin','Untuk setiap mata dadu pertama, selalu ada satu mata dadu kedua yang melengkapinya menjadi 7. Ada enam pasangan.','Samakan dadu kedua dengan yang pertama'],
  [{m:1,t:7},'Dadu kedua meniru','Jumlahnya selalu genap, jadi 7 tidak mungkin. Setiap dadu kalau dilihat sendiri tetap punya peluang 1/6 per mata.','Ubah jumlahnya jadi 6'],
  [{m:1,t:6},'Jumlah 6 hanya dari (3, 3)','Peluangnya 1/6. Rumus konvolusi memberi 5/36, dan itu salah untuk dadu yang meniru. Syarat saling bebasnya tidak terpenuhi.']
],()=>[pick('m','Dadu kedua',['Dilempar sendiri','Meniru dadu pertama'])+range('t','Jumlahnya',2,12,5),({m,t})=>{
  const ps=seq(6,i=>i+1).filter(i=>m?2*i===t:t-i>=1&&t-i<=6),p=ps.length/(m?6:36)
  const nilai=seq(11,i=>m?+(i%2===0)/6:(6-Math.abs(i-5))/36)
  const daftar=ps.map(i=>`(${i}, ${t-i})`).join(', ')
  return [hist(nilai,{labels:seq(11,i=>i+2),active:t-2,limit:1/6,title:'Peluang setiap jumlah'})+metrics(['Banyak pasangan',ps.length],['Peluang jumlah '+t,pct(p),ps.length?`${ps.length}/${m?6:36}`:'tidak mungkin']),ps.length?`Pasangannya ${daftar}. ${m?'Setiap hasil dadu pertama punya peluang 1/6.':`Peluang satu pasangan 1/6 × 1/6 = 1/36, jadi totalnya ${ps.length} ÷ 36 = ${pct(p)}.`}`:`Dua angka yang sama selalu berjumlah genap. Jumlah ${t} tidak pernah muncul.`]
}])

define('geserkotak','8.2',4,'Geser kotaknya','Dari mana bentuk segitiganya?','Di sini waktu diukur dalam satuan 10 menit, jadi 0,5 berarti 5 menit. x adalah waktu di halte pertama dan t adalah totalnya. Kotak hijau berisi semua x yang mungkin. Kotak jingga berisi x yang membuat waktu kedua, t − x, masih di antara 0 dan 1. Panjang bagian yang berimpit menjadi tinggi kurva di bawah.',[
  [{t:.5},'Totalnya 0,5','Waktu pertama boleh dari 0 sampai 0,5. Panjang rentangnya 0,5, jadi tinggi kurvanya 0,5.','Naikkan totalnya ke 1'],
  [{t:1},'Totalnya 1','Kedua kotak berimpit penuh. Waktu pertama boleh bernilai berapa saja dari 0 sampai 1. Di sini kurvanya paling tinggi.','Naikkan totalnya ke 1,5'],
  [{t:1.5},'Totalnya 1,5','Waktu pertama sekarang minimal 0,5, karena waktu kedua paling besar 1. Panjang rentangnya kembali 0,5.']
],()=>[range('t','Total t',0,2,.5,'',.1),({t})=>{
  const X=skalaX(-1,2,14,14),a=Math.max(0,t-1),b=Math.min(1,t),L=Math.max(0,b-a),U=skalaX(0,2,60,60),V=skalaY(1.1,190,116)
  let s=kotak(X(0),24,X(1)-X(0),24,HIJAU,'opacity=".55" rx="3"')+kotak(X(t-1),52,X(t)-X(t-1),24,JINGGA,'opacity=".7" rx="3"')+teks(X(0)+4,18,'0 < x < 1','var(--deep)','start')+(L?kotak(X(a),24,X(b)-X(a),52,'none','stroke="var(--deep)" stroke-width="2"'):ruas(X(a),22,X(a),78,'var(--deep)'))
  s+=sumbu(X,80,[-1,0,1,2],v=>num(v))+ruas(U(0),190,U(2),190,'#879b98')+isi(`M${U(0)} ${V(0)}L${U(1)} ${V(1)}L${U(2)} ${V(0)}Z`,MUDA)+lekuk(`M${U(0)} ${V(0)}L${U(1)} ${V(1)}L${U(2)} ${V(0)}`)+[0,1,2].map(v=>teks(U(v),208,v)).join('')+ruas(U(t),V(L),U(t),190,'var(--rust)',PUTUS)+titik(U(t),V(L),5,'var(--rust)')+teks(12,126,'PDF','var(--deep)','start',TEBAL)+teks(12,142,'total','var(--deep)','start',TEBAL)
  return [svg(W,214,s,`Untuk total ${num(t)}, panjang rentang x yang mungkin ${num(L)}`)+metrics(['Nilai x yang mungkin',L?`${num(a)} sampai ${num(b)}`:'satu titik'],['Tinggi kurva',num(L)]),L?`Batas bawahnya ${num(a)} dan batas atasnya ${num(b)}. Panjangnya ${num(b)} − ${num(a)} = ${num(L)}. Ini tinggi PDF, bukan peluang.`:`Di ujung ini hanya ada satu pasangan yang mungkin, jadi tinggi kurvanya 0.`]
}])

define('cadangan','8.2',5,'Lampu cadangan','Kapan kedua lampu sudah mati?','Umur setiap lampu rata-rata 10 bulan. Lampu kedua dipasang setelah yang pertama mati. Geser waktunya. Luas berwarna menunjukkan peluang kedua lampu sudah mati sebelum waktu itu.',[
  [{t:10},'Setelah 10 bulan','Peluang lampu pertama sudah mati sekitar 63,2%. Peluang keduanya sudah mati hanya sekitar 26,4%.','Geser ke 20 bulan'],
  [{t:20},'Setelah 20 bulan','Ini rata-rata total kedua lampu. Peluang keduanya sudah mati sekitar 59,4%, lebih dari separuh.','Geser ke 40 bulan'],
  [{t:40},'Setelah 40 bulan','Bayangkan sangat banyak pasangan lampu. Setelah 40 bulan, lampu pertama masih menyala di sekitar 1,83% dari semua pasangan, dan lampu cadangan sedang menyala di sekitar 7,33%. Jumlahnya 9,16%, yaitu peluang masih ada lampu yang menyala.']
],()=>[range('t','Waktu sejak lampu pertama dipasang',0,60,10,' bulan'),({t})=>{
  const X=skalaX(0,60,16,14),Y=skalaY(.105,154,32),g=x=>.01*x*Math.exp(-x/10),e=x=>.1*Math.exp(-x/10),p=1-Math.exp(-t/10)*(1+t/10),q=1-Math.exp(-t/10)
  let s=isi(daerah(g,0,t,X,Y),'#9fd0c0')+lekuk(garis(e,0,60,X,Y),'var(--rust)')+lekuk(garis(g,0,60,X,Y))+sumbu(X,154,[0,10,20,30,40,50,60])+ruas(X(t),30,X(t),154,'var(--deep)',PUTUS)+teks(16,16,'Satu lampu','var(--rust)','start',TEBAL)+teks(W-12,16,'Total dua lampu','var(--green)','end',TEBAL)
  return [svg(W,178,s,`Peluang kedua lampu sudah mati sebelum ${t} bulan ${tulisP(p)}`)+hint('Waktu dalam bulan. Ketiga peluang di bawah ini berjumlah 100%.')+metrics(['Lampu pertama menyala',pct(1-q)],['Cadangan menyala',pct(q-p)],['Keduanya mati',pct(p)]),t?`Dengan λt = ${t} ÷ 10 = ${num(t/10)}, peluang kedua lampu mati adalah 1 − e^(−${num(t/10)}) × (1 + ${num(t/10)}) ≈ ${pct(p)}.`.replace(/e\^\((.*?)\)/,'e<sup>$1</sup>'):'Saat baru dipasang, belum ada lampu yang mati.']
}])

// ---------------------------------------------------------------- 8.3
// Curves on 0 to 1. The picture is scaled to the tallest part, and clipped where a curve has no upper end.
const puncak=(fs,lo=.02,hi=.98)=>batas(1.12*Math.max(...fs.flatMap(f=>seq(97,i=>f(lo+(hi-lo)*i/96)))),1.3,12)
const sumbuPersen=(X,y)=>sumbu(X,y,[0,.25,.5,.75,1],v=>num(100*v)+'%')
define('pembeli','8.3',0,'Tanya pembeli','Seberapa yakin kita bahwa pembeli berikutnya puas?','Atur berapa pembeli yang puas dan tidak puas. Kurva menunjukkan dugaan tentang p, yaitu peluang seorang pembeli puas. Ada dua angka di hasilnya. Yang pertama peluang satu pembeli berikutnya puas. Yang kedua peluang bahwa p lebih dari 50%, yaitu luas berwarna.',[
  [{k:0,m:0},'Belum bertanya','Kurvanya rata. Dua rentang p yang sama lebar punya peluang yang sama. Peluang pembeli pertama puas 50%.','Catat 5 pembeli puas'],
  [{k:5,m:0},'Lima puas, tidak ada keluhan','Peluang satu pembeli berikutnya puas naik menjadi 6 ÷ 7, sekitar 85,7%. Angka 98,4% menjawab pertanyaan lain, yaitu seberapa yakin kita bahwa p di warung ini lebih dari 50%.','Catat 1 pembeli tidak puas'],
  [{k:5,m:1},'Lima puas, satu tidak puas','Kurvanya sekarang turun ke 0 di p = 100%. Kalau ada satu saja yang tidak puas, p tidak mungkin 100%. Peluang pembeli berikutnya puas menjadi 6 ÷ 8 = 75%.']
],()=>[range('k','Pembeli puas',0,10,0,' orang')+range('m','Pembeli tidak puas',0,10,0,' orang'),({k,m})=>{
  const a=k+1,b=m+1,f=pdfBeta(a,b),X=skalaX(0,1,18,22),top=puncak([f],0,1),Y=skalaY(top,140,22),p=1-cdfBeta(a,b,.5)
  const s=isi(daerah(f,.5,1,X,Y),'#9fd0c0')+lekuk(garis(f,0,1,X,Y,160))+sumbuPersen(X,140)+ruas(X(a/(a+b)),22,X(a/(a+b)),140,'var(--rust)',PUTUS)+label(X(a/(a+b)),14,'Rata-rata '+pct(a/(a+b),1))
  return [svg(W,164,s,`Dugaan Beta ${a} dan ${b}. Rata-ratanya ${tulisP(a/(a+b))}`)+hint('Nilai p yang mungkin. Tinggi gambar disesuaikan, luas di bawah kurva selalu 1.')+metrics(['Berikutnya puas',pct(a/(a+b))],['p lebih dari 50%',pct(p)]),`Dari ${k+m} jawaban, ${k} puas. Dugaan tentang p sekarang Beta(${a}, ${b}). Peluang pembeli berikutnya puas adalah (${k} + 1) ÷ (${k+m} + 2) = ${pct(a/(a+b))}.`]
}])

define('bentukbeta','8.3',1,'Bentuk Beta','Bagaimana a dan b mengubah bentuknya?','Atur a dan b. Kalau a lebih besar, kurvanya condong ke kanan. Kalau keduanya kurang dari 1, kurvanya naik di kedua ujung dan gambarnya dipotong.',[
  [{a:1,b:1},'Keduanya 1','Kurvanya rata, sama dengan Unif(0, 1).','Kecilkan keduanya jadi 0,5'],
  [{a:.5,b:.5},'Keduanya 0,5','Bentuknya seperti huruf U. Rentang sempit di dekat 0 atau 1 lebih mungkin daripada rentang yang sama lebar di tengah.','Ubah jadi a = 2 dan b = 8'],
  [{a:2,b:8},'a = 2 dan b = 8','Puncaknya di 12,5% dan rata-ratanya 20%. Ekor kanannya lebih panjang, jadi rata-ratanya lebih besar.','Besarkan keduanya jadi 8'],
  [{a:8,b:8},'Keduanya 8','Kurvanya simetris di 50% dan lebih sempit daripada saat a dan b kecil.']
],()=>[range('a','a',.5,10,1,'',.5)+range('b','b',.5,10,1,'',.5),({a,b})=>{
  const f=pdfBeta(a,b),X=skalaX(0,1,18,22),top=puncak([f]),Y=skalaY(top,140,24),g=x=>Math.min(top,f(x)),r=a/(a+b),sd=Math.sqrt(a*b/(a+b+1))/(a+b)
  const s=isi(daerah(g,0,1,X,Y,200),MUDA)+lekuk(garis(g,0,1,X,Y,200))+sumbuPersen(X,140)+ruas(X(r),24,X(r),140,'var(--rust)',PUTUS)+label(X(r),15,'Rata-rata '+pct(r,1))
  const bentuk=a===1&&b===1?'rata':a<1&&b<1?'naik di kedua ujung':a>1&&b>1?`punya satu puncak di ${pct((a-1)/(a+b-2),1)}`:a<=1&&b>=1?'paling tinggi di ujung kiri':'paling tinggi di ujung kanan'
  return [svg(W,164,s,`Kurva Beta ${num(a)} dan ${num(b)}, rata-rata ${tulisP(r)}`)+hint('Tinggi gambar disesuaikan. Luas di bawah kurva selalu 1.')+metrics(['Rata-rata',pct(r,1)],['Simpangan baku',num(sd)]),`Untuk a = ${num(a)} dan b = ${num(b)}, kurvanya ${bentuk}. Rata-ratanya ${num(a)} ÷ ${num(a+b)} ${kira(r)}.${a<1||b<1?' Ujung yang naik tanpa batas dipotong di gambar.':''}`]
}])

define('biliar','8.3',2,'Bola biliar','Berapa bola putih di kiri bola abu-abu?','Atur posisi bola abu-abu dan banyak bola putih. Batang menunjukkan peluang banyak bola putih di kirinya untuk posisi itu. Garis jingga adalah peluangnya kalau posisi bola abu-abu belum diketahui, yaitu rata-rata untuk semua posisi.',[
  [{n:10,p:30},'Bola abu-abu di 30 cm','Kalau posisinya sudah diketahui 30 cm dari kiri, setiap bola putih jatuh di kirinya dengan peluang 30%. Batangnya mengikuti Bin(10, 0,3).','Geser ke 80 cm'],
  [{n:10,p:80},'Bola abu-abu di 80 cm','Sekarang hasil yang paling mungkin adalah 8 bola. Garis jingganya tidak berubah, karena sudah menghitung semua posisi.','Geser ke 50 cm'],
  [{n:10,p:50},'Rata-rata semua posisi','Di 50 cm, hasil yang paling mungkin 5 bola. Jadi batangnya bergantung pada posisi bola abu-abu. Kalau semua posisi dirata-ratakan, setiap hasil dari 0 sampai 10 mendapat peluang yang sama, yaitu 1/11. Itu garis jingganya.']
],()=>[range('p','Posisi bola abu-abu',5,95,30,' cm',5)+range('n','Bola putih',2,10,10,' bola'),({p,n})=>{
  const q=p/100,X=skalaX(0,100,18,18),w=(W-36)/(n+1),Y=skalaY(Math.max(.34,...seq(n+1,k=>bin(n,q,k)))*1.05,162,66)
  let s=ruas(18,30,W-18,30,'#879b98','style="stroke-width:3"')+kotak(18,26,X(p)-18,8,'#9fd0c0','rx="4"')+titik(X(p),30,8,'#7d8a8c','stroke="#fff" stroke-width="1.5"')+teks(18,52,'0 cm','var(--quiet)','start')+teks(W-18,52,'100 cm','var(--quiet)','end')
  s+=seq(n+1,k=>batang(18+w*(k+.5),162,Y(bin(n,q,k)),w*.66,HIJAU,'rx="2"')+teks(18+w*(k+.5),181,k)).join('')+ruas(14,162,W-14,162,'#879b98')+ruas(14,Y(1/(n+1)),W-14,Y(1/(n+1)),'var(--rust)','style="stroke-width:2.5"')
  const k=Math.min(n,Math.floor((n+1)*q))
  return [svg(W,188,s,`Bola abu-abu di ${p} sentimeter. Hasil yang paling mungkin ${k} bola di kirinya`)+hint('Banyak bola putih di kiri bola abu-abu')+metrics([`Tepat ${k} di kiri`,pct(bin(n,q,k)),'untuk posisi ini'],[`Tepat ${k} di kiri`,pct(1/(n+1)),'rata-rata semua posisi']),`Untuk posisi ${p} cm, batangnya mengikuti Bin(${n}, ${num(q)}). Kalau posisinya belum diketahui, bola abu-abu sama mungkin menjadi bola ke-1 sampai ke-${n+1} dari kiri, jadi peluangnya 1/${n+1}.`]
}])

const PRIOR=[[1,1,'Beta(1, 1)'],[2,8,'Beta(2, 8)'],[8,2,'Beta(8, 2)']]
define('dugaan','8.3',3,'Dugaan awal','Seberapa kuat data mengubah dugaan awal?','Pilih dugaan awal, banyak percobaan, dan bagian yang berhasil. Garis putus-putus adalah dugaan awal. Garis penuh adalah dugaan setelah melihat data.',[
  [{d:0,n:10,s:70},'Mulai dari kurva rata','Tujuh dari 10 berhasil. Dugaan barunya Beta(8, 4), dengan rata-rata sekitar 66,7%.','Pakai dugaan awal Beta(2, 8)'],
  [{d:1,n:10,s:70},'Dugaan awalnya rendah','Rata-rata dugaan awal 20%, sedangkan datanya 70%. Keduanya sama-sama setara dengan 10 percobaan, jadi rata-rata barunya tepat di tengah, yaitu 45%.','Tambah datanya jadi 100 percobaan'],
  [{d:1,n:100,s:70},'Datanya jauh lebih banyak','Dengan 70 dari 100 berhasil, rata-ratanya menjadi sekitar 65,5%. Dugaan awal masih berpengaruh, tapi jauh lebih kecil.']
],()=>[pick('d','Dugaan awal',PRIOR.map(r=>r[2]))+choose('n','Banyak percobaan',[[10,'10'],[100,'100']],10)+range('s','Bagian yang berhasil',0,100,70,'%',10),({d,n,s:bagian})=>{
  const [a,b]=PRIOR[d],k=Math.round(n*bagian/100),f=pdfBeta(a,b),g=pdfBeta(a+k,b+n-k),X=skalaX(0,1,18,22),top=puncak([f,g],0,1),tinggi=Math.max(g(0),g(1))>top,Y=skalaY(top,140,24)
  const s=isi(daerah(x=>Math.min(top,g(x)),0,1,X,Y,240),MUDA)+lekuk(garis(x=>Math.min(top,f(x)),0,1,X,Y,160),'var(--quiet)',PUTUS)+lekuk(garis(x=>Math.min(top,g(x)),0,1,X,Y,240))+sumbuPersen(X,140)+ruas(X(bagian/100),24,X(bagian/100),140,'var(--rust)',PUTUS)+label(X(bagian/100),15,'Data '+bagian+'%')
  const r=(a+k)/(a+b+n)
  return [svg(W,164,s,`Dugaan awal ${PRIOR[d][2]}, dugaan baru Beta ${a+k} dan ${b+n-k}`)+hint('Tinggi gambar disesuaikan. Luas tiap kurva selalu 1.')+metrics(['Rata-rata awal',pct(a/(a+b),1)],['Rata-rata baru',pct(r,1)]),`Ada ${k} berhasil dan ${n-k} gagal. Dugaan barunya Beta(${a} + ${k}, ${b} + ${n-k}) = Beta(${a+k}, ${b+n-k}). Rata-ratanya ${a+k} ÷ ${a+b+n}, ${dekat(r*1000,Math.round(r*1000))?'yaitu':'sekitar'} ${pct(r,1)}.${tinggi?' Puncak kurva barunya dipotong di gambar.':''}`]
}])

// ---------------------------------------------------------------- 8.4
define('ketiga','8.4',0,'Pesanan ketiga','Sudah masukkah pesanan ketiga?','Jeda setiap pesanan rata-rata 10 menit sejak toko buka. Pilih pesanan ke berapa yang ditunggu, lalu geser waktunya. Luas berwarna adalah peluang pesanan itu sudah masuk.',[
  [{n:3,t:30},'Pesanan ketiga, 30 menit','Rata-rata waktunya 30 menit. Peluang pesanan itu sudah masuk sekitar 57,7%, lebih dari separuh.','Geser waktunya ke 60 menit'],
  [{n:3,t:60},'Pesanan ketiga, 60 menit','Waktunya sudah dua kali rata-ratanya, tapi masih ada peluang sekitar 6,2% bahwa pesanan ketiga belum masuk. Waktu tunggu yang sangat lama seperti ini jarang, tapi menaikkan rata-rata.','Tunggu pesanan pertama saja'],
  [{n:1,t:60},'Pesanan pertama, 60 menit','Peluang pesanan pertama sudah masuk sekitar 99,8%. Kurvanya sekarang kurva Eksponensial, paling tinggi di 0.']
],()=>[range('n','Pesanan ke-',1,6,3)+range('t','Waktu sejak toko buka',5,90,30,' menit',5),({n,t})=>{
  const X=skalaX(0,90,16,14),f=pdfGamma(n,.1),Y=skalaY(n===1?.105:n===2?.042:.031,150,26),p=cdfGamma(n,.1,t),g=x=>n===1?.1*Math.exp(-x/10):x<=0?0:f(x)
  const s=isi(daerah(g,0,t,X,Y,160),'#9fd0c0')+lekuk(garis(g,0,90,X,Y,180))+sumbu(X,150,[0,15,30,45,60,75,90])+ruas(X(t),26,X(t),150,'var(--deep)',PUTUS)+titik(X(10*n),150,4.5,'var(--rust)')+label(X(10*n),16,'Rata-rata '+10*n)
  return [svg(W,174,s,`Peluang pesanan ke-${n} masuk dalam ${t} menit ${tulisP(p)}`)+hint('Waktu dalam menit sejak toko buka. Kurvanya berlanjut setelah 90 menit.')+metrics(['Sudah masuk',pct(p)],['Belum masuk',pct(1-p)]),`Waktu masuk pesanan ke-${n} mengikuti Gamma(${n}, 1/10). Dalam ${t} menit rata-rata ada ${num(t/10)} pesanan. Peluang ada paling sedikit ${n} pesanan adalah ${pct(p)}.`]
}])

define('fungsigamma','8.4',1,'Fungsi Gamma','Apa nilai faktorial di antara bilangan bulat?','Atur a. Grafik atas menunjukkan kurva yang luasnya dihitung. Grafik bawah menunjukkan hasilnya, Γ(a). Titik gelap adalah faktorial biasa.',[
  [{a:3},'a = 3','Luas kurva atas tepat 2. Itu 2! = 2 × 1, jadi Γ(3) = 2!.','Naikkan a jadi 4'],
  [{a:4},'a = 4','Γ(4) = 3 × Γ(3) = 6, sama dengan 3!.','Ubah a jadi 3,5'],
  [{a:3.5},'Di antara dua bilangan bulat','Γ(3,5) sekitar 3,32, di antara Γ(3) = 2! = 2 dan Γ(4) = 3! = 6. Faktorial biasa tidak punya nilai di antara 2! dan 3!, tapi fungsi Gamma punya.']
],()=>[range('a','a',.5,5,3,'',.5),({a})=>{
  const f=x=>x<=0?(a===1?1:a<1?9:0):x**(a-1)*Math.exp(-x),top=batas(1.15*Math.max(...seq(99,i=>f(.15+i*.12))),.6,6),X=skalaX(0,12,16,14),Y=skalaY(top,84,22),g=x=>Math.min(top,f(x)),U=skalaX(.4,5.1,30,14),V=skalaY(25,200,120)
  let s=isi(daerah(g,.001,12,X,Y,220),'#9fd0c0')+lekuk(garis(g,.001,12,X,Y,220))+sumbu(X,84,[0,2,4,6,8,10,12])+teks(W-12,18,'Luas = Γ(a)','var(--deep)','end',TEBAL)
  s+=lekuk(garis(fGamma,.45,5.05,U,V,160),'var(--rust)')+ruas(U(.4),200,U(5.1),200,'#879b98')+[1,2,3,4,5].map(v=>teks(U(v),218,v)+titik(U(v),V(fGamma(v)),3.5,'var(--deep)')).join('')+[0,12,24].map(v=>teks(24,V(v)+4,v,'var(--quiet)','end')).join('')+ruas(U(a),V(fGamma(a)),U(a),200,'var(--rust)',PUTUS)+titik(U(a),V(fGamma(a)),5.5,'var(--rust)','stroke="#fff" stroke-width="1.5"')+teks(36,128,'Γ(a)','var(--rust)','start',TEBAL)
  const bulat=Number.isInteger(a),v=fGamma(a)
  return [svg(W,222,s,`Gamma dari ${num(a)} adalah ${num(v)}`)+metrics(['Γ('+num(a)+')',num(v,3)],['Γ('+num(a+1)+')',num(a*v,3),num(a)+' × Γ('+num(a)+')']),bulat?`Γ(${a}) = ${a-1}! = ${num(faktorial(a-1))}. Untuk bilangan bulat positif, Γ(a) selalu sama dengan (a − 1)!.`:`Faktorial biasa hanya ada untuk bilangan bulat 0, 1, 2, dan seterusnya. Untuk a = ${num(a)} kita pakai fungsi Gamma. Aturan Γ(a + 1) = a × Γ(a) tetap berlaku.${a<1?' Kurva atas dipotong di dekat 0.':''}`]
}])

define('bentuklaju','8.4',3,'Bentuk dan laju','Apa yang diubah oleh a dan apa yang diubah oleh λ?','Atur bentuk a dan laju λ. Sumbu dan tinggi grafiknya tetap, jadi perubahan kurva bisa dibandingkan langsung.',[
  [{a:1,l:1},'a = 1 dan λ = 1','Ini kurva Eksponensial. Rata-ratanya 1 dan simpangan bakunya 1.','Naikkan a jadi 3'],
  [{a:3,l:1},'a naik jadi 3','Rata-ratanya menjadi 3 dan puncaknya tidak lagi di 0. Ekor kanannya masih lebih panjang.','Naikkan a jadi 10'],
  [{a:10,l:1},'a naik jadi 10','Rata-ratanya 10. Bentuknya hampir simetris, mirip kurva Normal.','Naikkan λ jadi 2'],
  [{a:10,l:2},'Lajunya dua kali lipat','Semua waktu menjadi separuhnya. Rata-ratanya turun dari 10 ke 5, dan simpangan bakunya juga menjadi separuh.']
],()=>[range('a','Bentuk a',.5,10,1,'',.5)+choose('l','Laju λ',[[.5,'0,5'],[1,'1'],[2,'2']],1),({a,l})=>{
  const top=1.05,f=pdfGamma(a,l),g=x=>x<=0?(a<1?top:a===1?l:0):f(x),h=x=>Math.min(top,g(x)),X=skalaX(0,20,16,14),Y=skalaY(top,150,24),m=a/l
  const s=isi(daerah(h,0,20,X,Y,320),MUDA)+lekuk(garis(h,0,20,X,Y,320))+sumbu(X,150,[0,5,10,15,20])+ruas(X(m),24,X(m),150,'var(--rust)',PUTUS)+label(X(m),15,'Rata-rata '+num(m))
  return [svg(W,174,s,`Kurva Gamma dengan bentuk ${num(a)} dan laju ${num(l)}, rata-rata ${num(m)}`)+metrics(['Rata-rata',num(m)],['Varians',num(a/l/l)],['Simpangan baku',num(Math.sqrt(a)/l)]),`Rata-ratanya ${num(a)} ÷ ${num(l)} ${kira(m)}, dan variansnya ${num(a)} ÷ ${num(l)}² ${kira(a/l/l)}. Skalanya 1/λ ${kira(1/l)}.${a<1||a===1&&l===2?' Bagian atas kurvanya dipotong di gambar.':''}`]
}])

define('garistiba','8.4',4,'Garis waktu','Dua cara bertanya tentang pesanan yang sama','Setiap titik adalah satu pesanan sejak toko buka. Geser waktunya, lalu bandingkan dua pertanyaan. Apakah pesanan itu sudah masuk? Apakah banyak pesanannya sudah cukup? Contoh pertama memakai jeda bulat supaya mudah dijumlahkan. Tombolnya mengundi jeda Eksponensial dengan rata-rata 10 menit.',[
  [{n:3,t:30},'Pesanan ketiga, 30 menit','Di contoh ini pesanan masuk pada menit ke-6, 20, 23, 44, dan 53. Sampai menit ke-30 ada 3 pesanan, dan pesanan ketiga memang sudah masuk. Ini satu contoh jadwal. Peluang 57,7% di awal halaman dihitung sebelum jadwalnya diketahui.','Mundurkan waktunya ke 22 menit'],
  [{n:3,t:22},'Pesanan ketiga, 22 menit','Baru ada 2 pesanan, dan pesanan ketiga belum masuk. Kedua jawaban selalu sama.','Tunggu pesanan kedua saja'],
  [{n:2,t:22},'Pesanan kedua, 22 menit','Ada 2 pesanan, jadi pesanan kedua sudah masuk. Waktu datangnya jumlah dua jeda pertama, 6 + 14 = 20 menit.']
],()=>{
  let jeda=[6,14,3,21,9,12],contoh=true
  return [range('n','Pesanan ke-',1,5,3)+range('t','Waktu',5,60,30,' menit')+button('ulang','Undi jeda baru'),({n,t},aksi)=>{
    // Keep drawing until the picture is full and the fifth order is known.
    if(aksi==='ulang'){jeda=[];contoh=false;while(sum(jeda)<=60||jeda.length<5)jeda.push(acakE(10))}
    const tiba=[];jeda.reduce((a,b)=>(tiba.push(a+b),a+b),0)
    const X=skalaX(0,60,16,16),ada=tiba.filter(v=>v<=t).length,Tn=tiba[n-1],masuk=Tn<=t,bulat=+Tn.toFixed(1)
    // The comparison uses the exact time. The printed time is rounded, so it must not contradict the answer.
    const kapan=contoh?'menit ke-'+Tn:!masuk&&bulat<=t?'sedikit setelah menit ke-'+t:'sekitar menit ke-'+num(bulat,1)
    const gambar=tiba.map((v,i)=>[v,i]).filter(([v])=>v<=60).sort((a,b)=>(a[1]===n-1)-(b[1]===n-1))
    let s=kotak(X(0),44,X(t)-X(0),22,MUDA)+ruas(X(0),55,X(60),55,'#879b98','style="stroke-width:2"')+gambar.map(([v,i])=>titik(X(v),55,i===n-1?7.5:5,i===n-1?'var(--rust)':v<=t?'var(--green)':'#b7c4c0','stroke="#fff" stroke-width="1.5"')).join('')
    s+=ruas(X(t),22,X(t),74,'var(--deep)',PUTUS)+label(X(t),15,'Menit ke-'+t,'var(--deep)')+[0,15,30,45,60].map(v=>teks(X(v),94,v)).join('')
    return [svg(W,100,s,`Pesanan ke-${n} masuk ${kapan}. Sampai menit ${t} ada ${ada} pesanan`)+hint(`Titik jingga adalah pesanan ke-${n}${Tn>60?', dan kali ini di luar gambar':''}. Waktu dalam menit.`)+metrics([`Pesanan ke-${n}`,masuk?'sudah masuk':'belum masuk',kapan],['Banyak pesanan',ada,ada>=n?`sudah ${n} atau lebih`:`belum sampai ${n}`]),`${contoh?`Jedanya ${jeda.slice(0,n).join(' + ')}${n>1?' = '+Tn:''} menit.`:`Waktu pesanan ke-${n} adalah jumlah ${n===1?'satu jeda':n+' jeda'} pertama.`} ${masuk?`Pesanan ke-${n} sudah masuk pada menit ke-${t}, jadi banyak pesanannya paling sedikit ${n}.`:`Pesanan ke-${n} belum masuk pada menit ke-${t}, jadi banyak pesanannya masih di bawah ${n}.`}`]
  }]
})

const PRIORG=[[2,1,'Gamma(2, 1)'],[10,5,'Gamma(10, 5)']]
define('lajubus','8.4',5,'Laju bus','Berapa bus per jam yang masuk akal?','Pilih dugaan awal, lama menunggu, dan banyak bus yang datang. Kedua dugaan awal punya rata-rata 2 bus per jam. Kedua angka di dalam kurung menentukan bobot dugaan awal. Di rumus pembaruan, Gamma(2, 1) dihitung seolah-olah ada 2 bus dalam 1 jam, dan Gamma(10, 5) seolah-olah ada 10 bus dalam 5 jam. Bus-bus itu tidak benar-benar diamati.',[
  [{d:0,t:3,y:10},'Sepuluh bus dalam 3 jam','Datanya sekitar 3,33 bus per jam. Dugaan barunya Gamma(12, 4) dengan rata-rata 3.','Ubah 10 bus jadi 0'],
  [{d:0,t:3,y:0},'Tidak ada bus selama 3 jam','Dugaan barunya Gamma(2, 4), dengan rata-rata 0,5 bus per jam. Tidak melihat bus juga memberi informasi.','Pakai dugaan awal Gamma(10, 5)'],
  [{d:1,t:3,y:0},'Dugaan awalnya lebih kuat','Dugaan awal ini setara dengan 10 bus dalam 5 jam. Tiga jam tanpa bus menurunkan rata-ratanya dari 2 ke 1,25 saja.']
],()=>[pick('d','Dugaan awal',PRIORG.map(r=>r[2]))+range('t','Lama menunggu',1,8,3,' jam')+range('y','Bus yang datang',0,20,10,' bus'),({d,t,y})=>{
  const [r,b]=PRIORG[d],f=pdfGamma(r,b),g=pdfGamma(r+y,b+t),X=skalaX(0,16,16,14),top=1.12*Math.max(...seq(160,i=>Math.max(f(.05+i*.1),g(.05+i*.1)))),Y=skalaY(top,150,26),nol=h=>x=>x<=0?0:h(x),m=(r+y)/(b+t)
  const s=isi(daerah(nol(g),0,16,X,Y,320),MUDA)+lekuk(garis(nol(f),0,16,X,Y,260),'var(--quiet)',PUTUS)+lekuk(garis(nol(g),0,16,X,Y,320))+sumbu(X,150,[0,4,8,12,16])+ruas(X(m),26,X(m),150,'var(--rust)',PUTUS)+label(X(m),16,'Rata-rata '+num(m))
  return [svg(W,174,s,`Dugaan baru Gamma ${r+y} dan ${b+t}, rata-rata ${num(m)} bus per jam`)+hint('Laju dalam bus per jam. Garis putus-putus adalah dugaan awal. Tinggi gambar disesuaikan.')+metrics(['Dugaan awal',num(r/b),'bus per jam'],['Data',num(y/t),'bus per jam'],['Dugaan baru',num(m),'bus per jam']),`Dugaan barunya Gamma(${r} + ${y}, ${b} + ${t}) = Gamma(${r+y}, ${b+t}). Rata-ratanya ${r+y} ÷ ${b+t} ${kira(m)} bus per jam.`]
}])

// ---------------------------------------------------------------- 8.5
// Share of time at the bank when the total is known. Two people at the bank, three at the post office.
const bentukPorsi=(m,t)=>w=>w*(1-w)**2*Math.exp(m?t*w/10:0)
const rataPorsi=(m,t)=>{const f=bentukPorsi(m,t);return integral(w=>w*f(w),0,1)/integral(f,0,1)}
define('porsi','8.5',0,'Bagian bank','Kalau totalnya makin lama, apakah bagian bank ikut naik?','Pilih rata-rata waktu layanan di bank dan total antrenya. Ada 2 orang sebelum giliranmu di bank dan 3 orang di kantor pos. Di kantor pos rata-ratanya tetap 5 menit per orang. Kurva menunjukkan bagian waktu di bank untuk total itu.',[
  [{m:0,t:10},'Sama cepat, total 10 menit','Dari hari-hari dengan total 10 menit, rata-rata 40% waktunya habis di bank. Itu rata-rata 4 menit.','Naikkan totalnya ke 60 menit'],
  [{m:0,t:60},'Sama cepat, total 60 menit','Waktu di bank naik menjadi rata-rata 24 menit, tapi bagiannya tetap 40%. Kurvanya tidak berubah sama sekali.','Buat bank rata-rata 10 menit per orang'],
  [{m:1,t:60},'Bank lebih lambat, total 60 menit','Dari hari-hari dengan total 60 menit, rata-rata bagian bank sekarang sekitar 63,8%. Kalau antreannya selama itu, bank yang lambat lebih mungkin menjadi penyebabnya.','Turunkan totalnya ke 10 menit'],
  [{m:1,t:10},'Bank lebih lambat, total 10 menit','Dari hari-hari dengan total 10 menit, rata-rata bagian bank hanya sekitar 44,1%. Jadi sekarang total antre memberi petunjuk tentang bagian bank.']
],()=>[pick('m','Rata-rata per orang di bank',['5 menit','10 menit'])+range('t','Total antre',10,60,10,' menit',5),({m,t})=>{
  const f=bentukPorsi(m,t),luas=integral(f,0,1),g=w=>f(w)/luas,X=skalaX(0,1,18,22),Y=skalaY(2.7,140,24),r=rataPorsi(m,t)
  const s=isi(daerah(g,0,1,X,Y,160),MUDA)+lekuk(garis(g,0,1,X,Y,160))+sumbuPersen(X,140)+ruas(X(r),24,X(r),140,'var(--rust)',PUTUS)+label(X(r),15,'Rata-rata '+pct(r,1))
  return [svg(W,164,s,`Untuk total ${t} menit, rata-rata bagian waktu di bank ${tulisP(r)}`)+hint('Bagian waktu di bank')+metrics(['Bagian di bank',pct(r,1),'rata-rata'],['Waktu di bank',num(r*t,1)+' menit','rata-rata']),m?`Waktu layanan di bank rata-rata 10 menit per orang, dan di kantor pos rata-rata 5 menit. Untuk total ${t} menit, rata-rata bagian bank ${pct(r,1)}. Angka ini naik kalau totalnya naik.`:`Waktu layanan di kedua tempat rata-rata 5 menit per orang. Bagian bank mengikuti Beta(2, 3), jadi rata-ratanya 40% untuk total berapa pun. Rata-rata waktu di bank ${num(t)} × 40% = ${num(.4*t)} menit.`]
}])

define('hariantre','8.5',1,'300 hari antre','Apakah hari yang lama punya bagian bank yang berbeda?','Satu titik adalah satu hari di simulasi. Ke kanan berarti total antrenya lebih lama, dan ke atas berarti bagian waktu di bank lebih besar. Geser batas totalnya untuk membandingkan hari yang singkat dan hari yang lama.',[
  [{m:0,l:25},'Rata-rata per orang sama','Rata-rata bagian bank di kedua kelompok berdekatan. Selisih kecil muncul karena ini 300 hari acak. Menurut hitungan, keduanya 40%.','Buat bank lebih lambat'],
  [{m:1,l:25},'Bank rata-rata 10 menit per orang','Sekarang titik di kanan cenderung lebih tinggi. Hari yang lama punya bagian bank yang lebih besar.','Naikkan batas totalnya ke 40 menit'],
  [{m:1,l:40},'Batasnya 40 menit','Bedanya masih terlihat. Jadi saat lajunya berbeda, total dan bagiannya tidak saling bebas.']
],()=>{
  const ambil=n=>seq(300,()=>[-Math.log(n())-Math.log(n()),-Math.log(n())-Math.log(n())-Math.log(n())])
  let data=ambil(acakan(852))
  return [pick('m','Rata-rata per orang di bank',['5 menit','10 menit'])+range('l','Batas total',10,50,25,' menit',5)+button('ulang','Undi 300 hari lagi'),({m,l},aksi)=>{
    if(aksi==='ulang')data=ambil(sembarang())
    const hari=data.map(([a,b])=>{const x=(m?10:5)*a,y=5*b;return [x+y,x/(x+y)]}),X=skalaX(0,80,44,12),Y=v=>146-v*120
    const A=hari.filter(d=>d[0]<=l).map(d=>d[1]),B=hari.filter(d=>d[0]>l).map(d=>d[1]),luar=hari.filter(d=>d[0]>80).length
    let s=kotak(X(0),26,X(l)-X(0),120,'#eef5f1')+hari.map(([t,w])=>titik(X(Math.min(80,t)),Y(w),2.3,t<=l?'var(--green)':'var(--rust)','opacity=".7"')).join('')+sumbu(X,146,[0,20,40,60,80])+[0,.5,1].map(v=>teks(38,Y(v)+4.5,num(100*v)+'%','var(--quiet)','end')).join('')+ruas(X(l),26,X(l),146,'var(--deep)',PUTUS)+teks(8,13,'Bagian waktu di bank','var(--deep)','start',TEBAL)
    if(A.length)s+=ruas(X(0),Y(rerata(A)),X(l),Y(rerata(A)),'var(--green)','style="stroke-width:3"')
    if(B.length)s+=ruas(X(l),Y(rerata(B)),X(80),Y(rerata(B)),'var(--rust)','style="stroke-width:3"')
    return [svg(W,170,s,`Rata-rata bagian bank ${A.length?tulisP(rerata(A)):'tidak ada'} untuk hari singkat dan ${B.length?tulisP(rerata(B)):'tidak ada'} untuk hari lama`)+hint('Total antre (menit). Garis tebal adalah rata-rata tiap kelompok.')+metrics([`Sampai ${l} menit`,A.length?pct(rerata(A),1):'belum ada',A.length+' hari'],[`Lebih dari ${l} menit`,B.length?pct(rerata(B),1):'belum ada',B.length+' hari']),`${m?'Rata-rata waktu per orang di kedua tempat berbeda, jadi total dan bagiannya tidak saling bebas.':'Rata-rata waktu per orang di kedua tempat sama. Menurut hitungan, rata-rata bagian bank 40% di setiap total.'} Angka di atas berasal dari 300 hari acak ini.${Math.min(A.length,B.length)<20?' Kelompok yang hanya berisi beberapa hari bisa meleset jauh dari hitungan.':''}${luar?` Ada ${luar} hari dengan total lebih dari 80 menit. Titiknya ditaruh di tepi kanan.`:''}`]
  }]
})

define('betabinom','8.5',4,'Beta-Binomial','Apa bedanya tahu p dan hanya menduga p?','Ada 10 percobaan. Batang hijau adalah peluang banyak keberhasilan kalau p belum diketahui dan dugaannya Beta(a, b). Titik jingga adalah Binomial dengan p tepat di rata-rata dugaan itu.',[
  [{r:50,s:2},'Dugaannya rata','Dugaan awalnya Beta(1, 1). Semua hasil dari 0 sampai 10 punya peluang yang sama, 1/11. Untuk p yang pasti 50%, hasil 5 jauh lebih mungkin daripada 0.','Perkuat dugaannya ke a + b = 10'],
  [{r:50,s:10},'Dugaannya lebih kuat','Sekarang dugaannya Beta(5, 5). Nilai p di sekitar 50% lebih masuk akal, jadi batangnya mulai mengumpul di tengah.','Perkuat lagi ke a + b = 100'],
  [{r:50,s:100},'Dugaannya sangat kuat','Dugaannya Beta(50, 50), jadi p hampir pasti dekat 50%. Batangnya sudah mirip Binomial.']
],()=>[choose('r','Rata-rata dugaan',[[20,'20%'],[50,'50%']],50)+choose('s','Kekuatan dugaan, a + b',[[2,'2'],[10,'10'],[100,'100']],2),({r,s:S})=>{
  const a=S*r/100,b=S-a,n=10,f=seq(11,k=>C(n,k)*Math.exp(logBeta(a+k,b+n-k)-logBeta(a,b))),g=seq(11,k=>bin(n,r/100,k)),X=i=>25+i*26.6,Y=skalaY(.46,150,22)
  const s=f.map((v,i)=>batang(X(i),150,Y(v),17,HIJAU,'rx="2"')+titik(X(i),Y(g[i]),4.2,'var(--rust)','stroke="#fff" stroke-width="1.2"')+teks(X(i),169,i)).join('')+ruas(10,150,W-10,150,'#879b98')+teks(W-10,15,'Titik jingga, p pasti '+r+'%','var(--rust)','end',TEBAL)
  const v1=n*r/100*(1-r/100),v2=v1*(S+n)/(S+1)
  return [svg(W,174,s,`Beta-Binomial dengan a ${num(a)} dan b ${num(b)} dibanding Binomial`)+hint('Banyak keberhasilan dari 10 percobaan')+metrics(['Simpangan baku',num(Math.sqrt(v2)),'p belum diketahui'],['Simpangan baku',num(Math.sqrt(v1)),'p pasti '+r+'%']),`Dugaannya Beta(${num(a)}, ${num(b)}). Rata-rata kedua distribusi sama, yaitu ${num(n*r/100)} keberhasilan. Yang berbeda sebarannya. Makin besar a + b, makin dekat kedua gambar.`]
}])

// ---------------------------------------------------------------- 8.6
define('limaorang','8.6',0,'Rata-rata waktu datang','Kenapa orang terakhir rata-rata datang 10 menit sebelum pukul 13.00?','Atur banyak orang. Titik menunjukkan rata-rata waktu datang orang pertama, kedua, dan seterusnya. Titik-titik itu membagi satu jam menjadi selang yang sama panjang.',[
  [{n:5,j:1},'Lima orang, yang terakhir','Lima orang membagi satu jam menjadi enam selang, termasuk sebelum orang pertama dan setelah orang terakhir. Rata-ratanya 10 menit per selang, jadi orang terakhir rata-rata datang pukul 12.50.','Lihat orang pertama'],
  [{n:5,j:0},'Lima orang, yang pertama','Orang pertama rata-rata datang pukul 12.10. Ada satu selang sebelum ia datang.','Ubah jadi 1 orang saja'],
  [{n:1,j:0},'Hanya satu orang','Satu orang membagi satu jam menjadi dua selang, rata-rata 30 menit. Orang itu sekaligus yang pertama dan yang terakhir.','Tambah jadi 11 orang'],
  [{n:11,j:0},'Sebelas orang','Ada dua belas selang, rata-rata 5 menit. Makin banyak orang, makin awal rata-rata waktu datang orang pertama.']
],()=>[range('n','Banyak orang',1,11,5,' orang')+pick('j','Yang dilihat',['Orang pertama','Orang terakhir'],1),({n,j})=>{
  const X=skalaX(0,60,18,18),g=60/(n+1),t=j?n*g:g,tepat=dekat(g,Math.round(g))
  let s=seq(n+1,i=>kotak(X(i*g)+1.5,46,X((i+1)*g)-X(i*g)-3,12,(j?i===n:i===0)?'#f3c9a8':'#dfeae5','rx="3"')).join('')+ruas(18,76,W-18,76,'#879b98','style="stroke-width:2"')+seq(n,i=>titik(X((i+1)*g),76,(j?i===n-1:i===0)?8:6,(j?i===n-1:i===0)?'var(--rust)':'var(--green)','stroke="#fff" stroke-width="1.5"')).join('')
  s+=[0,30,60].map(v=>teks(X(v),104,jam(v),'var(--quiet)',v===0?'start':v===60?'end':'middle')).join('')+label(X(t),30,'Rata-rata '+(tepat?'':'sekitar ')+jam(Math.round(t)))
  return [svg(W,112,s,`Rata-rata ${j?'orang terakhir':'orang pertama'} dari ${n} orang datang pukul ${jam(Math.round(t))}`)+hint('Selang jingga ada di ujung, '+(j?'setelah orang terakhir datang':'sebelum orang pertama datang'))+metrics(['Banyak selang',n+1],['Panjang selang',num(g)+' menit','rata-rata'],[j?'Orang terakhir':'Orang pertama',jam(Math.round(t)),tepat?'rata-rata':'rata-rata, dibulatkan']),`60 menit dibagi ${n+1} selang, jadi rata-rata panjangnya ${num(g)} menit. Waktu ini rata-rata dari banyak hari. Di satu hari tertentu, panjang selangnya bisa sangat berbeda.`]
}])

const NAMA=['Ana','Beni','Citra','Dedi','Eka']
define('undiwaktu','8.6',1,'Urutkan lima waktu','Siapa orang ketiga yang datang?','Tabel berisi waktu datang lima orang. Pilih apakah tabelnya diurutkan menurut nama atau menurut waktu. Lalu ubah waktu datang Ana dan lihat urutan siapa saja yang ikut berubah.',[
  [{v:0,a:40},'Menurut nama','Ana datang pukul 12.40. Tabel ini menunjukkan data aslinya, jadi waktunya belum berurutan.','Urutkan menurut waktu'],
  [{v:1,a:40},'Menurut waktu','Sekarang Beni yang pertama, dan Ana yang keempat. Waktu ketiga adalah 12.30, yaitu mediannya.','Majukan waktu Ana ke 12.05'],
  [{v:1,a:5},'Ana datang pukul 12.05','Ana menjadi yang pertama. Hanya waktu Ana yang diubah, tapi waktu pertama, kedua, ketiga, dan keempat semuanya ikut berubah. Mediannya sekarang 12.25.']
],()=>{
  let lain=[10,55,25,30]
  return [pick('v','Urutan tabel',['Nama','Waktu datang'])+range('a','Ana datang, menit setelah 12.00',0,60,40,' menit',5)+button('ulang','Undi empat orang lain'),({v,a},aksi)=>{
    if(aksi==='ulang'){const s=new Set();while(s.size<4)s.add(1+randomInt(59));lain=[...s]}
    const w=[a,...lain],urut=seq(5,i=>i).sort((i,j)=>w[i]-w[j]||i-j),X=skalaX(0,60,18,18),kembar=lain.some(x=>x===a),tingkat=[]
    // A name goes to the first row where it does not touch the previous name.
    const huruf=urut.map(i=>{const x=X(w[i]),r=[0,1,2,3].find(r=>tingkat[r]===undefined||x-tingkat[r]>13)??3;tingkat[r]=x;return [34,70,18,86][r]})
    let s=ruas(18,48,W-18,48,'#879b98','style="stroke-width:2"')+[0,15,30,45,60].map(m=>teks(X(m),106,jam(m),'var(--quiet)',m===0?'start':m===60?'end':'middle')).join('')
    s+=urut.map((i,k)=>titik(X(w[i]),48,k===2?8:6.5,i===0?'var(--rust)':'var(--green)','stroke="#fff" stroke-width="1.5"')+teks(X(w[i]),huruf[k],NAMA[i][0],i===0?'var(--rust)':'var(--deep)','middle',TEBAL)).join('')
    const baris=v?urut.map((i,k)=>['Ke-'+(k+1),jam(w[i]),NAMA[i]]):w.map((m,i)=>[NAMA[i],jam(m),'ke-'+(1+urut.indexOf(i))])
    return [svg(W,112,s,`Waktu datang ${w.map((m,i)=>NAMA[i]+' '+jam(m)).join(', ')}`)+grid(v?['Urutan','Waktu','Nama']:['Nama','Waktu','Urutan'],baris,v?2:urut[2]),`Orang pertama datang pukul ${jam(w[urut[0]])}, yang ketiga pukul ${jam(w[urut[2]])}, dan yang terakhir pukul ${jam(w[urut[4]])}. Baris yang ditandai adalah mediannya.${kembar?' Ana dan satu orang lain tercatat di menit yang sama karena tabelnya memakai menit bulat. Di sini Ana ditulis lebih dulu.':''}`]
  }]
})

define('sudahdatang','8.6',3,'Sudah berapa yang datang','Kapan orang ketiga sudah datang?','Ada lima orang. Pilih urutan datang, misalnya orang ketiga yang datang, siapa pun namanya. Batang menunjukkan peluang banyak orang yang sudah datang sampai waktu itu. Di batang jingga, orang dengan urutan itu sudah datang.',[
  [{j:3,x:30},'Orang ketiga, pukul 12.30','Orang ketiga sudah datang kalau ada 3, 4, atau 5 orang yang datang. Peluangnya (10 + 5 + 1) ÷ 32, tepat 50%.','Majukan waktunya ke 12.45'],
  [{j:3,x:45},'Orang ketiga, pukul 12.45','Peluang satu orang tertentu, misalnya Ana, sudah datang sekarang 75%. Peluang orang ketiga sudah datang naik menjadi sekitar 89,6%.','Lihat orang kelima'],
  [{j:5,x:45},'Orang kelima, pukul 12.45','Hanya satu batang yang cocok, yaitu kelima orang sudah datang. Peluangnya 0,75⁵, sekitar 23,7%.']
],()=>[range('j','Urutan datang ke-',1,5,3)+range('x','Menit setelah pukul 12.00',0,60,30,' menit',5),({j,x})=>{
  const q=x/60,f=seq(6,k=>bin(5,q,k)),p=sum(f.slice(j))
  return [hist(f,{active:seq(6-j,i=>i+j),limit:Math.max(.42,...f),title:'Peluang banyak orang yang sudah datang'})+metrics(['Ana sudah datang',pct(q),'satu orang tertentu'],[`Orang ke-${j} sudah datang`,pct(p),`${j===5?'kelima orang':`paling sedikit ${j} orang`}`]),`Sampai pukul ${jam(x)}, banyak orang yang sudah datang mengikuti Bin(5, p) dengan p = ${x}/60. Orang ke-${j} sudah datang kalau banyaknya paling sedikit ${j}. ${j===5?'Hanya ada satu kemungkinan, yaitu kelimanya sudah datang.':'Jumlahkan batang jingganya.'}`]
}])

define('kurvaurut','8.6',5,'Kurva lima urutan','Di sekitar pukul berapa orang ke-j paling sering datang?','Ada lima kurva, satu untuk setiap urutan datang. Pilih satu urutan untuk menonjolkan kurvanya. Bagian kurva yang tinggi menandai rentang waktu yang lebih sering terjadi. Waktu diukur dari pukul 12.00 sampai 13.00.',[
  [{j:1},'Orang pertama','Kurvanya Beta(1, 5), paling tinggi di pukul 12.00. Rata-ratanya 12.10.','Lihat orang ketiga'],
  [{j:3},'Orang ketiga','Kurvanya Beta(3, 3), simetris di pukul 12.30.','Lihat orang kelima'],
  [{j:5},'Orang kelima','Kurvanya Beta(5, 1), paling tinggi di pukul 13.00. Rata-ratanya 12.50, lebih awal dari puncaknya.']
],()=>[range('j','Urutan datang ke-',1,5,3),({j})=>{
  const X=skalaX(0,1,20,20),Y=skalaY(5.2,146,24),f=pdfBeta(j,6-j),r=j/6,sd=Math.sqrt(j*(6-j)/7)/6
  const s=seq(5,i=>i+1===j?'':lekuk(garis(pdfBeta(i+1,5-i),0,1,X,Y,120),'#b9cdc5')).join('')+isi(daerah(f,0,1,X,Y,160),'#9fd0c0','opacity=".7"')+lekuk(garis(f,0,1,X,Y,160))+sumbu(X,146,[0,.25,.5,.75,1],v=>jam(60*v))+ruas(X(r),24,X(r),146,'var(--rust)',PUTUS)+label(X(r),15,'Rata-rata '+jam(10*j))
  return [svg(W,170,s,`Kurva waktu datang orang ke-${j}, rata-rata pukul ${jam(10*j)}`)+metrics(['Rata-rata',jam(10*j)],['Simpangan baku',num(60*sd,1)+' menit']),`Waktu datang orang ke-${j} dari lima, dalam jam setelah pukul 12.00, mengikuti Beta(${j}, ${6-j}). Rata-ratanya ${j}/6 jam, yaitu ${10*j} menit setelah pukul 12.00.`]
}])

// ---------------------------------------------------------------- 8.7
define('dicatat','8.7',0,'Pilih yang dicatat','Dua waktu antre, empat hal yang bisa dicatat','Atur lama kedua antrean hari ini, lalu pilih apa yang dicatat. Titik jingga adalah hasil hari ini. Kurva menunjukkan hasil dari banyak hari, kalau setiap antrean rata-rata 10 menit.',[
  [{r:0,x:4,y:12},'Catat totalnya','Hari ini 4 + 12 = 16 menit. Dari banyak hari, rata-ratanya 20 menit.','Catat yang lebih lama'],
  [{r:3,x:4,y:12},'Catat yang lebih lama','Antreannya tidak berubah. Yang dicatat sekarang 12 menit. Rata-rata yang lebih lama 15 menit, bukan 10.','Catat yang lebih singkat'],
  [{r:2,x:4,y:12},'Catat yang lebih singkat','Sekarang yang dicatat 4 menit, dengan rata-rata 5 menit. Jumlahkan dengan 15 tadi, dan hasilnya 20, sama dengan rata-rata total.','Catat bagian antrean pertama'],
  [{r:1,x:4,y:12},'Catat bagian antrean pertama','4 dari 16 menit sama dengan 25%. Dari banyak hari, bagian ini tersebar merata dari 0% sampai 100%.']
],()=>[pick('r','Yang dicatat',['Total','Bagian pertama','Lebih singkat','Lebih lama'])+range('x','Antrean pertama',1,40,4,' menit')+range('y','Antrean kedua',1,40,12,' menit'),({r,x,y})=>{
  const nilai=[x+y,x/(x+y),Math.min(x,y),Math.max(x,y)][r],rata=[20,.5,5,15][r],nama=['Total','Bagian pertama','Yang lebih singkat','Yang lebih lama'][r]
  const f=[t=>.01*t*Math.exp(-t/10),()=>1,t=>.2*Math.exp(-t/5),t=>.2*Math.exp(-t/10)*(1-Math.exp(-t/10))][r],ujung=r===1?1:80,X=skalaX(0,ujung,18,22),Y=skalaY([.042,1.35,.21,.056][r],146,30),tulis=v=>r===1?pct(v,1):num(v)+' menit'
  const s=isi(daerah(f,0,ujung,X,Y,200),MUDA)+lekuk(garis(f,0,ujung,X,Y,200))+(r===1?sumbuPersen(X,146):sumbu(X,146,[0,20,40,60,80]))+ruas(X(rata),30,X(rata),146,'var(--quiet)',PUTUS)+label(X(rata),20,'Rata-rata '+tulis(rata),'var(--quiet)')+titik(X(nilai),146,6.5,'var(--rust)','stroke="#fff" stroke-width="1.5"')
  const cara=[`${x} + ${y} = ${x+y} menit`,`${x} ÷ ${x+y} = ${pct(nilai,1)}`,`yang lebih singkat dari ${x} dan ${y} adalah ${nilai} menit`,`yang lebih lama dari ${x} dan ${y} adalah ${nilai} menit`][r]
  return [svg(W,170,s,`${nama} hari ini ${r===1?tulisP(nilai):nilai+' menit'}. Rata-ratanya ${r===1?tulisP(rata):rata+' menit'}`)+hint(r===1?'Bagian waktu di antrean pertama':'Waktu dalam menit')+metrics(['Hari ini',tulis(nilai)],['Rata-rata',tulis(rata)]),`Hari ini ${cara}. Distribusinya ${['Gamma(2, 1/10)','Unif(0, 1), sama dengan Beta(1, 1)','Expo(1/5)','tidak punya nama khusus'][r]}.`]
}])

const SIMPUL=[['HGeom',158,18],['Bin',158,78],['Beta',54,128],['Pois',262,128],['Gamma',158,178],['NBin',158,236]]
const HUBUNGAN=[
  [0,1,'HGeom dan Bin','Limit dan syarat','Kalau banyak yang diambil tetap, proporsinya tetap, dan populasinya makin besar, HGeom mendekati Bin. Sebaliknya, dua Bin yang saling bebas dengan p yang sama memberi HGeom kalau totalnya sudah diketahui. Lihat §3.9.'],
  [1,3,'Bin dan Pois','Limit dan syarat','Kalau percobaannya sangat banyak dan peluangnya sangat kecil dengan np tetap, Bin mendekati Pois. Sebaliknya, dua Pois yang saling bebas memberi Bin kalau totalnya sudah diketahui. Lihat §4.8.'],
  [1,2,'Bin dan Beta','Prior konjugat','Beta menggambarkan dugaan tentang p. Setelah melihat hasil Bin(n, p), dugaannya tetap Beta. Lihat §8.3.'],
  [3,4,'Pois dan Gamma','Proses Poisson dan prior konjugat','Banyak kejadian mengikuti Pois, dan waktu sampai kejadian ke-n mengikuti Gamma. Gamma juga menggambarkan dugaan tentang laju Pois. Lihat §8.4.'],
  [2,4,'Beta dan Gamma','Total dan bagian','Dua Gamma yang saling bebas dengan laju yang sama memberi total Gamma dan bagian Beta. Total dan bagiannya saling bebas. Lihat §8.5.'],
  [4,5,'Gamma dan NBin','Limit','NBin menghitung kegagalan sebelum keberhasilan ke-r. Kalau percobaannya makin sering, peluang berhasilnya makin kecil, dan lajunya tetap, waktu sampai keberhasilan ke-r mendekati Gamma. Lihat §8.4.']
]
define('petadistribusi','8.7',5,'Peta distribusi','Bagaimana distribusi ini saling terhubung?','Pilih satu hubungan. Garis jingga menunjukkan kedua distribusinya, dan teks di bawah menjelaskan kaitannya.',[
  [{h:2},'Bin dan Beta','Keduanya bertemu saat kita belum tahu peluang berhasil p. Data dari Bin mengubah dugaan Beta menjadi Beta yang baru.','Lihat Pois dan Gamma'],
  [{h:3},'Pois dan Gamma','Satu proses Poisson bisa dilihat dari dua sisi. Banyak kejadian dalam waktu tertentu mengikuti Pois. Waktu sampai kejadian ke-n mengikuti Gamma.','Lihat Beta dan Gamma'],
  [{h:4},'Beta dan Gamma','Waktu antre di bank dan di kantor pos masing-masing mengikuti Gamma. Bagian waktu di bank mengikuti Beta, asalkan keduanya saling bebas dan lajunya sama.']
],()=>[pick('h','Hubungan',HUBUNGAN.map(r=>r[2]),2),({h})=>{
  const [a,b,nama,jenis,isiTeks]=HUBUNGAN[h]
  let s=HUBUNGAN.map(([p,q],i)=>ruas(SIMPUL[p][1],SIMPUL[p][2],SIMPUL[q][1],SIMPUL[q][2],i===h?'var(--rust)':'#b5c8c0',`style="stroke-width:${i===h?4:2}"`)).join('')
  s+=SIMPUL.map(([n,x,y],i)=>{const on=i===a||i===b;return kotak(x-38,y-16,76,32,on?'#fbeadd':'#fff',`rx="10" stroke="${on?'var(--rust)':'#9fb5ad'}" stroke-width="1.6"`)+`<text x="${x}" y="${y+5}" font-size="14" text-anchor="middle" font-weight="650" fill="${on?'var(--rust)':'var(--deep)'}">${n}</text>`}).join('')
  return [svg(W,256,s,`Hubungan ${nama}, ${jenis}`)+metrics([nama,jenis]),isiTeks]
}])

// ---------------------------------------------------------------- 8.8
const PUTARAN=10000
define('sepuluhbola','8.8',0,'Sepuluh bola putih','Berapa bola putih di kiri bola abu-abu?','Percobaan diulang 10.000 kali. Gambar atas menunjukkan putaran pertama. Lalu pilih apa yang dilihat. Banyak bola di kiri dihitung dari semua putaran. Posisi bola abu-abu hanya diambil dari putaran yang banyak bola di kirinya sesuai pilihanmu.',[
  [{v:0,k:3},'Seberapa sering tepat 3 bola?','Setiap hasil dari 0 sampai 10 muncul di sekitar 9% putaran. Menurut hitungan, peluangnya 1/11, sekitar 9,09%.','Lihat posisi bola abu-abu'],
  [{v:1,k:3},'Kalau sudah tahu ada 3 di kiri','Grafiknya hanya memakai putaran yang hasilnya 3. Bola abu-abu cenderung ada di bagian kiri garis, rata-rata di sekitar 33 cm.','Ubah 3 bola jadi 8'],
  [{v:1,k:8},'Kalau sudah tahu ada 8 di kiri','Sekarang posisinya cenderung di kanan, rata-rata di sekitar 75 cm. Kurva jingga adalah Beta(9, 3).']
],()=>{
  const ambil=r=>{
    const p=[],x=[];let pertama
    for(let i=0;i<PUTARAN;i++){const g=r(),w=seq(10,()=>r());p.push(g);x.push(w.filter(v=>v<g).length);if(!i)pertama=w}
    return {p,x,pertama}
  }
  let d=ambil(acakan(3320))
  return [pick('v','Yang dilihat',['Banyak bola di kiri','Posisi bola abu-abu'])+range('k','Bola putih di kiri',0,10,3,' bola')+button('ulang','Ulangi 10.000 kali lagi'),({v,k},aksi)=>{
    if(aksi==='ulang')d=ambil(sembarang())
    const X=skalaX(0,1,18,18)
    let s=ruas(18,26,W-18,26,'#879b98','style="stroke-width:2"')+d.pertama.map(w=>titik(X(w),26,6,'#fff','stroke="var(--green)" stroke-width="2"')).join('')+titik(X(d.p[0]),26,7.5,'#7d8a8c','stroke="#fff" stroke-width="1.5"')+teks(18,50,`Putaran pertama, ${d.x[0]} bola putih di kiri`,'var(--quiet)','start')
    const banyak=seq(11,i=>d.x.filter(x=>x===i).length),n=banyak[k]
    if(!v){
      const Y=skalaY(.125,172,74),U=i=>25+i*26.6
      s+=banyak.map((m,i)=>batang(U(i),172,Y(m/PUTARAN),18,i===k?'var(--rust)':HIJAU,'rx="2"')+teks(U(i),191,i)).join('')+ruas(10,172,W-10,172,'#879b98')+ruas(10,Y(1/11),W-10,Y(1/11),'var(--deep)',PUTUS)
      return [svg(W,196,s,`Tepat ${k} bola putih di kiri muncul ${n} kali dari 10.000`)+hint('Banyak bola putih di kiri. Garis putus-putus adalah 1/11.')+metrics([`Tepat ${k} di kiri`,pct(n/PUTARAN),`${number(n)} dari 10.000`],['Menurut hitungan',pct(1/11),'1/11']),`Bola abu-abu bisa ada di urutan ke-1 sampai ke-11 dari kiri, dan semuanya sama mungkin. Jadi tinggi semua batang seharusnya kira-kira sama.`]
    }
    const q=d.p.filter((_,i)=>d.x[i]===k),h=seq(20,i=>q.filter(u=>Math.min(19,Math.floor(u*20))===i).length/q.length*20),f=pdfBeta(k+1,11-k),top=Math.max(puncak([f],0,1),1.08*Math.max(...h)),Y=skalaY(top,172,74)
    s+=h.map((m,i)=>kotak(X(i/20)+.6,Y(m),X(1/20)-X(0)-1.2,172-Y(m),HIJAU)).join('')+lekuk(garis(f,0,1,X,Y,160),'var(--rust)')+sumbu(X,172,[0,.25,.5,.75,1],u=>num(100*u))
    return [svg(W,196,s,`Posisi bola abu-abu di ${n} putaran dengan ${k} bola putih di kirinya`)+hint(`Posisi bola abu-abu di ${number(n)} putaran, dalam cm. Kurva jingga dari hitungan.`)+metrics(['Rata-rata posisi',num(100*rerata(q),1)+' cm','simulasi'],['Rata-rata posisi',num(100*(k+1)/12,1)+' cm','hitungan']),`Dari 10.000 putaran, hanya ${number(n)} yang punya tepat ${k} bola putih di kiri. Posisi bola abu-abu di putaran itu mengikuti Beta(${k+1}, ${11-k}), dengan rata-rata ${k+1}/12 meter.`]
  }]
})

const pdfUrut=j=>x=>10*C(9,j-1)*phi(x)*Phi(x)**(j-1)*ekor(x)**(10-j)
define('kesembilan','8.8',5,'Urutan dari sepuluh Normal','Seberapa besar angka terbesar kedua?','Satu sampel berisi sepuluh angka N(0, 1) yang diurutkan dari yang terkecil. Pilih urutan yang dicatat dari setiap sampel. Pengambilannya diulang untuk 10.000 sampel. Batang berasal dari simulasi, dan kurva jingga dari rumus.',[
  [{j:9},'Urutan kesembilan','Ini angka terbesar kedua. Rata-ratanya menurut integral sekitar 1,00.','Lihat urutan kesepuluh'],
  [{j:10},'Urutan kesepuluh','Ini angka terbesar. Rata-ratanya sekitar 1,54, lebih jauh dari 0.','Lihat urutan kelima'],
  [{j:5},'Urutan kelima','Angka ini ada di dekat tengah. Rata-ratanya sekitar −0,12, dan hasilnya lebih rapat daripada angka terbesar.']
],()=>{
  const ambil=r=>{
    const z=()=>Math.sqrt(-2*Math.log(r()))*Math.cos(2*Math.PI*r()),kolom=seq(10,()=>new Float64Array(PUTARAN))
    for(let i=0;i<PUTARAN;i++)seq(10,z).sort((a,b)=>a-b).forEach((v,j)=>kolom[j][i]=v)
    return kolom
  }
  let d=ambil(acakan(885))
  return [range('j','Urutan ke-',1,10,9)+button('ulang','Ambil 10.000 sampel lagi'),({j},aksi)=>{
    if(aksi==='ulang')d=ambil(sembarang())
    const a=[...d[j-1]],f=pdfUrut(j),X=skalaX(-3.5,3.5,14,14),lebar=.25,h=seq(28,i=>a.filter(v=>v>=-3.5+i*lebar&&v<-3.5+(i+1)*lebar).length/PUTARAN/lebar),Y=skalaY(1.18,150,24),m=rerata(a),e=integral(x=>x*f(x),-8,8)
    const v=rerata(a.map(x=>(x-m)**2)),ev=integral(x=>x*x*f(x),-8,8)-e*e
    const s=h.map((t,i)=>kotak(X(-3.5+i*lebar)+.5,Y(t),X(lebar)-X(0)-1,150-Y(t),HIJAU)).join('')+lekuk(garis(f,-3.5,3.5,X,Y,200),'var(--rust)')+sumbu(X,150,[-3,-2,-1,0,1,2,3])+ruas(X(e),24,X(e),150,'var(--deep)',PUTUS)+label(X(e),15,'Rata-rata '+e.toFixed(2).replace('.',',').replace('-','−'),'var(--deep)')
    return [svg(W,174,s,`Urutan ke-${j} dari sepuluh Normal, rata-rata simulasi ${num(m,3)}`)+metrics(['Rata-rata simulasi',num(m,3)],['Menurut integral',num(e,3)]),`Simpangan baku simulasinya ${num(Math.sqrt(v),3)}, dan menurut integral ${num(Math.sqrt(ev),3)}. Ada ${j-1} angka yang lebih kecil dan ${10-j} angka yang lebih besar di setiap sampel.`]
  }]
})
}

if(typeof document!=='undefined')init()
