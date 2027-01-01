'use strict'
// Chapter 9. Conditional expectation, Adam's law and Eve's law. Everything stays inside this block.
{
const BIRU='#35708c',JINGGA='#e9955f',HIJAU='#48aa90',MUDA='#dcefe7',ABU='#d9e0dd'
const W=316

// Numbers. Minus signs use the proper character and never print -0.
const num=(x,d=2)=>number(+x.toFixed(d)||0,d).replace('-','−')
const P=x=>+x.toFixed(2)
const batas=(x,a,b)=>Math.min(b,Math.max(a,x))
const rerata=a=>sum(a)/a.length
// Correlation of two equally long lists.
const korel=(a,b)=>{
  const p=rerata(a),q=rerata(b)
  let s=0,t=0,u=0
  a.forEach((x,i)=>{s+=(x-p)*(b[i]-q);t+=(x-p)**2;u+=(b[i]-q)**2})
  return s/Math.sqrt(t*u)
}
// Standard Normal.
const phi=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI)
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
// ---------------------------------------------------------------- cover
const rataKedai=n=>(80*n+30*(100-n))/100
const kataKedai=n=>{
  const t=number(80*n+30*(100-n)),r=num(rataKedai(n))
  if(n===0)return 'Tidak ada yang membawa laptop. Rata-rata semua orang sama dengan rata-rata kelompok tanpa laptop, yaitu 30 ribu.'
  if(n===100)return 'Semua orang membawa laptop. Rata-rata semua orang sama dengan rata-rata kelompok itu, yaitu 80 ribu.'
  if(n===50)return 'Kedua kelompok sama banyak. Hanya di sini rata-ratanya tepat di tengah antara 30 ribu dan 80 ribu, yaitu 55 ribu.'
  return `Total belanja semua orang ${t} ribu. Dibagi 100 orang, rata-ratanya ${r} ribu. Angka ini lebih dekat ke rata-rata kelompok yang lebih besar.`
}
labs.kedai9=root=>{
  root.innerHTML=`<div class="kicker">Rata-rata belanja di kedai kopi</div><div class="kedai9" role="status" aria-atomic="true"></div>${range('n','Pengunjung yang membawa laptop',0,100,20,' orang',10)}`
  const geser=$('input',root)
  function tampil(){
    const n=+geser.value,x0=34,u=1.9,y0=150,t=1.45,r=rataKedai(n),xb=x0+100*u
    $('output',root).textContent=n+' orang'
    let s=kotak(x0,y0-80*t,n*u,80*t,JINGGA)+kotak(x0+n*u,y0-30*t,(100-n)*u,30*t,HIJAU)
    s+=ruas(x0,y0,xb,y0,'#879b98')+[30,80].map(v=>ruas(x0-4,y0-v*t,x0,y0-v*t,'#879b98')+teks(x0-7,y0-v*t+4.5,v,'var(--quiet)','end')).join('')
    s+=ruas(x0,y0-r*t,xb+6,y0-r*t,'var(--deep)','stroke-dasharray="5 4" style="stroke-width:2.2"')
    s+=teks(xb+10,y0-r*t-3,'Semua orang','var(--deep)','start')+teks(xb+10,y0-r*t+14,num(r)+' ribu','var(--deep)','start',TEBAL)
    s+=kotak(x0,y0+12,11,11,JINGGA,'rx="2"')+teks(x0+16,y0+22,`Laptop ${n} orang`,'var(--deep)','start')+kotak(x0+132,y0+12,11,11,HIJAU,'rx="2"')+teks(x0+148,y0+22,`Lainnya ${100-n} orang`,'var(--deep)','start')
    s+=teks(8,14,'Rata-rata belanja (ribu rupiah)','var(--quiet)','start')
    $('.kedai9',root).innerHTML=svg(W,178,s,`${n?`${n} orang membawa laptop dengan rata-rata 80 ribu`:'Tidak ada yang membawa laptop'}. ${n<100?`${100-n} orang tidak membawa laptop, dengan rata-rata 30 ribu`:'Tidak ada pengunjung tanpa laptop'}. Rata-rata semua orang ${num(r)} ribu`)+hint('Lebar batang adalah banyak orang, dan tingginya rata-rata belanja kelompok itu.')+`<p class="rinci9"><span>${kataKedai(n)}</span>${seq(11,i=>`<i data-t="${kataKedai(10*i)}" aria-hidden="true"></i>`).join('')}</p>`
  }
  geser.oninput=tampil
  tampil()
}

// ---------------------------------------------------------------- 9.1
const menitKe=v=>num(v,1)+' menit'
define('bus','9.1',0,'Menunggu bus','Kalau sudah menunggu, berapa rata-rata sisanya?','Geser lama waktu yang sudah lewat. Bagian abu-abu tidak mungkin lagi, karena busnya belum datang. Segitiga menunjukkan rata-rata waktu datang sejak kamu tiba di halte.',[
  [{s:10},'Sudah menunggu 10 menit','Busnya belum datang, jadi waktu datangnya ada di menit ke-10 sampai ke-30. Titik tengahnya menit ke-20, yaitu 10 menit lagi.','Kembali ke awal, baru tiba di halte'],
  [{s:0},'Baru tiba di halte','Kamu baru tiba. Semua waktu dari 0 sampai 30 menit masih mungkin, dan rata-ratanya 15 menit.','Coba sudah 24 menit'],
  [{s:24},'Sudah menunggu 24 menit','Tinggal 6 menit yang mungkin. Rata-rata totalnya naik menjadi 27 menit, tapi sisanya tinggal 3 menit.']
],()=>[range('s','Sudah menunggu',0,29,10,' menit'),({s:w})=>{
  const X=skalaX(0,30,14,14),m=(w+30)/2
  let s=teks(14,14,'Saat baru tiba','var(--deep)','start',TEBAL)+kotak(X(0),22,X(30)-X(0),18,HIJAU,'rx="3"')+segitiga(X(15),42)+teks(X(15),64,'rata-rata 15','var(--deep)')
  s+=teks(14,92,w?`Setelah ${w} menit, bus belum datang`:'Belum menunggu sama sekali','var(--deep)','start',TEBAL)+kotak(X(0),100,X(30)-X(0),18,ABU,'rx="3"')+kotak(X(w),100,X(30)-X(w),18,HIJAU,'rx="3"')+(w?ruas(X(w),96,X(w),122,'var(--rust)'):'')+segitiga(X(m),120)+label(X(m),142,'rata-rata '+num(m,1),'var(--deep)')
  s+=sumbu(X,156,[0,10,20,30])
  return [svg(W,180,s,`Setelah ${w} menit tanpa bus, rata-rata waktu datang menit ke-${num(m,1)}`)+hint('Menit sejak kamu tiba di halte.')+metrics(['Rata-rata total sejak tiba',menitKe(m)],['Rata-rata sisa menunggu',menitKe(m-w)]),w?`Kemungkinan yang tersisa ada di menit ke-${w} sampai ke-30. Rata-rata totalnya (${w} + 30) ÷ 2 = ${num(m,1)} menit. Dari waktu itu ${w} menit sudah lewat, jadi sisanya rata-rata ${num(m-w,1)} menit.`:'Kamu baru tiba, jadi rata-rata total dan rata-rata sisanya sama, yaitu 15 menit.']
}])

define('saringhari','9.1',2,'60 hari menunggu','Hari mana saja yang ikut dihitung?','Satu titik adalah waktu menunggu di satu hari simulasi. Geser batasnya. Hanya titik jingga, yaitu hari dengan waktu menunggu lebih lama dari batas, yang dirata-ratakan.',[
  [{s:10},'Lebih dari 10 menit','Hari dengan waktu menunggu paling lama 10 menit tidak dihitung. Rata-rata dari hari yang tersisa dekat dengan 20 menit.','Hitung semua hari'],
  [{s:0},'Semua hari dihitung','Batasnya 0 menit, jadi tidak ada hari yang dibuang. Rata-ratanya dekat dengan 15 menit.','Naikkan batas jadi 27 menit'],
  [{s:27},'Lebih dari 27 menit','Hari yang tersisa tinggal sedikit. Kalau syaratnya jarang terjadi, rata-ratanya dihitung dari sedikit data saja.']
],()=>{
  const ambil=r=>seq(60,()=>30*r())
  let data=ambil(acakan(911))
  return [range('s','Lebih lama dari',0,29,10,' menit')+button('ulang','Ambil 60 hari lain'),({s:w},aksi)=>{
    if(aksi==='ulang')data=ambil(sembarang())
    const X=skalaX(0,30,14,14),isiKotak=Array(30).fill(0),pakai=data.filter(t=>t>w),n=pakai.length,m=n?rerata(pakai):0
    let s=''
    for(const t of [...data].sort((a,b)=>a-b)){
      const i=Math.min(29,Math.floor(t)),k=isiKotak[i]++
      s+=titik(X(i+.5),92-9.6*k,4.3,t>w?'var(--rust)':'#b9c6c1')
    }
    s+=sumbu(X,100,[0,10,20,30])+(n?segitiga(X(m),121,'var(--rust)'):'')
    return [svg(W,132,s,`${n} dari 60 hari dengan waktu menunggu lebih dari ${w} menit`)+hint('Waktu menunggu (menit). Segitiga jingga adalah rata-rata titik jingga.')+metrics(['Hari yang dihitung',n+' dari 60'],['Rata-rata waktu tunggunya',n?menitKe(m):'Tidak ada'],['Menurut rumus',menitKe((30+w)/2)]),n===60?'Semua 60 hari memenuhi syarat, jadi tidak ada yang dibuang. Jumlahkan semua waktunya, lalu bagi dengan 60.':n?`Jumlahkan waktu dari ${n} hari yang memenuhi syarat, lalu bagi dengan ${n}, bukan dengan 60.${n<8?' Datanya sedikit, jadi hasilnya mudah meleset dari rumus.':''}`:`Tidak ada hari dengan waktu menunggu lebih dari ${w} menit di sampel ini. Rata-ratanya tidak bisa dihitung.`]
  }]
})

