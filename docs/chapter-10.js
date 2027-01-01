'use strict'
// Chapter 10. Inequalities, the law of large numbers, the central limit theorem, Chi-Square and Student-t. Everything stays inside this block.
{
const BIRU='#35708c',JINGGA='#e9955f',HIJAU='#48aa90',MUDA='#dcefe7',ABU='#d9e0dd'
const W=316

// Numbers. Minus signs use the proper character and never print -0.
const num=(x,d=2)=>number(+x.toFixed(d)||0,d).replace('-','−')
const P=x=>+x.toFixed(2)
const batas=(x,a,b)=>Math.min(b,Math.max(a,x))
const rerata=a=>sum(a)/a.length
// Standard Normal.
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
const TEPI=1e-9
const pdfGamma=(a,l)=>{const k=a*Math.log(l)-logGamma(a);return y=>{const u=Math.max(y,TEPI);return Math.exp(k+(a-1)*Math.log(u)-l*u)}}
const integral=(f,a,b,n=400)=>{
  const h=(b-a)/n
  return sum(seq(n+1,i=>(i===0||i===n?1:i%2?4:2)*f(a+h*i)))*h/3
}
const acakZ=r=>Math.sqrt(-2*Math.log(r()))*Math.cos(2*Math.PI*r())
const acakE=r=>-Math.log(r())
// Many small dots in one path keep the picture light.
const taburan=(a,warna,r=3)=>a.length?`<path d="${a.map(([x,y])=>`M${P(x)} ${P(y)}h0`).join('')}" stroke="${warna}" stroke-width="${r}" stroke-linecap="round" fill="none"/>`:''
// A probability bound above 100% says nothing, so it is shown as it is and explained in the note.
const persenBatas=p=>p>1?number(100*p,1)+'%':pct(p)
const sumbuPersen=(X,y,ticks)=>sumbu(X,y,ticks,v=>num(100*v)+'%')

// ---------------------------------------------------------------- cover
const rupiah=x=>'Rp'+number(1000*x)
const kataBelanja=a=>{
  const k=Math.floor(4000/a),s=4000-k*a
  return `Kalau ${k} orang belanja ${rupiah(a)} per orang, totalnya ${rupiah(k*a)}. `+(s?`Sisanya ${rupiah(s)}, tidak cukup untuk orang ke-${k+1}.`:`Ini hanya mungkin kalau ${100-k} orang lainnya tidak membeli apa pun.`)
}
labs.belanja10=root=>{
  root.innerHTML=`<div class="kicker">Total belanja 100 orang adalah Rp4.000.000</div><div class="belanja10" role="status" aria-atomic="true"></div>${range('a','Batas belanja per orang',50,400,80,' ribu',10)}`
  const geser=$('input',root),semua=seq(36,i=>50+10*i)
  function tampil(){
    const a=+geser.value,k=Math.floor(4000/a),x0=12,u=14.6,habis=k*a/4000*292
    $('output',root).textContent=rupiah(a)
    let s=teks(x0,15,`Paling banyak ${k} orang`,'var(--rust)','start',TEBAL)
    s+=seq(100,i=>titik(x0+u/2+(i%20)*u,34+Math.floor(i/20)*u,5.2,i<k?JINGGA:'#cdd8d3')).join('')
    s+=kotak(x0,112,292,18,'#cdd8d3','rx="3"')+kotak(x0,112,habis,18,JINGGA,'rx="3"')
    s+=teks(x0,148,'Total belanja semua orang','var(--deep)','start')+teks(x0+292,148,'Rp4.000.000','var(--deep)','end')
    $('.belanja10',root).innerHTML=svg(W,154,s,`Paling banyak ${k} dari 100 orang bisa belanja ${rupiah(a)} atau lebih. Belanja mereka memakai ${rupiah(k*a)} dari Rp4.000.000`)+hint('Satu bulatan mewakili satu pengunjung. Jumlah yang sebenarnya bisa lebih sedikit.')+`<p class="rinci10"><span>${kataBelanja(a)}</span>${semua.map(v=>`<i data-t="${kataBelanja(v)}" aria-hidden="true"></i>`).join('')}</p>`
  }
  geser.oninput=tampil
  tampil()
}

// ---------------------------------------------------------------- 10.1
const SEBAR=['Paling ekstrem','Eksponensial','Merata']
define('paket','10.1',0,'Lama pengiriman','Seberapa banyak paket yang bisa terlambat?','Geser batas harinya, lalu ganti sebaran waktu pengirimannya. Rata-rata di ketiga sebaran selalu 2 hari. Warna jingga menunjukkan paket yang butuh waktu paling sedikit sebanyak batas itu.',[
  [{a:6,d:0},'Sebaran yang paling ekstrem','Sepertiga paket butuh tepat 6 hari, dan sisanya tiba saat itu juga. Rata-ratanya tepat 2 hari. Dengan rata-rata itu, tidak mungkin lebih dari sepertiga paket butuh 6 hari atau lebih.','Ganti sebarannya jadi Eksponensial'],
  [{a:6,d:1},'Sebaran Eksponensial','Rata-ratanya tetap 2 hari. Sekarang hanya sekitar 5% paket yang butuh 6 hari atau lebih. Batas atasnya tetap sepertiga.','Naikkan batas jadi 10 hari'],
  [{a:10,d:1},'Batasnya 10 hari','Batas atasnya turun menjadi 20%. Persentase yang sebenarnya turun jauh lebih cepat, menjadi sekitar 0,67%.']
],()=>[range('a','Batas waktu',3,12,6,' hari')+pick('d','Sebaran waktu pengiriman',SEBAR),({a,d})=>{
  const X=skalaX(0,14,20,14),p=[2/a,Math.exp(-a/2),Math.max(0,1-a/4)][d]
  let s=''
  if(!d){
    const Y=skalaY(1,140,34)
    s+=batang(X(0),140,Y(1-p),18,HIJAU,'rx="2"')+batang(X(a),140,Y(p),18,JINGGA,'rx="2"')+teks(X(0)+12,Y(1-p)+12,pct(1-p,0),'var(--deep)','start')+teks(X(a),Y(p)-7,pct(p,0),'var(--rust)','middle',TEBAL)
  }else{
    const f=d===1?x=>Math.exp(-x/2)/2:x=>x<=4?.25:0,Y=skalaY(.55,140,34),u=d===1?14:4
    s+=isi(daerah(f,0,u,X,Y),MUDA)+(a<u?isi(daerah(f,a,u,X,Y),JINGGA):'')+lekuk(garis(f,0,u,X,Y)+(d===2?`L${P(X(4))} 140`:''))+ruas(X(a),60,X(a),140,'var(--rust)',PUTUS)+label(X(a),53,`${a} hari atau lebih`)
  }
  s+=sumbu(X,140,[0,2,4,6,8,10,12,14])+segitiga(X(2),163)+teks(X(2)+9,174,'rata-rata 2 hari','var(--deep)','start')
  return [svg(W,180,s,`Peluang paket butuh ${a} hari atau lebih ${tulisP(p)}, batas atasnya ${tulisP(2/a)}`)+hint('Waktu pengiriman dalam hari.')+metrics(['Batas atas',pct(2/a),`2 ÷ ${a}`],['Di sebaran ini',pct(p)]),
    d===0?`Bagian paket yang butuh ${a} hari adalah 2/${a}, dan sisanya 0 hari. Rata-ratanya ${a} × (2/${a}) = 2 hari. Peluang butuh ${a} hari atau lebih tepat sama dengan batas atasnya.`:p===0?`Di sebaran ini, tidak ada paket yang butuh lebih dari 4 hari. ${a===4?'Peluang untuk tepat 4 hari juga 0.':''} Batas atasnya tetap benar, tapi jauh di atas peluang sebenarnya.`:`Batas atasnya hanya memakai rata-rata 2 hari. Di sebaran ${d===1?'Eksponensial':'merata dari 0 sampai 4 hari'}, peluangnya ${pct(p)}, jadi lebih kecil dari batas itu.`]
}])

const HARGA=[1,2,3,4],BERAT=[[2,4,6,8],[8,2,4,6],[8,6,4,2]]
define('garisnol','10.1',2,'Pasangan yang hilang','Apa yang berubah kalau pasangannya ditukar?','Di simulasi ini ada empat pembeli, dan setiap titik adalah satu pembeli. Harga dan berat di kedua buku catatan tidak berubah, hanya pasangannya. Geser kemiringan garis t, lalu lihat jarak tegak dari garis ke setiap titik.',[
  [{p:0,t:1},'Berat sebanding dengan harga','Angka beratnya selalu dua kali angka harganya, misalnya 2 kg untuk 10 ribu per kg dan 4 kg untuk 20 ribu per kg. Semua titik ada di satu garis lurus dari 0. Garis dengan t = 1 belum tepat, jadi masih ada jarak ke setiap titik.','Ubah t jadi 2'],
  [{p:0,t:2},'Garisnya mengenai semua titik','Jaraknya 0 semua. Dalam keadaan ini, rata-rata hasil kali mencapai batas atasnya, yaitu 15.','Acak pasangannya'],
  [{p:1,t:1.6},'Pasangannya diacak','Di sini t = 1,6 membuat rata-rata kuadrat jarak tegaknya paling kecil, tapi tidak 0. Rata-rata hasil kalinya turun menjadi 12. Batas atasnya tetap 15.']
],()=>[pick('p','Pasangan harga dan berat',['Sebanding','Diacak','Dibalik'])+range('t','Kemiringan garis, t',0,4,1,'',.1),({p,t})=>{
  const y=BERAT[p],xy=sum(HARGA.map((x,i)=>x*y[i]))/4,q=sum(HARGA.map((x,i)=>(y[i]-t*x)**2))/4,tb=xy/7.5,X=skalaX(0,4.6,34,12),Y=skalaY(10,158,14),ujung=Math.min(4.6,10/Math.max(t,.001))
  let s=ruas(X(0),158,X(4.6),158,'#879b98')+ruas(X(0),158,X(0),14,'#879b98')+[1,2,3,4].map(v=>teks(X(v),176,v)).join('')+[2,4,6,8].map(v=>ruas(X(0)-4,Y(v),X(0),Y(v),'#879b98')+teks(X(0)-8,Y(v)+4.5,v,'var(--quiet)','end')).join('')
  s+=ruas(X(0),Y(0),X(ujung),Y(t*ujung),'var(--green)','style="stroke-width:2.4"')
  s+=HARGA.map((x,i)=>{const g=Math.min(10,t*x);return ruas(X(x),Y(y[i]),X(x),Y(g),'var(--rust)',PUTUS)}).join('')+HARGA.map((x,i)=>titik(X(x),Y(y[i]),6,JINGGA,'stroke="#fff" stroke-width="1.5"')).join('')
  return [svg(W,182,s,`Empat pembeli dan garis dengan kemiringan ${num(t,1)}. Rata-rata hasil kali ${num(xy,1)}`)+hint('Mendatar, harga dalam puluh ribu rupiah per kg. Tegak, berat dalam kg.')+metrics(['Rata-rata kuadrat jarak tegak',num(q,2)],['Rata-rata harga × berat',num(xy,1),'batas atas 15']),
    (p===0?'Di setiap pembelian, angka berat barang dalam kg dua kali angka harga per kg dalam puluh ribu rupiah, jadi ada garis yang mengenai semua titik.':`Tidak ada garis dari 0 yang mengenai keempat titik. Rata-rata kuadrat jarak tegak paling kecil ${num(30-xy*xy/7.5,2)}, di t ${Math.abs(tb-+tb.toFixed(1))<1e-9?'=':'≈'} ${num(tb,2)}.`)+` Rata-rata uang yang dibayar per pembeli ${num(10*xy)} ribu rupiah. Dari kedua buku catatan saja, batas atasnya 150 ribu.`]
}])

// No two of n birthdays within d days, on a circle of 365 days.
const tanpaDekat=(n,d)=>{let p=1;for(let i=1;i<n;i++)p*=(365-n*d-i)/365;return Math.max(0,p)}
define('hampirsama','10.1',5,'Ulang tahun berdekatan','Seberapa jauh batasnya dari peluang sebenarnya?','Geser banyak orangnya. Garis jingga adalah batas atas dari metode momen kedua. Garis hijau adalah peluang sebenarnya bahwa tidak ada pasangan ulang tahun yang berdekatan.',[
  [{n:14,d:1},'14 orang, selisih paling banyak 1 hari','Peluang tidak ada satu pun pasangan yang berdekatan paling besar 57,21%. Nilai sebenarnya sekitar 46%. Jadi peluang ada paling sedikit satu pasangan yang berdekatan sekitar 100% − 46% = 54%.','Tambah jadi 25 orang'],
  [{n:25,d:1},'25 orang','Batas atas untuk peluang tidak ada pasangan yang berdekatan turun menjadi sekitar 29%. Nilai sebenarnya turun lebih cepat, menjadi sekitar 7%. Jadi peluang ada paling sedikit satu pasangan yang berdekatan sekitar 100% − 7% = 93%.','Hitung tanggal yang sama saja'],
  [{n:25,d:0},'25 orang, tanggalnya harus sama','Syarat pasangannya lebih ketat, jadi rata-rata banyak pasangannya lebih kecil. Peluang tidak ada pasangan naik lagi.']
],()=>[range('n','Banyak orang',2,40,14,' orang')+pick('d','Dihitung berdekatan kalau',['Tanggalnya sama','Selisih 0 atau 1 hari','Selisih 0 sampai 2 hari'],1),({n,d})=>{
  const mu=m=>C(m,2)*(2*d+1)/365,b=m=>1/(mu(m)+1),X=skalaX(2,40,40,14),Y=skalaY(1,150,16),kurva=(f,w)=>lekuk('M'+seq(39,i=>P(X(i+2))+' '+P(Y(f(i+2)))).join('L'),w),q=tanpaDekat(n,d)
  let s=[0,.25,.5,.75,1].map(v=>ruas(X(2),Y(v),X(40),Y(v),v?'#e1e8e3':'#879b98')+teks(X(2)-6,Y(v)+4.5,num(100*v)+'%','var(--quiet)','end')).join('')+[2,10,20,30,40].map(v=>teks(X(v),169,v)).join('')
  s+=ruas(X(n),16,X(n),150,'var(--quiet)',PUTUS)+kurva(b,'var(--rust)')+kurva(m=>tanpaDekat(m,d),'var(--green)')+titik(X(n),Y(b(n)),5.5,'var(--rust)','stroke="#fff" stroke-width="1.5"')+titik(X(n),Y(q),5.5,'var(--green)','stroke="#fff" stroke-width="1.5"')
  return [svg(W,176,s,`Untuk ${n} orang, batas atasnya ${tulisP(b(n))} dan peluang sebenarnya ${tulisP(q)}`)+hint('Mendatar, banyak orang. Tegak, peluang tidak ada pasangan yang berdekatan.')+metrics(['Batas atas',pct(b(n)),'garis jingga'],['Peluang sebenarnya',pct(q),'garis hijau']),`Ada ${number(C(n,2))} pasangan. Setiap pasangan berdekatan dengan peluang ${2*d+1}/365, jadi rata-rata ada ${number(C(n,2)*(2*d+1))}/365 pasangan. Batas atasnya 1 ÷ (${number(C(n,2)*(2*d+1))}/365 + 1) = 365/${number(C(n,2)*(2*d+1)+365)}.`]
}])

const LENGKUNG=[
  ['Luas, x²',x=>x*x,90,[0,25,50,75],'cembung'],
  ['Akar, √x',Math.sqrt,3.3,[0,1,2,3],'cekung'],
  ['Kebalikan, 1/x',x=>1/x,1.15,[0,.5,1],'cembung'],
  ['Log, log x',Math.log,2.5,[0,1,2],'cekung']
]
define('jensen','10.1',7,'Fungsi dan rata-rata','Mana yang lebih besar?','X bernilai 5 − s atau 5 + s, masing-masing dengan peluang 1/2. Rata-ratanya selalu 5. Bulatan jingga adalah rata-rata dari fungsi, dan bulatan hijau adalah fungsi dari rata-rata.',[
  [{g:0,s:3},'Kebun 2 meter dan 8 meter','Rata-rata luasnya 34, sedangkan kebun dengan sisi 5 meter luasnya 25. Garis antara kedua titik ada di atas kurva.','Ganti fungsinya jadi akar'],
  [{g:1,s:4},'Kurva yang melengkung ke bawah','Sekarang s = 4, jadi X bernilai 1 atau 9. Akar adalah fungsi cekung, jadi arahnya berbalik. Rata-rata dari akar 2, sedangkan akar dari rata-rata sekitar 2,24.','Hapus jarak kedua nilainya'],
  [{g:1,s:0},'X selalu bernilai 5','Kedua nilainya sama, jadi X konstan. Rata-rata dari fungsi dan fungsi dari rata-rata juga sama.']
],()=>[pick('g','Fungsi',LENGKUNG.map(f=>f[0]))+range('s','Jarak dari rata-rata, s',0,4,3,'',.5),({g,s:h})=>{
  const [nama,f,top,tik,jenis]=LENGKUNG[g],a=5-h,b=5+h,m=(f(a)+f(b))/2,X=skalaX(0,10,36,12),Y=skalaY(top,156,12),awal=g===2?1/1.15:g===3?1:0
  let s=ruas(X(0),156,X(10),156,'#879b98')+[0,2,4,6,8,10].map(v=>teks(X(v),174,v)).join('')+tik.map(v=>teks(X(0)-6,Y(v)+4.5,num(v,1),'var(--quiet)','end')+(v?ruas(X(0),Y(v),X(10),Y(v),'#e6ece8'):'')).join('')
  s+=ruas(X(5),12,X(5),156,'var(--quiet)',PUTUS)+lekuk(garis(f,awal,Math.min(10,g?10:Math.sqrt(top)),X,Y,160))
  if(h)s+=ruas(X(a),Y(f(a)),X(b),Y(f(b)),'var(--rust)','style="stroke-width:2.2"')+[a,b].map(v=>titik(X(v),Y(f(v)),4.5,'#fff','stroke="var(--rust)" stroke-width="2"')).join('')
  s+=titik(X(5),Y(f(5)),6,'var(--green)','stroke="#fff" stroke-width="1.5"')+(h?titik(X(5),Y(m),6,'var(--rust)','stroke="#fff" stroke-width="1.5"'):'')
  return [svg(W,180,s,`${nama}. Rata-rata dari fungsi ${num(m,3)}, fungsi dari rata-rata ${num(f(5),3)}`)+metrics(['Rata-rata dari fungsi',num(m,3),'E(g(X))'],['Fungsi dari rata-rata',num(f(5),3),'g(E(X))']),h?`Nilai fungsinya ${num(f(a),3)} di x = ${num(a,1)} dan ${num(f(b),3)} di x = ${num(b,1)}. Rata-ratanya ${num(m,3)}. Fungsi ini ${jenis}, jadi E(g(X)) lebih ${jenis==='cembung'?'besar':'kecil'} dari g(E(X)).`:'X tidak berubah-ubah, jadi kedua angkanya sama. Jensen hanya bisa memberi beda kalau X punya lebih dari satu nilai.']
}])

define('skorlog','10.1',12,'Peluang yang kamu tulis','Apakah melebih-lebihkan keyakinan menguntungkan?','Keyakinanmu yang sebenarnya 70% untuk A, 20% untuk B, dan 10% untuk C. Geser peluang yang kamu tulis untuk A. Sisanya dibagi untuk B dan C dengan perbandingan 2 banding 1. Pembagian ini tidak sama dengan contoh 90%, 5%, dan 5% di penjelasan, jadi jangan bandingkan skornya langsung.',[
  [{r:70},'Menulis keyakinan yang sebenarnya','Rata-rata skornya paling tinggi di sini, sekitar −0,80.','Tulis 95% untuk A'],
  [{r:95},'Lebih yakin dari yang sebenarnya','Kalau A benar, skormu memang lebih tinggi. Tapi kalau B atau C yang benar, skormu turun jauh. Rata-ratanya menjadi sekitar −1,13.','Tulis 35% untuk A'],
  [{r:35},'Kurang yakin dari yang sebenarnya','Rata-rata skornya juga turun, menjadi sekitar −1,06. Menulis angka yang lebih rendah dari keyakinanmu untuk A juga menurunkan rata-ratanya.']
],()=>[range('r','Peluang yang ditulis untuk A',5,95,70,'%',5),({r})=>{
  const tulis=u=>[u,(1-u)*2/3,(1-u)/3],p=[.7,.2,.1],skor=u=>sum(tulis(u).map((v,i)=>p[i]*Math.log(v))),u=r/100,w=tulis(u),X=skalaX(0,1,40,22),Y=v=>28+(-.5-v)/2*116
  let s=[-.5,-1,-1.5,-2,-2.5].map(v=>ruas(X(0),Y(v),X(1),Y(v),'#e1e8e3')+teks(X(0)-6,Y(v)+4.5,num(v,1),'var(--quiet)','end')).join('')+sumbuPersen(X,150,[0,.25,.5,.75,1])
  s+=ruas(X(.7),22,X(.7),150,'var(--quiet)',PUTUS)+label(X(.7),15,'keyakinan sebenarnya','var(--quiet)')+lekuk('M'+seq(91,i=>.05+i*.01).map(v=>P(X(v))+' '+P(Y(skor(v)))).join('L'))+titik(X(u),Y(skor(u)),6.5,'var(--rust)','stroke="#fff" stroke-width="1.5"')
  return [svg(W,174,s,`Menulis ${r}% untuk A memberi rata-rata skor ${num(skor(u),2)}. Nilai tertinggi ${num(skor(.7),2)} di 70%`)+hint('Mendatar, peluang yang ditulis untuk A. Tegak, rata-rata skor.')+metrics(['Rata-rata skormu',num(skor(u),2)],['Paling tinggi',num(skor(.7),2),'di 70%']),`Kamu menulis ${w.map(v=>num(100*v,1)+'%').join(', ').replace(/, ([^,]+%)$/,', dan $1')}. Skormu ${num(Math.log(w[0]),2)} kalau A benar, ${num(Math.log(w[1]),2)} kalau B benar, dan ${num(Math.log(w[2]),2)} kalau C benar.`]
}])

define('pilihT','10.1',15,'Memilih t','t mana yang memberi batas paling kecil?','Z mengikuti N(0, 1). Kurvanya adalah batas Chernoff untuk P(Z ≥ a) di setiap t. Yang dihitung cuma sisi kanan. Garis hijau adalah peluang sebenarnya. Setiap garis datar 10 kali lebih kecil dari garis di atasnya.',[
  [{a:3,t:1},'t = 1','Batasnya sekitar 8,2%. Ini benar, tapi masih jauh dari peluang sebenarnya, sekitar 0,13%.','Naikkan t jadi 3'],
  [{a:3,t:3},'t sama dengan a','Di sini batasnya paling kecil, sekitar 1,1%. Turunan dari pangkatnya 0 tepat di t = a.','Naikkan t jadi 5'],
  [{a:3,t:5},'t terlalu besar','Batasnya naik lagi menjadi sekitar 8,2%. Jadi t yang besar belum tentu lebih baik.']
],()=>[range('t','Angka t',.5,6,1,'',.5)+range('a','Batas a',1,4,3,'',.5),({t,a})=>{
  const f=u=>u*u/2-a*u,X=skalaX(0,6,52,12),L=Math.LN10,Y=v=>20+Math.min(5,Math.max(0,-v/L))*26,asli=Math.log(ekor(a)),ujung=Math.min(6,2*a),b=Math.exp(f(t)),nama=['100%','10%','1%','0,1%','0,01%','0,001%']
  let s=nama.map((n,i)=>ruas(X(0),20+26*i,X(6),20+26*i,i===5?'#879b98':'#e1e8e3')+teks(X(0)-6,24.5+26*i,n,'var(--quiet)','end')).join('')+seq(7,v=>teks(X(v),168,v)).join('')
  s+=ruas(X(0),Y(asli),X(6),Y(asli),'var(--green)','style="stroke-width:2.2"')+lekuk(garis(f,0,ujung,X,Y,120),'var(--rust)')+ruas(X(a),20,X(a),150,'var(--quiet)',PUTUS)+(f(t)<=0?titik(X(t),Y(f(t)),6,'var(--rust)','stroke="#fff" stroke-width="1.5"'):'')
  return [svg(W,174,s,`Batas Chernoff di t = ${num(t,1)} adalah ${num(100*b,3)}%, peluang sebenarnya ${tulisP(ekor(a))}`)+hint('Mendatar, nilai t. Tegak, batas dan peluang.')+metrics(['Batas di t ini',b>1?'lebih dari 100%':pct(b,3)],['Peluang sebenarnya',pct(ekor(a),3),'garis hijau']),b>1?'Batasnya lebih dari 100%, jadi tidak memberi informasi. Coba t yang lebih dekat dengan a.':t===a?`t sama dengan a, jadi ini batas terkecil dari cara Chernoff, yaitu e pangkat −${num(a*a/2,3)}. Nilainya masih ${num(b/ekor(a),1)} kali peluang sebenarnya.`:`Batas terkecilnya ${pct(Math.exp(-a*a/2),3)}, di t = ${num(a,1)}. ${t<a?'Coba naikkan t.':'Coba turunkan t.'}`]
}])

define('tigabatas','10.1',16,'Tiga batas untuk Normal','Batas mana yang paling dekat?','Geser a untuk melihat peluang ¦Z¦ lebih dari a. Semakin ke kanan letak titiknya, semakin kecil nilainya. Setiap garis tegak 1.000 kali lebih kecil dari garis di kirinya.'.replaceAll('¦','|'),[
  [{a:3},'Di a = 3','Peluang sebenarnya sekitar 0,27%. Markov memberi 27%, hampir 100 kali lipatnya. Chernoff paling dekat.','Turunkan a jadi 1'],
  [{a:1},'Di a = 1','Chebyshev memberi tepat 100%, dan Chernoff malah lebih dari 100%. Batas seperti itu tidak memberi informasi, karena peluang memang tidak pernah lebih dari 100%. Di sini hanya Markov yang berguna.','Naikkan a jadi 5'],
  [{a:5},'Di a = 5','Chernoff turun sangat cepat. Markov dan Chebyshev turun jauh lebih lambat daripada peluang sebenarnya. Selisihnya memang mengecil, tapi perbandingannya dengan peluang sebenarnya makin besar.']
],()=>[range('a','Nilai a',.5,5,3,'',.5),({a})=>{
  const v=[['Markov',Math.sqrt(2/Math.PI)/a],['Chebyshev',1/a**2],['Chernoff',2*Math.exp(-a*a/2)],['Sebenarnya',2*ekor(a)]],X=p=>108-Math.log10(p)*20.5,tik=[1,1e-3,1e-6]
  let s=tik.map(t=>ruas(X(t),14,X(t),150,'#d5dfda')+teks(X(t),168,num(100*t,4)+'%')).join('')
  s+=v.map(([n,p],i)=>{const y=32+32*i,w=i===3?'var(--green)':'var(--rust)';return teks(6,y+4.5,n,'var(--deep)','start',i===3?TEBAL:'')+titik(X(p),y,6.5,w,'stroke="#fff" stroke-width="1.5"')+teks(W-4,y+4.5,p>=1?number(100*p,0)+'%':pct(p,p<1e-4?5:p<.01?3:1),w,'end',TEBAL)}).join('')
  const terbaik=v.slice(0,3).reduce((x,y)=>y[1]<x[1]?y:x)
  return [svg(W,174,s,v.map(([n,p])=>n+' '+num(100*p,5)+'%').join(', '))+metrics(['Batas paling kecil',terbaik[1]>=1?'tidak ada':terbaik[0]],['Dibanding sebenarnya',terbaik[1]>=1?'−':num(terbaik[1]/v[3][1],1)+' kali']),terbaik[1]>=1?'Ketiga batas paling sedikit 100%, jadi tidak memberi informasi. Peluang sebenarnya '+pct(v[3][1])+'.':`Ketiganya batas atas yang benar. Di a = ${num(a,1)}, ${terbaik[0]} yang paling kecil. ${v[2][1]>1?'Batas Chernoff lebih dari 100%, jadi tidak berguna di sini.':'Peluang sebenarnya tidak pernah lebih besar dari batas mana pun.'}`]
}])

// ---------------------------------------------------------------- 10.2
define('lintasan','10.2',0,'Enam orang melempar koin','Apakah proporsinya menuju 50%?','Setiap garis adalah satu orang yang terus melempar koin seimbang. Geser sampai lemparan ke berapa garisnya ditampilkan.',[
  [{n:20},'Baru 20 lemparan','Proporsinya masih melompat-lompat. Satu hasil saja masih bisa menggeser garisnya cukup jauh.','Lanjut sampai 100 lemparan'],
  [{n:100},'Setelah 100 lemparan','Garisnya mulai merapat ke 50%. Simpangan baku proporsinya sekarang 5 poin persentase.','Lanjut sampai 500 lemparan'],
  [{n:500},'Setelah 500 lemparan','Simpangan bakunya tinggal sekitar 2,2 poin persentase. Garis setiap orang masih naik turun dan sesekali menjauh, tapi sekarang semuanya sudah dekat dengan 50%.']
],()=>{
  const ambil=r=>seq(6,()=>{let a=0;return seq(500,i=>{a+=r()<.5;return a/(i+1)})}),W6=['#35708c','#e9955f','#48aa90','#9a6bb0','#b5623b','#5f7f3b']
  let d=ambil(acakan(1021))
  return [range('n','Sampai lemparan ke-',10,500,20,'',10)+button('ulang','Enam orang lain'),({n},aksi)=>{
    if(aksi==='ulang')d=ambil(sembarang())
    const ujung=[50,100,250,500].find(v=>v>=n),X=skalaX(0,ujung,40,16),Y=skalaY(1,150,14),beda=d.map(a=>Math.abs(a[n-1]-.5))
    let s=[0,.25,.5,.75,1].map(v=>ruas(X(0),Y(v),X(ujung),Y(v),v===.5?'var(--deep)':'#e1e8e3',v===.5?PUTUS:'')+teks(X(0)-6,Y(v)+4.5,num(100*v)+'%','var(--quiet)','end')).join('')+seq(6,i=>i*ujung/5).map(v=>teks(X(v),169,v)).join('')
    s+=d.map((a,i)=>jalur('M'+a.slice(0,n).map((p,j)=>P(X(j+1))+' '+P(Y(p))).join('L'),`fill="none" stroke="${W6[i]}" stroke-width="1.7" stroke-linejoin="round"`)).join('')
    return [svg(W,176,s,`Proporsi angka enam orang sampai lemparan ke-${n}`)+hint('Mendatar, banyak lemparan. Tegak, proporsi angka. Skala mendatarnya ikut melebar.')+metrics(['Dalam 5 poin dari 50%',beda.filter(v=>v<.05+1e-9).length+' dari 6 orang'],['Yang paling jauh',num(100*Math.max(...beda),1),'poin persentase']),`Di lemparan ke-${n}, proporsi keenam orang itu ${[...d].map(a=>a[n-1]).sort((a,b)=>a-b).map(v=>num(100*v,0)+'%').join(', ').replace(/, ([^,]+%)$/,', dan $1')}.`]
  }]
})

// Exact probability that the share of heads misses 50% by more than e percentage points. Only whole numbers are compared.
const meleset=(n,e)=>sum(seq(n+1,k=>Math.abs(2*k-n)*50>n*e?bin(n,.5,k):0))
define('luarbatas','10.2',2,'Meleset lebih dari batas','Seberapa cepat peluangnya mengecil?','Grafiknya menunjukkan sebaran proporsi angka untuk banyak orang yang masing-masing melempar n kali. Warna jingga adalah bagian yang meleset lebih dari jarak yang dipilih.',[
  [{n:100,e:1},'100 lemparan, jarak 10 poin','Meleset lebih dari 10 poin persentase berarti proporsinya di bawah 40% atau di atas 60%. Menurut Chebyshev, peluangnya untuk satu orang paling besar 25%. Peluang sebenarnya sekitar 3,5%.','Tambah jadi 300 lemparan'],
  [{n:300,e:1},'300 lemparan, jarak 10 poin','Batasnya turun menjadi sekitar 8,3%. Peluang sebenarnya tinggal sekitar 0,04%.','Persempit jaraknya jadi 5 poin'],
  [{n:300,e:0},'300 lemparan, jarak 5 poin','Jaraknya lebih ketat, jadi peluangnya naik lagi. Kalau lemparannya terus ditambah, peluang ini juga menuju 0.']
],()=>[range('n','Banyak lemparan, n',20,500,100,'',20)+pick('e','Jarak dari 50%',['5 poin persentase','10 poin persentase'],1),({n,e})=>{
  const j=[5,10][e],p=meleset(n,j),b=.25/(n*(j/100)**2),X=skalaX(.2,.8,16,16),k0=Math.ceil(.2*n-1e-9),k1=Math.floor(.8*n+1e-9),q=seq(k1-k0+1,i=>bin(n,.5,k0+i)),top=Math.max(...q)*1.08,Y=skalaY(top,140,22),l=(X(.8)-X(.2))/(.6*n)
  let s=q.map((v,i)=>{const k=k0+i;return v/top<.002?'':kotak(X(k/n)-l/2+.15*Math.min(1,l/3),Y(v),l-.3*Math.min(1,l/3),140-Y(v),Math.abs(2*k-n)*50>n*j?JINGGA:HIJAU)}).join('')
  s+=sumbuPersen(X,140,[.2,.3,.4,.5,.6,.7,.8])+[.5-j/100,.5+j/100].map(v=>ruas(X(v),22,X(v),140,'var(--rust)',PUTUS)+label(X(v),15,num(100*v)+'%')).join('')
  return [svg(W,164,s,`Dari ${n} lemparan, peluang meleset lebih dari ${j} poin ${tulisP(p)}`)+hint('Gambar hanya memuat proporsi 20% sampai 80%, tapi peluangnya dihitung dari semua kemungkinan. Bagian jingga yang sangat kecil bisa tidak terlihat.')+metrics(['Batas Chebyshev',persenBatas(b)],['Peluang sebenarnya',pct(p),'hitungan tepat']),`${b>=1?'Batasnya paling sedikit 100%, jadi belum memberi informasi. Tambah lemparannya.':`Batasnya ¼ ÷ (${n} × ${num(j/100)}²) = ${pct(b)}.`} Simpangan baku proporsinya ${num(50/Math.sqrt(n),1)} poin persentase.`]
}])

define('tenggelam','10.2',5,'Setelah lima angka berturut-turut','Kenapa proporsinya kembali mendekati 50%?','Lima lemparan pertama sudah keluar angka semua. Geser banyak lemparan berikutnya. Kurva hijau adalah rata-rata proporsi, dan garis jingga adalah satu contoh lanjutan lemparannya.',[
  [{m:0},'Baru lima lemparan','Proporsi angkanya 100%. Peluang gambar di lemparan berikutnya tetap 50%.','Lempar 15 kali lagi'],
  [{m:15},'15 lemparan lagi','Rata-rata ada 7,5 angka dari 15 lemparan baru. Rata-rata proporsinya turun menjadi 62,5%.','Lempar sampai 95 kali lagi'],
  [{m:95},'95 lemparan lagi','Rata-rata proporsinya tinggal 52,5%. Rata-rata kelebihan angkanya tetap 2,5, sama seperti di awal.']
],()=>{
  const ambil=r=>{let a=5;return [1,...seq(195,i=>{a+=r()<.5;return a/(6+i)})]}
  let d=ambil(acakan(1025))
  return [range('m','Lemparan berikutnya',0,195,0,' kali',5)+button('ulang','Contoh lanjutan lain'),({m},aksi)=>{
    if(aksi==='ulang')d=ambil(sembarang())
    const f=v=>(5+v/2)/(5+v),X=skalaX(0,195,42,12),Y=skalaY(1,150,18),angka=Math.round(d[m]*(5+m))
    let s=[0,.25,.5,.75,1].map(v=>ruas(X(0),Y(v),X(195),Y(v),v===.5?'var(--deep)':'#e1e8e3',v===.5?PUTUS:'')+teks(X(0)-6,Y(v)+4.5,num(100*v)+'%','var(--quiet)','end')).join('')+[0,50,100,150,195].map(v=>teks(X(v),169,v)).join('')
    if(m)s+=jalur('M'+d.slice(0,m+1).map((p,i)=>P(X(i))+' '+P(Y(p))).join('L'),'fill="none" stroke="var(--rust)" stroke-width="1.7" stroke-linejoin="round"')+lekuk(garis(f,0,m,X,Y))
    s+=titik(X(m),Y(f(m)),5.5,'var(--green)','stroke="#fff" stroke-width="1.5"')
    return [svg(W,176,s,`Setelah ${m} lemparan lagi, rata-rata proporsi angka ${tulisP(f(m))}`)+hint('Mendatar, lemparan setelah lima yang pertama. Tegak, proporsi angka dari semua lemparan.')+metrics(['Rata-rata proporsi',pct(f(m))],['Rata-rata kelebihan angka','2,5','dibanding separuh lemparan']),m?`Rata-rata ada 5 + ${num(m/2,1)} = ${num(5+m/2,1)} angka dari ${5+m} lemparan. Di contoh ini ada ${angka} angka, atau ${pct(d[m],1)}.`:'Kelima lemparan keluar angka. Separuh dari 5 adalah 2,5, jadi banyak angkanya 2,5 lebih besar dari separuh lemparan. Ini bukan selisih antara banyak angka dan banyak gambar.']
  }]
})

const BAWAH=[['Lonceng, e pangkat −x²',x=>Math.exp(-x*x),.746824132812427],['Parabola, x²',x=>x*x,1/3]]
define('titikacak','10.2',6,'Mengukur luas dengan titik','Seberapa dekat perkiraannya?','Titiknya tersebar merata di kotak dengan luas 1. Titik hijau ada di bawah kurva. Bagian titik hijau adalah perkiraan luas daerah di bawah kurva.',[
  [{f:0,n:100},'100 titik','Dengan 100 titik, perkiraannya masih kasar. Simpangan baku perkiraan ini sekitar 0,04.','Tambah jadi 1.000 titik'],
  [{f:0,n:1000},'1.000 titik','Titiknya 10 kali lebih banyak. Simpangan bakunya turun menjadi sekitar 0,014, kira-kira sepertiga dari yang tadi.','Ganti kurvanya jadi parabola'],
  [{f:1,n:1000},'Kurva yang lain','Cara yang sama dipakai untuk parabola. Luas sebenarnya 1/3. Kamu hanya perlu tahu apakah sebuah titik ada di bawah kurva.']
],()=>{
  const ambil=r=>seq(2000,()=>[r(),r()])
  let d=ambil(acakan(1026))
  return [pick('f','Kurva',BAWAH.map(b=>b[0]))+range('n','Banyak titik',50,2000,100,'',50)+button('ulang','Tabur titik lain'),({f,n},aksi)=>{
    if(aksi==='ulang')d=ambil(sembarang())
    const [,g,luas]=BAWAH[f],X=x=>62+192*x,Y=y=>206-192*y,a=d.slice(0,n),bawah=a.filter(([x,y])=>y<=g(x)),p=bawah.length/n,sd=Math.sqrt(luas*(1-luas)/n),r=n>900?2.4:n>300?3.2:4.4
    const s=kotak(62,14,192,192,'#fff','stroke="#879b98"')+taburan(a.filter(([x,y])=>y>g(x)).map(([x,y])=>[X(x),Y(y)]),'#bcc8c3',r)+taburan(bawah.map(([x,y])=>[X(x),Y(y)]),HIJAU,r)+lekuk(garis(g,0,1,X,Y),'var(--rust)')+teks(62,224,'0')+teks(254,224,'1')+teks(54,211,'0','var(--quiet)','end')+teks(54,19,'1','var(--quiet)','end')
    return [svg(W,230,s,`${bawah.length} dari ${n} titik ada di bawah kurva`)+metrics(['Perkiraan luas',num(p,3),`${number(bawah.length)} dari ${number(n)} titik`],['Luas sebenarnya',num(luas,3)]),`${Math.abs(p-luas)<5e-4?'Perkiraannya meleset kurang dari 0,0005':`Perkiraannya meleset ${num(Math.abs(p-luas),3)}`}. Simpangan baku perkiraan dengan ${number(n)} titik adalah ${num(sd,3)}.`]
  }]
})

define('tangga','10.2',7,'Tangga dari data','Seperti apa CDF dari data?','Setiap data menaikkan tangga sebesar 1/n. Garis jingga adalah CDF sebenarnya, yaitu Eksponensial dengan rata-rata 5 menit. Empat data pertama adalah contoh tetap, dan data berikutnya diambil acak. Tombolnya mengganti semua data dengan angka acak dari Eksponensial itu.',[
  [{n:4,x:6},'Empat pembeli','Tiga dari empat pembeli menunggu paling lama 6 menit, jadi tangganya setinggi 75% di sana.','Tambah jadi 40 pembeli'],
  [{n:40,x:6},'40 pembeli','Anak tangganya lebih kecil. Bentuknya mulai mengikuti CDF yang sebenarnya.','Tambah jadi 200 pembeli'],
  [{n:200,x:6},'200 pembeli','Tangganya hampir menempel pada kurva. Simpangan baku tinggi tangga di satu titik paling besar sekitar 3,5 poin persentase.']
],()=>{
  const ambil=r=>seq(200,()=>5*acakE(r))
  let d=ambil(acakan(1027)),pertama=true
  ;[2,5,6,11].forEach((v,i)=>d[i]=v)
  return [range('n','Banyak data, n',4,200,4,'',4)+range('x','Angka x',1,15,6,' menit')+button('ulang','Ambil data lain'),({n,x},aksi)=>{
    if(aksi==='ulang'){d=ambil(sembarang());pertama=false}
    const a=d.slice(0,n).sort((u,v)=>u-v),F=t=>1-Math.exp(-t/5),k=a.filter(v=>v<=x).length,X=skalaX(0,20,40,12),Y=skalaY(1,150,16)
    let t=`M${P(X(0))} ${P(Y(0))}`
    a.forEach((v,i)=>{if(v<20)t+=`H${P(X(v))}V${P(Y((i+1)/n))}`})
    t+=`H${P(X(20))}`
    const s=[0,.25,.5,.75,1].map(v=>ruas(X(0),Y(v),X(20),Y(v),v?'#e1e8e3':'#879b98')+teks(X(0)-6,Y(v)+4.5,num(100*v)+'%','var(--quiet)','end')).join('')+[0,5,10,15,20].map(v=>teks(X(v),169,v)).join('')+ruas(X(x),16,X(x),150,'var(--quiet)',PUTUS)+lekuk(garis(F,0,20,X,Y),'var(--rust)')+lekuk(t)+titik(X(x),Y(k/n),5.5,'var(--green)','stroke="#fff" stroke-width="1.5"')
    return [svg(W,176,s,`CDF empiris dari ${n} data. Di ${x} menit tingginya ${tulisP(k/n)}`)+hint('Waktu menunggu dalam menit. Tegak, bagian data yang tidak lebih dari x.')+metrics(['Dari data',pct(k/n,1),`${k} dari ${n}`],['CDF sebenarnya',pct(F(x),1)]),`${pertama?`${n===4?'Datanya':'Empat data pertama'} 2, 5, 6, dan 11 menit. `:''}${k===0?'Tidak ada satu pun':k} dari ${n} waktu tunggu tidak lebih dari ${x} menit. ${k===n?'Tangganya sudah sampai 100% di sini.':'Sisanya lebih lama.'}`]
  }]
})

// ---------------------------------------------------------------- 10.3
define('koinlonceng','10.3',0,'Proporsi dari banyak orang','Seperti apa sebaran proporsinya?','Bayangkan banyak orang, dan setiap orang melempar koin seimbang n kali. Grafiknya menunjukkan sebaran proporsi angka mereka. Pilihan kedua mengganti angka di sumbu datar. Setiap proporsi dikurangi 50%, lalu dibagi simpangan bakunya. Untuk 100 lemparan, 45% menjadi −1 dan 55% menjadi +1, karena simpangan bakunya 5 poin persentase.',[
  [{n:100,v:0},'100 lemparan per orang','Hampir semua orang mendapat proporsi antara 40% dan 60%. Grafiknya berbentuk lonceng dengan puncak di 50%.','Tambah jadi 400 lemparan'],
  [{n:400,v:0},'400 lemparan per orang','Loncengnya makin sempit. Kalau lemparannya terus ditambah, lonceng ini makin rapat di 50% dan bentuknya sulit dilihat.','Ganti sumbunya jadi selisih ÷ simpangan baku'],
  [{n:400,v:1},'Selisih dibagi simpangan baku','Untuk 400 lemparan, simpangan bakunya 2,5 poin persentase. Jadi 47,5% ada di −1, 50% di 0, dan 52,5% di +1. Di sumbu ini lebar loncengnya tidak lagi mengecil, dan bentuknya mengikuti kurva Normal, yaitu garis hijau tua.']
],()=>[range('n','Lemparan per orang',10,400,100,' kali',10)+pick('v','Yang digambar',['Proporsi angka','Selisih ÷ simpangan baku']),({n,v})=>{
  const sd=.5/Math.sqrt(n),q=seq(n+1,k=>bin(n,.5,k)),dalam=k=>5*k>=2*n&&5*k<=3*n,p=sum(q.filter((_,k)=>dalam(k))),X=v?skalaX(-4,4,16,16):skalaX(.2,.8,16,16),kx=k=>v?(k/n-.5)/sd:k/n,l=X(kx(1))-X(kx(0)),top=v?.44:1.08*Math.max(...q),tinggi=b=>v?b*n*sd:b,Y=skalaY(top,146,18)
  let s=q.map((b,k)=>{const x=X(kx(k));return x<12||x>W-12||tinggi(b)/top<.002?'':kotak(x-l/2+Math.min(.4,l/8),Y(tinggi(b)),l-Math.min(.8,l/4),146-Y(tinggi(b)),!v&&!dalam(k)?JINGGA:HIJAU)}).join('')
  s+=v?lekuk(garis(phi,-4,4,X,Y),'var(--deep)')+sumbu(X,146,[-3,-2,-1,0,1,2,3]):sumbuPersen(X,146,[.2,.3,.4,.5,.6,.7,.8])
  return [svg(W,170,s,`Sebaran proporsi angka dari ${n} lemparan. Peluang 40% sampai 60% ${tulisP(p)}`)+hint(v?'Selisih dari 50% dalam simpangan baku. Minus berarti di bawah 50%.':'Proporsi angka. Hijau ada di antara 40% dan 60%. Tinggi puncaknya disamakan.')+metrics(['Antara 40% dan 60%',pct(p)],[v?'Simpangan baku proporsi asli':'Simpangan baku proporsi',num(100*sd,2),'poin persentase']),v?'Ini sebaran yang sama, hanya skala mendatarnya yang berbeda. Simpangan bakunya sekarang selalu 1, berapa pun banyak lemparannya.':`Simpangan baku proporsinya 50% ÷ √${n}, jadi sekitar ${num(100*sd,2)} poin persentase. Batas 40% dan 60% berjarak ${num(.1/sd,2)} simpangan baku dari 50%.`]
}])

// Distribution of the mean of n values as [position, density] bars, on the standardised axis.
const gabung=(a,b)=>{const r=new Float64Array(a.length+b.length-1);a.forEach((x,i)=>{if(x>1e-15)b.forEach((y,j)=>r[i+j]+=x*y)});return r}
const nkali=(a,n)=>{let r=null,b=a;while(n){if(n&1)r=r?gabung(r,b):b;n>>=1;if(n)b=gabung(b,b)}return r}
// Cells of Beta(0.8, 0.8). Substituting u = x^0.8 removes the spike at 0, and the other half follows by symmetry.
const selBeta=m=>{
  const g=t=>t<=0?0:integral(u=>(1-u**1.25)**-.2/.8,0,t**.8,60),G=seq(m/2+1,i=>g(i/m)),T=2*G[m/2],h=seq(m/2,i=>(G[i+1]-G[i])/T)
  return Float64Array.from([...h,...[...h].reverse()])
}
const BANYAK=[1,5,30,100],simpanBeta={}
const BENTUK=[
  {nama:'Bin(10, 0,9)',mu:9,sd:Math.sqrt(.9),q:n=>seq(10*n+1,k=>[k/n,bin(10*n,.9,k)]),l:n=>1/n,d:2},
  {nama:'Pois(2)',mu:2,sd:Math.SQRT2,q:n=>seq(Math.ceil(2*n+5*Math.sqrt(2*n))+6,k=>[k/n,pois(2*n,k)]),l:n=>1/n,d:2},
  {nama:'Expo(1)',mu:1,sd:1,f:n=>pdfGamma(n,n),d:2},
  {nama:'Beta(0,8, 0,8)',mu:.5,sd:Math.sqrt(.25/2.6),q:n=>{const m=n===1?40:n===5?60:24;return simpanBeta[n]??=[...nkali(selBeta(m),n)].map((p,i)=>[(i+n/2)/(m*n),p])},l:n=>1/((n===1?40:n===5?60:24)*n),d:3,
    // The bars use a coarse grid. These tail values come from integrating the characteristic function.
    ekor:{1:.22214594,5:.16424585,30:.15954182,100:.15891915}}
]
define('empatbentuk','10.3',2,'Empat bentuk awal','Berapa banyak data sampai mirip Normal?','Pilih distribusi data dan banyak data dalam satu sampel. Batang atau daerah hijau adalah sebaran rata-rata sampel. Garis jingga adalah Normal dengan rata-rata dan varians yang sama. Skalanya ikut diperbesar.',[
  [{d:2,n:0},'Satu data dari Expo(1)','Bentuknya miring dan jauh dari lonceng. Dengan n = 1, rata-rata sampel sama dengan datanya sendiri.','Rata-ratakan 30 data'],
  [{d:2,n:2},'Rata-rata 30 data','Bentuknya sudah mirip lonceng, tapi ekor kanannya masih sedikit lebih panjang.','Ganti datanya jadi Beta(0,8, 0,8)'],
  [{d:3,n:1},'Rata-rata 5 data dari Beta','Data aslinya paling sering muncul di kedua ujung. Untuk Beta(0,8, 0,8) ini, rata-rata dari 5 data sudah mirip Normal. Datanya simetris dan nilainya selalu di antara 0 dan 1. Simetri saja belum menjamin 5 data cukup.']
],()=>[pick('d','Distribusi satu data',BENTUK.map(b=>b.nama),2)+pick('n','Banyak data, n',BANYAK.map(String)),({d,n:i})=>{
  const b=BENTUK[d],n=BANYAK[i],s0=b.sd/Math.sqrt(n),z=x=>(x-b.mu)/s0,X=skalaX(-3.6,3.6,14,14),atas=b.mu+s0
  let s='',p,f=phi,maks=phi(0)
  if(b.q){
    const q=b.q(n),lz=b.l(n)/s0,l=(X(lz)-X(0)),t=q.map(([x,w])=>[z(x),w/lz]).filter(([u])=>u>-3.75&&u<3.75)
    maks=Math.max(maks,...t.map(a=>a[1]))
    const Y=skalaY(1.1*maks,146,16)
    s+=t.map(([u,h])=>h/maks<.002?'':kotak(Math.max(14,X(u)-l/2+Math.min(.4,l/8)),Y(h),Math.min(302,X(u)+l/2-Math.min(.4,l/8))-Math.max(14,X(u)-l/2+Math.min(.4,l/8)),146-Y(h),HIJAU)).join('')
    p=sum(q.map(([x,w])=>x>atas+1e-9?w:0))
    if(b.ekor)p=b.ekor[n]
    s+=lekuk(garis(phi,-3.6,3.6,X,Y),'var(--rust)')
  }else{
    const g=b.f(n),h=u=>{const x=b.mu+u*s0;return x<0?0:g(x)*s0},a=Math.max(-3.6,-b.mu/s0)
    maks=Math.max(maks,...seq(200,j=>h(a+(3.6-a)*j/199)))
    const Y=skalaY(1.1*maks,146,16)
    s+=isi(daerah(h,a,3.6,X,Y,200),MUDA)+lekuk((a>-3.6?`M${P(X(a))} 146L`:'M')+garis(h,a,3.6,X,Y,200).slice(1))+lekuk(garis(phi,-3.6,3.6,X,Y),'var(--rust)')
    p=1-integral(h,a,1,800)
  }
  s+=ruas(X(-3.6),146,X(3.6),146,'#879b98')+[-3,0,3].map(u=>ruas(X(u),146,X(u),150,'#879b98')+teks(X(u),165,num(b.mu+u*s0,b.d))).join('')
  return [svg(W,170,s,`Sebaran rata-rata ${n} data dari ${b.nama}, dengan kurva Normal`)+hint('Nilai rata-rata sampel. Lebar gambarnya selalu sekitar 7 simpangan baku.'+(b.ekor?' Batang untuk Beta adalah pendekatan numerik.':''))+metrics(['Lebih dari 1 simpangan baku di atas μ',pct(p,1),'rata-rata sampel'],['Menurut Normal',pct(ekor(1),1)]),`Rata-rata dari ${n} data punya nilai harapan ${num(b.mu)} dan simpangan baku ${num(s0,3)}. ${Math.abs(p-ekor(1))<.01?'Peluang ekornya sudah dekat dengan Normal.':'Peluang ekornya masih berbeda dari Normal.'}`]
}])

define('koreksi','10.3',6,'Luas satu batang','Normal atau Poisson yang lebih dekat?','Batangnya adalah Bin(40, p). Garis jingga adalah Normal dengan rata-rata dan varians yang sama. Warna jingga menunjukkan luas Normal dari k − ½ sampai k + ½.',[
  [{p:50,k:20},'p = 50%, tepat 20','Batangnya dan luas Normal di bawah kurva hampir sama. Poisson jauh lebih kecil.','Geser p jadi 90% dan k jadi 37'],
  [{p:90,k:37},'p = 90%, tepat 37','Bentuknya mulai miring, jadi Normal sedikit meleset. Poisson tidak cocok kalau p besar.','Geser p jadi 5% dan k jadi 0'],
  [{p:5,k:0},'p = 5%, tepat 0','Untuk kejadian yang jarang, Poisson lebih dekat. Normal memberi peluang untuk nilai di bawah 0, padahal nilainya tidak mungkin negatif.']
],()=>[range('p','Peluang berhasil, p',5,95,50,'%',5)+range('k','Banyak berhasil, k',0,40,20),({p:u,k})=>{
  const p=u/100,m=40*p,sd=Math.sqrt(40*p*(1-p)),q=seq(41,i=>bin(40,p,i)),f=x=>phi((x-m)/sd)/sd,top=1.12*Math.max(...q,f(m)),X=skalaX(-2,42,12,12),Y=skalaY(top,142,14),l=X(1)-X(0)
  const nr=Phi((k+.5-m)/sd)-Phi((k-.5-m)/sd),ps=pois(m,k)
  let s=q.map((v,i)=>v/top<.002?'':kotak(X(i)-l/2+.5,Y(v),l-1,142-Y(v),i===k?'#8fcbb9':MUDA)).join('')+isi(daerah(f,k-.5,k+.5,X,Y,12),JINGGA,'opacity=".75"')+lekuk(garis(f,-2,42,X,Y,160),'var(--rust)')+sumbu(X,142,[0,10,20,30,40])+segitiga(X(k),142,'var(--deep)')
  const dekat=Math.abs(nr-q[k])<Math.abs(ps-q[k])?'Normal':'Poisson',kecil=Math.max(q[k],nr,ps)<5e-5
  return [svg(W,166,s,`Peluang tepat ${k} dari 40 adalah ${tulisP(q[k])}. Normal memberi ${tulisP(nr)} dan Poisson ${tulisP(ps)}`)+metrics(['Tepat',pct(q[k])],['Normal',pct(nr),'dengan koreksi'],['Poisson',pct(ps),`rata-rata ${num(m)}`]),kecil?'Ketiganya sangat kecil di sini. Pilih k yang lebih dekat dengan tengah gambar.':`Rata-ratanya 40 × ${num(p)} = ${num(m)}, dan simpangan bakunya ${num(sd,2)}. Untuk k = ${k}, ${dekat} lebih dekat dengan peluang yang tepat.`]
}])

// Prices cover many sizes, so small ones keep three significant digits.
const harga=x=>x>=1000?number(Math.round(x)):x>=10?num(x,1):x>=.001?number(+x.toPrecision(2),6):'kurang dari 0,001'
const LN34=Math.log(3.4)
define('saham','10.3',7,'Naik 70% atau turun 50%','Ke mana kebanyakan harga bergerak?','Setiap garis tipis adalah satu kemungkinan jalur harga, mulai dari 100. Setiap garis datar 100 kali lebih besar dari garis di bawahnya. Kurva jingga adalah rata-rata harga menurut hitungan untuk semua kemungkinan jalur, bukan rata-rata 40 jalur di gambar.',[
  [{n:10},'Setelah 10 hari','Kalau semua kemungkinan jalur dirata-ratakan, harganya sekitar 259. Padahal peluang satu jalur berakhir di bawah 100 lebih dari 60%.','Lanjut sampai 30 hari'],
  [{n:30},'Setelah 30 hari','Rata-rata hitungannya sekitar 1.745. Kebanyakan jalur ada jauh di bawahnya.','Lanjut sampai 100 hari'],
  [{n:100},'Setelah 100 hari','Peluang harganya di bawah 100 sekitar 90%. Rata-ratanya sekitar 1,4 juta, karena jalur yang sangat jarang bisa bernilai luar biasa besar.']
],()=>{
  const ambil=r=>seq(40,()=>{let u=0;return [0,...seq(100,()=>u+=r()<.5)]})
  let d=ambil(acakan(1037))
  return [range('n','Banyak hari',5,100,10,' hari',5)+button('ulang','40 jalur lain'),({n},aksi)=>{
    if(aksi==='ulang')d=ambil(sembarang())
    const L=(u,t)=>2+(u*LN34-t*Math.LN2)/Math.LN10,X=skalaX(0,100,58,16),Y=v=>18+(8-batas(v,-8,8))/16*152,akhir=d.map(a=>L(a[n],n)),bawah=akhir.filter(v=>v<2-1e-9).length,p=sum(seq(n+1,k=>k*LN34<n*Math.LN2-1e-9?bin(n,.5,k):0)),rata=100*1.1**n,tengah=100*Math.exp(Math.floor(n/2)*LN34-n*Math.LN2)
    let s=[8,6,4,2,0,-2,-4,-6,-8].map(v=>ruas(X(0),Y(v),X(100),Y(v),v===2?'var(--deep)':'#e1e8e3',v===2?PUTUS:'')+(v%4===0||v===2?teks(X(0)-6,Y(v)+4.5,v===8?'100 juta':v===4?'10.000':v===2?'100':v===0?'1':v===-4?'0,0001':'10⁻⁸','var(--quiet)','end'):'')).join('')+[0,25,50,75,100].map(v=>teks(X(v),189,v)).join('')
    s+=d.map((a,i)=>jalur('M'+a.slice(0,n+1).map((u,t)=>P(X(t))+' '+P(Y(L(u,t)))).join('L'),`fill="none" stroke="${akhir[i]<2-1e-9?'#7fb9a8':'#9a6bb0'}" stroke-width="1" opacity=".8"`)).join('')
    s+=lekuk(garis(t=>2+t*Math.log10(1.1),0,n,X,Y,20),'var(--rust)')+titik(X(n),Y(2+n*Math.log10(1.1)),5,'var(--rust)','stroke="#fff" stroke-width="1.5"')
    return [svg(W,196,s,`Setelah ${n} hari, ${bawah} dari 40 jalur ada di bawah harga awal. Rata-rata harga menurut hitungan ${harga(rata)}`)+hint('Mendatar, hari. Tegak, harga. Jalur ungu berakhir di 100 atau lebih. Jalur yang lebih jauh dari batas gambar ditahan di tepinya.')+metrics(['Jalur di bawah 100',`${bawah} dari 40`,`peluangnya ${pct(p,1)}`],['Rata-rata harga',harga(rata),'menurut hitungan']),`Kalau harganya naik di ${n%2?`${(n-1)/2} dari ${n} hari`:'tepat separuh hari'}, harganya menjadi ${harga(tengah)}. Rata-rata jauh lebih besar karena ikut menghitung jalur langka yang naik sangat tinggi.`]
  }]
})

define('cauchy','10.3',8,'Rata-rata yang tidak menetap','Apa bedanya Cauchy dan Normal?','Garisnya adalah rata-rata dari semua data sampai saat itu. Ganti distribusinya dan perhatikan lompatannya.',[
  [{d:1,n:1000},'Data dari Normal baku','Rata-ratanya merapat ke 0. Satu data yang besar tidak banyak berpengaruh setelah ratusan data.','Ganti datanya jadi Cauchy'],
  [{d:0,n:1000},'Data dari Cauchy baku','Rata-ratanya sempat tenang, lalu melompat karena satu nilai yang sangat besar.','Lanjut sampai 3.000 data'],
  [{d:0,n:3000},'Data Cauchy tiga kali lebih banyak','Menambah data tidak membuat rata-ratanya menetap. Lompatan besar bisa datang kapan saja.']
],()=>{
  const ambil=r=>{const a=seq(3000,()=>{const z=acakZ(r),w=acakZ(r);return [z/w,z]});return [0,1].map(j=>{let t=0;const x=a.map(v=>v[j]);return {x,m:x.map((v,i)=>(t+=v)/(i+1))}})}
  let d=ambil(acakan(1039))
  return [pick('d','Distribusi data',['Cauchy baku','Normal baku'])+range('n','Banyak data',100,3000,1000,'',100)+button('ulang','Ambil data lain'),({d:j,n},aksi)=>{
    if(aksi==='ulang')d=ambil(sembarang())
    const {x,m}=d[j],a=m.slice(0,n),besar=Math.max(1,...a.map(Math.abs)),top=[1,2,5,10,20,50,100,200,500,1e3,1e4,1e5,1e6,1e9].find(v=>v>=besar),X=skalaX(0,3000,48,12),Y=v=>82-v/top*66,langkah=Math.max(1,Math.floor(n/600)),jauh=x.slice(0,n).reduce((u,v)=>Math.abs(v)>Math.abs(u)?v:u),iJ=x.indexOf(jauh)+1
    const titikJ=a.map((v,i)=>[i+1,v]).filter(([i])=>i%langkah===0||i===1||i===n||Math.abs(i-iJ)<2)
    let s=[-top,-top/2,0,top/2,top].map(v=>ruas(X(0),Y(v),X(3000),Y(v),v?'#e1e8e3':'var(--deep)',v?'':PUTUS)+(Math.abs(v)!==top/2?teks(X(0)-6,Y(v)+4.5,num(v,1),'var(--quiet)','end'):'')).join('')+[0,1000,2000,3000].map(v=>teks(X(v)-(v===3000?8:0),169,number(v))).join('')
    s+=lekuk('M'+titikJ.map(([i,v])=>P(X(i))+' '+P(Y(v))).join('L'),j?'var(--green)':'var(--rust)','style="stroke-width:1.8"')
    return [svg(W,176,s,`Rata-rata dari ${n} data ${j?'Normal':'Cauchy'} adalah ${num(a[n-1],3)}`)+hint('Mendatar, banyak data. Tegak, rata-rata sampai saat itu. Skala tegak menyesuaikan.')+metrics(['Rata-rata sekarang',num(a[n-1],3)],['Nilai paling ekstrem',num(jauh,1),`data ke-${number(iJ)}`]),`Nilai yang paling ekstrem ${num(jauh,1)}. Di rata-rata dari ${number(n)} data, nilai itu dibagi ${number(n)}, jadi sumbangannya ${num(jauh/n,Math.abs(jauh/n)<.1?4:2)}. ${j?'Sumbangan satu data makin kecil saat datanya bertambah.':'Untuk Cauchy, nilai yang jauh lebih ekstrem masih bisa muncul kapan saja.'}`]
  }]
})

// ---------------------------------------------------------------- 10.4
define('panah','10.4',0,'200 anak panah','Seberapa jauh jaraknya dari pusat?','Posisi mendatar dan tegak setiap anak panah masing-masing mengikuti N(0, 1) dalam cm. Geser jari-jari lingkarannya, lalu hitung anak panah yang ada di dalam.',[
  [{r:1},'Jari-jari 1 cm','Menurut hitungan, sekitar 39% anak panah ada di dalam lingkaran ini. Kebanyakan berjarak lebih dari 1 cm.','Perlebar jadi 2 cm'],
  [{r:2},'Jari-jari 2 cm','Sekitar 86% ada di dalam. Kuadrat jaraknya rata-rata 2 cm², jumlah dari 1 cm² mendatar dan 1 cm² tegak.','Perlebar jadi 3 cm'],
  [{r:3},'Jari-jari 3 cm','Hampir 99% ada di dalam. Hanya sedikit anak panah yang meleset lebih dari 3 cm.']
],()=>{
  const ambil=r=>seq(200,()=>[acakZ(r),acakZ(r)])
  let d=ambil(acakan(1041))
  return [range('r','Jari-jari lingkaran',.5,3.5,1,' cm',.5)+button('ulang','Lepaskan 200 anak panah lain'),({r},aksi)=>{
    if(aksi==='ulang')d=ambil(sembarang())
    const u=26.5,X=x=>158+u*x,Y=y=>110-u*y,di=([x,y])=>x*x+y*y<=r*r,k=d.filter(di).length,q=rerata(d.map(([x,y])=>x*x+y*y)),tampak=d.filter(([x,y])=>Math.abs(x)<5.6&&Math.abs(y)<4)
    const s=`<circle cx="158" cy="110" r="${P(u*r)}" fill="#fbeadd" stroke="var(--rust)" stroke-width="2"/>`+ruas(8,110,308,110,'#d5dfda')+ruas(158,4,158,216,'#d5dfda')+ruas(8,220,308,220,'#879b98')+taburan(tampak.filter(v=>!di(v)).map(([x,y])=>[X(x),Y(y)]),'#7d9a90',4.6)+taburan(tampak.filter(di).map(([x,y])=>[X(x),Y(y)]),'var(--rust)',4.6)+[-4,-2,0,2,4].map(v=>ruas(X(v),220,X(v),224,'#879b98')+teks(X(v),238,num(v))).join('')
    return [svg(W,242,s,`${k} dari 200 anak panah ada di dalam lingkaran dengan jari-jari ${num(r,1)} cm`)+hint('Selisih dari pusat sasaran dalam cm.')+metrics(['Di dalam lingkaran',pct(k/200,1),`${k} dari 200`],['Rata-rata kuadrat jarak',num(q,2)+' cm²','dari 200 panah']),`Menurut hitungan, peluang ada di dalam lingkaran ini 1 − e pangkat −${num(r*r/2,3)}, yaitu ${pct(1-Math.exp(-r*r/2),1)}. Rata-rata kuadrat jaraknya 2 cm².`]
  }]
})

define('bentukchi','10.4',2,'Bentuk χ²','Apa yang berubah kalau derajat bebasnya ditambah?','Geser derajat bebas n, yaitu banyak kuadrat Normal yang dijumlahkan. Garis tegak adalah rata-ratanya.',[
  [{n:1},'Satu kuadrat','Kebanyakan nilainya dekat dengan 0, tapi ekornya panjang ke kanan. Rata-ratanya 1.','Jumlahkan 5 kuadrat'],
  [{n:5},'Lima kuadrat','Puncaknya pindah ke kanan, ke 3. Rata-ratanya 5, sedikit di kanan puncaknya.','Jumlahkan 20 kuadrat'],
  [{n:20},'Dua puluh kuadrat','Bentuknya makin simetris. Ini jumlah dari banyak bagian yang i.i.d., jadi teorema limit pusat mulai terlihat.']
],()=>[range('n','Derajat bebas, n',1,30,1),({n})=>{
  const f=pdfGamma(n/2,.5),top=n===1?.9:n===2?.55:1.14*f(n-2),g=x=>Math.min(top,f(Math.max(x,1e-4))),X=skalaX(0,50,16,16),Y=skalaY(top,146,20),sd=Math.sqrt(2*n)
  const s=isi(daerah(g,0,50,X,Y,300),MUDA)+lekuk(garis(g,0,50,X,Y,300))+sumbu(X,146,[0,10,20,30,40,50])+ruas(X(n),20,X(n),146,'var(--rust)',PUTUS)+label(X(n),14,'rata-rata '+n)
  return [svg(W,170,s,`PDF chi-kuadrat dengan ${n} derajat bebas, rata-rata ${n}`)+hint(n===1?'Di dekat 0, kurvanya naik tanpa batas. Gambarnya dipotong di atas.':'Jumlah kuadrat. Tinggi puncaknya disesuaikan.')+metrics(['Rata-rata',n],['Simpangan baku',num(sd,2),`√${2*n}`]),`${n===1?'Satu kuadrat Normal baku':n===2?'Jumlah dua kuadrat':`Jumlah ${n} kuadrat`} mengikuti Gamma(${n%2?n+'/2':n/2}, 1/2).${n===2?' Ini sama dengan Expo(1/2).':''} ${n>2?`Puncaknya di ${n} − 2 = ${n-2}.`:'Kurvanya paling tinggi di dekat 0.'}`]
}])

const ULANG=5000
define('variansampel','10.4',3,'Lima bungkus kopi','Derajat bebasnya n atau n − 1?','Komputer menimbang n bungkus, menghitung (n − 1)S²/σ², lalu mengulanginya 5.000 kali. Berat bungkusnya Normal. Cocokkan batang hijaunya dengan kurva jingga.',[
  [{n:5,k:1},'Coba 5 derajat bebas','Kurvanya terlalu ke kanan dibandingkan batangnya. Rata-rata simulasinya dekat dengan 4, sedangkan rata-rata kurva ini 5.','Pakai n − 1 derajat bebas'],
  [{n:5,k:0},'Coba 4 derajat bebas','Sekarang kurvanya cocok. Lima selisih dari rata-rata selalu berjumlah 0, jadi empat selisih sudah menentukan yang kelima.','Timbang 12 bungkus'],
  [{n:12,k:0},'12 bungkus','Hal yang sama berlaku untuk n yang lain. Di sini derajat bebasnya 11.']
],()=>{
  const ambil=r=>{const v=seq(13,()=>new Float64Array(ULANG));for(let i=0;i<ULANG;i++){let s=0,q=0;for(let j=1;j<=12;j++){const z=acakZ(r);s+=z;q+=z*z;v[j][i]=Math.max(0,q-s*s/j)}}return v}
  let d=ambil(acakan(1043))
  return [range('n','Bungkus per sampel, n',2,12,5)+pick('k','Kurva χ² dengan derajat bebas',['n − 1','n'])+button('ulang','Ulangi 5.000 kali lagi'),({n,k},aksi)=>{
    if(aksi==='ulang')d=ambil(sembarang())
    const a=d[n],db=n-1+k,ujung=n<5?16:n<9?24:36,lebar=ujung/24,h=Array(24).fill(0)
    for(const v of a){const i=Math.floor(v/lebar);if(i<24)h[i]++}
    const t=h.map(v=>v/ULANG/lebar),f=pdfGamma(db/2,.5),top=1.1*Math.max(...t,db>2?f(db-2):0),X=skalaX(0,ujung,16,16),Y=skalaY(top,146,16),g=x=>Math.min(top,f(Math.max(x,1e-4)))
    const s=t.map((v,i)=>kotak(X(i*lebar)+.5,Y(v),X(lebar)-X(0)-1,146-Y(v),HIJAU)).join('')+lekuk(garis(g,0,ujung,X,Y,240),'var(--rust)')+sumbu(X,146,seq(5,i=>i*ujung/4))
    return [svg(W,170,s,`Sebaran 5.000 nilai dari sampel berisi ${n} bungkus, dengan kurva chi-kuadrat ${db} derajat bebas`)+hint('Nilai (n − 1)S²/σ², yaitu jumlah kuadrat selisih dari rata-rata sampel, dibagi σ².')+metrics(['Rata-rata simulasi',num(rerata([...a]),2)],['Rata-rata kurva',db,`${db} derajat bebas`]),k?`Kurva ini memakai ${n} derajat bebas, jadi rata-ratanya ${n}. Batangnya lebih ke kiri, karena satu derajat bebas sudah terpakai untuk menghitung rata-rata sampel.`:`Kurva ini memakai ${n} − 1 = ${n-1} derajat bebas, dan bentuknya cocok dengan batangnya.`]
  }]
})

const pdfT=n=>{const k=Math.exp(logGamma((n+1)/2)-logGamma(n/2))/Math.sqrt(n*Math.PI);return t=>k*(1+t*t/n)**(-(n+1)/2)}
const ekorT=(n,c)=>1-2*integral(pdfT(n),0,c,800)
define('ekort','10.4',5,'Ekor yang lebih tebal','Kapan Student t sudah mirip Normal?','Kurva jingga adalah Student t, dan kurva hijau adalah Normal baku. Daerah jingga adalah peluang |T| lebih dari c. Geser derajat bebas dan c.',[
  [{n:1,c:2},'Satu derajat bebas, yaitu Cauchy','Peluang |T| lebih dari 2 hampir 30%. Untuk Normal hanya sekitar 4,6%.','Naikkan jadi 5 derajat bebas'],
  [{n:5,c:2},'5 derajat bebas','Ekornya lebih tipis. Peluangnya turun menjadi sekitar 10%, masih dua kali lebih besar dari Normal.','Naikkan jadi 30 derajat bebas'],
  [{n:30,c:2},'30 derajat bebas','Kedua kurva hampir berimpit. Peluangnya sekitar 5,5%.']
],()=>[range('n','Derajat bebas',1,40,1)+range('c','Batas c',1,4,2,'',.5),({n,c})=>{
  const f=pdfT(n),p=ekorT(n,c),q=2*ekor(c),X=skalaX(-5,5,14,14),Y=skalaY(.43,146,18)
  const s=isi(daerah(f,-5,-c,X,Y),JINGGA,'opacity=".7"')+isi(daerah(f,c,5,X,Y),JINGGA,'opacity=".7"')+lekuk(garis(phi,-5,5,X,Y))+lekuk(garis(f,-5,5,X,Y),'var(--rust)')+sumbu(X,146,[-4,-2,0,2,4])+[-c,c].map(v=>ruas(X(v),96,X(v),146,'var(--rust)',PUTUS)).join('')
  return [svg(W,170,s,`Student t dengan ${n} derajat bebas. Peluang lebih dari ${num(c,1)} dari 0 adalah ${tulisP(p)}`)+metrics([`|T| lebih dari ${num(c,1)}`,pct(p),`${n} derajat bebas`],[`|Z| lebih dari ${num(c,1)}`,pct(q),'Normal baku']),`Peluang ekor Student t ${num(p/q,p/q<10?2:0)} kali peluang ekor Normal. ${n===1?'Dengan satu derajat bebas, Student t sama dengan Cauchy baku.':'Makin besar derajat bebasnya, makin dekat perbandingan ini dengan 1.'}`]
}])

// ---------------------------------------------------------------- 10.5
define('botol','10.5',0,'Rata-rata isi botol','Seberapa jauh rata-ratanya bisa meleset?','Isi botol punya simpangan baku 6 ml dan rata-rata 500 ml. Geser banyak botol dan jaraknya. Kurvanya adalah pendekatan Normal untuk rata-rata isi botol.',[
  [{n:36,d:2},'36 botol, meleset 2 ml','Simpangan baku rata-ratanya 1 ml. Apa pun bentuk distribusinya, Chebyshev menjamin peluang meleset 2 ml atau lebih paling besar 25%. Kalau 36 botol dianggap cukup untuk pendekatan Normal, peluangnya sekitar 4,6%.','Kurangi jadi 9 botol'],
  [{n:9,d:2},'9 botol, meleset 2 ml','Simpangan bakunya 2 ml, sama dengan jaraknya. Batas Chebyshev 100%, jadi tidak memberi informasi. Peluang memang tidak pernah lebih dari 100%.','Tambah jadi 144 botol'],
  [{n:144,d:2},'144 botol, meleset 2 ml','Simpangan bakunya tinggal 0,5 ml. Jarak 2 ml sekarang sama dengan 4 simpangan baku, jadi sangat jarang terjadi.']
],()=>[range('n','Banyak botol',4,144,36,' botol')+range('d','Meleset paling sedikit',1,5,2,' ml',.5),({n,d})=>{
  const sd=6/Math.sqrt(n),z=d/sd,b=1/z**2,p=2*ekor(z),X=skalaX(490,510,14,14),f=x=>phi((x-500)/sd)/sd,Y=skalaY(1.12*f(500),146,24)
  const s=isi(daerah(f,500-d,500+d,X,Y),MUDA)+isi(daerah(f,490,500-d,X,Y,140),JINGGA)+isi(daerah(f,500+d,510,X,Y,140),JINGGA)+lekuk(garis(f,490,510,X,Y,200))+sumbu(X,146,[490,495,500,505,510])+[500-d,500+d].map(v=>ruas(X(v),24,X(v),146,'var(--rust)',PUTUS)).join('')+(d>=2?[500-d,500+d].map(v=>label(X(v),16,num(v,1))).join(''):label(X(500),16,`${num(500-d,1)} sampai ${num(500+d,1)}`))
  return [svg(W,170,s,`Rata-rata ${n} botol punya simpangan baku ${num(sd,2)} ml. Batas Chebyshev ${num(100*b,2)}%, pendekatan Normal ${tulisP(p)}`)+hint('Rata-rata isi botol dalam ml. Tinggi puncaknya disamakan.')+metrics(['Simpangan baku',num(sd,2)+' ml',`6 ÷ √${n}`],['Batas Chebyshev',persenBatas(b)],['Pendekatan Normal',pct(p)]),`${num(d,1)} ml sama dengan ${num(z,2)} simpangan baku. ${b>=1?'Batas Chebyshev paling sedikit 100%, jadi tidak memberi informasi.':'Chebyshev berlaku apa pun bentuk distribusi isinya.'} Pendekatan Normal butuh botol yang cukup banyak.`]
}])

const TITIK=[['HGeom',52,22],['Bin',158,22],['Pois',264,22],['Beta',52,92],['Gamma',158,92],['NBin',264,92],['χ²',52,162],['Normal',158,162],['t',94,226],['Cauchy',222,226]]
const LAMA=[[0,1],[1,2],[1,3],[2,4],[3,4],[4,5]]
const BARU=[
  [1,7,'Bin dan Normal','Limit','Bin(n, p) adalah jumlah n Bern(p) yang saling bebas. Kalau p tetap di antara 0 dan 1 dan n membesar, bentuknya mendekati Normal. Lihat §10.3.'],
  [2,7,'Pois dan Normal','Limit','Pois(n) adalah jumlah n Pois(1) yang saling bebas. Kalau n besar, bentuknya mendekati Normal. Lihat §10.3.'],
  [4,7,'Gamma dan Normal','Limit','Gamma(n, λ) adalah jumlah n waktu tunggu Expo(λ) yang saling bebas. Kalau n besar, bentuknya mendekati Normal. Lihat §10.3.'],
  [4,6,'Gamma dan χ²','Kasus khusus','χ² dengan n derajat bebas sama dengan Gamma(n/2, 1/2). Lihat §10.4.'],
  [7,6,'Normal dan χ²','Jumlah kuadrat','Jumlahkan kuadrat dari n Normal baku yang saling bebas, dan hasilnya χ² dengan n derajat bebas. Lihat §10.4.'],
  [6,8,'χ² dan t','Penyebut','Bagi Normal baku dengan akar dari χ² yang sudah dibagi derajat bebasnya. Kalau keduanya saling bebas, hasilnya Student t. Lihat §10.4.'],
  [8,7,'t dan Normal','Limit','Kalau derajat bebasnya besar, penyebut Student t mendekati 1. Jadi distribusinya mendekati Normal baku. Lihat §10.4.'],
  [8,9,'t dan Cauchy','Kasus khusus','Student t dengan satu derajat bebas sama dengan Cauchy baku. Lihat §10.4.']
]
define('petalimit','10.5',4,'Peta distribusi','Jalan mana yang baru di bab ini?','Pilih satu hubungan. Garis jingga menunjukkan kedua distribusinya. Garis tipis adalah hubungan yang sudah dibahas di §8.7.',[
  [{h:0},'Bin dan Normal','Banyak percobaan kecil yang dijumlahkan memberi bentuk lonceng. Pois dan Gamma mengikuti alasan yang sama.','Lihat Gamma dan χ²'],
  [{h:3},'Gamma dan χ²','χ² bukan keluarga yang benar-benar baru. Ini Gamma dengan bentuk n/2 dan laju 1/2.','Lihat t dan Cauchy'],
  [{h:7},'t dan Cauchy','Student t dimulai dari Cauchy saat derajat bebasnya 1, lalu mendekati Normal saat derajat bebasnya naik.']
],()=>[pick('h','Hubungan',BARU.map(r=>r[2])),({h})=>{
  const [a,b,nama,jenis,isiTeks]=BARU[h],g=(p,q,w,l,o='')=>{
    // The link from Bin to Normal passes behind Gamma, so it bends around it.
    const [,x1,y1]=TITIK[p],[,x2,y2]=TITIK[q]
    return p===1&&q===7?`<path d="M${x1} ${y1}C${x1+74} ${y1+34} ${x1+74} ${y2-34} ${x2} ${y2}" fill="none" stroke="${w}" stroke-width="${l}" ${o}/>`:ruas(x1,y1,x2,y2,w,`style="stroke-width:${l}" ${o}`)
  }
  let s=LAMA.map(([p,q])=>g(p,q,'#cdd9d3',1.4)).join('')+BARU.map(([p,q],i)=>i===h?'':g(p,q,'#8fb3a5',2.2)).join('')+g(a,b,'var(--rust)',4)
  s+=TITIK.map(([n,x,y],i)=>{const on=i===a||i===b;return kotak(x-36,y-16,72,32,on?'#fbeadd':'#fff',`rx="10" stroke="${on?'var(--rust)':i<6?'#c3d1ca':'#8fb3a5'}" stroke-width="1.6"`)+`<text x="${x}" y="${y+5}" font-size="14" text-anchor="middle" font-weight="650" fill="${on?'var(--rust)':i<6?'var(--quiet)':'var(--deep)'}">${n}</text>`}).join('')
  return [svg(W,248,s,`Hubungan ${nama}, ${jenis}`)+metrics([nama,jenis]),isiTeks]
}])

// ---------------------------------------------------------------- 10.6
define('lingkaran','10.6',0,'Titik di persegi','Seberapa dekat perkiraan π?','Titiknya tersebar merata di persegi dengan sisi 2. Lingkarannya menyentuh keempat sisi. Geser banyak titiknya dan lihat perkiraannya. Simulasi ini memakai paling banyak 2.000 titik, sedangkan kode R dan Python di bawah memakai sejuta titik.',[
  [{n:100},'100 titik','Simpangan baku perkiraannya sekitar 0,16. Jadi wajar kalau meleset satu atau dua persepuluh dari π.','Tambah jadi 1.000 titik'],
  [{n:1000},'1.000 titik','Di sini 785 titik jatuh di dalam lingkaran, jadi perkiraannya 3,14. Dengan titik lain, perkiraannya bisa 3,09 atau 3,20.','Tambah jadi 2.000 titik'],
  [{n:2000},'2.000 titik','Simpangan bakunya turun menjadi sekitar 0,037. Perkiraan yang sudah dekat bisa sedikit menjauh lagi. Yang makin kecil adalah selisih yang biasa terjadi.']
],()=>{
  const ambil=r=>seq(2000,()=>[2*r()-1,2*r()-1])
  let d=ambil(acakan(176))
  return [range('n','Banyak titik',100,2000,100,'',100)+button('ulang','Tabur titik lain'),({n},aksi)=>{
    if(aksi==='ulang')d=ambil(sembarang())
    const X=x=>158+98*x,Y=y=>106-98*y,a=d.slice(0,n),di=([x,y])=>x*x+y*y<1,k=a.filter(di).length,r=n>900?2.4:n>300?3.2:4.4,sd=4*Math.sqrt(Math.PI/4*(1-Math.PI/4)/n)
    const s=kotak(60,8,196,196,'#fff','stroke="#879b98"')+taburan(a.filter(v=>!di(v)).map(([x,y])=>[X(x),Y(y)]),'#bcc8c3',r)+taburan(a.filter(di).map(([x,y])=>[X(x),Y(y)]),HIJAU,r)+'<circle cx="158" cy="106" r="98" fill="none" stroke="var(--rust)" stroke-width="2"/>'
    return [svg(W,212,s,`${k} dari ${n} titik ada di dalam lingkaran`)+metrics(['Di dalam lingkaran',number(k),`dari ${number(n)} titik`],['Perkiraan π',num(4*k/n,3),`4 × ${number(k)}/${number(n)}`]),`Perkiraannya ${Math.abs(4*k/n-Math.PI)<5e-4?'hampir sama dengan π':`meleset ${num(Math.abs(4*k/n-Math.PI),3)} dari π`}. Simpangan baku perkiraan dengan ${number(n)} titik sekitar ${num(sd,3)}.`]
  }]
})

const BARIS=10000
define('duabelas','10.6',4,'10.000 rata-rata','Apakah 12 data sudah cukup?','Tabelnya punya 10.000 baris, dan setiap baris berisi n angka acak. Setiap baris dirata-ratakan menjadi satu angka. Histogramnya dibuat dari 10.000 rata-rata itu. Garis jingga adalah Normal dengan rata-rata dan varians yang sama.',[
  [{d:0,n:12},'12 data Uniform','Bentuknya sudah sangat mirip lonceng, walaupun satu data Uniform sebarannya rata.','Ganti datanya jadi Eksponensial'],
  [{d:1,n:12},'12 data Eksponensial','Masih miring ke kanan. Kemencengannya menurut hitungan sekitar 0,58.','Tambah jadi 30 data'],
  [{d:1,n:30},'30 data Eksponensial','Kemencengannya turun menjadi sekitar 0,37. Bentuknya lebih dekat dengan Normal, tapi belum simetris.']
],()=>{
  // Running sums per row, so changing n keeps the same table.
  const ambil=r=>[()=>r(),()=>acakE(r)].map(g=>{const t=seq(31,()=>new Float64Array(BARIS));for(let i=0;i<BARIS;i++)for(let j=1;j<=30;j++)t[j][i]=t[j-1][i]+g();return t})
  let d=ambil(acakan(1064))
  return [pick('d','Distribusi data',['Uniform 0 sampai 1','Expo(1)'])+range('n','Data per baris, n',1,30,12)+button('ulang','Buat tabel baru'),({d:j,n},aksi)=>{
    if(aksi==='ulang')d=ambil(sembarang())
    const mu=j?1:.5,s0=(j?1:Math.sqrt(1/12))/Math.sqrt(n),lo=Math.max(0,mu-4*s0),hi=j?mu+4*s0:Math.min(1,mu+4*s0),B=32,l=(hi-lo)/B,h=Array(B).fill(0)
    let s1=0,s2=0,s3=0
    for(let i=0;i<BARIS;i++){const x=d[j][n][i]/n,k=Math.floor((x-lo)/l);if(k>=0&&k<B)h[k]++;s1+=x}
    const m=s1/BARIS
    for(let i=0;i<BARIS;i++){const y=d[j][n][i]/n-m;s2+=y*y;s3+=y*y*y}
    const v=s2/BARIS,t=h.map(c=>c/BARIS/l),f=x=>phi((x-mu)/s0)/s0,X=skalaX(mu-4*s0,mu+4*s0,14,14),Y=skalaY(1.1*Math.max(f(mu),...t),146,14),g3=s3/BARIS/v**1.5
    const s=t.map((c,i)=>kotak(X(lo+i*l)+.4,Y(c),X(l)-X(0)-.8,146-Y(c),HIJAU)).join('')+lekuk(garis(f,mu-4*s0,mu+4*s0,X,Y),'var(--rust)')+ruas(14,146,W-14,146,'#879b98')+[-3,0,3].map(u=>ruas(X(mu+u*s0),146,X(mu+u*s0),150,'#879b98')+teks(X(mu+u*s0),165,num(mu+u*s0,2))).join('')
    return [svg(W,170,s,`Histogram 10.000 rata-rata dari ${n} data ${j?'Eksponensial':'Uniform'}`)+hint(n===1?'Setiap baris hanya berisi satu angka, jadi ini histogram datanya sendiri.':`Setiap batang menghitung baris dengan rata-rata di rentang itu.`)+metrics(['Simpangan baku',num(Math.sqrt(v),3),`hitungan ${num(s0,3)}`],['Kemencengan',num(g3,2),`hitungan ${num(j?2/Math.sqrt(n):0,2)}`]),j?`Kemencengan satu data Expo(1) adalah 2. ${n===1?'Setiap baris di sini hanya berisi satu data.':`Untuk rata-rata ${n} data, bagi dengan √${n}, hasilnya ${num(2/Math.sqrt(n),2)}.`}`:`Uniform simetris, jadi kemencengannya 0 untuk semua n. ${n===1?'Satu data masih rata sebarannya.':n===2?'Rata-rata dua data berbentuk segitiga.':'Kemencengan di simulasi bisa sedikit berbeda dari 0.'}`]
  }]
})

define('galton','10.6',5,'Papan Galton','Kenapa kotak tengah paling penuh?','Setiap titik adalah paku. Di setiap baris, bola memantul ke kiri atau ke kanan dengan peluang yang sama. Garis jingga adalah jalan bola terakhir.',[
  [{b:12,act:'pertama'},'Satu bola','Ikuti garis jingga. Banyak belokan ke kanan menentukan kotak tempat bolanya jatuh.','Jatuhkan 1.000 bola'],
  [{b:12,act:'seribu'},'1.000 bola lagi','Tumpukannya mulai berbentuk lonceng. Garis mendatar hijau tua menunjukkan banyak bola menurut hitungan.','Kurangi jadi 4 baris paku'],
  [{b:4,act:'seribu'},'Hanya 4 baris','Kotaknya tinggal lima. Bentuk loncengnya masih kasar karena belokannya sedikit.']
],()=>{
  let n=12,isi12=Array(13).fill(0),jalan=[],r=acakan(1065)
  const jatuh=()=>{jalan=seq(n,()=>+(r()<.5));isi12[sum(jalan)]++}
  const kosong=()=>{isi12=Array(n+1).fill(0);jalan=[]}
  return [range('b','Baris paku',4,12,12,' baris')+button('satu','Jatuhkan 1 bola')+button('seribu','Jatuhkan 1.000 bola')+button('kosong','Kosongkan'),({b},aksi)=>{
    if(b!==n){n=b;kosong()}
    if(aksi==='kosong')kosong()
    if(aksi==='pertama'){r=acakan(1065);kosong();jatuh()}
    if(aksi==='satu')jatuh()
    if(aksi==='seribu')for(let i=0;i<1000;i++)jatuh()
    const u=Math.min(23,290/(n+1)),v=128/n,x0=158,total=sum(isi12),q=seq(n+1,k=>bin(n,.5,k)),top=Math.max(1,...isi12,...q.map(p=>p*total))*1.04,Y=c=>250-c/top*92,xk=k=>x0+(k-n/2)*u
    let s=seq(n,i=>seq(i+1,j=>titik(x0+(j-i/2)*u,16+i*v,2.1,'#7d9a90')).join('')).join('')
    s+=seq(n+2,k=>ruas(xk(k-.5),152,xk(k-.5),250,'#d5dfda')).join('')+ruas(xk(-.5),250,xk(n+.5),250,'#879b98')
    s+=isi12.map((c,k)=>c?kotak(xk(k)-u/2+2,Y(c),u-4,250-Y(c),k===sum(jalan)&&jalan.length?JINGGA:HIJAU):'').join('')+(total>=100?q.map((p,k)=>ruas(xk(k)-u/2+1,Y(p*total),xk(k)+u/2-1,Y(p*total),'var(--deep)','style="stroke-width:2"')).join(''):'')
    if(jalan.length){let a=0;s+=jalur(`M${x0} 6L`+jalan.map((w,i)=>{a+=w;return P(x0+(a-(i+1)/2)*u)+' '+P(16+(i+.5)*v+v*.28)}).join('L')+`L${P(xk(a))} 154`,'fill="none" stroke="var(--rust)" stroke-width="2.2" stroke-linejoin="round"')}
    s+=seq(n+1,k=>teks(xk(k),266,k)).join('')
    const k=sum(jalan)
    return [svg(W,272,s,`Papan dengan ${n} baris paku dan ${total} bola. ${jalan.length?`Bola terakhir jatuh di kotak ${k}`:'Belum ada bola'}`)+hint('Nomor kotak adalah banyak belokan ke kanan.')+metrics(['Bola di papan',number(total)],['Kotak terakhir',jalan.length?k:'−',jalan.length?`peluang ${pct(q[k],1)}`:'belum ada bola']),jalan.length?`Bola terakhir belok ke kanan ${k} kali dari ${n} baris. Ada ${number(C(n,k))} urutan belokan yang menuju kotak ${k}, dari semua ${number(2**n)} urutan.`:'Papannya kosong. Jatuhkan satu bola untuk melihat jalannya.']
  }]
})
}

if(typeof document!=='undefined')init()