const KECIL=[50,100,200,400],LIHAT=[0,50,100,200,400,800]
define('amplop','9.1',5,'Dua amplop','Apakah isi amplopmu memberi petunjuk?','Di simulasi ini, amplop yang kecil berisi 50, 100, 200, atau 400 ribu dengan peluang yang sama. Amplop besar selalu dua kalinya. Pilih isi amplopmu. Kotak jingga adalah keadaan yang cocok dengan isi itu.',[
  [{x:2},'Isinya 100 ribu','Ada dua keadaan yang cocok. Amplop lain bisa berisi 50 atau 200 ribu, dengan rata-rata 125 ribu. Kalau isinya 100 ribu, menukar memang menguntungkan secara rata-rata.','Lihat kalau isinya 800 ribu'],
  [{x:5},'Isinya 800 ribu','Hanya satu keadaan yang cocok. Kamu pasti memegang amplop besar, dan menukar membuatmu rugi 400 ribu. Jadi peluang 50 banding 50 tidak berlaku untuk semua isi.','Tutup lagi amplopnya'],
  [{x:0},'Belum dibuka','Sekarang isi amplopmu tidak diketahui, jadi kedelapan keadaan masih mungkin. Untuk isi 50 sampai 400 ribu, menukar rata-rata untung. Untuk isi 800 ribu, menukar rugi 400 ribu. Kalau semuanya dirata-ratakan, keuntungannya 0.']
],()=>[pick('x','Isi amplopmu',['Belum dibuka','50 ribu','100 ribu','200 ribu','400 ribu','800 ribu'],2),({x})=>{
  const v=LIHAT[x],sel=KECIL.flatMap((k,i)=>[[i,0,k,2*k],[i,1,2*k,k]]),cocok=sel.filter(c=>!x||c[2]===v),lain=rerata(cocok.map(c=>c[3])),punya=rerata(cocok.map(c=>c[2]))
  const w=142,h=36,x0=14
  let s=teks(x0+w/2,14,'Dapat yang kecil','var(--deep)','middle',TEBAL)+teks(x0+w*1.5+4,14,'Dapat yang besar','var(--deep)','middle',TEBAL)
  s+=sel.map(([i,j,a,b])=>{const on=!x||a===v,px=x0+j*(w+4),py=24+i*(h+4);return kotak(px,py,w,h,on?'#fbe3d0':'#f0f4f2',`rx="6" stroke="${on?'var(--rust)':'#d5e0db'}"`)+`<text x="${px+w/2}" y="${py+22.5}" font-size="13" text-anchor="middle" fill="${on?'var(--ink)':'var(--quiet)'}" font-weight="${on?650:450}">kamu ${a}, lain ${b}</text>`}).join('')
  const d=lain-punya
  return [svg(W,186,s,`${cocok.length} dari 8 keadaan cocok dengan isi amplopmu`)+hint('Setiap kotak punya peluang 1/8. Angkanya dalam ribu rupiah.')+metrics(['Rata-rata isi amplop lain',num(lain)+' ribu'],['Rata-rata keuntungan kalau ditukar',`${d>0?'+':''}${num(d)} ribu`]),!x?'Sebelum dibuka, rata-rata isi kedua amplop sama, yaitu 281,25 ribu. Menukar tidak mengubah rata-ratanya.':cocok.length===2?`Dengan isi ${v} ribu, kamu sama mungkin memegang yang kecil atau yang besar. Ini hanya berlaku untuk isi di tengah, dan hanya untuk peluang yang dipakai di simulasi ini.`:x===1?'Tidak ada amplop kecil yang berisi 25 ribu. Jadi kamu pasti memegang yang kecil, dan amplop lain berisi 100 ribu.':'Tidak ada amplop kecil yang berisi 800 ribu. Jadi kamu pasti memegang yang besar, dan amplop lain berisi 400 ribu.']
}])

const untungSemua=b=>b<2/3?-3*b*b/8:.5-b
const ribu=(v,d=1)=>num(v*1000,d)+' ribu'
define('misteri','9.1',6,'Kotak misteri','Adakah harga yang membuatmu untung?','Geser harga yang kamu tawarkan. Batang hijau adalah nilai barang yang membuat tawaranmu diterima. Bandingkan rata-rata nilainya dengan harga yang kamu bayar.',[
  [{b:600},'Tawar 600 ribu','Tawaran diterima kalau nilai barangnya paling tinggi 900 ribu. Rata-rata nilainya 450 ribu, padahal kamu membayar 600 ribu.','Turunkan jadi 200 ribu'],
  [{b:200},'Tawar 200 ribu','Sekarang hanya barang sampai 300 ribu yang bisa kamu dapat. Rata-rata nilainya 150 ribu, masih lebih rendah dari harga yang dibayar.','Naikkan jadi 800 ribu'],
  [{b:800},'Tawar 800 ribu','Tawaran ini diterima berapa pun nilai barangnya, jadi dugaanmu tentang nilainya tidak berubah. Rata-rata nilai barangnya 500 ribu, dan rata-rata ruginya 300 ribu.','Coba tawar 0'],
  [{b:0},'Tawar 0','Tawaran hanya diterima kalau nilai barangnya tepat 0, dan peluangnya 0. Rata-rata hasilnya 0, yang terbaik di antara semua harga.']
],()=>[range('b','Harga tawaran',0,1000,600,' ribu',50),({b:h})=>{
  const b=h/1000,c=Math.min(1,1.5*b),m=c/2,X=skalaX(0,1,16,16),e=untungSemua(b),Y=v=>140+(-v)/.5*72
  let s=teks(16,14,'Nilai barang yang tawarannya diterima','var(--deep)','start',TEBAL)+kotak(X(0),22,X(1)-X(0),18,ABU,'rx="3"')+kotak(X(0),22,X(c)-X(0),18,HIJAU,'rx="3"')+(b?segitiga(X(m),42)+label(X(m),64,`rata-rata ${num(1000*m)}`,'var(--deep)'):teks(X(0),64,'tidak ada yang diterima','var(--deep)','start'))
  s+=ruas(X(b),16,X(b),46,'var(--rust)','style="stroke-width:3"')+label(X(b),84,`kamu membayar ${num(h)}`)
  s+=teks(16,116,'Rata-rata untung untuk semua tawaran','var(--deep)','start',TEBAL)+ruas(X(0),Y(0),X(1),Y(0),'#879b98')+lekuk(garis(untungSemua,0,1,X,Y))+titik(X(b),Y(e),5.5,'var(--rust)','stroke="#fff" stroke-width="1.5"')+teks(X(1),Y(0)-5,'0','var(--quiet)','end')+[0,.5,1].map(v=>teks(X(v),234,num(1000*v),'var(--quiet)',v===0?'start':v===1?'end':'middle')).join('')
  return [svg(W,240,s,`Tawaran ${h} ribu diterima dengan peluang ${tulisP(c)}. Rata-rata untung untuk semua tawaran ${ribu(e)}`)+hint('Sumbu datar dalam ribu rupiah. Kurva di bawah angka 0 berarti rugi.')+metrics(['Peluang diterima',pct(c,1)],['Rata-rata untung kalau diterima',b?ribu(m-b):'Tidak ada'],['Rata-rata untung semua tawaran',ribu(e)]),!b?'Kamu tidak membayar apa pun dan hampir pasti tidak mendapat apa pun.':c<1?`Tawaranmu diterima kalau nilai barangnya paling tinggi ${num(1000*c)} ribu. Rata-rata nilainya ${num(1000*m,1)} ribu, yaitu tiga perempat dari harga yang kamu bayar. Perbandingan ini berlaku selama tawarannya masih bisa ditolak.`:`Semua barang bisa kamu dapat, dengan rata-rata nilai 500 ribu. Harganya ${h} ribu, jadi kamu rata-rata rugi ${num(1000*(b-.5))} ribu.`]
}])

// Coin patterns. State 0 is the start, 1 means the last toss helps, 2 means finished.
const POLA=['GG','GA'],SISA=[[6,4,0],[4,2,0]]
const ikuti=(koin,p)=>{
  let q=0
  return koin.map(k=>{if(q<2)q=q===0?+(k==='G'):k===POLA[p][1]?2:p?1:0;return q})
}
define('polakoin','9.1',8,'GG dan GA','Kenapa GG rata-rata lebih lama?','Pilih polanya, lalu geser batas lemparan yang boleh dibuka. Kalau polanya sudah lengkap sebelum batas itu, sisanya tetap tertutup. Lingkaran bawah menunjukkan kemajuanmu. Angka di bawahnya adalah rata-rata banyak lemparan lagi dari keadaan itu.',[
  [{p:0,k:2},'Menunggu GG, sudah ada satu G','Karena lemparan terakhir G, rata-rata masih perlu 4 lemparan lagi. Kalau berikutnya G, selesai. Kalau berikutnya A, kita kembali ke awal dan rata-rata perlu 6 lemparan lagi.','Buka lemparan ke-3'],
  [{p:0,k:3},'Muncul A, mulai lagi','G tadi tidak berguna lagi untuk pola GG. Rata-ratanya kembali menjadi 6 lemparan lagi.','Ganti polanya jadi GA'],
  [{p:1,k:3},'Untuk GA, tiga lemparan ini cukup','Deretan yang sama sudah memuat GA di lemparan ke-2 dan ke-3.','Lihat awal GA'],
  [{p:1,k:0},'Sebelum lemparan pertama','Untuk GA rata-ratanya 4 lemparan. Setelah ada G, kemajuannya tidak bisa hilang.']
],()=>{
  let koin=[...'AGAAGAGGAGAA']
  return [pick('p','Pola yang ditunggu',POLA)+range('k','Buka paling banyak',0,12,2,' lemparan')+button('ulang','Pakai koin lain'),({p,k},aksi)=>{
    if(aksi==='ulang'){const r=sembarang();koin=seq(12,()=>r()<.5?'G':'A')}
    const q=ikuti(koin,p),w=q.indexOf(2)+1,selesai=w&&w<=k,buka=selesai?w:k,kini=buka?q[buka-1]:0
    let s=koin.map((c,i)=>{
      const x=27+(i%6)*52.4,y=24+Math.floor(i/6)*44,ada=i<buka,pola=selesai&&i>=w-2&&i<w
      return titik(x,y,17,ada?(pola?'var(--rust)':c==='G'?'#cfe8dc':'#e3e8ea'):'#fff',`stroke="${ada?pola?'var(--rust)':'#7fa597':'#c9d5d0'}" ${ada?'':'stroke-dasharray="3 3"'}`)+(ada?`<text x="${x}" y="${y+5.5}" font-size="16" font-weight="650" text-anchor="middle" fill="${pola?'#fff':'var(--deep)'}">${c}</text>`:'')
    }).join('')
    const nama=['Mulai','Ada G',POLA[p]]
    s+=nama.map((t,i)=>{const x=52+106*i,on=i===kini;return (i<2?ruas(x+33,126,x+71,126,'#8fa8a0')+isi(`M${x+75} 126l-8 -5v10z`,'#8fa8a0'):'')+kotak(x-32,110,64,32,on?'var(--deep)':'#fff',`rx="16" stroke="${on?'var(--deep)':'#9fb5ad'}"`)+`<text x="${x}" y="131" font-size="13" font-weight="650" text-anchor="middle" fill="${on?'#fff':'var(--deep)'}">${t}</text>`+teks(x,162,i<2?SISA[p][i]+' lagi':'selesai',on?'var(--rust)':'var(--quiet)','middle',on?TEBAL:'')}).join('')
    const kata=selesai?`Pola ${POLA[p]} lengkap di lemparan ke-${w}.${k>w?` Lemparan sesudahnya tetap tertutup, walaupun batasnya ${k}.`:''}`:!k?`Belum ada lemparan. Rata-rata sampai ${POLA[p]} lengkap adalah ${SISA[p][0]} lemparan.`:kini===1?(p?'Lemparan terakhir G. Kalau berikutnya G lagi, kemajuannya tetap. Kalau A, selesai.':'Lemparan terakhir G. Kalau berikutnya A, kemajuannya hilang dan kita mulai lagi.'):`Lemparan terakhir A, jadi kita masih menunggu G. Keadaannya sama seperti sebelum lemparan pertama.`
    return [svg(W,168,s,`${buka} lemparan terbuka. ${kata}`)+hint('G berarti gambar, A berarti angka.')+metrics(['Sudah dilempar',buka+' kali'],['Rata-rata lemparan lagi',num(SISA[p][kini])]),kata]
  }]
})

const jalan=(r,maks=400)=>{
  const a=[0]
  do a.push(a[a.length-1]+(r()<.5?-1:1));while(a[a.length-1]!==0&&a.length<=maks)
  return a
}
define('jalanacak','9.1',9,'Jalan acak','Seberapa sering titik yang jauh dikunjungi?','Geser titik tujuannya, lalu jalankan satu perjalanan baru dari 0. Perjalanan selesai saat kembali ke 0. Titik jingga menandai kunjungan ke tujuan.',[
  [{b:2},'Tujuannya titik 2','Di contoh ini, titik 2 dikunjungi beberapa kali sebelum kembali ke 0. Peluang sampai di titik 2 adalah 25%.','Pindahkan tujuan ke titik 6'],
  [{b:6},'Tujuannya titik 6','Perjalanan yang sama tidak pernah sampai di titik 6. Peluang sampainya hanya sekitar 8,3%. Tapi kalau sampai, rata-rata ada 12 kunjungan.','Jalankan perjalanan lain'],
  [{b:6,act:'ulang'},'Satu perjalanan lagi','Kebanyakan perjalanan kembali ke 0 sebelum sampai di titik 6. Sesekali ada yang sampai dan mengunjunginya berkali-kali. Kalau semua perjalanan dihitung, termasuk yang tidak pernah sampai, rata-ratanya tetap 1 kunjungan.']
],()=>{
  const r0=acakan(95)
  let a=[0,1,2,1,2,3,2,3,4,3,2,1,2,1,0]
  return [range('b','Titik tujuan',1,10,2)+button('ulang','Jalankan perjalanan baru'),({b},aksi)=>{
    if(aksi==='ulang')a=jalan(sembarang())
    const utuh=a[a.length-1]===0,n=a.filter(v=>v===b).length,hi=Math.max(b,...a)+1,lo=Math.min(0,...a)-1,X=skalaX(0,a.length-1,40,12),Y=v=>134-(v-lo)/(hi-lo)*116,rapat=Math.max(0,15-(Y(0)-Y(b)))/2
    let s=ruas(40,Y(0),W-12,Y(0),'#879b98')+ruas(40,Y(b),W-12,Y(b),'var(--rust)',PUTUS)+teks(34,Y(0)+4.5+rapat,'0','var(--deep)','end',TEBAL)+teks(34,Y(b)+4.5-rapat,b,'var(--rust)','end',TEBAL)
    s+=jalur('M'+a.map((v,i)=>P(X(i))+' '+P(Y(v))).join('L'),`fill="none" stroke="var(--green)" stroke-width="${a.length>120?1.2:2}" stroke-linejoin="round"`)+a.map((v,i)=>v===b?titik(X(i),Y(v),a.length>120?2.6:4.5,'var(--rust)'):'').join('')+titik(X(0),Y(0),5,'var(--deep)')
    s+=teks(40,156,'0 langkah','var(--quiet)','start')+teks(W-12,156,(a.length-1)+' langkah','var(--quiet)','end')
    return [svg(W,162,s,`Perjalanan ${a.length-1} langkah dengan ${n} kunjungan ke titik ${b}`)+hint('Posisi setelah setiap langkah. Di atas garis 0 berarti di sebelah kanan.')+metrics(['Peluang sampai',pct(1/(2*b),1),`1/${2*b}`],['Rata-rata kunjungan kalau sampai',num(2*b)+' kali'],['Rata-rata dari semua perjalanan','1 kali']),utuh?`Perjalanan ini kembali ke 0 setelah ${a.length-1} langkah dan mengunjungi titik ${b} sebanyak ${n} kali. Angka di atas adalah hasil hitungan untuk semua perjalanan, bukan dari satu contoh ini.`:`Setelah 400 langkah, perjalanan ini belum kembali ke 0. Sejauh ini ada ${n} kunjungan ke titik ${b}, dan masih bisa bertambah. Gambarnya berhenti di sini.`]
  }]
})

// ---------------------------------------------------------------- 9.2
const cm=(v,d=1)=>num(v,d)+' cm'
define('potongpita','9.2',0,'Potong pita','Apa yang berubah setelah potongan pertama terlihat?','Geser panjang bagian kiri setelah potongan pertama. Gambar atas berlaku sebelum pita dipotong. Gambar bawah berlaku setelah panjang itu diketahui. Kurva yang lebih tinggi berarti potongan kedua lebih sering jatuh di dekat titik itu.',[
  [{x:60},'Bagian kirinya 60 cm','Potongan kedua jatuh di mana saja dari 0 sampai 60 cm. Rata-rata bagian paling kiri sekarang 30 cm.','Coba kalau bagian kirinya 20 cm'],
  [{x:20},'Bagian kirinya 20 cm','Ruang untuk potongan kedua lebih sempit. Rata-ratanya turun menjadi 10 cm.','Coba 90 cm'],
  [{x:90},'Bagian kirinya 90 cm','Rata-ratanya naik menjadi 45 cm. Angka 25 cm di gambar atas tidak berubah, karena dihitung sebelum pita dipotong.']
],()=>[range('x','Bagian kiri setelah potongan pertama',10,100,60,' cm',5),({x})=>{
  const X=skalaX(0,100,14,14),g=y=>-Math.log(Math.max(y,.3)/100)/100,Y1=skalaY(.06,80,24),Y2=skalaY(.11,186,118)
  let s=teks(14,14,'Sebelum pita dipotong','var(--deep)','start',TEBAL)+isi(daerah(g,.3,100,X,v=>Math.max(24,Y1(v))),MUDA)+lekuk(garis(g,.3,100,X,v=>Math.max(24,Y1(v))))+ruas(X(0),80,X(100),80,'#879b98')+segitiga(X(25),81)+teks(X(25)+9,94,'rata-rata 25','var(--deep)','start')
  s+=teks(14,112,`Setelah bagian kirinya ${x} cm`,'var(--deep)','start',TEBAL)+kotak(X(0),Y2(1/x),X(x)-X(0),186-Y2(1/x),'#fbe3d0',`stroke="${JINGGA}"`)+ruas(X(0),186,X(100),186,'#879b98')+segitiga(X(x/2),187,'var(--rust)')+label(X(x/2),207,'rata-rata '+num(x/2,1))
  s+=sumbu(X,216,[0,25,50,75,100])
  return [svg(W,240,s,`Kalau bagian kiri ${x} cm, rata-rata bagian paling kiri ${cm(x/2)}`)+hint('Panjang bagian paling kiri setelah dua potongan (cm).')+metrics(['Rata-rata sebelum dipotong','25 cm'],[`Rata-rata kalau bagian kiri ${x} cm`,cm(x/2)]),`Kalau bagian kirinya ${x} cm, potongan kedua tersebar merata dari 0 sampai ${x} cm. Rata-ratanya ${x} ÷ 2 = ${num(x/2,1)} cm. Untuk setiap panjang ada satu rata-rata, yaitu separuhnya.`]
}])

define('ratapita','9.2',3,'2.000 pita','Apa bedanya X/2 dengan Y?','Setiap putaran memotong satu pita dua kali. Pilih apa yang dicatat. X/2 adalah tebakan untuk Y, dicatat setelah potongan pertama. Y adalah panjang yang sebenarnya, diukur setelah potongan kedua.',[
  [{v:0},'Catat X/2','Nilainya tersebar merata dari 0 sampai 50 cm, karena hanya mengikuti potongan pertama. Rata-ratanya sekitar 25 cm.','Catat Y'],
  [{v:1},'Catat Y','Rata-ratanya juga sekitar 25 cm, tapi sebarannya lebih lebar. Potongan kedua menambah ketidakpastian.']
],()=>{
  const ambil=r=>seq(2000,()=>{const x=100*r();return [x/2,x*r()]})
  let data=ambil(acakan(921))
  return [pick('v','Yang dicatat',['X/2, tebakan setelah potongan pertama','Y, panjang yang sebenarnya'])+button('ulang','Potong 2.000 pita lain'),({v},aksi)=>{
    if(aksi==='ulang')data=ambil(sembarang())
    const a=data.map(d=>d[v]),m=rerata(a),sd=Math.sqrt(rerata(a.map(x=>(x-m)**2))),h=seq(20,i=>a.filter(x=>Math.min(19,Math.floor(x/5))===i).length/a.length),X=skalaX(0,100,14,14),Y=skalaY(.24,140,14),s=h.map((p,i)=>kotak(X(5*i)+.8,Y(p),X(5)-X(0)-1.6,140-Y(p),v?JINGGA:HIJAU)).join('')+sumbu(X,140,[0,25,50,75,100])+segitiga(X(m),142)
    return [svg(W,164,s,`Sebaran ${v?'Y':'X/2'} dari 2.000 pita, rata-rata ${cm(m)}`)+hint(`${v?'Panjang bagian paling kiri':'Separuh bagian kiri setelah potongan pertama'} (cm). Segitiga menunjukkan rata-ratanya.`)+metrics(['Rata-rata',cm(m),'menurut hitungan 25'],['Simpangan baku',cm(sd),`menurut hitungan ${v?'22':'14,4'}`]),v?'Y bergantung pada kedua potongan, jadi simpangan bakunya lebih besar daripada simpangan baku X/2.':'X/2 adalah E(Y | X). Nilainya berubah dari satu pita ke pita lain, jadi ia variabel acak dengan rata-rata dan simpangan bakunya sendiri.']
  }]
})

define('lampukedua','9.2',4,'Lampu kedua','Berapa lama lagi lampu satunya menyala?','Umur kedua lampu rata-rata 10 bulan. Geser waktu padamnya lampu pertama. Kurva menunjukkan kapan lampu satunya mungkin padam, dihitung sejak keduanya dipasang.',[
  [{l:4},'Lampu pertama padam setelah 4 bulan','Lampu satunya masih menyala. Sisa umurnya seperti lampu baru, rata-rata 10 bulan. Totalnya rata-rata 14 bulan.','Coba padam setelah 12 bulan'],
  [{l:12},'Lampu pertama padam setelah 12 bulan','Kurvanya hanya bergeser ke kanan. Rata-rata sisanya tetap 10 bulan, dan totalnya menjadi 22 bulan.','Coba padam setelah 1 bulan'],
  [{l:1},'Lampu pertama padam setelah 1 bulan','Sisanya tetap rata-rata 10 bulan. Yang berubah hanya titik mulainya.']
],()=>[range('l','Lampu pertama padam setelah',0,20,4,' bulan'),({l})=>{
  const X=skalaX(0,60,16,16),Y=skalaY(.108,128,20),f=m=>.1*Math.exp(-(m-l)/10)
  let s=kotak(X(0),20,X(l)-X(0),108,'#eef1f0')+isi(daerah(f,l,60,X,Y),MUDA)+lekuk(garis(f,l,60,X,Y))+ruas(X(l),20,X(l),128,'var(--green)',PUTUS)+sumbu(X,128,[0,15,30,45,60])+ruas(X(l+10),44,X(l+10),128,'var(--rust)')+label(X(l+10)+38,40,`rata-rata ${l+10}`)
  return [svg(W,152,s,`Lampu pertama padam setelah ${l} bulan. Lampu kedua padam rata-rata setelah ${l+10} bulan`)+hint('Bulan sejak kedua lampu dipasang.')+metrics(['Rata-rata sisa umur','10 bulan'],['Rata-rata total sejak dipasang',l+10+' bulan']),l?`Sebelum bulan ke-${l}, lampu satunya tidak mungkin padam, karena yang padam lebih dulu adalah lampu pertama. Setelah itu sisa umurnya kembali mengikuti Eksponensial dengan rata-rata 10 bulan.`:'Kalau lampu pertama padam tepat saat dipasang, lampu satunya seperti lampu baru. Rata-ratanya 10 bulan.']
}])

// ---------------------------------------------------------------- 9.3
define('struk','9.3',0,'Satu struk','Kalau hanya totalnya yang diketahui, berapa belanja Ana?','Atur total di struk dan banyak orangnya. Setiap batang adalah satu kemungkinan rincian dengan total yang sama. Bagian jingga adalah belanja Ana. Garis putus-putus adalah rata-ratanya.',[
  [{s:90,n:3},'Tiga orang, total 90 ribu','Belanja Ana bisa sangat kecil atau hampir seluruh total. Rata-ratanya 30 ribu, sepertiga dari 90 ribu.','Tambah jadi 5 orang'],
  [{s:90,n:5},'Lima orang, total 90 ribu','Totalnya sama, tapi sekarang dibagi lima orang. Rata-rata belanja Ana turun menjadi 18 ribu.','Naikkan total jadi 150 ribu'],
  [{s:150,n:5},'Lima orang, total 150 ribu','Rata-ratanya naik menjadi 30 ribu. Yang menentukan hanya total dan banyak orangnya.']
],()=>{
  const ambil=r=>seq(1000,()=>seq(5,()=>-Math.log(r())))
  let data=ambil(acakan(931))
  return [range('s','Total di struk',30,150,90,' ribu',15)+range('n','Banyak orang',2,5,3,' orang')+button('ulang','Buat rincian lain'),({s:t,n},aksi)=>{
    if(aksi==='ulang')data=ambil(sembarang())
    const bagi=data.map(d=>{const q=d.slice(0,n),j=sum(q);return q.map(v=>v/j*t)}),X=skalaX(0,150,14,14),m=t/n,warna=[JINGGA,'#a9d3c3','#7fbfa9','#c6e0d6','#93c9b6']
    let s=bagi.slice(0,8).map((q,i)=>{let x=0;return q.map((v,j)=>{const k=kotak(X(x),12+16*i,X(x+v)-X(x),12,warna[j]);x+=v;return k}).join('')}).join('')+ruas(X(m),6,X(m),144,'var(--deep)',PUTUS)+sumbu(X,146,[0,50,100,150])
    return [svg(W,170,s,`Delapan rincian dengan total ${t} ribu untuk ${n} orang. Rata-rata belanja Ana ${num(m,1)} ribu`)+hint('Delapan contoh rincian, dalam ribu rupiah. Warna lain untuk teman-teman Ana.')+metrics(['Rata-rata belanja Ana menurut rumus',num(m,1)+' ribu'],['Rata-rata di 1.000 rincian',num(rerata(bagi.map(q=>q[0])),1)+' ribu']),`Belanja Ana dan ${n-1} ${n>2?'temannya':'teman'} saling bebas dan mengikuti distribusi yang sama. Jadi rata-ratanya ${t} ÷ ${n} = ${num(m,1)} ribu. Simulasi ini memakai belanja yang mengikuti Eksponensial.`]
  }]
})

define('tanda','9.3',4,'Z atau Z²','Apa yang masih belum diketahui?','Pilih angka mana yang kamu lihat, lalu geser nilai Z yang sebenarnya. Titik jingga adalah nilai Z yang masih mungkin menurut apa yang kamu lihat.',[
  [{t:1,z:2},'Kamu melihat Z² = 4','Z bisa 2 atau −2, dan keduanya sama mungkin. Rata-ratanya 0, jadi perkiraan untuk Z tetap 0.','Sekarang lihat Z langsung'],
  [{t:0,z:2},'Kamu melihat Z = 2','Tidak ada lagi yang belum pasti. Z² pasti 4.','Ubah Z jadi −1, tapi yang terlihat Z²'],
  [{t:1,z:-1},'Kamu melihat Z² = 1','Sekarang Z bisa 1 atau −1. Perkiraannya tetap 0. Z² memberi tahu jaraknya dari 0, tapi tidak memberi tahu arahnya.']
],()=>[pick('t','Yang kamu lihat',['Z','Z²'],1)+range('z','Nilai Z yang sebenarnya',-2.5,2.5,2,'',.1),({t,z})=>{
  const X=skalaX(-3,3,14,14),Y=skalaY(.42,126,16),titikZ=t?(z?[-Math.abs(z),Math.abs(z)]:[0]):[z],q=z*z
  let s=isi(daerah(phi,-3,3,X,Y),MUDA)+lekuk(garis(phi,-3,3,X,Y))+sumbu(X,126,[-3,-2,-1,0,1,2,3])
  s+=titikZ.map(v=>ruas(X(v),126,X(v),Y(phi(v)),'var(--rust)','style="stroke-width:3"')+titik(X(v),Y(phi(v)),5.5,'var(--rust)')).join('')
  return [svg(W,150,s,t?`Z kuadrat ${num(q)}. Nilai Z yang mungkin ${titikZ.map(v=>num(v,1)).join(' dan ')}`:`Z sudah diketahui, ${num(z,1)}`)+hint('Nilai Z. Kurvanya adalah PDF Normal baku.')+(t?metrics(['Yang terlihat, Z²',num(q)],['Perkiraan untuk Z','0']):metrics(['Yang terlihat, Z',num(z,1)],['Perkiraan untuk Z²',num(q)])),t?(z?`Kurva Normal baku simetris di sekitar 0. Jadi kalau cuma kuadratnya yang diketahui, ${num(Math.abs(z),1)} dan ${num(-Math.abs(z),1)} sama mungkin. Rata-ratanya 0.`:'Z² = 0 hanya punya satu kemungkinan, yaitu Z = 0.'):`Kalau Z = ${num(z,1)}, Z² pasti ${num(q)}. Perkiraannya selalu tepat.`]
}])

define('tigakelas','9.3',6,'Tiga kelas','Bagaimana rata-rata kelas digabungkan?','Geser banyak murid di setiap kelas. Lebar batang adalah banyak murid, dan tingginya rata-rata nilai kelas itu. Pilih apakah tingkat murid yang terpilih sudah diketahui.',[
  [{z:0,a:20,b:30,c:50},'Belum tahu tingkatnya','Semua 100 murid ikut dihitung. Rata-ratanya 77, lebih dekat ke kelas yang muridnya banyak.','Sudah tahu ia kelas 10'],
  [{z:1,a:20,b:30,c:50},'Ternyata ia kelas 10','Kelas 11 tidak ikut dihitung lagi. Rata-rata dari dua kelas yang tersisa adalah 84.','Kelas 10A jadi 60 murid'],
  [{z:1,a:60,b:30,c:50},'Kelas 10A lebih ramai','Bobot kelas 10A naik, jadi rata-rata kelas 10 naik menjadi sekitar 86,7.']
],()=>[pick('z','Yang sudah diketahui',['Belum ada','Ia murid kelas 10'])+range('a','Murid kelas 10A',10,60,20,'',10)+range('b','Murid kelas 10B',10,60,30,'',10)+range('c','Murid kelas 11',10,60,50,'',10),({z,a,b,c})=>{
  const n=[a,b,c],g=[90,80,70],pakai=z?[0,1]:[0,1,2],tot=sum(pakai.map(i=>n[i])),m=sum(pakai.map(i=>n[i]*g[i]))/tot,semua=a+b+c,u=268/semua,Y=v=>134-v*1.12,nama=['10A','10B','11']
  let x=36,s='',ujung=36
  n.forEach((k,i)=>{const on=pakai.includes(i);s+=kotak(x+.7,Y(g[i]),k*u-1.4,134-Y(g[i]),on?[HIJAU,'#7fbfa9',JINGGA][i]:'#e9eeec')+teks(x+k*u/2,152,nama[i],on?'var(--deep)':'var(--quiet)','middle',on?TEBAL:'');x+=k*u;if(on)ujung=x})
  s+=ruas(36,Y(m),ujung,Y(m),'var(--deep)','stroke-dasharray="5 4" style="stroke-width:2.4"')+ruas(36,134,304,134,'#879b98')+[0,50,100].map(v=>teks(30,Y(v)+4.5,v,'var(--quiet)','end')).join('')
  return [svg(W,160,s,`Rata-rata ${z?'murid kelas 10':'semua murid'} ${num(m,1)}`)+hint('Garis putus-putus adalah rata-rata murid yang masih dihitung.')+metrics(['Murid yang dihitung',num(tot)],[z?'Rata-rata kelas 10':'Rata-rata semua murid',num(m,1)]),`(${pakai.map(i=>`${n[i]} × ${g[i]}`).join(' + ')}) ÷ ${tot} = ${num(m,1)}.${z?' Banyak murid kelas 11 tidak berpengaruh.':''}`]
}])

// Study hours and marks with a curved pattern. Used to compare three kinds of guesses.
const JAM=[1,2,3,4,5],POLANILAI=[38,58,72,80,82],GESER=[[-9,-3,2,10],[-7,-4,3,8],[-10,1,3,6],[-6,-2,-1,9],[-5,-4,3,6]]
const MURID=JAM.flatMap((x,i)=>GESER[i].map(g=>[x,POLANILAI[i]+g]))
const GARISMURID=(()=>{const mx=rerata(MURID.map(d=>d[0])),my=rerata(MURID.map(d=>d[1])),b=sum(MURID.map(([x,y])=>(x-mx)*(y-my)))/sum(MURID.map(([x])=>(x-mx)**2));return [my-b*mx,b,my]})()
define('sisatebakan','9.3',8,'Sisa tebakan','Masih adakah pola di sisanya?','Ada 20 murid dengan lama belajar 1 sampai 5 jam. Pilih cara menebak nilai. Garis tegak tipis adalah sisa, yaitu selisih nilai murid dari tebakannya.',[
  [{t:0},'Satu tebakan untuk semua','Semua murid ditebak 66. Sisanya jelas mengikuti lama belajar. Murid yang belajar 1 jam nilainya di bawah tebakan, dan yang 5 jam di atasnya.','Pakai garis lurus'],
  [{t:1},'Tebakan dengan garis lurus','Sisanya tidak berkorelasi dengan X. Tapi korelasinya dengan X² belum 0, karena pola aslinya melengkung.','Pakai rata-rata setiap jam'],
  [{t:2},'Rata-rata untuk setiap lama belajar','Ini E(Y | X) untuk data ini. Sisanya tidak berkorelasi dengan X maupun X², dan rata-rata galat kuadratnya paling kecil.']
],()=>[pick('t','Cara menebak',['Rata-rata semua murid','Garis lurus','Rata-rata setiap lama belajar']),({t})=>{
  const [a,b,my]=GARISMURID,f=x=>t===0?my:t===1?a+b*x:POLANILAI[x-1],X=skalaX(.5,5.5,38,12),Y=v=>150-(v-20)*1.75,sisa=MURID.map(([x,y])=>y-f(x)),korelasi=h=>korel(MURID.map(d=>h(d[0])),sisa),mse=rerata(sisa.map(v=>v*v))
  let s=[20,40,60,80].map(v=>ruas(38,Y(v),W-12,Y(v),'#e3eae7')+teks(32,Y(v)+4.5,v,'var(--quiet)','end')).join('')
  s+=MURID.map(([x,y],i)=>ruas(X(x+((i%4)-1.5)*.13),Y(y),X(x+((i%4)-1.5)*.13),Y(f(x)),'#e9b48f')).join('')
  s+=t<2?ruas(X(.6),Y(t?a+b*.6:my),X(5.4),Y(t?a+b*5.4:my),'var(--deep)','style="stroke-width:2.6"'):JAM.map(x=>ruas(X(x-.36),Y(f(x)),X(x+.36),Y(f(x)),'var(--deep)','style="stroke-width:3.2"')).join('')
  s+=MURID.map(([x,y],i)=>titik(X(x+((i%4)-1.5)*.13),Y(y),4,'var(--green)','stroke="#fff"')).join('')+sumbu(X,150,JAM)
  const k=[korelasi(x=>x),korelasi(x=>x*x)]
  return [svg(W,174,s,`Rata-rata galat kuadrat ${num(mse,1)}. Korelasi sisa dengan X ${num(k[0])}, dengan X kuadrat ${num(k[1])}`)+hint('Lama belajar (jam) ke kanan, nilai ke atas. Garis gelap adalah tebakan.')+metrics(['Rata-rata galat kuadrat',num(mse,1)],['Korelasi sisa dengan X',num(k[0])],['Korelasi sisa dengan X²',num(k[1])]),['Tebakan ini mengabaikan lama belajar. Korelasinya masih besar, jadi tebakannya masih bisa diperbaiki.','Garis lurus menghapus korelasi sisa dengan X. Korelasi dengan X² masih ada, jadi masih ada fungsi X yang bisa memperbaiki tebakannya.','Di setiap lama belajar, rata-rata sisanya 0. Jadi kovarians sisa dengan fungsi X apa pun juga 0.'][t]]
}])

define('kemiringan','9.3',9,'Kemiringan garis','Apa yang menentukan kemiringannya?','Lama belajar rata-rata 5 jam dan nilai rata-rata 65. Geser kovarians dan varians lama belajar. Garisnya selalu melewati titik rata-rata itu.',[
  [{c:12,v:4},'Kovarians 12, varians 4','Kemiringannya 12 ÷ 4 = 3. Untuk murid yang belajar satu jam lebih lama, garis ini menebak nilai yang 3 lebih tinggi.','Ubah kovarians jadi 0'],
  [{c:0,v:4},'Kovarians 0','Garisnya datar. Garis ini memberi tebakan 65 untuk semua lama belajar.','Kembali ke kovarians 12, varians jadi 2'],
  [{c:12,v:2},'Kovarians 12 lagi, varians 2','Kovariansnya sama seperti di awal, tapi lama belajarnya lebih seragam. Kemiringannya 12 ÷ 2 = 6, dua kali kemiringan di awal.']
],()=>[range('c','Kovarians X dan Y',-12,16,12,'',2)+range('v','Varians X',2,8,4),({c,v})=>{
  const b=c/v,a=65-5*b,X=skalaX(0,10,38,12),Y=y=>146-(y-15)*1.3,f=x=>a+b*x,sx=Math.sqrt(v)
  let s=[20,40,60,80,100].map(q=>ruas(38,Y(q),W-12,Y(q),'#e3eae7')+teks(32,Y(q)+4.5,q,'var(--quiet)','end')).join('')+kotak(X(5-sx),148,X(5+sx)-X(5-sx),5,'#9fcdbb','rx="2"')
  s+=ruas(X(0),Y(f(0)),X(10),Y(f(10)),'var(--green)','style="stroke-width:2.8"')+titik(X(5),Y(65),6,'var(--rust)','stroke="#fff" stroke-width="1.5"')+sumbu(X,154,[0,2,4,6,8,10])
  return [svg(W,178,s,`Garis dengan kemiringan ${num(b)} dan titik potong ${num(a)}`)+hint('Lama belajar (jam) dan rata-rata nilai. Pita hijau di bawah adalah satu simpangan baku ke kiri dan kanan.')+metrics(['Kemiringan b',num(b),`${num(c)} ÷ ${v}`],['Titik potong a',num(a),`65 − 5 × b`]),`Garisnya adalah ${num(a)} ${b<0?'−':'+'} ${num(Math.abs(b))} × lama belajar. ${b===0?'Untuk setiap lama belajar, tebakannya 65.':`Untuk lama belajar yang lebih panjang satu jam, tebakannya ${b>0?'naik':'turun'} ${num(Math.abs(b))}. Garis ini hanya dipakai untuk menebak, bukan bukti sebab akibat.`}`]
}])

// ---------------------------------------------------------------- 9.4
define('tebakhujan','9.4',0,'Satu tebakan','Angka mana yang galat kuadratnya paling kecil?','Di dua hari hujan ada 20 dan 40 pembeli. Geser satu tebakan untuk keduanya. Kurva menunjukkan rata-rata galat kuadrat untuk setiap tebakan.',[
  [{t:25},'Tebakan 25','Besar kesalahannya 5 dan 15. Kuadratnya 25 dan 225, jadi rata-ratanya 125.','Ubah tebakannya jadi 30'],
  [{t:30},'Tebakan 30','Besar kesalahannya sama-sama 10. Rata-rata galat kuadratnya 100, yang paling kecil.','Coba tebakan 44'],
  [{t:44},'Tebakan 44','Besar kesalahannya 24 untuk hari dengan 20 pembeli dan 4 untuk hari dengan 40 pembeli. Kuadratnya 576 dan 16, jadi rata-ratanya naik menjadi 296.']
],()=>[range('t','Tebakan',10,50,25,' pembeli'),({t})=>{
  const X=skalaX(10,50,24,16),f=v=>(v-30)**2+100,m=f(t),Y=skalaY(520,164,58)
  let s=teks(14,14,'Selisih dari tebakan','var(--deep)','start',TEBAL)+ruas(X(20),27,X(t),27,JINGGA,'style="stroke-width:5"')+ruas(X(40),41,X(t),41,JINGGA,'style="stroke-width:5"')+titik(X(20),27,5.5,'var(--green)')+titik(X(40),41,5.5,'var(--green)')+ruas(X(t),20,X(t),164,'var(--rust)',PUTUS)
  s+=lekuk(garis(f,10,50,X,Y))+titik(X(t),Y(m),5.5,'var(--rust)','stroke="#fff" stroke-width="1.5"')+sumbu(X,164,[10,20,30,40,50])
  return [svg(W,188,s,`Tebakan ${t}, rata-rata galat kuadrat ${num(m)}`)+hint('Titik hijau adalah hari dengan 20 dan 40 pembeli. Kurva hijau adalah rata-rata galat kuadrat.')+metrics(['Galat kuadrat hari pertama',num((t-20)**2)],['Galat kuadrat hari kedua',num((t-40)**2)],['Rata-ratanya',num(m)]),t===30?'Tebakan 30 adalah rata-rata dari 20 dan 40. Tidak ada tebakan lain dengan galat kuadrat yang lebih kecil.':`Tebakan ini berjarak ${Math.abs(t-30)} dari 30. Rata-rata galat kuadratnya 100 + ${Math.abs(t-30)}² = ${num(m)}.`]
}])

define('bidang','9.4',2,'Bidang cuaca','Di mana titik terdekatnya?','Titik gelap adalah jumlah pembeli yang sebenarnya, Y = (20, 40, 60). Titik jingga adalah tebakanmu, dan selalu ada di bidang hijau karena hanya memakai cuaca. Garis di dalam bidang berisi tebakan yang sama untuk hujan dan cerah. Geser kedua tebakan sampai jarak dari titik jingga ke Y paling pendek.',[
  [{a:40,c:40},'Tebakan 40 untuk semua hari','Tebakannya sama untuk hujan dan cerah, jadi titiknya ada di garis. Di antara semua titik di garis itu, titik ini paling dekat dengan Y. Tapi bidangnya masih punya titik yang lebih dekat.','Pakai 30 saat hujan dan 60 saat cerah'],
  [{a:30,c:60},'Tebakan 30 dan 60','Titik jingga sekarang berimpit dengan titik hijau, titik di bidang yang paling dekat dengan Y. Garis dari Y ke titik ini tegak lurus dengan bidang. Titik ini disebut proyeksi Y.','Coba 45 dan 70'],
  [{a:45,c:70},'Tebakan 45 dan 70','Jarak ke Y lebih panjang, dan rata-rata galat kuadratnya naik dari 66,7 menjadi 250. Tambahannya, 183,3, sama dengan kuadrat jarak tebakanmu dari proyeksi.']
],()=>[range('a','Tebakan saat hujan',15,45,40,'',5)+range('c','Tebakan saat cerah',40,80,40,'',5),({a,c})=>{
  // Coordinates inside the plane, measured from the projection (30, 30, 60). The third one is the height of Y above the plane.
  const kx=4.4,T=(s,t,h)=>[150+s*kx+t*1.9,142-t*2.1-h*6.2],q=(a-30)*Math.SQRT2,r=c-60,h=10*Math.SQRT2
  const sudut=[[-22,-23],[24,-23],[24,22],[-22,22]].map(([s,t])=>T(s,t,0)),[x0,y0]=T(0,0,0),[xy,yy]=T(0,0,h),[xt,yt]=T(q,r,0),k1=T((38.5-30)*Math.SQRT2,38.5-60,0),k2=T((45.8-30)*Math.SQRT2,45.8-60,0),[xe,ye]=T(10*Math.SQRT2,-20,0)
  const mse=((20-a)**2+(40-a)**2+(60-c)**2)/3,pas=a===30&&c===60
  let s=isi('M'+sudut.map(p=>p.map(P).join(' ')).join('L')+'Z','#e1f1ea','stroke="#9cc4b2"')+ruas(...k1,...k2,'#6f9f8c','style="stroke-width:2.4"')+titik(xe,ye,3.5,'#4d7a69')
  s+=ruas(x0,y0,xy,yy,'var(--green)',PUTUS)+jalur(`M${P(x0+9)} ${P(y0)}v-9h-9`,'fill="none" stroke="var(--green)" stroke-width="1.6"')+titik(x0,y0,4,'var(--green)')+(pas?'':ruas(x0,y0,xt,yt,'#8fb5a6',PUTUS))+ruas(xy,yy,xt,yt,'var(--rust)','style="stroke-width:2.6"')+titik(xt,yt,6,'var(--rust)','stroke="#fff" stroke-width="1.5"')+titik(xy,yy,6,'var(--deep)','stroke="#fff" stroke-width="1.5"')
  s+=teks(xy-11,yy+5,'Y','var(--deep)','end',TEBAL)
  return [svg(W,200,s,`Tebakan ${a} saat hujan dan ${c} saat cerah. Rata-rata galat kuadrat ${num(mse,1)}`)+hint('Titik hijau adalah proyeksi Y. Garis jingga adalah jarak dari Y ke tebakanmu.')+metrics(['Rata-rata galat kuadrat',num(mse,1)],['Paling kecil, di proyeksi','66,7'],['Tambahan karena meleset dari proyeksi',num(mse-200/3,1)]),pas?'Tebakanmu sama dengan proyeksi, yaitu rata-rata untuk setiap cuaca. Tambahannya 0.':`Tambahannya (2 × (${a} − 30)² + (${c} − 60)²) ÷ 3 = ${num(mse-200/3,1)}. Angka ini tidak pernah negatif.${a===c?' Tebakan ini ada di garis konstanta, karena kedua angkanya sama.':''}`]
}])

define('segitigavar','9.4',4,'Segitiga varians','Berapa varians yang dijelaskan oleh cuaca?','Geser pembeli di hari cerah dan selisih antara kedua hari hujan. Rata-rata hari hujan tetap 30. Panjang sisi segitiga adalah simpangan baku, jadi kuadratnya adalah varians.',[
  [{w:60,d:20},'Cerah 60, hujan 20 dan 40','Kuadrat sisi datar 200, yaitu bagian varians yang dijelaskan cuaca. Kuadrat sisi tegak 66,7, yaitu perbedaan di antara kedua hari hujan. Jumlahnya 266,7, varians Y.','Samakan hari cerah dengan rata-rata hujan'],
  [{w:30,d:20},'Cerah 30','Jumlah pembeli di hari cerah sama dengan rata-rata di hari hujan, yaitu 30. Tahu cuacanya tidak mengubah tebakan, jadi sisi datarnya hilang.','Samakan kedua hari hujan, cerah 60'],
  [{w:60,d:0},'Kedua hari hujan sama','Saat hujan selalu ada 30 pembeli, dan saat cerah 60. Kalau cuacanya diketahui, tebakannya selalu tepat, jadi sisi tegaknya hilang.']
],()=>[range('w','Pembeli di hari cerah',30,80,60,'',5)+range('d','Selisih kedua hari hujan',0,40,20,'',4),({w,d})=>{
  const antar=2/9*(w-30)**2,dalam=d*d/6,tot=antar+dalam,u=8.2,p=Math.sqrt(antar)*u,l=Math.sqrt(dalam)*u,x0=40,y0=158
  let s=isi(`M${x0} ${y0}h${P(p)}v${P(-l)}Z`,'#e1f1ea')
  if(p>12&&l>12)s+=jalur(`M${P(x0+p-9)} ${y0}v-9h9`,'fill="none" stroke="#8fa8a0" stroke-width="1.4"')
  s+=ruas(x0,y0,x0+p,y0,'var(--green)','style="stroke-width:4"')+ruas(x0+p,y0,x0+p,y0-l,JINGGA,'style="stroke-width:4"')+ruas(x0,y0,x0+p,y0-l,'var(--deep)','style="stroke-width:2.6"')+(tot?'':titik(x0,y0,5,'var(--deep)'))
  return [svg(W,172,s,`Varians total ${num(tot,1)}, dijelaskan ${num(antar,1)}, sisa ${num(dalam,1)}`)+hint('Hijau untuk tebakan, jingga untuk sisa, dan gelap untuk Y.')+metrics(['Dijelaskan cuaca',num(antar,1)],['Sisa',num(dalam,1)],['Varians Y',num(tot,1)]),!tot?'Ketiga hari punya banyak pembeli yang sama. Semua variansnya 0.':`${num(antar,1)} + ${num(dalam,1)} = ${num(tot,1)}. Cuaca menjelaskan ${pct(antar/tot,0)} dari varians banyak pembeli.`]
}])

// ---------------------------------------------------------------- 9.5
define('duakurir','9.5',0,'Dua kurir','Dari mana asal ketidakpastiannya?','Rata-rata waktu kurir A 10 menit. Geser selisih rata-rata kedua kurir dan simpangan baku setiap kurir. Kedua kurir sama mungkin mengantar pesananmu.',[
  [{d:20,s:0},'Waktu setiap kurir selalu sama','Kurir A selalu 10 menit dan kurir B selalu 30 menit. Semua varians berasal dari perbedaan kedua kurir, yaitu 100.','Hapus selisihnya, tapi waktunya berubah-ubah'],
  [{d:0,s:4},'Rata-rata kedua kurir sama','Sekarang tahu siapa kurirnya tidak mengubah tebakanmu. Semua varians ada di dalam setiap kurir, yaitu 16.','Gabungkan keduanya'],
  [{d:20,s:4},'Dua sumber sekaligus','Variansnya 16 + 100 = 116. Merata-ratakan varians setiap kurir hanya memberi 16.']
],()=>[range('d','Kurir B lebih lama',0,30,20,' menit',2)+range('s','Simpangan baku setiap kurir',0,4,0,' menit'),({d,s:sb})=>{
  const a=10,b=10+d,m=(a+b)/2,dalam=sb*sb,antar=d*d/4,X=skalaX(0,50,14,14),f=c=>x=>phi((x-c)/sb)/sb/2,Y=sb?skalaY(Math.max(.115,d?0:f(a)(a)*2*1.1,f(a)(a)*1.1*(d<2*sb?1.9:1)),128,24):0
  let s=''
  if(sb){const g=x=>f(a)(x)+f(b)(x);s+=isi(daerah(f(a),0,50,X,Y,200),HIJAU,'opacity=".55"')+isi(daerah(f(b),0,50,X,Y,200),JINGGA,'opacity=".55"')+lekuk(garis(g,0,50,X,Y,240),'var(--deep)')}
  else s+=(d?batang(X(a),128,64,12,HIJAU)+batang(X(b),128,64,12,JINGGA):batang(X(a)-6,128,64,12,HIJAU)+batang(X(a)+6,128,64,12,JINGGA))
  s+=sumbu(X,128,[0,10,20,30,40,50])+segitiga(X(m),150)
  return [svg(W,160,s,`Varians di dalam kurir ${dalam}, antarkurir ${num(antar)}, total ${num(dalam+antar)}`)+hint('Waktu antar (menit). Hijau kurir A, jingga kurir B. Segitiga menunjukkan rata-rata semuanya. Bentuk loncengnya hanya ilustrasi.')+metrics(['Di dalam setiap kurir',num(dalam)+' menit²'],['Antarkurir',num(antar)+' menit²'],['Varians total',num(dalam+antar)+' menit²']),!d&&!sb?'Kedua kurir selalu butuh tepat 10 menit. Waktu antarnya sudah pasti, jadi variansnya 0.':!d?`Rata-rata kedua kurir sama, jadi bagian antarkurirnya 0. Simpangan bakunya ${sb} menit, sama seperti setiap kurir.`:`Rata-rata setiap kurir berjarak ${num(d/2)} menit dari rata-rata keduanya. Kuadratnya ${num(antar)}. ${sb?'':'Waktu setiap kurir selalu sama, jadi semua varians berasal dari perbedaan keduanya. '}Simpangan baku totalnya ${num(Math.sqrt(dalam+antar),1)} menit.`]
}])

const PASANGAN=(()=>{const r=acakan(954),z=()=>Math.sqrt(-2*Math.log(r()))*Math.cos(2*Math.PI*r());return seq(260,()=>[z(),z()])})()
define('tinggianak','9.5',3,'Ayah dan anak','Seberapa tinggi anak dari ayah yang sangat tinggi?','Satu titik adalah satu pasang ayah dan anak di simulasi. Semua angka dihitung dalam simpangan baku dari rata-rata masing-masing. Geser korelasi dan tinggi ayah. Garis tegak jingga menunjukkan rentang satu simpangan baku untuk tinggi anak.',[
  [{r:.5,z:2},'Ayah 2 simpangan baku di atas rata-rata','Dengan korelasi 0,5, anak dari ayah seperti ini rata-rata 1 simpangan baku di atas rata-rata. Titiknya ada di bawah garis putus-putus, yaitu garis kalau ayah dan anak sama jauhnya dari rata-rata masing-masing.','Naikkan korelasi jadi 0,9'],
  [{r:.9,z:2},'Korelasi 0,9','Tebakannya naik ke 1,8 dan rentangnya jauh lebih sempit. Tinggi ayah sekarang memberi petunjuk yang kuat.','Ubah korelasi jadi 0'],
  [{r:0,z:2},'Korelasi 0','Tinggi ayah tidak memberi petunjuk. Tebakannya 0, sama seperti sebelum tinggi ayah diketahui.']
],()=>[range('r','Korelasi',-.9,.9,.5,'',.1)+range('z','Tinggi ayah (simpangan baku)',-2.5,2.5,2,'',.5),({r,z})=>{
  const k=Math.sqrt(1-r*r),X=skalaX(-3.3,3.3,34,34),Y=v=>108-v*29,d=batas
  let s=ruas(X(-3),Y(-3),X(3),Y(3),'#9fb0ab',PUTUS)+PASANGAN.map(([a,b])=>[a,r*a+k*b]).filter(([a,b])=>Math.abs(a)<3.2&&Math.abs(b)<3.2).map(([a,b])=>titik(X(a),Y(b),2,'#7fb8a4','opacity=".75"')).join('')
  s+=ruas(X(-3.2),Y(-3.2*r),X(3.2),Y(3.2*r),'var(--green)','style="stroke-width:2.6"')+ruas(X(z),Y(d(r*z-k,-3.4,3.4)),X(z),Y(d(r*z+k,-3.4,3.4)),'var(--rust)','style="stroke-width:4"')+titik(X(z),Y(r*z),6,'var(--rust)','stroke="#fff" stroke-width="1.5"')+sumbu(X,210,[-3,-2,-1,0,1,2,3])+[-2,0,2].map(v=>teks(26,Y(v)+4.5,num(v),'var(--quiet)','end')).join('')
  return [svg(W,234,s,`Korelasi ${num(r,1)}, tinggi ayah ${num(z,1)}. Rata-rata tinggi anak ${num(r*z)}`)+hint('Tinggi ayah ke kanan, tinggi anak ke atas. Garis hijau adalah rata-rata tinggi anak.')+metrics(['Rata-rata tinggi anak',num(r*z)],['Simpangan baku tinggi anak',num(k,3)]),`${num(r,1)} × ${z<0?`(${num(z,1)})`:num(z,1)} = ${num(r*z)}. ${Math.abs(r)<1e-9?'Tahu tinggi ayah tidak mengubah tebakan, dan simpangan bakunya tetap 1.':`Simpangan bakunya turun dari 1 menjadi ${num(k,3)}. Nilai ini sama untuk semua tinggi ayah.`}`]
}])

// Twelve fixed deviations with mean 0 and variance 1.
const DEVIASI=(()=>{const a=seq(12,i=>-1.65+i*.3),m=rerata(a),q=Math.sqrt(rerata(a.map(v=>(v-m)**2)));return [4,9,1,7,11,2,6,0,10,5,8,3].map(i=>(a[i]-m)/q)})()
define('tigaumur','9.5',4,'Tiga kelompok umur','Berapa banyak yang dijelaskan oleh umur?','Setiap kelompok berisi 12 anak. Geser selisih rata-rata antarkelompok dan sebaran di dalam kelompok. Batang di bawah membagi varians total menjadi dua bagian.',[
  [{g:10,s:5},'Selisih 10 cm, sebaran 5 cm','Variansnya 25 di dalam kelompok dan sekitar 66,7 antarkelompok. Umur menjelaskan sekitar 73% dari varians tinggi.','Samakan rata-rata ketiga kelompok'],
  [{g:0,s:5},'Rata-rata ketiga kelompok sama','Variasi antarkelompoknya 0. Mengetahui umur tidak membantu menebak tinggi.','Selisih 20 cm, sebaran 2 cm'],
  [{g:20,s:2},'Kelompoknya terpisah jelas','Hampir semua varians berasal dari perbedaan umur. Kalau umurnya diketahui, tinggi anak bisa ditebak dengan kesalahan kecil.']
],()=>[range('g','Selisih rata-rata antarkelompok',0,20,10,' cm',2)+range('s','Simpangan baku di dalam kelompok',1,10,5,' cm'),({g,s:sb})=>{
  const dalam=sb*sb,antar=2/3*g*g,tot=dalam+antar,Y=v=>90-(v)*1.75,pusat=[-g,0,g],cx=[80,176,272]
  let s=[110,130,150].map(v=>ruas(38,Y(v-130),W-8,Y(v-130),'#e3eae7')+teks(32,Y(v-130)+4.5,v,'var(--quiet)','end')).join('')
  s+=pusat.map((m,j)=>DEVIASI.map((d,i)=>titik(cx[j]-30+5.5*i,Y(m+sb*d),3.4,'#7fb8a4')).join('')+ruas(cx[j]-35,Y(m),cx[j]+35,Y(m),'var(--rust)','style="stroke-width:3"')+teks(cx[j],182,['7 tahun','8 tahun','9 tahun'][j],'var(--deep)')).join('')
  const w=284*dalam/tot
  s+=kotak(16,194,w,16,'#7fb8a4')+kotak(16+w,194,284-w,16,JINGGA)
  return [svg(W,214,s,`Varians di dalam kelompok ${num(dalam)}, antarkelompok ${num(antar,1)}, total ${num(tot,1)}`)+hint('Tinggi (cm). Garis jingga adalah rata-rata kelompok. Di batang bawah, hijau di dalam kelompok dan jingga antarkelompok.')+metrics(['Di dalam kelompok',num(dalam,1)],['Antarkelompok',num(antar,1)],['Varians total',num(tot,1)]),!g?`Rata-rata ketiga kelompok sama. Mengetahui umurnya tidak membantu, dan simpangan bakunya tetap ${sb} cm.`:`Umur menjelaskan ${pct(antar/tot,0)} dari varians tinggi. Kalau umurnya sudah diketahui, simpangan baku tinggi turun dari ${num(Math.sqrt(tot),1)} cm menjadi ${sb} cm.`]
}])

// ---------------------------------------------------------------- 9.6
define('omzet','9.6',0,'Omzet harian','Mana yang lebih berpengaruh pada sebaran omzet?','Rata-rata ada 50 pembeli sehari, dan setiap orang rata-rata belanja 40 ribu. Geser kedua simpangan baku, lalu lihat seberapa lebar grafiknya. Batang di bawah grafik membagi varians omzet menurut asalnya. Grafiknya berisi 2.000 hari simulasi. Jumlah pembeli dan total belanjanya diambil dari distribusi Normal sebagai pendekatan, lalu jumlah pembeli dibulatkan dan nilai negatif diganti 0. Kode di §9.8 memakai distribusi lain, jadi bentuk grafiknya bisa berbeda.',[
  [{n:10,x:20},'Pembeli dan belanja sama-sama berubah','Simpangan baku omzetnya sekitar 424 ribu. Sekitar 89% variansnya datang dari jumlah pembeli yang berbeda setiap hari.','Jumlah pembeli selalu 50'],
  [{n:0,x:20},'Selalu ada 50 pembeli','Jumlah pembelinya selalu sama, jadi omzet cuma berbeda karena belanja setiap orang berbeda. Variansnya 50 × 20² = 20.000, dan simpangan bakunya sekitar 141 ribu.','Jumlah pembeli berbeda lagi, belanja selalu 40 ribu'],
  [{n:10,x:0},'Setiap orang belanja tepat 40 ribu','Jumlah pembelinya kembali berbeda setiap hari, dengan simpangan baku 10 orang. Setiap orang belanja tepat 40 ribu, jadi simpangan baku omzetnya 10 × 40 = 400 ribu.']
],()=>{
  const z=r=>Math.sqrt(-2*Math.log(r()))*Math.cos(2*Math.PI*r()),ambil=r=>seq(2000,()=>[z(r),z(r)])
  let data=ambil(acakan(961))
  return [range('n','Simpangan baku jumlah pembeli',0,14,10,' orang',2)+range('x','Simpangan baku belanja per orang',0,40,20,' ribu',5)+button('ulang','Buat 2.000 hari lain'),({n,x},aksi)=>{
    if(aksi==='ulang')data=ambil(sembarang())
    const A=x*x*50,B=1600*n*n,sd=Math.sqrt(A+B),o=data.map(([a,b])=>{const k=Math.max(0,Math.round(50+n*a));return Math.max(0,40*k+x*Math.sqrt(k)*b)}),X=skalaX(0,4,16,16),h=seq(40,i=>o.filter(v=>Math.min(39,Math.floor(v/100))===i).length/2000),Y=skalaY(Math.max(.1,...h)*1.08,112,12)
    let s=h.map((p,i)=>kotak(X(i/10)+.6,Y(p),X(.1)-X(0)-1.2,112-Y(p),HIJAU)).join('')+sumbu(X,112,[0,1,2,3,4])
    const w=A+B?284*A/(A+B):0
    s+=kotak(16,144,284,14,ABU)+(A+B?kotak(16,144,w,14,'#7fb8a4')+kotak(16+w,144,284-w,14,JINGGA):'')
    return [svg(W,164,s,`Simpangan baku omzet ${num(sd)} ribu`)+hint('Omzet harian (juta rupiah). Omzet mulai dari 3,9 juta digabung di batang terakhir. Di batang bawah, hijau dari perbedaan belanja per orang dan jingga dari perbedaan jumlah pembeli.')+metrics(['Rata-rata omzet','2 juta','menurut hitungan'],['Simpangan baku omzet',num(sd)+' ribu','menurut hitungan'],['Simpangan baku di 2.000 hari',num(Math.sqrt(rerata(o.map(v=>(v-rerata(o))**2))))+' ribu']),A+B?`Perbedaan belanja per orang menyumbang ${pct(A/(A+B),0)} varians, dan perbedaan jumlah pembeli menyumbang ${pct(B/(A+B),0)}.`:'Jumlah pembeli dan belanja per orang selalu sama, jadi omzetnya selalu tepat 2 juta.']
  }]
})

define('kotaacak','9.6',2,'Kota acak','Apa akibatnya kalau kotanya juga dipilih acak?','Pilih apakah kotanya dipilih acak atau di semua kota 50% penduduknya sakit. Geser banyak orang yang diperiksa. Rata-rata kedua pilihan sama, tapi sebarannya berbeda.',[
  [{m:0,n:10},'Semua kota 50%','Banyak orang sakit biasanya di sekitar 5. Variansnya hanya 2,5.','Pilih kota secara acak'],
  [{m:1,n:10},'Kota dipilih acak','Sekarang semua hasil dari 0 sampai 10 sama mungkin. Rata-ratanya tetap 5, tapi variansnya 10.','Periksa 20 orang'],
  [{m:1,n:20},'Periksa 20 orang','Sebagian besar varians, 33,33 dari 36,67, datang dari pemilihan kota. Menambah orang dari satu kota membuat proporsi di kota itu diperkirakan lebih teliti, tapi tidak memberi petunjuk tentang kota lain.']
],()=>[pick('m','Penduduk yang sakit',['50% di semua kota','Berbeda, kota dipilih acak'])+range('n','Orang yang diperiksa',5,20,10,' orang',5),({m,n})=>{
  const a=seq(n+1,k=>m?1/(n+1):bin(n,.5,k)),dalam=m?n/6:n/4,antar=m?n*n/12:0,l=288/(n+1),Y=skalaY(.34,122,12)
  let s=a.map((p,k)=>batang(14+l*(k+.5),122,Y(p),l*.72,m?JINGGA:HIJAU,'rx="2"')+(k%(n>10?5:n>5?2:1)?'':teks(14+l*(k+.5),141,k))).join('')+ruas(14,122,302,122,'#879b98')+segitiga(14+l*(n/2+.5),144)
  return [svg(W,154,s,`Banyak orang sakit dari ${n} orang. Varians ${num(dalam+antar,1)}`)+hint('Banyak orang sakit di dalam sampel. Segitiga menunjukkan rata-ratanya.')+metrics(['Dari orang yang terpilih',num(dalam)],['Dari kota yang terpilih',num(antar)],['Varians total',num(dalam+antar)]),m?`Setiap hasil dari 0 sampai ${n} punya peluang 1/${n+1}. Rata-ratanya ${num(n/2,1)}.`:`Hanya orangnya yang dipilih acak, jadi banyak orang sakit mengikuti Bin(${n}, 0,5). Rata-ratanya ${num(n/2,1)}.`]
}])

const pmfNB=(r,p,k)=>Math.exp(logGamma(r+k)-logGamma(r)-logGamma(k+1)+r*Math.log(p)+k*Math.log(1-p))
const DUGAAN=[[5,1,'Gamma(5, 1)'],[50,10,'Gamma(50, 10)']]
define('buspasti','9.6',3,'Laju yang belum pasti','Apa bedanya menduga laju dan merasa sudah tahu?','Kedua dugaan punya rata-rata 5 bus per jam. Dugaan kedua memakai pengamatan yang lebih lama. Batang hijau memperhitungkan ketidakpastian laju. Titik jingga menganggap lajunya pasti 5.',[
  [{d:0,t:2},'Dugaan dari 1 jam pengamatan','Rata-rata keduanya 10 bus. Batang hijau lebih tersebar, dengan varians 30. Titik jingga variansnya hanya 10.','Pakai dugaan dari 10 jam'],
  [{d:1,t:2},'Dugaan dari 10 jam pengamatan','Lajunya sekarang lebih pasti. Variansnya turun menjadi 12, hampir sama dengan titik jingga.','Kembali ke 1 jam, lalu tunggu 3 jam'],
  [{d:0,t:3},'Menunggu 3 jam','Bagian varians dari laju yang belum pasti tumbuh dengan kuadrat waktu. Sekarang 45 dari total 60.']
],()=>[pick('d','Dugaan awal tentang laju',DUGAAN.map(q=>q[2]))+range('t','Lama menunggu',1,3,2,' jam'),({d,t})=>{
  const [r,b]=DUGAAN[d],m=r*t/b,e=r*t*t/b/b,K=36,l=288/(K+1),Y=skalaY(.19,122,12)
  let s=seq(K+1,k=>batang(14+l*(k+.5),122,Y(pmfNB(r,b/(b+t),k)),l*.74,HIJAU)).join('')+seq(K+1,k=>pois(m,k)>.0008?titik(14+l*(k+.5),Y(pois(m,k)),2.9,'var(--rust)'):'').join('')+ruas(14,122,302,122,'#879b98')+[0,10,20,30].map(k=>teks(14+l*(k+.5),141,k)).join('')+segitiga(14+l*(m+.5),144)
  return [svg(W,154,s,`Banyak bus dalam ${t} jam. Varians ${num(m+e)} dibandingkan ${num(m)}`)+hint(`Banyak bus dalam ${t} jam. Segitiga adalah rata-rata, sama untuk keduanya.`)+metrics(['Rata-rata',num(m)+' bus'],['Varians, laju belum pasti',num(m+e)],['Varians, laju dianggap pasti 5',num(m)]),`Ketidakpastian tentang laju menambah ${num(e)} ke varians. Kalau lajunya dianggap pasti, tambahan ini hilang dan hasilnya terlihat lebih pasti daripada seharusnya.`]
}])

// ---------------------------------------------------------------- 9.7
define('cuaca','9.7',0,'Cuaca besok','Bagaimana cuaca yang sudah diketahui mengubah perkiraan?','Geser peluang hujan, lalu pilih apa yang sudah kamu ketahui. Saat hujan, rata-ratanya 20 pembeli dengan simpangan baku 4. Saat cerah, rata-ratanya 45 dengan simpangan baku 6. Bentuk kurvanya hanya ilustrasi, karena rata-rata dan varians saja tidak menentukan bentuk distribusinya.',[
  [{k:0,p:40},'Cuaca belum diketahui','Perkiraannya 35 pembeli, dengan varians 178. Ada dua bukit, karena besok bisa hujan atau cerah.','Ternyata hujan'],
  [{k:1,p:40},'Besok pasti hujan','Hanya bukit kiri yang tersisa. Perkiraannya 20 pembeli, dan variansnya tinggal 16.','Cuaca belum diketahui, peluang hujan 80%'],
  [{k:0,p:80},'Peluang hujan 80%','Bukit kiri lebih tinggi, dan rata-ratanya turun menjadi 25. Rata-rata saat hujan tetap 20. Yang berubah hanya bobotnya.']
],()=>[pick('k','Yang sudah diketahui',['Belum ada','Besok hujan','Besok cerah'])+range('p','Peluang hujan',10,90,40,'%',10),({k,p:h})=>{
  const p=h/100,q=1-p,m=20*p+45*q,dalam=16*p+36*q,antar=p*(20-m)**2+q*(45-m)**2,X=skalaX(0,70,12,12),A=x=>phi((x-20)/4)/4,B=x=>phi((x-45)/6)/6,w=k===0?[p,q]:k===1?[1,0]:[0,1],Y=skalaY(.108,122,14),r=k===0?m:k===1?20:45,v=k===0?dalam+antar:k===1?16:36
  let s=(w[0]?isi(daerah(x=>w[0]*A(x),4,36,X,Y),'#a9c9d9')+lekuk(garis(x=>w[0]*A(x),4,36,X,Y),BIRU):'')+(w[1]?isi(daerah(x=>w[1]*B(x),21,69,X,Y),'#f8dcc4')+lekuk(garis(x=>w[1]*B(x),21,69,X,Y),JINGGA):'')+sumbu(X,122,[0,20,40,60])+segitiga(X(r),144)
  return [svg(W,154,s,`Rata-rata ${num(r,1)} pembeli dengan varians ${num(v,1)}`)+hint('Banyak pembeli besok. Biru saat hujan, jingga saat cerah. Segitiga menunjukkan rata-ratanya.')+metrics(['Rata-rata',num(r,1)],['Varians',num(v,1)],['Simpangan baku',num(Math.sqrt(v),1)]),k?`Peluang hujan tidak dipakai lagi, karena cuacanya sudah diketahui. Ini ${k===1?'E(Y | X = hujan) = 20 dan Var(Y | X = hujan) = 16':'E(Y | X = cerah) = 45 dan Var(Y | X = cerah) = 36'}.`:`20 × ${num(p)} + 45 × ${num(q)} = ${num(m,1)}. Untuk variansnya, rata-rata dari 16 dan 36 dengan bobot tadi adalah ${num(dalam,1)}. Perbedaan kedua rata-rata menambah ${num(antar,1)}.`]
}])

const ISTILAH=[['X = x',158,20],['E(Y | X = x)',158,76],['E(Y | X)',78,138],['Var(Y | X)',238,138],['E(Y)',78,206],['Var(Y)',238,206]]
const KAITAN=[
  [0,1,'Syarat ke rata-rata','Angka','Ambil satu nilai x. Hitung rata-rata Y hanya dari kemungkinan dengan X = x. Hasilnya satu angka.'],
  [1,2,'Ganti x dengan X','Variabel acak','Hitung rata-rata itu untuk setiap x, lalu ganti x dengan X. Hasilnya variabel acak, karena X belum terlihat.'],
  [2,4,'Hukum Adam','Angka','Rata-ratakan E(Y | X) dengan bobot peluang X. Hasilnya E(Y).'],
  [2,3,'Varians bersyarat','Variabel acak','Kurangi Y dengan E(Y | X), kuadratkan, lalu rata-ratakan dengan X diketahui. Hasilnya Var(Y | X).'],
  [3,5,'Di dalam kelompok','Angka','Rata-ratakan Var(Y | X). Hasilnya variasi di dalam kelompok, satu dari dua bagian Var(Y).'],
  [2,5,'Antarkelompok','Angka','Hitung varians dari E(Y | X). Hasilnya variasi antarkelompok, bagian kedua dari Var(Y).']
]
define('petaistilah','9.7',4,'Peta istilah','Bagaimana semua istilah ini tersambung?','Pilih satu hubungan. Garis jingga menunjukkan langkahnya. Kotak bergaris putus-putus berisi variabel acak, dan kotak bergaris penuh berisi angka atau syarat.',[
  [{h:1},'Dari angka ke variabel acak','Rumusnya sama, tapi X belum diketahui. Karena itu hasilnya masih acak.','Lihat hukum Adam'],
  [{h:2},'Hukum Adam','E(Y | X) masih bergantung pada X. Setelah dirata-ratakan untuk semua nilai X, hasilnya satu angka, E(Y).','Lihat bagian antarkelompok'],
  [{h:5},'Variasi antarkelompok','Varians dari E(Y | X) hanya satu bagian. Tambahkan variasi di dalam kelompok untuk mendapat Var(Y).']
],()=>[pick('h','Hubungan',KAITAN.map(r=>r[2]),1),({h})=>{
  const [a,b,nama,jenis,isiTeks]=KAITAN[h]
  let s=KAITAN.map(([p,q],i)=>ruas(ISTILAH[p][1],ISTILAH[p][2],ISTILAH[q][1],ISTILAH[q][2],i===h?'var(--rust)':'#b5c8c0',`style="stroke-width:${i===h?4:2}"`)).join('')
  s+=ISTILAH.map(([n,x,y],i)=>{const on=i===a||i===b,l=i===1?104:84;return kotak(x-l/2,y-16,l,32,on?'#fbeadd':'#fff',`rx="10" stroke="${on?'var(--rust)':'#9fb5ad'}" stroke-width="1.6" ${i===2||i===3?'stroke-dasharray="5 3"':''}`)+`<text x="${x}" y="${y+5}" font-size="13.5" text-anchor="middle" font-weight="650" fill="${on?'var(--rust)':'var(--deep)'}">${n}</text>`}).join('')
  return [svg(W,228,s,`${nama}, dari ${ISTILAH[a][0]} ke ${ISTILAH[b][0]}`)+metrics([nama,jenis,'jenis hasilnya']),isiTeks]
}])

// ---------------------------------------------------------------- 9.8
define('ulangtawar','9.8',0,'10.000 tawaran','Apakah pembaginya tawaran yang diterima atau semua tawaran?','Simulasi di halaman ini memakai 10.000 tawaran, sedangkan kode R dan Python memakai 100.000. Setiap tawaran memakai nilai barang yang baru. Geser harganya, lalu bandingkan kedua rata-rata. Bagian hijau adalah barang yang tawarannya diterima.',[
  [{b:600},'Tawar 600 ribu','Sekitar 9.000 dari 10.000 tawaran diterima. Rata-rata ruginya sekitar 150 ribu per tawaran yang diterima, dan sekitar 135 ribu kalau semua tawaran dihitung.','Turunkan jadi 200 ribu'],
  [{b:200},'Tawar 200 ribu','Hanya sekitar 3.000 tawaran diterima. Kedua rata-ratanya sekarang jauh berbeda, karena pembaginya jauh berbeda.','Coba tawar 0'],
  [{b:0},'Tawar 0','Tidak ada tawaran yang diterima, jadi rata-rata pertama tidak bisa dihitung. Rata-rata untuk semua tawaran tetap bisa dihitung, dan hasilnya 0.']
],()=>{
  const ambil=r=>seq(10000,()=>r())
  let data=ambil(acakan(981))
  return [range('b','Harga tawaran',0,1000,600,' ribu',100)+button('ulang','Ulangi 10.000 kali lagi'),({b:h},aksi)=>{
    if(aksi==='ulang')data=ambil(sembarang())
    const b=h/1000,ya=data.filter(v=>b>=v*2/3),n=ya.length,u=sum(ya.map(v=>v-b)),X=skalaX(0,1,16,16),Y=skalaY(620,122,14),semua=seq(20,i=>data.filter(v=>Math.min(19,Math.floor(v*20))===i).length),lolos=seq(20,i=>ya.filter(v=>Math.min(19,Math.floor(v*20))===i).length)
    let s=semua.map((m,i)=>kotak(X(i/20)+.7,Y(m),X(.05)-X(0)-1.4,122-Y(m),ABU)+kotak(X(i/20)+.7,Y(lolos[i]),X(.05)-X(0)-1.4,122-Y(lolos[i]),HIJAU)).join('')+sumbu(X,122,[0,.25,.5,.75,1],v=>num(1000*v))+segitiga(X(b),144,'var(--rust)')
    return [svg(W,154,s,`${num(n)} dari 10.000 tawaran diterima`)+hint('Nilai barang (ribu rupiah). Segitiga jingga adalah harga yang ditawarkan.')+metrics(['Tawaran diterima',num(n),'dari 10.000'],['Rata-rata untung yang diterima',n?ribu(u/n):'Tidak ada',b?`hitungan ${ribu(Math.min(1,1.5*b)/2-b)}`:''],['Rata-rata untung semua tawaran',ribu(u/10000),`hitungan ${ribu(untungSemua(b))}`]),n?`Total untungnya sama di kedua rata-rata. Yang pertama dibagi ${num(n)}, dan yang kedua dibagi 10.000.`:'Kalau tidak ada yang diterima, pembagi untuk rata-rata pertama adalah 0 dan rata-ratanya tidak terdefinisi. Kalau semua tawaran dihitung, rata-ratanya 0.']
  }]
})

define('ulangpola','9.8',2,'10.000 deretan','Seberapa lama pola yang ditunggu muncul?','Setiap putaran melempar koin sampai polanya lengkap. Tidak ada putaran yang dibuang. Batang menunjukkan di lemparan ke berapa pola itu lengkap.',[
  [{p:0},'Menunggu GG','Paling sering selesai di lemparan ke-2. Tapi ada juga yang lama sekali, jadi rata-ratanya sekitar 6.','Menunggu GA'],
  [{p:1},'Menunggu GA','Rata-ratanya sekitar 4. Peluang selesai tepat di lemparan ke-2 sama dengan GG, tapi putaran yang sangat lama lebih jarang terjadi.']
],()=>{
  const ambil=r=>POLA.map((_,p)=>seq(10000,()=>{let q=0,w=0;while(q<2){const g=r()<.5;q=q===0?+g:g===(p===0)?2:p?1:0;w++}return w}))
  let data=ambil(acakan(982))
  return [pick('p','Pola yang ditunggu',POLA)+button('ulang','Ulangi 10.000 kali lagi'),({p},aksi)=>{
    if(aksi==='ulang')data=ambil(sembarang())
    const a=data[p],K=20,h=seq(K-1,i=>a.filter(w=>i===K-2?w>=K:w===i+2).length/10000),l=288/(K-1),Y=skalaY(.29,122,12)
    let s=h.map((v,i)=>batang(14+l*(i+.5),122,Y(v),l*.76,i===K-2?ABU:p?JINGGA:HIJAU,'rx="2"')).join('')+ruas(14,122,302,122,'#879b98')+[2,6,10,14].map(w=>teks(14+l*(w-1.5),141,w)).join('')+teks(302,141,'20 ke atas','var(--quiet)','end')+segitiga(14+l*(rerata(a)-1.5),144)
    return [svg(W,154,s,`Rata-rata ${num(rerata(a))} lemparan sampai ${POLA[p]}`)+hint('Lemparan yang melengkapi pola. Segitiga menunjukkan rata-ratanya.')+metrics(['Rata-rata simulasi',num(rerata(a))],['Menurut hitungan',num(SISA[p][0])],['Yang paling lama',num(Math.max(...a))+' lemparan']),`Selesai di lemparan ke-2 terjadi di ${pct(h[0],1)} putaran. Menurut hitungan, peluangnya 25% untuk kedua pola.`]
  }]
})

define('titikgaris','9.8',3,'Garis dari data','Seberapa dekat garisnya dengan nilai asli?','Datanya dibuat dengan y = 3 + 5x + galat. Geser besar galatnya. Garis hijau dihitung dari 100 titik, dan garis putus-putus memakai nilai asli.',[
  [{s:1},'Galat dengan simpangan baku 1','Kemiringan dan titik potongnya dekat dengan 5 dan 3, tapi tidak tepat sama.','Perbesar galat jadi 4'],
  [{s:4},'Galat dengan simpangan baku 4','Titiknya lebih menyebar. Garis dari data sekarang lebih mudah meleset dari garis asli.','Hilangkan galatnya'],
  [{s:0},'Tanpa galat','Semua titik tepat di garis asli. Rumusnya menemukan 5 dan 3 dengan tepat.']
],()=>{
  const z=r=>Math.sqrt(-2*Math.log(r()))*Math.cos(2*Math.PI*r()),ambil=r=>seq(100,()=>[z(r),z(r)])
  let data=ambil(acakan(983))
  return [range('s','Simpangan baku galat',0,5,1)+button('ulang','Ambil 100 titik lain'),({s:g},aksi)=>{
    if(aksi==='ulang')data=ambil(sembarang())
    const d=data.map(([x,e])=>[x,3+5*x+g*e]),mx=rerata(d.map(q=>q[0])),my=rerata(d.map(q=>q[1])),b=sum(d.map(([x,y])=>(x-mx)*(y-my)))/sum(d.map(([x])=>(x-mx)**2)),a=my-b*mx,X=skalaX(-3.4,3.4,34,12),Y=v=>90-(v-3)*3.05,pas=v=>batas(v,-24,30)
    let s=[-20,0,20].map(v=>ruas(34,Y(v),W-12,Y(v),'#e3eae7')+teks(30,Y(v)+4.5,num(v),'var(--quiet)','end')).join('')+d.map(([x,y])=>titik(X(batas(x,-3.4,3.4)),Y(pas(y)),2.8,'#7fb8a4')).join('')+ruas(X(-3.2),Y(3-16),X(3.2),Y(3+16),'#6d7f7b',PUTUS)+ruas(X(-3.2),Y(a-3.2*b),X(3.2),Y(a+3.2*b),'var(--green)','style="stroke-width:2.6"')+sumbu(X,176,[-3,-2,-1,0,1,2,3])
    return [svg(W,200,s,`Garis dari data, titik potong ${num(a)} dan kemiringan ${num(b)}`)+hint('x ke kanan, y ke atas.')+metrics(['Kemiringan dari data',num(b),'nilai asli 5'],['Titik potong dari data',num(a),'nilai asli 3']),g?`Kemiringannya meleset ${num(Math.abs(b-5))} dari 5. Dengan 100 titik lain, hasilnya bisa berbeda.`:'Tanpa galat, 100 titik ini tepat membentuk satu garis.']
  }]
})
}

if(typeof document!=='undefined')init()
