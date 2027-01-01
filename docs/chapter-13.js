'use strict'
// Chapter 13. Poisson processes. Everything stays inside this block.
{
const BIRU='#35708c',TRUK='#b04c22',JINGGA='#e9955f',HIJAU='#48aa90',MUDA='#dcefe7',UNGU='#8a7cb8',PUCAT='#f6dccb',ABU='#c3cfca'
const W=316

// Numbers. Minus signs use the proper character and never print -0.
const num=(x,d=2)=>number(+x.toFixed(d)||0,d).replace('-','−')
const P=x=>+x.toFixed(2)
const batas=(x,a,b)=>Math.min(b,Math.max(a,x))
// A small positive share is never shown as 0, and a share below 1 is never shown as 100.
const persen=(p,d=1)=>{const x=100*p,u=10**-d;return x>1e-9&&x<u/2?'<'+num(u,d)+'%':x<100-1e-9&&x>=100-u/2?'>'+num(100-u,d)+'%':num(x,d)+'%'}
const angka=(...a)=>metrics(...a.map(m=>m.map(x=>String(x).replace(/<(?=\d)/g,'&lt;').replace(/>(?=\d)/g,'&gt;'))))
// For calculated probabilities. p and q = 1 − p are both given, so a tiny remainder is not lost in rounding.
const peluang=(p,q)=>p>0&&q>0?100*p<.05?'<0,1%':100*q<.05?'>99,9%':num(100*p,1)+'%':p>0?'100%':'0%'
// Marks that almost touch are moved up or down, so they can still be counted. Their time does not change.
const lajur=(xs,min=9.4)=>{const u=[-1e9,-1e9,-1e9],o=[];xs.map((x,i)=>[x,i]).sort((a,b)=>a[0]-b[0]).forEach(([x,i])=>{let k=u.findIndex(v=>x-v>=min);if(k<0)k=u.indexOf(Math.min(...u));u[k]=x;o[i]=[0,-9,9][k]});return o}
const GESER=' Tanda yang hampir berimpit digeser ke atas atau ke bawah supaya bisa dihitung. Waktunya tetap.'
const rerata=a=>{let s=0;for(const x of a)s+=x;return s/a.length}
const ragam=a=>{const m=rerata(a);let s=0;for(const x of a)s+=(x-m)**2;return s/(a.length-1)}

// Drawing helpers.
const kotak=(x,y,w,h,warna,o='')=>`<rect x="${P(x)}" y="${P(y)}" width="${P(Math.max(0,w))}" height="${P(Math.max(0,h))}" fill="${warna}" ${o}/>`
const titik=(x,y,r,warna,o='')=>`<circle cx="${P(x)}" cy="${P(y)}" r="${r}" fill="${warna}" ${o}/>`
const ruas=(x1,y1,x2,y2,warna='var(--rust)',o='')=>`<path d="M${P(x1)} ${P(y1)}L${P(x2)} ${P(y2)}" fill="none" stroke="${warna}" stroke-width="1.8" ${o}/>`
const garisTitik=(a,warna,tebal=1.8,o='')=>`<path d="M${a.map(([x,y])=>P(x)+' '+P(y)).join('L')}" fill="none" stroke="${warna}" stroke-width="${tebal}" stroke-linejoin="round" ${o}/>`
const PUTUS='stroke-dasharray="4 4"',TEBAL='font-weight="650"',SUMBU='#879b98',KISI='#cfdad5'
// A thin white outline keeps text readable when a line passes behind it.
const teks=(x,y,s,warna='var(--quiet)',jangkar='middle',o='')=>`<text x="${P(x)}" y="${P(y)}" font-size="13" text-anchor="${jangkar}" fill="${warna}" ${warna==='#fff'?'':'paint-order="stroke" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"'} ${o}>${esc(s)}</text>`
const keterangan=(a,y=10)=>{let x=8,s='';for(const [w,t] of a){s+=kotak(x,y-9,12,12,w,'rx="2"')+teks(x+17,y+1.5,t,'var(--deep)','start');x+=29+t.length*6.8}return s}
// Event marks. A cross is a truck or type 1, a diamond is a car or type 2.
const silang=(x,y,w=TRUK,r=4.4,t=2)=>`<path d="M${P(x-r)} ${P(y-r)}L${P(x+r)} ${P(y+r)}M${P(x-r)} ${P(y+r)}L${P(x+r)} ${P(y-r)}" stroke="${w}" stroke-width="${t}" stroke-linecap="round"/>`
const wajik=(x,y,w=BIRU,r=5.2)=>`<path d="M${P(x)} ${P(y-r)}L${P(x+r)} ${P(y)}L${P(x)} ${P(y+r)}L${P(x-r)} ${P(y)}Z" fill="#fff" stroke="${w}" stroke-width="2"/>`
const tanda=(j,x,y)=>j===1?silang(x,y):wajik(x,y)
const bintang=(x,y,r=8,w=JINGGA)=>`<path d="M${seq(10,i=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.42:r;return P(x+q*Math.cos(a))+' '+P(y+q*Math.sin(a))}).join('L')}Z" fill="${w}" stroke="#8d3a17" stroke-width="1.2" stroke-linejoin="round"/>`
// A horizontal axis with evenly spaced labels.
const sumbu=(X,y,T,langkah,turun=18,tulis=num)=>ruas(X(0),y,X(T),y,SUMBU)+seq(Math.floor(T/langkah+1e-9)+1,i=>i*langkah).map(v=>ruas(X(v),y,X(v),y+4,SUMBU)+teks(X(v),y+turun,tulis(v))).join('')
const garis=(y,x0=16,x1=300)=>ruas(x0,y,x1,y,SUMBU)
const skala=(T,x0=16,x1=300)=>t=>x0+t/T*(x1-x0)

// A seeded generator. The first sample is the same for all readers, and the buttons draw new ones.
const acakan=benih=>()=>{
  benih=benih+0x6D2B79F5|0
  let t=Math.imul(benih^benih>>>15,1|benih)
  t=t+Math.imul(t^t>>>7,61|t)^t
  return ((t^t>>>14)>>>0)/4294967296
}
const benihBaru=()=>randomInt(2**31)
const expo=r=>-Math.log(1-r())
const undiPoisson=(m,r)=>{let k=0,t=expo(r);while(t<m){k++;t+=expo(r)}return k}
const undiGamma=(k,r)=>{let s=0;for(let i=0;i<k;i++)s+=expo(r);return s}
// All arrival times of a Poisson process in (0, T].
const proses=(laju,T,r)=>{const a=[];if(laju<=0)return a;for(let t=expo(r)/laju;t<=T;t+=expo(r)/laju)a.push(t);return a}
const urutkan=a=>[...a].sort((x,y)=>x-y)
const faktorial=n=>{let f=1;for(let i=2;i<=n;i++)f*=i;return f}
const pdfGamma=(x,j,l)=>x<0?0:l**j*x**(j-1)*Math.exp(-l*x)/faktorial(j-1)
const pdfBeta=(x,a,b)=>x<0||x>1?0:faktorial(a+b-1)/faktorial(a-1)/faktorial(b-1)*x**(a-1)*(1-x)**(b-1)
const nbin=(r,p,k)=>C(k+r-1,k)*p**r*(1-p)**k
const ekorPois=(m,j)=>sum(seq(j,k=>pois(m,k)))
const bawah=n=>String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d])

// Bars for a probability function, with one value marked.
const batang=(nilai,{x0=46,x1=304,dasar=130,puncak=22,aktif=-1,acuan=null,maks=0,judul='',awal=0,langkah=0,warna=HIJAU}={})=>{
  const n=nilai.length,u=(x1-x0)/n,w=Math.min(26,u*.72),m=Math.max(maks,...nilai,...(acuan||[]))*1.06,Y=v=>dasar-v/m*(dasar-puncak),L=langkah||Math.ceil(n/12),j=jarakSumbu(100*m)/100
  let s=judul?teks(2,12,judul,'var(--quiet)','start'):''
  for(let v=j;v<=m;v+=j)s+=ruas(x0,Y(v),x1,Y(v),KISI)+teks(x0-5,Y(v)+4.5,num(100*v)+'%','var(--quiet)','end')
  return s+nilai.map((v,i)=>{const x=x0+u*(i+.5),q=Array.isArray(warna)?warna[i]:warna;return kotak(x-w/2,Y(v),w,dasar-Y(v),i===aktif?JINGGA:q,'rx="1.5"')+(acuan?titik(x,Y(acuan[i]),3.1,'var(--rust)','stroke="#fff" stroke-width="1"'):'')+(i===aktif||i%L===0&&(aktif<0||L===1||Math.abs(i-aktif)>1)?teks(x,dasar+17,awal+i,i===aktif?'var(--rust)':'var(--quiet)','middle',i===aktif?TEBAL:''):'')}).join('')+ruas(x0,dasar,x1,dasar,SUMBU)
}
// A histogram of counts, with the calculated curve drawn over it.
const jarakSumbu=m=>{const b=10**Math.floor(Math.log10(m/3));return b*[1,2,5,10].find(k=>m/(k*b)<=4)}
const hitungKelas=(a,lo,hi,n)=>{const c=seq(n,()=>0);for(const x of a){const i=Math.floor((x-lo)/(hi-lo)*n);if(i>=0&&i<n)c[i]++}return c}
const gambarHist=(c,{lo,hi,tanda:t,kurva,x0=42,x1=304,dasar=150,puncak=14,warna=HIJAU})=>{
  const teori=seq(121,i=>{const x=lo+(hi-lo)*i/120;return [x,kurva(x)]})
  const atas=Math.max(1,...c,...teori.map(q=>q[1]))*1.04,Y=v=>dasar-v/atas*(dasar-puncak),X=x=>x0+(x-lo)/(hi-lo)*(x1-x0),w=(x1-x0)/c.length,j=jarakSumbu(atas)
  let s=''
  for(let v=0;v<=atas;v+=j)s+=(v?ruas(x0,Y(v),x1,Y(v),KISI):'')+teks(x0-6,Y(v)+4.5,num(v),'var(--quiet)','end')
  return s+c.map((v,i)=>kotak(x0+w*i+.5,Y(v),w-1,dasar-Y(v),warna)).join('')+ruas(x0,dasar,x1,dasar,SUMBU)+garisTitik(teori.map(([x,y])=>[X(x),Y(y)]),'var(--rust)',2)+t.map(x=>teks(X(x),dasar+18,num(x))).join('')
}

// The seven vehicles used in every first example, as in the three linked figures. Times are in minutes, 1 is a truck and 2 a car.
const TUJUH=[[1.25,2],[1.91,1],[3.45,2],[3.8,2],[5.91,2],[6.8,1],[7.8,1]]
const WAKTU=TUJUH.map(q=>q[0])
const tandai=(a,p,r)=>a.map(t=>[t,r()<p?1:2])
const jam=t=>{const d=Math.round(t*60);return d<60?d+' detik':Math.floor(d/60)+' menit'+(d%60?' '+d%60+' detik':'')}

// ---------------------------------------------------------------- cover
labs.gerbang13=root=>{
  let r=acakan(21),isi=[],borong=false
  root.innerHTML='<div class="kicker"></div><div class="papan13"></div><p class="kunci13">Setiap tanda × adalah satu kendaraan. Angka di bawah kotak adalah jumlah kendaraan yang lewat di menit itu. Kotak jingga adalah menit yang terakhir dihitung. Letak tanda di dalam kotak tidak menunjukkan detiknya. Gambar memuat paling banyak 10 menit terakhir, tapi rata-ratanya dihitung dari semua menit.</p><p class="rinci13" role="status" aria-atomic="true"></p><div class="btns"><button type="button" class="go">Menit berikutnya</button><button type="button">+10 menit</button><button type="button">Ulangi</button></div>'
  const pukul=m=>String((8+Math.floor(m/60))%24).padStart(2,'0')+'.'+String(m%60).padStart(2,'0')
  const mulai='Pukul 08.00 dan belum ada yang dihitung. Tekan “Menit berikutnya”, lalu hitung tanda × di kotaknya.'
  const satu=(k,n,s)=>`${k===2?'Menit ini berisi tepat 2 kendaraan.':k?`Menit ini berisi ${k} kendaraan, bukan 2.`:'Menit ini kosong.'} Sejak pukul 08.00 sudah lewat ${num(s)} kendaraan dalam ${num(n)} menit, rata-rata ${num(s/n)} per menit.`
  const banyak=(n,s,d)=>`Sudah ${num(n)} menit. Yang berisi tepat 2 kendaraan hanya ${num(d)} menit. Seluruhnya lewat ${num(s)} kendaraan, rata-rata ${num(s/n)} per menit.`
  const ruang=[mulai,satu(10,1111,2222),banyak(1111,2222,333)]
  function tampil(){
    const n=isi.length,awal=Math.max(0,n-10),s=sum(isi.map(a=>a.length))
    let g=''
    for(let i=0;i<10;i++){
      const m=awal+i,a=isi[m],x=4+62*(i%5),y=20+76*Math.floor(i/5),baru=m===n-1
      g+=teks(x+29,y-6,pukul(m))+kotak(x,y,58,30,a?baru?PUCAT:MUDA:'#f3f5f3',`rx="5" stroke="${a?baru?TRUK:'#b9d4c8':'#d5dfda'}" stroke-width="${baru&&a?2:1}"`)
      if(a)g+=a.map((_,z)=>{const k=a.length,b=k>5?2:1,c=Math.ceil(k/b),d=z%c;return silang(x+58*(d+1)/((z<c?c:k-c)+1),y+(b===1?15:z<c?9:21),TRUK,b===1?4:3.2)}).join('')+teks(x+29,y+46,a.length,'var(--deep)','middle',TEBAL)
    }
    $('.kicker',root).textContent=n?borong?`${num(n)} menit sudah dihitung`:`Menit ke-${num(n)}, pukul ${pukul(n-1)} sampai ${pukul(n)}`:'Gerbang tol, pukul 08.00'
    $('.papan13',root).innerHTML=svg(W,152,g,n?`${Math.min(10,n)} menit terakhir berisi ${isi.slice(-10).map(a=>a.length).join(', ')} kendaraan`:'Sepuluh kotak menit yang masih kosong')
    const t=!n?mulai:borong?banyak(n,s,isi.filter(a=>a.length===2).length):satu(isi[n-1].length,n,s)
    $('.rinci13',root).innerHTML=`<span>${t}</span>${ruang.map(v=>`<i data-t="${v}" aria-hidden="true"></i>`).join('')}`
  }
  $$('button',root).forEach((b,z)=>b.onclick=()=>{
    if(z===2){isi=[];borong=false;r=acakan(benihBaru())}
    else{borong=z===1;for(let k=0;k<(z?10:1);k++)isi.push(proses(2,1,r))}
    tampil()
  })
  tampil()
}

// ---------------------------------------------------------------- 13.1
const LAJU=[1,2,5]
define('tigalaju','13.1',0,'Tiga gerbang selama 10 menit','Kenapa jarak antartandanya tidak rata?','Setiap tanda × adalah satu kendaraan. Ketiga garis memakai waktu yang sama, dari menit ke-0 sampai ke-10. Pilih satu gerbang untuk membaca angkanya.',[
  [{l:0},'Gerbang dengan laju 1 per menit','Selama 10 menit lewat 15 kendaraan, padahal rata-ratanya 10. Beberapa tanda berdekatan, lalu ada bagian kosong yang lamanya 1 menit 35 detik.','Lihat laju 2 per menit'],
  [{l:1},'Gerbang dengan laju 2 per menit','Yang lewat 18 kendaraan, sedikit di bawah rata-rata 20. Satu menit berisi 4 kendaraan, dan jeda terpanjangnya 1 menit 7 detik.','Lihat laju 5 per menit'],
  [{l:2},'Gerbang dengan laju 5 per menit','Yang lewat 52 kendaraan, dekat dengan rata-rata 50. Tandanya lebih rapat, tapi tetap ada yang bergerombol. Menit yang paling ramai berisi 9 kendaraan.']
],()=>{
  let benih=3
  return [pick('l','Gerbang yang dibaca',LAJU.map(x=>x+' per menit'))+button('baru','Hitung 10 menit lain'),({l},act)=>{
    if(act)benih=benihBaru()
    const a=LAJU.map((x,i)=>proses(x,10,acakan(benih+977*i))),X=skala(10)
    const s=a.map((q,i)=>{const y=40+50*i;return (i===l?kotak(4,y-31,308,43,'#eef6f2','rx="5"'):'')+teks(10,y-15,`Laju ${LAJU[i]} per menit`,'var(--deep)','start',i===l?TEBAL:'')+teks(306,y-15,q.length+' kendaraan','var(--deep)','end',i===l?TEBAL:'')+garis(y)+q.map(t=>silang(X(t),y,TRUK,4)).join('')}).join('')+sumbu(X,160,10,2)
    const q=a[l],jeda=q.map((t,i)=>t-(i?q[i-1]:0)),m=Math.max(...seq(10,i=>q.filter(t=>t>i&&t<=i+1).length))
    return [svg(W,184,s,LAJU.map((x,i)=>`laju ${x}, terlihat ${a[i].length} kendaraan`).join('. '))+hint('Sumbu datar, menit sejak pukul 08.00.')+angka(['Yang terlihat',num(q.length),'kendaraan'],['Rata-rata model',num(10*LAJU[l]),`${LAJU[l]} × 10 menit`],['Jeda terpanjang',q.length?jam(Math.max(...jeda)):'tidak ada',`rata-rata jeda ${jam(1/LAJU[l])}`]),
      q.length?`Menit yang paling ramai berisi ${m} kendaraan, padahal rata-ratanya ${LAJU[l]} per menit. Tanda yang berdekatan muncul tanpa ada yang mengatur.`:'Tidak ada kendaraan sama sekali selama 10 menit ini. Itu jarang, tapi bisa terjadi.']
  }]
})

define('selang','13.1',3,'Satu selang dan waktu di luarnya','Apa yang dihitung kalau kita memilih selang (a, b]?','Pilih kapan mulai menghitung dan berapa lama. Hanya tanda di daerah jingga yang dihitung. Lajunya 1 kendaraan per menit. Contoh pertama adalah catatan 7 kendaraan yang dipakai di seluruh bab ini.',[
  [{a:2,L:3},'Dari menit ke-2 sampai ke-5','Dua kendaraan lewat di dalam selang. Rata-rata untuk 3 menit adalah 3. Batang jingga menunjukkan peluang hitungannya tepat 2.','Mulai di menit ke-5'],
  [{a:5,L:3},'Dari menit ke-5 sampai ke-8','Panjangnya tetap 3 menit, jadi grafik peluangnya tidak berubah. Yang berubah hanya hitungannya. Kali ini ada 3 kendaraan.','Hitung selama 5 menit'],
  [{a:5,L:5},'Dari menit ke-5 sampai ke-10','Selangnya lebih panjang, jadi rata-ratanya naik menjadi 5. Hitungannya tetap 3, karena sesudah menit ke-8 tidak ada lagi yang lewat.']
],()=>{
  let a=WAKTU
  return [range('a','Mulai di menit ke-',0,5,2)+range('L','Lama menghitung',1,5,3,' menit')+button('baru','Catatan lain'),({a:m,L},act)=>{
    if(act)a=proses(1,10,acakan(benihBaru()))
    const X=skala(10),b=m+L,d=a.filter(t=>t>m&&t<=b).length,l=a.length-d,n=Math.max(13,d+1),dy=lajur(a.map(X))
    const s=kotak(X(m),18,X(b)-X(m),32,PUCAT)+ruas(X(m),18,X(m),50,TRUK,PUTUS)+ruas(X(b),18,X(b),50,TRUK)+garis(36)+a.map((t,i)=>silang(X(t),36+dy[i],t>m&&t<=b?TRUK:'#9aa9a5')).join('')+sumbu(X,50,10,1)
    const g=batang(seq(n,k=>pois(L,k)),{dasar:106,puncak:14,aktif:d})
    return [svg(W,76,s,`Di dalam selang ${d} kendaraan, di luar ${l}`)+hint('Sumbu datar, menit sejak pukul 08.00.'+(dy.some(v=>v)?GESER:''))+svg(W,130,g,`Peluang jumlah kendaraan dalam ${L} menit`)+hint(`Sumbu datar, jumlah kendaraan dalam ${L} menit. Tinggi batang, peluangnya.`)+angka(['Di dalam selang',num(d),'kendaraan'],['Rata-rata model',num(L),`1 × ${L} menit`],['Di luar selang',num(l),'kendaraan']),
      `Peluang selang ${L} menit berisi tepat ${d} kendaraan adalah ${persen(pois(L,d))}. Angka ${l} di luar selang tidak mengubah peluang itu, karena waktunya tidak bertumpuk.`]
  }]
})

define('dualitas','13.1',4,'Dua kalimat yang sama','Apakah kalimat tentang waktu selalu cocok dengan kalimat tentang hitungan?','Geser waktu t, lalu pilih nomor kendaraan j. Bandingkan jawaban kedua kalimat di bawah garis waktu. Catatannya tetap 7 kendaraan yang sama.',[
  [{t:3,j:3},'Lihat di menit ke-3','Kendaraan ketiga lewat di menit ke-3,45. Di menit ke-3 yang lewat baru 2. Kedua jawabannya ya.','Maju ke menit ke-4'],
  [{t:4,j:3},'Lihat di menit ke-4','Sudah 4 kendaraan yang lewat, termasuk kendaraan ketiga. Kedua jawabannya berubah menjadi tidak.','Pilih kendaraan ke-6'],
  [{t:4,j:6},'Tunggu kendaraan ke-6','Kendaraan keenam baru lewat di menit ke-6,8. Hitungan 4 masih kurang dari 6. Kedua jawabannya ya lagi.']
],()=>[range('t','Waktu t, menit ke-',0,10,3,'',.5)+range('j','Nomor kendaraan j',1,7,3),({t,j})=>{
  const X=skala(10),n=WAKTU.filter(x=>x<=t).length,T=WAKTU[j-1],ya=T>t
  let s=kotak(X(0),22,X(t)-X(0),30,MUDA)+garis(37)+WAKTU.map((x,i)=>silang(X(x),37,i===j-1?TRUK:'#7f958f',i===j-1?5.4:4.2,i===j-1?2.6:2)).join('')+ruas(X(t),19,X(t),52,'var(--deep)')+teks(batas(X(t),26,290),14,'t = '+num(t),'var(--deep)','middle',TEBAL)+sumbu(X,52,10,2)
  s+=[[`T${bawah(j)} > t`,`Kendaraan ke-${j} sesudah t`],[`N(t) < ${j}`,`Hitungan di bawah ${j}`]].map(([a,b],i)=>{const y=82+38*i;return kotak(6,y,304,32,ya?'#eef6f2':'#f4f2ef','rx="6"')+teks(14,y+20.5,a,'var(--deep)','start',TEBAL)+teks(82,y+20.5,b,'var(--deep)','start')+teks(302,y+20.5,ya?'Ya':'Tidak',ya?'var(--green)':'var(--rust)','end',TEBAL)}).join('')
  return [svg(W,156,s,`Di waktu ${num(t)} sudah lewat ${n} kendaraan. Kedua kalimat ${ya?'benar':'salah'}`)+hint('Daerah hijau, waktu dari 0 sampai t. Tanda yang dicetak tebal, kendaraan ke-j.')+angka(['N(t)',num(n),'kendaraan sampai t'],[`T${bawah(j)}`,num(T),'menit'],[`Peluang T${bawah(j)} > t`,persen(ekorPois(t,j)),'laju 1 per menit']),
    `Di catatan ini N(t) = ${n} dan T${bawah(j)} = ${num(T)}. ${ya?'Kedua kalimatnya benar.':'Kedua kalimatnya salah.'} Peluang di bawah gambar dihitung dari model, bukan dari satu catatan ini.`]
}])

const LEBAR=[.5,.1,.01]
define('kotak','13.1',6,'Dua kotak sempit','Berapa peluang kendaraan pertama dan kedua jatuh tepat di dua kotak ini?','Pilih tempat kotak pertama dan kotak kedua, lalu lebarnya h. Waktu di antara kotak harus kosong. Lajunya 1 kendaraan per menit.',[
  [{a:1,b:3,h:0},'Kotak selebar 0,5 menit','Peluangnya kecil, jadi kita bagi dengan luas h × h. Hasilnya belum sama dengan PDF bersama, karena kotaknya masih lebar.','Sempitkan kotaknya'],
  [{a:1,b:3,h:2},'Kotak selebar 0,01 menit','Peluangnya jauh lebih kecil. Sesudah dibagi luasnya, angkanya sudah dekat dengan PDF bersama.','Geser kotak pertama'],
  [{a:2,b:3,h:2},'Kotak pertama di menit ke-2','Angkanya tidak berubah. PDF bersama hanya memakai waktu kendaraan terakhir.','Geser kotak kedua'],
  [{a:2,b:5,h:2},'Kotak kedua di menit ke-5','Sekarang angkanya turun, karena bagian yang harus kosong menjadi lebih panjang.']
],()=>[range('a','Kotak pertama di menit ke-',0,2,1,'',.5)+range('b','Kotak kedua di menit ke-',3,8,3,'',.5)+pick('h','Lebar kotak h',LEBAR.map(x=>num(x)+' menit')),({a,b,h:i})=>{
  const h=LEBAR[i],X=skala(10),p=h*(Math.exp(-b)-Math.exp(-b-h)),f=Math.exp(-b),w=Math.max(3,X(h)-X(0))
  const s=kotak(X(0),32,X(b)-X(0),18,'#eef1ef')+[a,b].map((x,k)=>kotak(X(x),22,w,38,JINGGA,'rx="1.5"')+teks(X(x)+w/2,16,k+1,'var(--deep)','middle',TEBAL)).join('')+sumbu(X,62,10,2)
  return [svg(W,86,s,`Kotak di menit ke-${num(a)} dan ke-${num(b)}, lebar ${num(h)}`)+hint('Jingga, kotak 1 dan kotak 2 yang harus terisi. Abu-abu, waktu yang harus kosong. Sumbu datar, menit sejak pukul 08.00.')+angka(['Kedua kotak cocok',num(1e6*p,1e6*p<100?2:0),'rata-rata dari 1 juta catatan'],['Peluang ÷ (h × h)',num(p/h/h,4)],['PDF bersama',num(f,4),'λ² × e pangkat −λt₂']),
    `Perbandingan peluang dengan luas kotak ${num(p/h/h,4)}, dan PDF bersamanya ${num(f,4)}. Menggeser kotak pertama tidak mengubah keduanya selama kotak kedua tetap di tempatnya.`]
}])

define('tungguj','13.1',8,'Waktu kendaraan ke-j','Kapan kendaraan ke-j lewat kalau catatannya diulang ribuan kali?','Komputer membuat 4.000 catatan dengan laju 1 per menit. Dari setiap catatan hanya waktu kendaraan ke-j yang diambil. Garis jingga adalah PDF Gamma dikali 4.000 dan lebar kelas.',[
  [{j:1},'Kendaraan pertama','Batang paling tinggi ada di dekat nol. Menunggu sebentar lebih sering terjadi daripada menunggu lama.','Lihat kendaraan ke-3'],
  [{j:3},'Kendaraan ketiga','Sekarang puncaknya menjauh dari nol, karena tiga jeda harus lewat dulu. Rata-ratanya dekat dengan 3 menit.','Lihat kendaraan ke-7'],
  [{j:7},'Kendaraan ketujuh','Rata-ratanya dekat dengan 7 menit, tapi sebarannya lebar. Menurut model, di sekitar 13% catatan kendaraan ketujuh baru lewat sesudah menit ke-10.']
],()=>{
  let benih=11
  return [range('j','Nomor kendaraan j',1,7,1)+button('baru','4.000 catatan lain'),({j},act)=>{
    if(act)benih=benihBaru()
    const r=acakan(benih),a=seq(4000,()=>undiGamma(j,r)),l=a.filter(x=>x>18).length
    return [svg(W,176,gambarHist(hitungKelas(a,0,18,36),{lo:0,hi:18,tanda:[0,3,6,9,12,15,18],kurva:x=>4000*.5*pdfGamma(x,j,1)}),`Rata-rata waktu kendaraan ke-${j} adalah ${num(rerata(a))} menit`)+hint(`Sumbu datar, menit sejak pukul 08.00. Sumbu tegak, banyak catatan di setiap kelas selebar 0,5 menit.${l?` Sebanyak ${l} catatan lebih dari 18 menit dan tidak digambar.`:''}`)+angka(['Rata-rata simulasi',num(rerata(a)),'menit'],['Rata-rata model',num(j),'j ÷ 1 menit'],['Lewat sesudah menit ke-10',persen(a.filter(x=>x>10).length/4000),'hitungan '+persen(ekorPois(10,j))]),
      `${j>1?`Waktu kendaraan ke-${j} adalah jumlah ${j} jeda.`:'Waktu kendaraan pertama sama dengan satu jeda.'} Semakin besar j, semakin jauh puncaknya dari nol dan semakin lebar sebarannya.`]
  }]
})

const JEDA7=WAKTU.map((t,i)=>+(t-(i?WAKTU[i-1]:0)).toFixed(2))
define('sambung','13.1',9,'Menyambung jeda','Di mana kendaraan berikutnya diletakkan?','Di model ini setiap jeda diundi dari Expo(1) dalam menit. Geser jumlah kendaraan, lalu lihat jeda baru disambung di ujung jeda sebelumnya. Jeda pertama sampai ketujuh di contoh ini berasal dari catatan 7 kendaraan yang dipakai di seluruh bab.',[
  [{n:1},'Satu jeda','Jeda pertama 1,25 menit, jadi kendaraan pertama ada di menit ke-1,25.','Tambah jeda kedua'],
  [{n:2},'Dua jeda','Jeda kedua 0,66 menit. Disambung ke 1,25, hasilnya menit ke-1,91.','Sambung sampai tujuh'],
  [{n:7},'Tujuh jeda','Kendaraan ketujuh ada di menit ke-7,8. Jumlah kendaraannya kita yang menentukan. Waktu kendaraan terakhirnya yang acak.']
],()=>{
  let x=JEDA7
  return [range('n','Jumlah kendaraan n',0,7,1)+button('baru','Jeda lain'),({n},act)=>{
    if(act){const r=acakan(benihBaru());x=seq(7,()=>expo(r))}
    const t=[0];x.forEach(v=>t.push(t[t.length-1]+v))
    const T=Math.max(10,Math.ceil(t[7]/5)*5),X=skala(T)
    const s=seq(n,i=>kotak(X(t[i]),18+(i%2)*13,X(t[i+1])-X(t[i]),11,i===n-1?JINGGA:i%2?'#b9d4c8':'#8fc4b3')+ruas(X(t[i+1]),18+(i%2)*13,X(t[i+1]),60,ABU,PUTUS)).join('')+garis(62)+seq(n,i=>silang(X(t[i+1]),62)).join('')+sumbu(X,76,T,T/5)
    return [svg(W,100,s,`Waktu kendaraan ${seq(n,i=>num(t[i+1])).join(', ')}`)+hint('Setiap pita adalah satu jeda. Pita jingga, jeda yang terakhir ditambahkan. Sumbu datar, menit sejak pukul 08.00.')+angka(['Jeda terakhir',n?num(x[n-1]):'belum ada',n?'menit':''],[n?`Waktu kendaraan ke-${n}`:'Waktu kendaraan',n?num(t[n]):'belum ada',n?'menit':''],['Rata-rata model',num(n),'n ÷ 1 menit']),
      n===1?`Jeda pertama langsung menjadi waktu kendaraan pertama, yaitu menit ke-${num(t[1])}.`:n?`${seq(n,i=>num(x[i])).join(' + ')} = ${num(t[n])} menit${Math.abs(sum(x.slice(0,n).map(v=>+v.toFixed(2)))-t[n])>.005?', dengan jeda yang dibulatkan':''}. ${t[n]<=10?'Jumlah kendaraan selama 10 menit belum diketahui, karena jeda berikutnya belum diundi.':'Kendaraan ini lewat sesudah menit ke-10, jadi jumlah selama 10 menit sudah bisa dihitung.'}`:'Belum ada jeda yang diundi. Hitungannya masih nol di menit ke-0.']
  }]
})

define('gerombol','13.1',10,'Dua kendaraan hampir bersamaan','Seberapa sering ada dua kendaraan berurutan yang jaraknya hanya beberapa detik?','Pilih laju, jumlah jeda yang dilihat, dan batas jaraknya. Tanda jingga menunjukkan pasangan yang jaraknya tidak lebih dari batas itu.',[
  [{l:0,m:9,d:6},'Sepuluh kendaraan, batas 6 detik','Untuk satu jeda, peluangnya hanya sekitar 9,5%. Untuk 9 jeda, peluang ada paling sedikit satu pasang naik menjadi 59,3%.','Lihat 40 kendaraan'],
  [{l:0,m:39,d:6},'Empat puluh kendaraan','Dengan 39 jeda, hampir pasti ada pasangan yang berdekatan. Peluangnya sekitar 98%.','Kembali ke 10, naikkan lajunya'],
  [{l:2,m:9,d:6},'Kembali ke 10 kendaraan, laju 5 per menit','Jumlah jedanya kembali 9, tapi lajunya naik dari 1 menjadi 5 per menit. Rata-rata jedanya hanya 12 detik. Peluangnya 98,9%, padahal di laju 1 hanya 59,3%.']
],()=>{
  let benih=12
  return [pick('l','Laju',LAJU.map(x=>x+' per menit'))+range('m','Jumlah jeda',1,49,9)+range('d','Batas jarak',1,30,6,' detik')+button('baru','Kendaraan lain'),({l:i,m,d},act)=>{
    if(act)benih=benihBaru()
    const l=LAJU[i],r=acakan(benih),x=seq(m,()=>expo(r)/l),t=[0];x.forEach(v=>t.push(t[t.length-1]+v))
    const X=skala(t[m],12,304),dekat=x.map(v=>v*60<=d),n=dekat.filter(Boolean).length,p=q=>1-Math.exp(-l*m*q/60),Y=v=>118-v*92,Z=q=>46+q/30*256,pd=peluang(p(d),Math.exp(-l*m*d/60))
    const dy=lajur(t.map(X))
    const a=garis(22,12,304)+t.map((v,k)=>silang(X(v),22+dy[k],dekat[k-1]||dekat[k]?'#e0702c':'#7f958f',4)).join('')
    let g=[.5,1].map(v=>ruas(46,Y(v),302,Y(v),KISI)+teks(41,Y(v)+4.5,num(100*v)+'%','var(--quiet)','end')).join('')+ruas(46,Y(0),302,Y(0),SUMBU)+garisTitik(seq(61,k=>[Z(k/2),Y(p(k/2))]),HIJAU,2.4)+ruas(Z(d),Y(p(d)),Z(d),Y(0),TRUK,PUTUS)+titik(Z(d),Y(p(d)),4.6,TRUK)+[0,10,20,30].map(v=>teks(Z(v),136,v)).join('')
    return [svg(W,44,a,`Ada ${n} jeda yang tidak lebih dari ${d} detik`)+hint(`Contoh ${m+1} kendaraan, dari yang pertama sampai yang terakhir. Panjang garisnya ${jam(t[m])}.${dy.some(v=>v)?GESER:''}`)+svg(W,144,g,`Peluang ada pasangan berdekatan ${pd}`)+hint('Sumbu datar, batas jarak dalam detik. Sumbu tegak, peluang ada paling sedikit satu jeda yang tidak lebih dari batas itu.')+angka(['Peluang untuk satu jeda',peluang(1-Math.exp(-l*d/60),Math.exp(-l*d/60))],['Peluang ada di '+m+' jeda',pd],['Di contoh ini',num(n),'jeda yang pendek']),
      n?`Di contoh ini ada ${n} jeda yang tidak lebih dari ${d} detik. Waktunya diundi komputer dari model, jadi tidak ada penyebab khusus di baliknya.`:`Di contoh ini tidak ada jeda yang sependek itu. Menurut model, peluang tidak ada sama sekali ${esc(peluang(Math.exp(-l*m*d/60),p(d)))}.`]
  }]
})

// ---------------------------------------------------------------- 13.2
define('bagi','13.2',0,'Jumlahnya sudah diketahui','Berapa kendaraan yang ada di kiri batas?','Jumlah kendaraan dalam 10 menit sudah diketahui, yaitu n. Geser batas t₁ dan lihat berapa yang jatuh di kiri. Letak kendaraannya contoh acak.',[
  [{n:12,t:3},'12 kendaraan, batas di menit ke-3','Di contoh ini 3 kendaraan ada di kiri batas dan 9 di kanan. Rata-rata di kiri 3,6. Tombol “Letak lain” mengubah pembagiannya, tapi jumlahnya tetap 12.','Geser batasnya ke menit ke-5'],
  [{n:12,t:5},'Batas di menit ke-5','Batasnya sekarang di tengah, jadi rata-rata di kiri naik menjadi 6. Di letak ini ada 5 di kiri dan 7 di kanan.','Kurangi jumlahnya menjadi 7'],
  [{n:7,t:5},'Hanya 7 kendaraan','Rata-rata di kiri menjadi 3,5. Di letak ini ada 3 di kiri, jadi di kanan pasti 4.']
],()=>{
  let u=(r=>seq(20,()=>10*r()))(acakan(93))
  return [range('n','Jumlah seluruhnya n',0,20,12)+range('t','Batas t₁, menit ke-',.5,9.5,3,'',.5)+button('baru','Letak lain'),({n,t},act)=>{
    if(act){const r=acakan(benihBaru());u=seq(20,()=>10*r())}
    const a=u.slice(0,n),k=a.filter(x=>x<=t).length,X=skala(10),dy=lajur(a.map(X))
    const s=kotak(X(0),24,X(t)-X(0),34,PUCAT)+kotak(X(t),24,X(10)-X(t),34,'#dfeaf0')+garis(41)+a.map((x,i)=>silang(X(x),41+dy[i],x<=t?TRUK:BIRU)).join('')+ruas(X(t),20,X(t),62,'var(--deep)')+teks(batas((X(0)+X(t))/2,32,284),16,`kiri ${k}`,'var(--rust)','middle',TEBAL)+teks(batas((X(t)+X(10))/2,32,284),16,`kanan ${n-k}`,BIRU,'middle',TEBAL)+sumbu(X,64,10,2)
    return [svg(W,88,t<1.5||t>8.5?s.replace(/<text[^>]*>(kiri|kanan) \d+<\/text>/g,'')+teks(12,16,`kiri ${k}`,'var(--rust)','start',TEBAL)+teks(304,16,`kanan ${n-k}`,BIRU,'end',TEBAL):s,`Di kiri ${k}, di kanan ${n-k}`)+hint('Sumbu datar, menit sejak pukul 08.00.'+(dy.some(v=>v)?GESER:''))+svg(W,130,batang(seq(n+1,i=>bin(n,t/10,i)),{dasar:106,puncak:14,aktif:k}),'Peluang jumlah kendaraan di kiri batas')+hint(`Sumbu datar, jumlah kendaraan di kiri batas. Tinggi batang, peluang dari Bin(${n}, ${num(t/10)}).`)+angka(['Di kiri',num(k)],['Rata-rata model',num(n*t/10),`${n} × ${num(t/10)}`],['Di kanan',num(n-k),`${n} − ${k}`]),
      n?`Peluang tepat ${k} di kiri adalah ${persen(bin(n,t/10,k))}. Karena seluruhnya ada ${n}, jumlah di kanan langsung ditentukan oleh jumlah di kiri.`:'Kalau jumlahnya nol, hitungan di kiri dan di kanan pasti nol.']
  }]
})

const JARANG=[.1,.2,.5]
define('satu','13.2',2,'Satu kendaraan saja','Apakah laju kendaraan menentukan di mana satu kendaraan itu lewat?','Hanya lewat satu kendaraan dalam 10 menit. Setiap kotak adalah satu menit. Kotak jingga adalah s menit pertama.',[
  [{s:3,l:0},'Tiga menit pertama','Kedua peluang di bawah gambar dibagi. Hasilnya 30%, sama dengan 3 kotak dari 10.','Ganti lajunya'],
  [{s:3,l:2},'Laju 0,5 per menit','Kedua peluangnya berubah, karena satu kendaraan saja sekarang lebih jarang terjadi. Perbandingannya tetap 30%.','Geser s ke menit ke-8'],
  [{s:8,l:2},'Delapan menit pertama','Perbandingannya menjadi 80%. Yang menentukan hanya berapa banyak kotak yang jingga.']
],()=>[range('s','Batas s, menit ke-',1,9,3)+pick('l','Laju per menit',JARANG.map(x=>num(x))),({s:b,l:i})=>{
  const l=JARANG[i],N=10*l*Math.exp(-10*l),A=b*l*Math.exp(-10*l)
  const s=seq(10,k=>kotak(8+30*k,10,28,34,k<b?JINGGA:MUDA,'rx="4"')+teks(22+30*k,31,k+1,'#173f3a')+teks(22+30*k,62,'10%')).join('')
  return [svg(W,70,s,`Kotak jingga ${b} dari 10`)+hint('Angka di dalam kotak, menit ke berapa. Angka di bawahnya, peluang kendaraan itu lewat di menit tersebut kalau pasti ada satu kendaraan.')+angka(['Satu kendaraan dan lewat sampai s',persen(A,2)],['Tepat satu kendaraan',persen(N,2)],['Yang pertama dibagi yang kedua',persen(b/10)]),
    `Dengan laju ${num(l)} per menit, peluang tepat satu kendaraan dalam 10 menit ${persen(N,2)}. Laju mengubah kedua peluang dengan perbandingan yang sama, jadi hasil baginya tetap ${b}/10.`]
}])

define('urut','13.2',3,'Urutan melempar dan urutan waktu','Apa bedanya U₁ dengan T₁?','Lempar n titik merata ke garis 10 menit. Setiap baris adalah satu titik. Ganti susunannya dari urutan melempar menjadi urutan waktu.',[
  [{n:7,c:0},'Menurut urutan melempar','Setiap baris adalah satu lemparan, dari U₁ sampai U₇. Titik paling kiri adalah lemparan ke-2, jadi urutan melempar berbeda dari urutan waktu.','Urutkan menurut waktu'],
  [{n:7,c:1},'Menurut urutan waktu','Letak titiknya sama, hanya nomornya yang berganti. Sekarang T₁ selalu paling kiri dan T₇ paling kanan.','Kurangi menjadi 3 titik'],
  [{n:3,c:1},'Tiga titik saja','Yang dipakai hanya tiga lemparan pertama, lalu diurutkan. Rata-rata titik paling kiri sekarang menit ke-2,5, karena titiknya lebih sedikit.']
],()=>{
  let u=(r=>seq(9,()=>10*r()))(acakan(94))
  return [range('n','Jumlah titik n',1,9,7)+pick('c','Susunan baris',['Urutan melempar','Urutan waktu'])+button('baru','Lempar lagi'),({n,c},act)=>{
    if(act){const r=acakan(benihBaru());u=seq(9,()=>10*r())}
    const a=u.slice(0,n),b=c?urutkan(a):a,X=skala(10,44,304),H=18*n+8,t=urutkan(a),k=a.indexOf(t[0])+1
    const s=b.map((x,i)=>{const y=16+18*i;return teks(36,y+4.5,(c?'T':'U')+bawah(i+1),'var(--deep)','end',TEBAL)+ruas(44,y,304,y,KISI)+ruas(X(x),y,X(x),H+10,'#c9d6d1',PUTUS)+titik(X(x),y,5,c?JINGGA:HIJAU)}).join('')+ruas(44,H+14,304,H+14,SUMBU)+b.map(x=>silang(X(x),H+14)).join('')+[0,2,4,6,8,10].map(v=>teks(X(v),H+36,v)).join('')
    return [svg(W,H+44,s,b.map((x,i)=>(c?'T':'U')+(i+1)+' di '+num(x)).join(', '))+hint('Sumbu datar, menit sejak pukul 08.00. Tanda × di garis bawah adalah catatan petugas, dan sama untuk kedua susunan.')+(n===1?angka([`T${bawah(1)}, satu-satunya titik`,num(t[0]),'rata-rata 5']):angka([`T${bawah(1)}, titik paling kiri`,num(t[0]),`rata-rata ${num(10/(n+1))}`],[`T${bawah(n)}, titik paling kanan`,num(t[n-1]),`rata-rata ${num(10*n/(n+1))}`])),
      n===1?'Hanya ada satu titik. Jadi urutan melempar dan urutan waktunya sama.':c?'Setelah diurutkan, setiap baris harus di kanan baris sebelumnya. Jadi letaknya saling bergantung.':`Titik paling kiri adalah lemparan ke-${k}. Sebelum diurutkan, letak satu lemparan tidak memberi tahu apa pun tentang lemparan lainnya.`]
  }]
})

const LAJU3=[.5,1,2]
define('tetapn','13.2',4,'Dua cara mendapat 7 kendaraan','Apa yang berubah kalau batas 10 menitnya tidak ditetapkan?','Bandingkan dua keadaan. Di keadaan pertama, 10 menit sudah selesai dan ada 7 kendaraan. Di keadaan kedua, kita menunggu sampai 7 kendaraan lewat. Histogramnya memuat 4.000 kali simulasi.',[
  [{c:0,j:7,l:1},'10 menit dan 7 kendaraan','Kendaraan ketujuh selalu ada sebelum menit ke-10. Rata-ratanya dekat dengan 8,75.','Tunggu sampai 7 kendaraan'],
  [{c:1,j:7,l:1},'Hanya jumlahnya yang pasti','Sekarang tidak ada batas 10 menit. Kendaraan ketujuh bisa lewat sesudah menit ke-10, dan rata-ratanya 7 menit.','Perlambat lajunya'],
  [{c:1,j:7,l:0},'Laju setengah per menit','Rata-ratanya naik menjadi 14 menit. Di keadaan ini lajunya berpengaruh.','Kembali ke 10 menit'],
  [{c:0,j:7,l:0},'Laju yang sama, jumlah diketahui','Gambarnya kembali seperti di langkah pertama. Kalau 10 menit dan 7 kendaraan sudah diketahui, lajunya tidak berpengaruh.']
],()=>{
  let benih=31
  return [pick('c','Yang sudah pasti',['10 menit dan 7 kendaraan','Hanya 7 kendaraan'])+range('j','Kendaraan ke-',1,7,7)+pick('l','Laju per menit',LAJU3.map(x=>num(x)),1)+button('baru','Simulasi lain'),({c,j,l:i},act)=>{
    if(act)benih=benihBaru()
    const l=LAJU3[i],r=acakan(benih),a=seq(4000,()=>c?undiGamma(j,r)/l:urutkan(seq(7,()=>10*r()))[j-1]),k=a.filter(x=>x>30).length,m=c?j/l:10*j/8
    return [svg(W,176,gambarHist(hitungKelas(a,0,30,60),{lo:0,hi:30,tanda:[0,5,10,15,20,25,30],kurva:x=>2000*(c?pdfGamma(x,j,l):pdfBeta(x/10,j,8-j)/10),warna:c?HIJAU:BIRU}),`Rata-rata waktu kendaraan ke-${j} adalah ${num(rerata(a))} menit`)+hint(`Sumbu datar, waktu kendaraan ke-${j} dalam menit. Sumbu tegak, banyak simulasi di setiap kelas selebar 0,5 menit. Garis jingga, ${c?`PDF Gamma(${j}, ${num(l)})`:`PDF 10 × Beta(${j}, ${8-j})`} yang skalanya disesuaikan.${k?` Sebanyak ${k} simulasi lebih dari 30 menit.`:''}`)+angka(['Rata-rata simulasi',num(rerata(a)),'menit'],['Rata-rata model',num(m),c?'j ÷ laju':'10 × j ÷ 8'],['Sesudah menit ke-10',persen(a.filter(x=>x>10).length/4000)]),
      c?`Jumlahnya ditetapkan, tapi waktunya bebas. Mengubah laju akan menggeser seluruh gambarnya.`:'Semua kendaraan ada di dalam 10 menit. Mengganti laju tidak mengubah garis jingganya.']
  }]
})

define('situs','13.2',5,'Yang masih membuka situs','Siapa saja yang masih ada di waktu t?','Setiap garis mendatar adalah satu pengunjung, dari saat ia datang sampai ia pergi. Geser t, lalu hitung garis jingga yang memotongnya. Laju datangnya 5 per menit, dan rata-rata kunjungannya 4 menit.',[
  [{t:2},'Menit ke-2','Sudah datang 9 pengunjung, dan 8 masih membuka situs. Situsnya baru dibuka 2 menit, jadi belum banyak yang sempat pergi.','Maju ke menit ke-10'],
  [{t:10},'Menit ke-10','Sudah datang 52 pengunjung, tapi hanya 20 yang masih membuka situs. Rata-rata modelnya 18,36.','Maju ke menit ke-16'],
  [{t:16},'Menit ke-16','Yang sudah datang bertambah menjadi 72, tapi yang masih membuka situs 18. Rata-rata modelnya hanya naik sedikit, menjadi 19,63.']
],()=>{
  const buat=r=>proses(5,16,r).map(x=>[x,x+4*expo(r)])
  let a=buat(acakan(9))
  return [range('t','Waktu t, menit ke-',0,16,2)+button('baru','Pengunjung lain'),({t},act)=>{
    if(act)a=buat(acakan(benihBaru()))
    const X=skala(20,14,304),n=a.filter(q=>q[0]<=t).length,c=a.filter(q=>q[0]<=t&&q[1]>t).length,h=Math.min(2.6,176/a.length),m=20*(1-Math.exp(-t/4))
    const s=a.map(([x,y],i)=>{const v=18+h*i,w=x>t?'#e6ebe8':y>t?'#e0702c':'#9fcbbb';return ruas(X(x),v,X(Math.min(y,20.4)),v,w,`style="stroke-width:${P(h*.72)}"`)}).join('')+ruas(X(t),10,X(t),204,'var(--deep)')+sumbu(X,204,20,4)
    return [svg(W,228,s,`Di menit ke-${t} sudah datang ${n}, masih ada ${c}`)+hint('Sumbu datar, menit. Jingga, masih membuka situs. Hijau, sudah pergi. Abu-abu, belum datang.')+angka(['Sudah datang',num(n),'N di waktu t'],['Masih membuka',num(c),'C di waktu t'],['Rata-rata model',num(m),'untuk yang masih membuka']),
      !t?'Di menit ke-0 belum ada pengunjung.':!n?`Di contoh ini belum ada yang datang sampai menit ke-${t}. Majukan waktunya, atau tekan “Pengunjung lain”.`:`Dari ${n} pengunjung yang sudah datang, ${c} masih membuka situs. Pilih satu pengunjung secara acak dari yang sudah datang, tanpa tahu kapan datangnya. Menurut model, ia masih ada dengan peluang ${persen((1-Math.exp(-t/4))/(t/4))}.`]
  }]
})

define('little','13.2',5,'Menuju keadaan yang stabil','Seberapa dekat rata-ratanya dengan nilai akhir?','Kurva hijau adalah rata-rata jumlah pengunjung yang masih membuka situs. Garis putus adalah laju datang dikali rata-rata lama kunjungan. Kurvanya makin dekat ke garis itu, tapi tidak pernah menyentuhnya.',[
  [{l:5,w:4,t:10},'Sesudah 10 menit','Rata-ratanya 18,36 orang. Nilai akhirnya 5 × 4 = 20 orang.','Tunggu sampai 30 menit'],
  [{l:5,w:4,t:30},'Sesudah 30 menit','Rata-ratanya sudah hampir 20. Rata-rata jumlah yang datang dan yang pergi per menit hampir sama.','Perpanjang kunjungannya'],
  [{l:5,w:10,t:30},'Rata-rata kunjungan 10 menit','Nilai akhirnya naik menjadi 50, dan butuh waktu lebih lama untuk mendekatinya.']
],()=>[range('l','Pengunjung datang per menit',1,10,5)+range('w','Rata-rata lama kunjungan',1,10,4,' menit')+range('t','Waktu t, menit ke-',1,40,10),({l,w,t})=>{
  const L=l*w,m=x=>L*(1-Math.exp(-x/w)),top=L*1.14,X=skala(40,38,304),Y=v=>132-v/top*116,j=jarakSumbu(top)
  let s='';for(let v=0;v<=top;v+=j)s+=(v?ruas(38,Y(v),304,Y(v),KISI):'')+teks(32,Y(v)+4.5,num(v),'var(--quiet)','end')
  s+=ruas(38,Y(L),304,Y(L),TRUK,PUTUS)+garisTitik(seq(81,i=>[X(i/2),Y(m(i/2))]),HIJAU,2.4)+ruas(X(t),Y(0),X(t),Y(m(t)),ABU,PUTUS)+titik(X(t),Y(m(t)),4.8,TRUK)+sumbu(X,132,40,10)
  return [svg(W,158,s,`Rata-rata di menit ke-${t} adalah ${num(m(t))}`)+hint('Sumbu datar, menit sejak situs dibuka. Sumbu tegak, rata-rata jumlah pengunjung yang masih ada.')+angka(['Rata-rata di waktu t',num(m(t))],['Nilai akhir',num(L),`${l} × ${w}`],['Peluang masih ada',persen((1-Math.exp(-t/w))/(t/w)),'satu pengunjung acak']),
    `Sampai menit ke-${t} rata-rata datang ${num(l*t)} orang. Yang masih ada rata-rata ${num(m(t))}, ${m(t)/L>.995?'hampir sama dengan':'atau '+persen(m(t)/L)+' dari'} nilai akhirnya.`]
}])

define('gabung','13.2',6,'Dua arus di satu garis','Dari mana tanda di garis gabungan berasal?','Garis pertama mencatat truk dan garis kedua mencatat mobil. Keduanya berlaju 0,5 per menit dan saling bebas. Garis ketiga memuat salinannya. Contoh pertama adalah catatan 7 kendaraan yang dipakai di seluruh bab ini.',[
  [{k:0},'Catat truknya','Ada 3 truk dalam 10 menit. Baru truk yang disalin ke garis bawah, jadi isinya belum lengkap.','Tambah mobilnya'],
  [{k:1},'Tambah mobilnya','Empat mobil ikut dicatat. Garis putus menunjukkan bahwa waktunya tidak berubah saat dipindahkan ke garis bawah.','Lihat garis gabungannya'],
  [{k:2},'Semuanya kendaraan','Garis bawah memuat 7 kendaraan. Titik gelap berarti kendaraan tanpa menyebut jenisnya. Kalau jenisnya diabaikan, ini satu proses dengan laju 1 per menit. Rata-ratanya 10, tapi kali ini yang terlihat 7.']
],()=>{
  let a=TUJUH
  return [pick('k','Yang ditampilkan',['Truk saja','Truk dan mobil','Semua kendaraan'])+button('baru','Catatan lain'),({k},act)=>{
    if(act){const r=acakan(benihBaru());a=[...proses(.5,10,r).map(t=>[t,1]),...proses(.5,10,r).map(t=>[t,2])].sort((p,q)=>p[0]-q[0])}
    const X=skala(10),v=a.filter(q=>k||q[1]===1),n1=a.filter(q=>q[1]===1).length,n2=a.length-n1
    const baris=(y,t,n)=>teks(14,y-13,t,'var(--deep)','start',TEBAL)+teks(302,y-13,n,'var(--deep)','end')+garis(y)
    let s=v.map(([t,j])=>ruas(X(t),j===1?40:86,X(t),136,'#c3cfca',PUTUS)).join('')+baris(34,'× truk, laju 0,5',n1)+(k?baris(80,'◇ mobil, laju 0,5',n2):teks(14,67,'◇ mobil, laju 0,5','#7f958f','start')+garis(80))+baris(142,k?'Gabungan, laju 1':'Garis gabungan, baru truk',v.length)
    s+=v.map(([t,j])=>tanda(j,X(t),j===1?34:80)+(k===2?titik(X(t),142,4.6,'#35504b'):tanda(j,X(t),142))).join('')+sumbu(X,158,10,2)
    return [svg(W,182,s,`Truk ${n1}, mobil ${n2}, seluruhnya ${a.length}`)+hint('Sumbu datar, menit sejak pukul 08.00. Angka di kanan, jumlah tanda di garis itu.'+(k===2?' Titik gelap, kendaraan jenis apa pun.':''))+angka(['Truk',num(n1),'rata-rata 5'],['Mobil',num(n2),'rata-rata 5'],['Seluruhnya',num(a.length),'rata-rata 10']),
      `${n1} truk ditambah ${n2} mobil sama dengan ${a.length} kendaraan. Rata-ratanya juga dijumlahkan, 5 + 5 = 10.`]
  }]
})

define('balapan','13.2',7,'Siapa yang lewat lebih dulu','Seberapa sering truk lewat lebih dulu?','Setiap titik adalah satu percobaan, dan ada 500 percobaan. Di gambar pertama, makin ke kanan berarti makin lama truk pertama ditunggu, dan makin ke atas berarti makin lama mobil pertama ditunggu. Gambar kedua punya sumbu yang berbeda.',[
  [{v:0,a:1,b:3},'Truk 1 per menit, mobil 3','Truk lebih dulu di 116 dari 500 percobaan, atau 23,2%. Hitungan modelnya 25%. Kebanyakan titik ada di daerah biru.','Samakan lajunya'],
  [{v:0,a:3,b:3},'Laju yang sama','Kedua lajunya 3 per menit. Truk lebih dulu di 51,6% percobaan, dekat dengan 50%.','Perbanyak truknya'],
  [{v:0,a:5,b:1},'Truk 5 per menit, mobil 1','Sekarang truk lebih sering lewat. Truk lebih dulu di 80,6% percobaan, dan hitungan modelnya 83,3%.','Lihat bagian waktunya'],
  [{v:1,a:1,b:3},'Pindah ke bagian waktu','Percobaannya sama seperti di langkah pertama, tapi sumbunya berbeda. Sumbu datar sekarang bagian truk, seperti dijelaskan di bawah gambar. Titik besar punya bagian truk 0,62. Angka itu di atas batas 0,25, jadi di percobaan itu mobil lewat lebih dulu. Truk lewat lebih dulu kalau bagiannya paling besar 0,25.']
],()=>{
  let benih=7
  return [pick('v','Gambar',['Waktu tunggu','Bagian waktu'])+range('a','Laju truk λ₁',1,6,1,' per menit')+range('b','Laju mobil λ₂',1,6,3,' per menit')+button('baru','500 percobaan lain'),({v,a,b},act)=>{
    if(act)benih=benihBaru()
    const r=acakan(benih),q=seq(500,()=>[expo(r),expo(r),r()]),c=a/(a+b),n=q.filter(([x,y])=>x/a<y/b).length,b0=q.find(([x,y])=>x>.3&&x<2&&y>.3&&y<2&&Math.abs(x/(x+y)-c)>.03)||q[0],u0=b0[0]/(b0[0]+b0[1])
    let s
    if(v){const X=skala(1,14,302);s=kotak(14,24,X(c)-14,178,PUCAT)+kotak(X(c),24,302-X(c),178,'#dfeaf0')+q.map(([x,y,z])=>{const u=x/(x+y);return titik(X(u),29+168*z,1.9,u<=c?TRUK:BIRU)}).join('')+ruas(X(c),20,X(c),208,'var(--deep)')+titik(X(u0),29+168*b0[2],5,u0<=c?TRUK:BIRU,'stroke="#fff" stroke-width="1.5"')+sumbu(X,208,1,.25)}
    else{const T=2,X=skala(T,38,302),Y=w=>204-w/T*180;s=`<path d="M38 204L302 24L38 24Z" fill="${PUCAT}"/><path d="M38 204L302 24L302 204Z" fill="#dfeaf0"/>`+q.filter(([x,y])=>x/a<=T&&y/b<=T).map(([x,y])=>titik(X(x/a),Y(y/b),1.9,x/a<y/b?TRUK:BIRU)).join('')+ruas(38,204,302,24,'var(--deep)')+ruas(38,24,38,204,SUMBU)+sumbu(X,204,T,.5)+[0,.5,1,1.5,2].map(w=>teks(32,Y(w)+4.5,num(w),'var(--quiet)','end')).join('')}
    s+=teks(v?14:38,15,'truk dulu','var(--rust)','start',TEBAL)+teks(302,15,'mobil dulu',BIRU,'end',TEBAL)
    const luar=q.filter(([x,y])=>x/a>2||y/b>2).length
    return [svg(W,232,s,`Truk lebih dulu di ${n} dari 500 percobaan`)+hint(v?`Titik besar adalah salah satu percobaan. Setiap waktu tunggu dibagi dulu dengan rata-ratanya. Hasilnya sekitar ${num(b0[0])} untuk truk dan ${num(b0[1])} untuk mobil. Bagian truk adalah ${num(b0[0])} dibagi jumlah keduanya, sekitar ${num(u0)}. Sumbu datar, bagian truk. Tinggi titik hanya supaya titiknya tidak menumpuk.`:`Sumbu datar, menit sampai truk pertama. Sumbu tegak, menit sampai mobil pertama. Di garis miring keduanya sama lama.${luar?` Ada ${luar} percobaan di atas 2 menit yang tidak digambar.`:''}`)+angka(['Truk lebih dulu',persen(n/500),`${n} dari 500 percobaan`],['Hitungan model',persen(c),`${a} ÷ (${a} + ${b})`]),
      v?`Menurut model, bagian truk tersebar merata dari 0 sampai 1. Truk lebih dulu kalau bagiannya paling besar ${num(c)}, jadi peluangnya ${persen(c)}.`:a===b?'Dengan laju yang sama, peluang truk lebih dulu dan mobil lebih dulu sama-sama 50%.':`Titiknya lebih rapat di dekat waktu yang singkat. ${a<b?'Mobil lebih sering lewat, jadi lebih banyak titik ada di daerah biru.':'Truk lebih sering lewat, jadi lebih banyak titik ada di daerah jingga.'}`]
  }]
})

define('duacara','13.2',7,'Dua cara membuat catatan','Apakah kedua cara menghasilkan catatan yang sama seringnya?','Setiap cara dijalankan 5.000 kali, dengan laju truk 0,5 dan laju mobil 0,5 per menit. Jumlah truk dihitung selama 10 menit. Untuk mobil, pencatatan berjalan terus sampai truk pertama lewat.',[
  [{y:0},'Jumlah truk','Kedua batang hampir sama tinggi di setiap angka, dan keduanya dekat dengan titik jingga dari Pois(5).','Hitung mobil sebelum truk pertama'],
  [{y:1},'Mobil sebelum truk pertama','Sekarang tidak ada batas 10 menit. Kita mencatat sampai truk pertama lewat, lalu menghitung mobil sebelum itu. Titik jingga dari Geom(1/2) dekat dengan kedua batangnya.']
],()=>{
  let benih=15
  return [pick('y','Yang dihitung',['Jumlah truk','Mobil sebelum truk pertama'])+button('baru','5.000 catatan lain'),({y},act)=>{
    if(act)benih=benihBaru()
    const r=acakan(benih),M=5000,K=12,hit=[0,1].map(()=>seq(K+1,()=>0)),lewat=[0,0],total=[0,0]
    for(let z=0;z<2;z++)for(let i=0;i<M;i++){
      let k=0
      if(!y)k=z?tandai(proses(1,10,r),.5,r).filter(q=>q[1]===1).length:proses(.5,10,r).length
      else if(z)while(r()>=.5)k++   // one stream, a coin for each vehicle until the first truck
      else k=proses(.5,expo(r)/.5,r).length   // two streams, cars counted until the first truck arrives
      total[z]+=k
      if(k<=K)hit[z][k]++;else lewat[z]++
    }
    const teori=seq(K+1,k=>y?nbin(1,.5,k):pois(5,k)),m=Math.max(...hit[0],...hit[1],...teori.map(v=>v*M))*1.05,Y=v=>140-v/m*118,u=260/(K+1),j=jarakSumbu(100*m/M)/100*M
    let s='';for(let v=j;v<=m;v+=j)s+=ruas(46,Y(v),306,Y(v),KISI)+teks(41,Y(v)+4.5,num(100*v/M)+'%','var(--quiet)','end')
    s+=seq(K+1,k=>{const x=46+u*(k+.5);return kotak(x-8,Y(hit[0][k]),7.6,140-Y(hit[0][k]),BIRU)+kotak(x+.4,Y(hit[1][k]),7.6,140-Y(hit[1][k]),HIJAU)+titik(x,Y(teori[k]*M),3.1,'var(--rust)','stroke="#fff" stroke-width="1"')+teks(x,157,k)}).join('')+ruas(46,140,306,140,SUMBU)+keterangan([[BIRU,'Digabung'],[HIJAU,'Satu arus dan koin']],180)
    const rata=z=>total[z]/M,tak=lewat[0]+lewat[1],beda=Math.max(...seq(K+1,k=>Math.abs(hit[0][k]-hit[1][k])))/M
    return [svg(W,188,s,`Selisih terbesar ${num(100*beda,1)} poin persentase`)+hint(`Sumbu datar, ${y?'jumlah mobil sebelum truk pertama':'jumlah truk dalam 10 menit'}. Sumbu tegak, persentase dari 5.000 catatan. Titik jingga, PMF ${y?'Geom(1/2)':'Pois(5)'}.${tak?` Ada ${tak} dari 10.000 hasil di atas ${K}. Hasil itu tidak digambar, tapi ikut dihitung di rata-rata.`:''}`)+angka(['Rata-rata, digabung',num(rata(0)),`hitungan ${y?1:5}`],['Rata-rata, satu arus dan koin',num(rata(1)),`hitungan ${y?1:5}`],['Selisih batang terbesar',100*beda<.05?'kurang dari 0,1':num(100*beda,1),'poin persentase']),
      'Selisih di antara batangnya berasal dari undian. Hitungan model untuk kedua cara sama persis.']
  }]
})

define('kulkas','13.2',8,'Waktu rusak tidak memberi petunjuk','Apakah waktu kerusakan mengubah peluang kulkas yang rusak?','Kedua alat mulai dinyalakan pada saat yang sama. Geser waktu sampai kerusakan pertama. Kurva jingga untuk kulkas yang rusak lebih dulu, dan kurva biru untuk mesin pencuci piring. Pita di bawahnya menunjukkan pembagian peluang di waktu itu.',[
  [{a:15,b:7,m:7},'Rusak sesudah sekitar 7 tahun','Peluang kulkas 31,8% dan mesin pencuci piring 68,2%. Angka ini sama dengan sebelum kita tahu kapan rusaknya.','Ganti menjadi 1 tahun'],
  [{a:15,b:7,m:1},'Rusak sesudah sekitar 1 tahun','Kedua kurva lebih tinggi di sini, tapi perbandingannya tetap. Pembagiannya tidak bergeser.','Ganti menjadi 15 tahun'],
  [{a:15,b:7,m:15},'Rusak sesudah sekitar 15 tahun','Menunggu lama pun tidak mengubahnya. Angka 15 sama dengan rata-rata umur kulkas, tapi peluang kulkas tetap 31,8%.']
],()=>[range('a','Rata-rata umur kulkas',2,20,15,' tahun')+range('b','Rata-rata umur pencuci piring',2,20,7,' tahun')+range('m','Kerusakan pertama sesudah',0,20,7,' tahun'),({a,b,m})=>{
  const l=1/a+1/b,p=(1/a)/l,f=[x=>Math.exp(-l*x)/a,x=>Math.exp(-l*x)/b],top=Math.max(1/a,1/b)*1.05,X=skala(20,14,302),Y=v=>104-v/top*92
  const s=ruas(X(m),8,X(m),104,ABU,PUTUS)+f.map((g,i)=>garisTitik(seq(61,k=>[X(k/3),Y(g(k/3))]),i?BIRU:'#e0702c',2.4)+titik(X(m),Y(g(m)),4.6,i?BIRU:TRUK)).join('')+sumbu(X,104,20,5)+kotak(14,134,288*p,22,JINGGA)+kotak(14+288*p,134,288*(1-p),22,BIRU)+teks(14,173,'kulkas '+persen(p),'var(--rust)','start',TEBAL)+teks(302,173,'pencuci piring '+persen(1-p),BIRU,'end',TEBAL)
  return [svg(W,180,s,`Kulkas ${persen(p)}, mesin pencuci piring ${persen(1-p)}`)+hint('Sumbu datar, waktu sejak dinyalakan dalam tahun. Angka 0 berarti baru dinyalakan. Tinggi kurva, kerapatan peluang untuk waktu dan alat itu.')+angka(['Kulkas, sebelum tahu waktunya',persen(p)],[m?`Kulkas, rusak sesudah ${m} tahun`:'Kulkas, rusak saat baru dinyalakan',persen(f[0](m)/(f[0](m)+f[1](m)))],['Rata-rata kerusakan pertama',num(1/l),'tahun']),
    `${m?`Sesudah ${m} tahun`:'Saat baru dinyalakan'}, tinggi kedua kurva berbanding ${num(1/a/Math.min(1/a,1/b))} dengan ${num(1/b/Math.min(1/a,1/b))}. Perbandingan itu sama di semua waktu.`]
}])

const sebut=a=>a.map(q=>q[1]===1?'truk':'mobil').join(', ')
define('barisjenis','13.2',9,'Hapus jamnya','Informasi apa yang hilang kalau waktunya dihapus?','Garis atas memuat waktu lewat. Garis bawah hanya memuat urutannya, jadi jarak antartandanya dibuat sama. Contoh pertama adalah catatan 7 kendaraan yang dipakai di seluruh bab ini.',[
  [{k:0},'Catatan dengan waktu','Kendaraan ketiga dan keempat berdekatan, dan keduanya mobil. Sesudah itu ada jeda sekitar 2 menit. Semua itu masih terlihat.','Hapus waktunya'],
  [{k:1},'Hanya urutannya','Yang tersisa mobil, truk, mobil, mobil, mobil, truk, truk. Ada 3 truk dari 7 kendaraan, dan jaraknya tidak lagi berarti apa-apa.']
],()=>{
  let a=TUJUH
  return [pick('k','Catatan petugas',['Dengan waktu','Hanya urutan'])+button('baru','Catatan lain'),({k},act)=>{
    if(act){const r=acakan(benihBaru());a=tandai(proses(1,10,r),.5,r)}
    const X=skala(10),n=a.length,Z=i=>n<2?158:30+256*i/(n-1),n1=a.filter(q=>q[1]===1).length
    let s=garis(26)+a.map(([t,j])=>tanda(j,X(t),26)).join('')+sumbu(X,40,10,2)
    s+=k?a.map(([,j],i)=>tanda(j,Z(i),100)).join('')+teks(158,126,n?'urutan dari yang pertama sampai yang terakhir':'tidak ada kendaraan'):teks(158,104,'urutannya belum dipisahkan','#7f958f')
    if(k&&n)s+=a.map(([t],i)=>ruas(X(t),66,Z(i),90,ABU,PUTUS)).join('')
    return [svg(W,134,s,`Urutan ${sebut(a)}`)+hint(k?'Garis putus menghubungkan kendaraan yang sama. Di baris bawah tidak ada sumbu waktu.':'Sumbu datar, menit sejak pukul 08.00. Tanda × truk dan ◇ mobil.')+angka(['Jumlah kendaraan',num(n)],['Truk',num(n1),n?`${persen(n1/n)} dari kendaraan ini`:''],['Peluang truk menurut model','50%','untuk setiap kendaraan']),
      n?`Urutannya ${n>12?'panjang, '+n+' kendaraan':sebut(a)}. ${k?'Setiap jenis seperti satu lemparan koin yang adil.':'Jenis dan waktunya sama-sama terlihat.'}`:'Kali ini tidak ada kendaraan selama 10 menit, jadi urutannya kosong.']
  }]
})

define('geom','13.2',10,'Mobil sebelum truk ke-r','Berapa mobil yang lewat sebelum truk ke-r?','Mobil berlaju 1 per menit. Komputer mengundi dulu waktu truk ke-r, lalu mengundi jumlah mobil dari Poisson dengan rata-rata waktu itu. Ini diulang 5.000 kali.',[
  [{r:1,l:0},'Tunggu truk pertama','Batang paling tinggi di 0, karena sering kali kendaraan pertama langsung truk. Titik jingga dari PMF Geometric cocok dengan batangnya.','Tunggu truk ke-3'],
  [{r:3,l:0},'Tunggu truk ketiga','Sekarang distribusinya Negative Binomial. Rata-ratanya 3 ÷ 0,5 = 6 mobil.','Percepat truknya'],
  [{r:3,l:2},'Truk 2 per menit','Truk lebih sering lewat, jadi mobil yang sempat lewat lebih sedikit. Rata-ratanya 1,5.']
],()=>{
  let benih=23
  return [range('r','Truk ke-',1,5,1)+pick('l','Laju truk per menit',LAJU3.map(x=>num(x)))+button('baru','5.000 kali lagi'),({r:k,l:i},act)=>{
    if(act)benih=benihBaru()
    const l=LAJU3[i],r=acakan(benih),M=5000,a=seq(M,()=>undiPoisson(undiGamma(k,r)/l,r)),p=l/(l+1),K=20,c=seq(K+1,()=>0);let luar=0;for(const x of a)x<=K?c[x]++:luar++
    return [svg(W,158,batang(c.map(x=>x/M),{dasar:134,puncak:10,acuan:seq(K+1,x=>nbin(k,p,x)),langkah:2}),`Rata-rata ${num(rerata(a))} mobil`)+hint(`Sumbu datar, jumlah mobil sebelum truk ke-${k}. Tinggi batang, persentase dari 5.000 kali. Titik jingga, PMF ${k>1?`NBin(${k}, ${l===1?'1/2':l===2?'2/3':'1/3'})`:`Geom(${l===1?'1/2':l===2?'2/3':'1/3'})`}.${luar?` Ada ${luar} hasil di atas 20.`:''}`)+angka(['Rata-rata simulasi',num(rerata(a)),'mobil'],['Rata-rata model',num(k/l),`${k} ÷ ${num(l)}`],['Tidak ada mobil',persen(p**k),'hitungan model']),
      `Setiap kendaraan adalah truk dengan peluang ${l===1?'1/2':l===2?'2/3':'1/3'}. Simulasi ini memakai waktu, sedangkan titik jingga hanya memakai urutan. Selisih yang tersisa berasal dari undian.`]
  }]
})

const PELUANG7=[.83,.21,.66,.94,.58,.35,.07]
define('pilah','13.2',11,'Satu arus menjadi dua','Apa yang terjadi pada waktu lewatnya kalau arusnya dipilah?','Mulai dari satu arus dengan laju 1 per menit. Setiap kendaraan punya satu angka acak antara 0 dan 1 yang tidak berubah. Kalau angkanya di bawah p, ia menjadi truk. Contoh pertama adalah catatan 7 kendaraan yang dipakai di seluruh bab ini.',[
  [{k:0,p:.5},'Satu arus kendaraan','Ada 7 kendaraan. Titik gelap berarti jenisnya belum ditentukan.','Tentukan jenisnya'],
  [{k:1,p:.5},'Beri tanda satu per satu','Tiga kendaraan punya angka acak di bawah 0,5, jadi ada 3 truk dan 4 mobil. Waktu lewatnya tidak berubah.','Pisahkan ke dua garis'],
  [{k:2,p:.5},'Pisahkan','Garis mobil dan garis truk sama-sama berlaju 0,5 per menit. Ini kebalikan dari gambar penggabungan.','Kecilkan p'],
  [{k:2,p:.2},'Truk lebih jarang','Angka acaknya tetap, tapi batasnya turun dari 0,5 menjadi 0,2. Tinggal satu kendaraan yang angkanya di bawah batas. Dua truk tadi menjadi mobil. Lajunya sekarang 0,2 untuk truk dan 0,8 untuk mobil.']
],()=>{
  let a=WAKTU.map((t,i)=>[t,PELUANG7[i]])
  return [pick('k','Langkah',['Satu arus','Beri tanda','Pisahkan'])+range('p','Peluang truk p',0,1,.5,'',.1)+button('baru','Kendaraan lain'),({k,p},act)=>{
    if(act){const r=acakan(benihBaru());a=proses(1,10,r).map(t=>[t,r()])}
    const X=skala(10),b=a.map(([t,u])=>[t,u<p?1:2]),n1=b.filter(q=>q[1]===1).length,n2=b.length-n1
    const baris=(y,t,n,on)=>teks(14,y-13,t,on?'var(--deep)':'#7f958f','start',on?TEBAL:'')+(on?teks(302,y-13,n,'var(--deep)','end'):'')+garis(y)
    const s=(k===2?b.map(([t,j])=>ruas(X(t),40,X(t),j===2?88:134,'#c3cfca',PUTUS)).join(''):'')+baris(34,'Semua, laju 1',b.length,true)+baris(94,`◇ mobil, laju ${num(1-p)}`,n2,k===2)+baris(140,`× truk, laju ${num(p)}`,n1,k===2)+b.map(([t,j])=>k?tanda(j,X(t),34)+(k===2?tanda(j,X(t),j===2?94:140):''):titik(X(t),34,4.6,'#35504b')).join('')+sumbu(X,156,10,2)
    return [svg(W,180,s,`Seluruhnya ${b.length}, truk ${n1}, mobil ${n2}`)+hint(k?'Sumbu datar, menit sejak pukul 08.00. Setiap tanda tetap di waktunya.':'Sumbu datar, menit sejak pukul 08.00. Titik gelap adalah kendaraan yang belum diberi jenis.')+angka(['Seluruhnya',num(b.length),'rata-rata 10'],['Truk',k?num(n1):'belum diundi',`rata-rata ${num(10*p)}`],['Mobil',k?num(n2):'belum diundi',`rata-rata ${num(10*(1-p))}`]),
      !k?'Waktu lewatnya sudah ada. Yang belum ada hanya jenisnya.':p===0?'Dengan p = 0, semua kendaraan menjadi mobil. Garis truk selalu kosong.':p===1?'Dengan p = 1, semua kendaraan menjadi truk. Garis mobil selalu kosong.':`Seluruhnya ${b.length} kendaraan, jadi kalau truknya ${n1}, mobilnya pasti ${n2}. Kalau totalnya tidak diberitahukan, jumlah truk tidak memberi petunjuk tentang jumlah mobil.`]
  }]
})

define('bebas','13.2',12,'Sebelum dan sesudah totalnya diketahui','Kalau sudah lewat k truk, berapa rata-rata mobilnya?','Setiap lingkaran memuat catatan dengan jumlah truk dan mobil yang sama. Makin besar lingkarannya, makin banyak catatannya. Seluruhnya ada 20.000 catatan, dengan rata-rata 5 truk dan 5 mobil.',[
  [{c:0,k:8},'Lewat 8 truk, total tidak diketahui','Lihat kolom 8 truk. Jumlah mobilnya tetap bermacam-macam, dan rata-ratanya dekat dengan 5.','Lihat kolom 3 truk'],
  [{c:0,k:3},'Lewat 3 truk','Rata-rata mobilnya tetap dekat dengan 5. Jumlah truk tidak memberi petunjuk.','Pakai yang totalnya 10 saja'],
  [{c:1,k:3},'Total pasti 10','Sekarang hanya catatan dengan 10 kendaraan yang dipakai. Semuanya ada di satu garis miring. Kalau truknya 3, mobilnya pasti 7.','Lihat kolom 8 truk'],
  [{c:1,k:8},'Total 10 dan 8 truk','Mobilnya pasti 2. Sesudah totalnya diketahui, kedua hitungan tidak lagi saling bebas.']
],()=>{
  let benih=40
  return [pick('c','Catatan yang dipakai',['Semua catatan','Hanya yang totalnya 10'])+range('k','Jumlah truk',0,10,8)+button('baru','20.000 catatan lain'),({c,k},act)=>{
    if(act)benih=benihBaru()
    const r=acakan(benih),h={},M=20000;let n=0,x=0,y=0,xx=0,yy=0,xy=0,kn=0,ky=0
    for(let i=0;i<M;i++){const t=undiPoisson(10,r);let a=0;for(let z=0;z<t;z++)a+=r()<.5?1:0;const b=t-a;if(c&&t!==10)continue;h[a+','+b]=(h[a+','+b]||0)+1;n++;x+=a;y+=b;xx+=a*a;yy+=b*b;xy+=a*b;if(a===k){kn++;ky+=b}}
    const kor=(xy/n-x/n*y/n)/Math.sqrt((xx/n-(x/n)**2)*(yy/n-(y/n)**2)),X=v=>40+v*20,Y=v=>226-v*16,m=Math.max(...Object.values(h))
    const s=kotak(X(k)-9,8,18,226,PUCAT,'rx="4"')+Object.entries(h).map(([q,v])=>{const [a,b]=q.split(',').map(Number);return a>12||b>13?'':titik(X(a),Y(b),P(Math.max(1,8.2*Math.sqrt(v/m))),a===k?TRUK:BIRU)}).join('')+ruas(28,238,292,238,SUMBU)+seq(7,i=>teks(X(2*i),255,2*i)).join('')+[0,4,8,12].map(v=>teks(22,Y(v)+4.5,v,'var(--quiet)','end')).join('')
    return [svg(W,262,s,`Rata-rata mobil kalau truknya ${k} adalah ${kn?num(ky/kn):'tidak ada data'}`)+hint('Sumbu datar, jumlah truk. Sumbu tegak, jumlah mobil. Kolom berwarna, catatan dengan jumlah truk yang dipilih. Catatan di atas 12 truk atau 13 mobil tidak digambar.')+angka([`Rata-rata mobil kalau truk ${k}`,kn?num(ky/kn):'tidak ada data',c?`hitungan 10 − ${k} = ${10-k}`:'hitungan 5'],['Korelasi truk dan mobil',c?'−1':Math.abs(kor)<.005?'dekat 0':num(kor),c?'hitungan −1':'hitungan 0'],['Catatan di kolom ini',num(kn),`dari ${num(n)} catatan`]),
      c?`Total 10 dikurangi ${k} truk menyisakan ${10-k} mobil. Tidak ada lagi yang acak di kolom ini.`:kn<30?`Kolom ini hanya punya ${kn} catatan, jadi rata-ratanya masih bisa meleset jauh dari 5.`:'Menurut model, rata-rata mobilnya 5 di kolom mana pun. Mengetahui jumlah truk tidak mengubah perkiraan jumlah mobil.']
  }]
})

const LAJU124=[1,2,4]
define('istimewa','13.2',13,'Kendaraan pertama yang beruntung','Berapa lama sampai ada yang mendapat hadiah?','Setiap kendaraan beruntung dengan peluang p. Garis atas menunjukkan satu contoh sampai kendaraan beruntung yang pertama. Histogramnya memuat 4.000 kali menunggu.',[
  [{l:1,p:.25},'Laju 2, peluang hadiah 1/4','Rata-rata tunggunya 1,98 menit, dekat dengan hitungan model 2 menit. Kendaraan yang beruntung rata-rata ada di urutan ke-4.','Naikkan peluang hadiahnya'],
  [{l:1,p:.5},'Peluang hadiah 1/2','Yang beruntung menjadi dua kali lebih sering. Rata-rata tunggunya turun dari 2 menit menjadi 1 menit.','Beri hadiah untuk semua'],
  [{l:1,p:1},'Semua mendapat hadiah','Yang ditunggu sekarang kendaraan pertama. Rata-ratanya setengah menit, sama dengan satu jeda.']
],()=>{
  let benih=5
  return [pick('l','Laju per menit',LAJU124.map(x=>num(x)),1)+range('p','Peluang hadiah p',.05,1,.25,'',.05)+button('baru','Simulasi lain'),({l:i,p},act)=>{
    if(act)benih=benihBaru()
    const l=LAJU124[i],r=acakan(benih),satu=()=>{const t=[];let x=0;do{x+=expo(r)/l;t.push(x)}while(r()>=p);return t},c=satu(),a=seq(4000,()=>{const q=satu();return [q[q.length-1],q.length]}),Y=a.map(q=>q[0]),m=1/(l*p),hi=[1,2,2.5,5,10,20,25,50,100,200].find(v=>v>=4.4*m),T=c[c.length-1],X=skala(T,14,296),luar=Y.filter(y=>y>hi).length
    const g=garis(20,14,300)+c.slice(0,-1).map(t=>silang(X(t),20,'#7f958f',4)).join('')+bintang(X(T),20,8)
    return [svg(W,34,g,`Yang beruntung kendaraan ke-${c.length}`)+hint(`Satu contoh. Yang beruntung kendaraan ke-${c.length}, sesudah ${jam(T)}.`)+svg(W,160,gambarHist(hitungKelas(Y,0,hi,25),{lo:0,hi,tanda:seq(6,k=>hi*k/5),kurva:x=>4000*hi/25*Math.exp(-x/m)/m,dasar:136,puncak:10}),`Rata-rata tunggu ${num(rerata(Y))} menit`)+hint(`Sumbu datar, lama menunggu dalam menit. Sumbu tegak, banyak simulasi di setiap kelas. Garis jingga, PDF Expo(${num(l*p)}) yang skalanya disesuaikan.${luar?` Ada ${luar} hasil di atas ${num(hi)} menit.`:''}`)+angka(['Rata-rata tunggu',num(rerata(Y)),'menit, dari simulasi'],['Rata-rata model',num(m),`1 ÷ (${num(l)} × ${num(p)})`],['Rata-rata nomornya',num(rerata(a.map(q=>q[1]))),`hitungan ${num(1/p)}`]),
      `Yang beruntung lewat dengan laju ${num(l)} × ${num(p)} = ${num(l*p)} per menit. Jadi lama menunggunya Expo(${num(l*p)}), walaupun jumlah jeda yang dijumlahkan berubah-ubah.`]
  }]
})

const HADIAH=[.25,.5]
define('mgf','13.2',13,'Kapan jumlahnya berhingga?','Apa yang terjadi kalau s mencapai λp?','Laju λ = 2 per menit. Setiap batang adalah satu suku di jumlah untuk MGF, mulai dari N = 1. Perhatikan apakah sukunya mengecil.',[
  [{s:.3,p:0},'s = 0,3 dan λp = 0,5','Setiap suku lebih kecil dari suku sebelumnya, karena rasionya sekitar 0,88. Jumlah semuanya 2,5.','Naikkan s ke 0,5'],
  [{s:.5,p:0},'s = 0,5, tepat di batas','Rasionya 1, jadi semua suku sama besar. Jumlahnya terus bertambah tanpa batas.','Perbesar p menjadi 1/2'],
  [{s:.5,p:1},'λp naik menjadi 1','Sekarang 0,5 ada di bawah batasnya. Suku-sukunya kembali mengecil, dan jumlahnya 2.']
],()=>[range('s','Nilai s',-1,1,.3,'',.1)+pick('p','Peluang hadiah p',['1/4','1/2']),({s:x,p:i})=>{
  const p=HADIAH[i],l=2,q=1-p,ras=l*q/(l-x),a=seq(20,k=>(l/(l-x))**(k+1)*q**k*p),ada=x<l*p-1e-9,tot=ada?l*p/(l*p-x):Infinity,j20=sum(a)
  const m=Math.max(...a)*1.06,Y=v=>128-v/m*106,u=262/20,j=jarakSumbu(m)
  let s='';for(let v=j;v<=m;v+=j)s+=ruas(42,Y(v),304,Y(v),KISI)+teks(37,Y(v)+4.5,num(v,3),'var(--quiet)','end')
  s+=a.map((v,k)=>kotak(42+u*k+2,Y(v),u-4,128-Y(v),ada?HIJAU:JINGGA)+((k+1)%5===0||!k?teks(42+u*(k+.5),146,k+1):'')).join('')+ruas(42,128,304,128,SUMBU)
  return [svg(W,154,s,`Rasio antarsuku ${num(ras,3)}`)+hint('Sumbu datar, nilai k, yaitu nomor kendaraan yang beruntung. Tinggi batang, besar suku ke-k.')+angka(['Rasio antarsuku',num(ras,3),ada?'kurang dari 1':Math.abs(ras-1)<1e-9?'tepat 1':'lebih dari 1'],['Jumlah 20 suku',num(j20)],['Jumlah semua suku',ada?num(tot):'tak berhingga',`batasnya s < ${num(l*p)}`]),
    ada?`Karena s = ${num(x)} kurang dari ${num(l*p)}, MGF-nya ada dan nilainya ${num(l*p)} ÷ (${num(l*p)} − ${x<0?'('+num(x)+')':num(x)}) = ${num(tot)}.`:`Karena s = ${num(x)} tidak kurang dari ${num(l*p)}, suku-sukunya tidak mengecil. MGF-nya tidak ada di nilai s ini.`]
}])

const GOL=[['Mobil',.6,BIRU],['Bus',.1,UNGU],['Truk',.3,TRUK]]
define('warna','13.2',14,'Memilah dua kali','Kenapa dua tahap memilah memberi tiga arus yang benar?','Kendaraan lewat dengan laju 3 per menit. Sebanyak 60% mobil, 10% bus, dan 30% truk. Pisahkan mobilnya dulu, lalu pilah sisanya.',[
  [{k:0},'Satu arus','Dalam 10 menit lewat 25 kendaraan. Rata-ratanya 3 × 10 = 30.','Pisahkan mobilnya'],
  [{k:1},'Mobil dan bukan mobil','Ada 18 mobil dan 7 yang bukan mobil. Rata-ratanya 18 dan 12.','Pilah sisanya'],
  [{k:2},'Tiga arus','Dari 7 yang bukan mobil, 2 adalah bus dan 5 truk. Rata-ratanya 3 dan 9. Garis mobil tidak ikut berubah.']
],()=>{
  const buat=r=>proses(3,10,r).map(t=>{const u=r();return [t,u<.6?0:u<.7?1:2]})
  let a=buat(acakan(4))
  return [pick('k','Tahap',['Satu arus','Pisahkan mobil','Pilah sisanya'])+button('baru','Kendaraan lain'),({k},act)=>{
    if(act)a=buat(acakan(benihBaru()))
    const X=skala(10),n=seq(3,j=>a.filter(q=>q[1]===j).length),gar=(y,t,c,on=true)=>teks(14,y-12,t,on?'var(--deep)':'#9aa9a5','start',on?TEBAL:'')+(on?teks(302,y-12,c,'var(--deep)','end'):'')+garis(y),m=(t,y,w)=>ruas(X(t),y-7,X(t),y+7,w,'style="stroke-width:2.6"')
    const s=gar(30,'Semua, laju 3',a.length)+a.map(([t,j])=>m(t,30,k===0?'#7f958f':k===1?j?'#7f958f':BIRU:GOL[j][2])).join('')+gar(76,'Mobil, laju 1,8',n[0],k>0)+(k?a.filter(q=>!q[1]).map(([t])=>m(t,76,BIRU)).join(''):'')+(k<2?gar(122,'Bukan mobil, laju 1,2',n[1]+n[2],k===1)+(k?a.filter(q=>q[1]).map(([t])=>m(t,122,'#7f958f')).join(''):'')+gar(168,'Bus dan truk','',false):gar(122,'Bus, laju 0,3',n[1])+a.filter(q=>q[1]===1).map(([t])=>m(t,122,UNGU)).join('')+gar(168,'Truk, laju 0,9',n[2])+a.filter(q=>q[1]===2).map(([t])=>m(t,168,TRUK)).join(''))+sumbu(X,182,10,2)
    return [svg(W,206,s,`Mobil ${n[0]}, bus ${n[1]}, truk ${n[2]}`)+hint('Sumbu datar, menit sejak pukul 08.00. Setiap garis tegak pendek adalah satu kendaraan. Angka di kanan, banyaknya.')+(k<2?angka(['Seluruhnya',num(a.length),'rata-rata 30'],['Mobil',k?num(n[0]):'belum dipisah','rata-rata 18'],['Bukan mobil',k?num(n[1]+n[2]):'belum dipisah','rata-rata 12']):angka(['Mobil',num(n[0]),'rata-rata 18'],['Bus',num(n[1]),'rata-rata 3'],['Truk',num(n[2]),'rata-rata 9'])),
      ['Belum ada yang dipilah. Semua kendaraan ada di satu garis.','Dari yang bukan mobil, peluang bus adalah 0,1 ÷ 0,4 = 1/4 dan peluang truk 3/4.','Laju bus 1,2 × 1/4 = 0,3 dan laju truk 1,2 × 3/4 = 0,9. Hasilnya sama dengan 3 × 0,1 dan 3 × 0,3.'][k]]
  }]
})

const CEPAT=[1,1.5,2],WARNACEPAT=[BIRU,HIJAU,UNGU]
const MASUK=[[4,0],[9,2],[12,0],[19,1],[30,1],[33,0],[39,2],[43,1]]
define('tol','13.2',15,'Berapa bintang di antara dua kota?','Kendaraan mana yang sedang berada di antara kilometer 20 dan 40?','Tanda × adalah saat kendaraan masuk gerbang. Garis miringnya adalah perjalanannya, makin curam makin cepat. Geser waktu t, lalu hitung bintang di garis tegaknya. Delapan perjalanan pertama adalah contoh yang sudah dipilih. Tombol “Kendaraan lain” mengundinya dengan laju masuk 0,15 per menit, dan ketiga kecepatan punya peluang yang sama.',[
  [{t:50},'Menit ke-50','Ada 3 bintang, jadi 3 kendaraan berada di antara kedua kota. Mereka masuk di menit ke-12, ke-30, dan ke-39. Letaknya sekarang di kilometer 38, 30, dan 22.','Mundur ke menit ke-30'],
  [{t:30},'Menit ke-30','Hanya satu bintang, yaitu kendaraan yang masuk di menit ke-4. Kendaraan yang masuk di menit ke-9 lebih cepat dan sudah melewati kilometer 40.','Mundur ke menit ke-15'],
  [{t:15},'Menit ke-15','Di contoh ini belum ada yang sampai di kilometer 20. Kendaraan tercepat butuh 10 menit untuk sampai di sana, jadi bintang sudah mungkin ada. Rata-rata modelnya baru 0,33.']
],()=>{
  let a=MASUK
  return [range('t','Waktu t, menit ke-',0,60,50)+button('baru','Kendaraan lain'),({t},act)=>{
    if(act){const r=acakan(benihBaru());a=proses(.15,60,r).map(s=>[s,Math.floor(3*r())])}
    const X=skala(60,36,304),Y=v=>204-v*2.7,letak=([s,j])=>(t-s)*CEPAT[j],di=a.filter(q=>q[0]<=t&&letak(q)>=20&&letak(q)<=40),plus=x=>Math.max(0,x),rata=.15*sum(CEPAT.map(v=>(plus(t-20/v)-plus(t-40/v))/3))
    let s=kotak(36,Y(40),268,Y(20)-Y(40),'#eef6f2')
    s+=a.map(([z,j])=>{const u=Math.min(60,z+70/CEPAT[j]);return ruas(X(z),Y(0),X(u),Y((u-z)*CEPAT[j]),WARNACEPAT[j],z>t?'opacity=".25"':'')}).join('')
    s+=[20,40].map(v=>ruas(36,Y(v),304,Y(v),'#35504b',PUTUS)).join('')+ruas(36,10,36,204,SUMBU)+[0,20,40,60].map(v=>teks(30,Y(v)+4.5,v,'var(--quiet)','end')).join('')+ruas(X(t),10,X(t),204,TRUK)+sumbu(X,204,60,10,24)+a.map(([z])=>silang(X(z),204,z>t?'#9aa9a5':TRUK)).join('')+di.map(q=>bintang(X(t),Y(letak(q)),7.5)).join('')+CEPAT.map((v,j)=>kotak(36+[0,88,190][j],240,12,12,WARNACEPAT[j],'rx="2"')+teks(53+[0,88,190][j],250.5,num(60*v)+' km/jam','var(--deep)','start')).join('')
    return [svg(W,258,s,`Di menit ke-${t} ada ${di.length} kendaraan di antara kilometer 20 dan 40`)+hint('Sumbu datar, menit sejak gerbang dibuka. Sumbu tegak, jarak dari gerbang dalam kilometer. Dua garis putus, letak kedua kota.')+angka(['Bintang di waktu t',num(di.length),'kendaraan'],['Rata-rata model',num(rata),'laju masuk 0,15 per menit'],['Sudah masuk gerbang',num(a.filter(q=>q[0]<=t).length)]),
      `${di.length?`Letak bintangnya di ${di.some(q=>letak(q)%1)?'sekitar ':''}kilometer ${di.map(q=>num(letak(q),0)).sort((x,y)=>x-y).join(', ').replace(/, (\d+)$/,di.length>2?', dan $1':' dan $1')}. `:''}${t>=40?'Kendaraan paling lambat butuh 40 menit untuk mencapai kilometer 40. Jadi mulai menit ke-40 rata-rata modelnya tidak berubah lagi.':t<10?'Kendaraan tercepat butuh 10 menit untuk mencapai kilometer 20. Jadi belum mungkin ada bintang.':'Waktunya belum 40 menit. Sebagian kendaraan yang diperhitungkan rumus belum sempat masuk, jadi rata-rata modelnya masih naik.'}`]
  }]
})

const KEDUA=[1.5,2,3]
define('kecepatan','13.2',15,'Waktu masuk yang dihitung','Kenapa kendaraan yang lambat lebih banyak terlihat?','Supaya hitungannya mudah diikuti, di sini hanya ada dua kecepatan dan laju masuknya 1 kendaraan per menit. Pita menunjukkan kapan sebuah kendaraan harus masuk gerbang supaya sekarang berada di antara kilometer 20 dan 40.',[
  [{q:.5,v:1,t:50},'Separuh lambat, separuh cepat','Pita untuk 60 km/jam panjangnya 20 menit, dan untuk 120 km/jam 10 menit. Rata-ratanya 15 kendaraan. Kalau memakai kecepatan rata-rata, hasilnya hanya 13,33.','Buat semuanya lambat'],
  [{q:1,v:1,t:50},'Semua melaju 60 km/jam','Hanya ada satu kecepatan, jadi kedua cara memberi 20 kendaraan.','Mundur ke menit ke-25'],
  [{q:.5,v:1,t:25},'Baru 25 menit','Sebagian pita untuk 60 km/jam jatuh sebelum menit ke-0, jadi dipotong. Rata-ratanya turun menjadi 7,5.']
],()=>[range('q','Bagian yang melaju 60 km/jam',0,1,.5,'',.1)+pick('v','Kecepatan lainnya',KEDUA.map(v=>num(60*v)+' km/jam'),1)+range('t','Waktu sekarang, menit ke-',5,60,50,'',5),({q,v:i,t})=>{
  const v=[1,KEDUA[i]],p=[q,1-q],plus=x=>Math.max(0,x),sela=v.map(x=>[plus(t-40/x),plus(t-20/x)]),pj=sela.map(([a,b])=>b-a),m=p[0]*pj[0]+p[1]*pj[1],penuh=20*(p[0]/v[0]+p[1]/v[1]),salahnya=20/(p[0]*v[0]+p[1]*v[1]),X=skala(60,20,300),cukup=t>=40/Math.min(...v.filter((_,k)=>p[k]>0))
  const s=v.map((x,k)=>{const y=22+50*k,w=k?UNGU:BIRU;return teks(20,y,`${num(60*x)} km/jam, ${num(100*p[k])}% kendaraan`,'var(--deep)','start',TEBAL)+kotak(20,y+8,280,14,'#eef1ef')+kotak(X(sela[k][0]),y+8,X(sela[k][1])-X(sela[k][0]),14,p[k]?w:ABU)+teks(300,y,num(pj[k],1)+' menit','var(--deep)','end')}).join('')+[[28,46],[78,112]].map(([p0,p1])=>ruas(X(t),p0,X(t),p1,TRUK)).join('')+sumbu(X,112,60,10)
  return [svg(W,138,s,`Panjang pita ${pj.map(x=>num(x)).join(' dan ')} menit`)+hint('Sumbu datar, menit masuk gerbang. Garis jingga, waktu sekarang. Angka di kanan, panjang pita.')+angka(['Rata-rata kendaraan',num(m),'di antara kedua kota'],['Nilai akhirnya',num(penuh),'kalau waktunya cukup lama'],['Dengan 1 ÷ rata-rata kecepatan',num(salahnya),Math.abs(salahnya-penuh)<1e-9?'sama':'terlalu kecil']),
    `${p[0]?`${num(p[0])} × ${num(pj[0])}`:''}${p[0]&&p[1]?' + ':''}${p[1]?`${num(p[1])} × ${num(pj[1])}`:''} = ${num(m)} kendaraan. ${cukup?'Waktunya sudah cukup, jadi pitanya penuh.':'Waktunya belum cukup lama, jadi ada pita yang terpotong di menit ke-0.'}`]
}])

// ---------------------------------------------------------------- 13.3
define('tigapersegi','13.3',0,'Tiga padang rumput','Berapa bunga yang terlihat di setiap padang?','Ketiga padang berukuran 5 × 5 meter, jadi luasnya sama-sama 25 meter persegi. Yang berbeda hanya intensitasnya. Pilih satu padang untuk membaca angkanya.',[
  [{l:0},'1 bunga per meter persegi','Yang terlihat 23 bunga, dekat dengan rata-rata 25. Kalau padangnya dipotong menjadi kotak 1 × 1 meter, 9 kotak kosong.','Lihat intensitas 2'],
  [{l:1},'2 bunga per meter persegi','Yang terlihat 52 bunga, dengan rata-rata 50. Dari 25 kotak 1 × 1 meter, masih ada 3 yang kosong.','Lihat intensitas 5'],
  [{l:2},'5 bunga per meter persegi','Yang terlihat 122 bunga, dengan rata-rata 125. Kotak 1 × 1 meter yang paling ramai berisi 9 bunga.']
],()=>{
  let benih=6
  return [pick('l','Bunga per meter persegi',LAJU.map(x=>num(x)))+button('baru','Tiga padang lain'),({l},act)=>{
    if(act)benih=benihBaru()
    const a=LAJU.map((x,i)=>{const r=acakan(benih+977*i);return seq(undiPoisson(25*x,r),()=>[5*r(),5*r()])}),n=a.map(q=>q.length)
    const s=a.map((q,i)=>{const x0=6+105*i;return kotak(x0,24,94,94,i===l?'#f4faf7':'#fbfcfb',`stroke="${i===l?TRUK:'#879b98'}" stroke-width="${i===l?2.2:1.2}"`)+q.map(([x,y])=>silang(x0+4+x*17.2,28+y*17.2,i===l?TRUK:'#5f857d',2.3,1.4)).join('')+teks(x0+47,15,'λ = '+LAJU[i],'var(--deep)','middle',TEBAL)+teks(x0+47,135,n[i]+' bunga','var(--deep)')}).join('')
    const petak=seq(25,k=>a[l].filter(([x,y])=>Math.floor(x)===k%5&&Math.floor(y)===Math.floor(k/5)).length)
    return [svg(W,142,s,LAJU.map((x,i)=>`intensitas ${x}, ${n[i]} bunga`).join('. '))+hint('Setiap × adalah satu bunga, dilihat dari atas. Sisi setiap persegi 5 meter.')+angka(['Yang terlihat',num(n[l]),'bunga'],['Rata-rata model',num(25*LAJU[l]),`${LAJU[l]} × 25 meter persegi`],['Simpangan baku',num(Math.sqrt(25*LAJU[l]),1),'bunga']),
      `Kalau padang ini dipotong menjadi 25 kotak 1 × 1 meter, kotak yang paling ramai berisi ${Math.max(...petak)} bunga dan ${petak.filter(v=>!v).length?petak.filter(v=>!v).length+' kotak kosong':'tidak ada kotak yang kosong'}.`]
  }]
})

define('luas','13.3',2,'Hitung satu bagian','Apakah bentuk daerahnya berpengaruh?','Padang 5 × 5 meter ini berisi tepat 50 bunga. Ubah luas daerah yang dihitung, lalu ganti bentuknya tanpa mengubah luasnya.',[
  [{a:4,b:0},'Persegi seluas 4 meter persegi','Di letak ini 5 dari 50 bunga ada di dalam persegi. Rata-rata modelnya 50 × 4 ÷ 25 = 8.','Ganti menjadi lingkaran'],
  [{a:4,b:1},'Lingkaran dengan luas yang sama','Jumlah di dalamnya berubah menjadi 9, karena tempatnya berbeda. Rata-rata modelnya tetap 8, karena luasnya sama.','Perbesar menjadi 16'],
  [{a:16,b:1},'Luas 16 meter persegi','Luasnya empat kali lebih besar, jadi rata-ratanya naik dari 8 menjadi 32. Di letak ini ada 34 bunga.']
],()=>{
  let u=(r=>seq(50,()=>[5*r(),5*r()]))(acakan(8))
  return [range('a','Luas daerah',1,16,4,' m²')+pick('b','Bentuk daerah',['Persegi di sudut','Lingkaran di tengah'])+button('baru','50 bunga lain'),({a,b},act)=>{
    if(act){const r=acakan(benihBaru());u=seq(50,()=>[5*r(),5*r()])}
    const s0=Math.sqrt(a),q=Math.sqrt(a/Math.PI),di=([x,y])=>b?(x-2.5)**2+(y-2.5)**2<=q*q:x<=s0&&y<=s0,k=u.filter(di).length,Z=v=>68+v*36,Y=v=>190-v*36
    const s=kotak(68,10,180,180,'#fbfcfb','stroke="#879b98" stroke-width="1.4"')+(b?titik(158,100,P(36*q),PUCAT,'stroke="#b04c22" stroke-width="1.8"'):kotak(68,190-36*s0,36*s0,36*s0,PUCAT,'stroke="#b04c22" stroke-width="1.8"'))+u.map(v=>silang(Z(v[0]),Y(v[1]),di(v)?TRUK:'#5f857d',3.2,1.8)).join('')+[0,5].map(v=>teks(Z(v),207,v+' m')+(v?teks(62,Y(v)+10,v+' m','var(--quiet)','end'):'')).join('')
    return [svg(W,212,s,`Di dalam daerah ${k} dari 50 bunga`)+hint('Setiap × adalah satu bunga. Yang jingga berada di dalam daerah yang dihitung.')+angka(['Di dalam daerah',num(k),'bunga'],['Rata-rata model',num(50*a/25),`50 × ${a} ÷ 25`],['Di luar',num(50-k),'bunga']),
      `Peluang satu bunga ada di daerah ini ${num(a)}/25 = ${persen(a/25)}, untuk bentuk apa pun. Jadi jumlahnya Bin(50, ${num(a/25)}).`]
  }]
})

define('duawarna','13.3',4,'Merah dan putih di satu padang','Apakah setiap warna tetap menjadi proses Poisson?','Padang 5 × 5 meter dengan intensitas 2 bunga per meter persegi. Setiap bunga merah dengan peluang p, dan undiannya saling bebas.',[
  [{k:0,p:.5},'Semua bunga','Ada 60 bunga, dengan rata-rata 50. Yang merah 31 dan yang putih 29.','Lihat yang merah saja'],
  [{k:1,p:.5},'Bunga merah saja','Yang tersisa 31 bunga merah. Letaknya tetap tidak beraturan, dan rata-rata modelnya 25.','Lihat yang putih saja'],
  [{k:2,p:.5},'Bunga putih saja','Yang tersisa 29 bunga putih. Pola ini bebas dari pola merah, selama jumlah seluruhnya belum diketahui.','Kecilkan p'],
  [{k:1,p:.2},'Merah menjadi jarang','Dengan p = 0,2, yang merah tinggal 12. Rata-rata modelnya 50 × 0,2 = 10.']
],()=>{
  const buat=r=>seq(undiPoisson(50,r),()=>[5*r(),5*r(),r()])
  let a=buat(acakan(17))
  return [pick('k','Yang ditampilkan',['Keduanya','Merah','Putih'])+range('p','Peluang merah p',0,1,.5,'',.1)+button('baru','Padang lain'),({k,p},act)=>{
    if(act)a=buat(acakan(benihBaru()))
    const n1=a.filter(q=>q[2]<p).length,n2=a.length-n1
    const s=kotak(68,10,180,180,'#fbfcfb','stroke="#879b98" stroke-width="1.4"')+a.map(([x,y,u])=>{const m=u<p;return k&&(k===1)!==m?'':titik(74+x*33.6,184-y*33.6,4,m?'#c8502b':'#fff',`stroke="${m?'#8d3a17':'#35708c'}" stroke-width="1.5"`)}).join('')+[0,5].map(v=>teks(68+36*v,207,v+' m')).join('')
    return [svg(W,212,s,`Merah ${n1}, putih ${n2}`)+hint('Lingkaran merah, bunga merah. Lingkaran putih bergaris biru, bunga putih.')+angka(['Seluruhnya',num(a.length),'rata-rata 50'],['Merah',num(n1),`rata-rata ${num(50*p)}`],['Putih',num(n2),`rata-rata ${num(50*(1-p))}`]),
      p===0?'Dengan p = 0 tidak ada bunga merah. Semua bunga putih.':p===1?'Dengan p = 1 semua bunga merah.':`Bunga merah membentuk pola dengan intensitas 2 × ${num(p)} = ${num(2*p)}, dan bunga putih ${num(2*(1-p))} per meter persegi.`]
  }]
})

const PADAT=[.002,.004,.01]
define('bintang','13.3',5,'Membesarkan balon','Sampai jarak berapa bolanya masih kosong?','Kamu berada di titik 0. Setiap bintang digambar menurut jaraknya dari kamu. Besarkan jari-jari bola sampai menyentuh bintang yang pertama.',[
  [{r:3,l:1},'Jari-jari 3 tahun cahaya','Bola ini masih kosong di contoh ini. Menurut model, peluang sudah ada bintang sampai jarak 3 sekitar 36,4%.','Besarkan menjadi 6'],
  [{r:6,l:1},'Jari-jari 6 tahun cahaya','Bolanya sudah memuat 4 bintang. Volumenya delapan kali lebih besar, dan peluang sudah ada bintang naik menjadi 97,3%.','Tambah kepadatannya'],
  [{r:3,l:2},'Kepadatan 0,01','Rata-rata bintangnya 2,5 kali lebih banyak di ruang yang sama. Untuk jari-jari 3, peluangnya naik dari 36,4% menjadi 67,7%.']
],()=>{
  let benih=2
  return [range('r','Jari-jari bola',0,10,3,' tahun cahaya',.5)+pick('l','Bintang per tahun cahaya kubik',PADAT.map(x=>num(x,3)),1)+button('baru','Langit lain'),({r:j,l:i},act)=>{
    if(act)benih=benihBaru()
    const l=PADAT[i],c=4*Math.PI*l/3,a=proses(1,c*1000,acakan(benih)).map(v=>Math.cbrt(v/c)),F=x=>1-Math.exp(-c*x**3),pj=peluang(F(j),Math.exp(-c*j**3)),X=skala(10,46,302),n=a.filter(x=>x<=j).length,Y=v=>112-v*92
    const s=kotak(46,14,X(j)-46,26,PUCAT)+ruas(46,27,302,27,SUMBU)+a.map(x=>bintang(X(x),27,6,x<=j?JINGGA:'#dfe7e3')).join('')+titik(46,27,4.5,'#173f3a')+ruas(X(j),10,X(j),44,TRUK)+[0,2,4,6,8,10].map(v=>teks(X(v),60,v)).join('')
    const g=[.5,1].map(v=>ruas(46,Y(v),302,Y(v),KISI)+teks(41,Y(v)+4.5,num(100*v)+'%','var(--quiet)','end')).join('')+ruas(46,Y(0),302,Y(0),SUMBU)+garisTitik(seq(81,k=>[X(k/8),Y(F(k/8))]),HIJAU,2.4)+ruas(X(j),Y(0),X(j),Y(F(j)),ABU,PUTUS)+titik(X(j),Y(F(j)),4.6,TRUK)+[0,2,4,6,8,10].map(v=>teks(X(v),130,v)).join('')
    return [svg(W,66,s,`Di dalam bola ada ${n} bintang`)+hint('Satu contoh langit. Sumbu datar, jarak dari kamu dalam tahun cahaya. Daerah jingga, jarak di dalam bola.')+svg(W,138,g,`Peluang bintang terdekat paling jauh ${num(j)} adalah ${pj}`)+hint('Sumbu datar, jarak r. Sumbu tegak, peluang bintang terdekat berjarak paling jauh r.')+angka(['Bintang di dalam bola',num(n),`rata-rata ${num(c*j**3)}`],['Peluang sudah ada bintang',pj],['Bintang terdekat di contoh ini',a.length?num(a[0]):'lebih dari 10','tahun cahaya']),
      `${n?`Di contoh ini bolanya sudah memuat ${n} bintang.`:'Di contoh ini bolanya masih kosong.'} Menurut model, peluang bola sebesar ini kosong adalah ${esc(peluang(Math.exp(-c*j**3),F(j)))}.`]
  }]
})

const RAGAM=['Laju tetap','Berubah menurut waktu','Laju diundi','Naik tiap kejadian']
define('lajuubah','13.3',6,'Laju yang tidak tetap','Apa yang berubah kalau rata-ratanya sama-sama 10?','Tiga model pertama punya rata-rata tepat 10 kejadian dalam 10 menit, dan model keempat 10,02. Rata-rata simulasinya bisa sedikit berbeda. Lihat bentuk lajunya, letak kejadiannya, dan sebaran hitungan dari 4.000 catatan.',[
  [{k:0},'Laju tetap 1 per menit','Ini proses Poisson biasa. Varians hitungannya dekat dengan rata-ratanya.','Buat lajunya naik menurut waktu'],
  [{k:1},'Laju naik dari 0 sampai 2','Kejadiannya lebih sering di bagian kanan. Hitungannya tetap Poisson, jadi variansnya tetap dekat dengan 10.','Undi lajunya'],
  [{k:2},'Laju 0,5 atau 1,5','Lajunya diundi sekali untuk setiap catatan. Rata-ratanya tetap sekitar 10, tapi variansnya naik menjadi sekitar 35.','Naikkan lajunya tiap kejadian'],
  [{k:3},'Laju naik 0,24 setiap kejadian','Makin banyak kejadian, makin cepat yang berikutnya. Hitungannya mengikuti distribusi Geometric, dan variansnya sekitar 110.']
],()=>{
  let benih=50
  const satu=(k,r)=>{
    if(k===0)return [proses(1,10,r),1]
    if(k===1)return [proses(1,10,r).map(x=>Math.sqrt(10*x)),0]   // the clock runs along the area under u/5
    if(k===2){const l=r()<.5?.5:1.5;return [proses(l,10,r),l]}
    const a=[];for(let t=expo(r)/.24;t<=10;t+=expo(r)/(.24*(a.length+1)))a.push(t)
    return [a,0]
  }
  return [pick('k','Model',RAGAM)+button('baru','Catatan lain'),({k},act)=>{
    if(act)benih=benihBaru()
    const r=acakan(benih+k),[a,l]=satu(k,r),h=seq(4000,()=>satu(k,r)[0].length),X=skala(10,40,302),puncak=k===3?Math.max(2,.24*(a.length+1)):2,Y=v=>84-v/puncak*64
    const g=k===0?[[0,1],[10,1]]:k===1?[[0,0],[10,2]]:k===2?[[0,l],[10,l]]:[[0,.24],...a.flatMap((t,i)=>[[t,.24*(i+1)],[t,.24*(i+2)]]),[10,.24*(a.length+1)]],v=[10,10,35,Math.exp(4.8)-Math.exp(2.4)][k]
    const s=garisTitik([...g.map(([x,y])=>[X(x),Y(y)])],HIJAU,2.4)+ruas(40,84,302,84,SUMBU)+[0,puncak/2,puncak].map(q=>teks(34,Y(q)+4.5,num(q,1),'var(--quiet)','end')).join('')+garis(108,40,302)+a.map(t=>silang(X(t),108,TRUK,3.8)).join('')+[0,2,4,6,8,10].map(q=>teks(X(q),130,q)).join('')
    return [svg(W,136,s,`${RAGAM[k]}, ${a.length} kejadian`)+hint('Garis hijau, laju per menit. Tanda ×, waktu kejadian di satu catatan. Sumbu datar, menit.')+angka(['Catatan ini',num(a.length),'kejadian'],['Rata-rata 4.000 catatan',num(rerata(h)),`hitungan ${num(k===3?Math.exp(2.4)-1:10)}`],['Variansnya',num(ragam(h),1),`hitungan ${num(v,1)}`]),
      ['Untuk laju tetap, varians dan rata-rata hitungannya sama.','Yang berubah hanya letaknya. Setengah waktu pertama rata-rata hanya berisi 2,5 kejadian.',`Di catatan ini lajunya ${num(l)}. Petugas yang hanya melihat satu catatan tidak tahu laju mana yang terundi.`,`Sesudah ${a.length} kejadian, lajunya menjadi ${num(.24*(a.length+1))} per menit. Jadi catatan yang ramai cenderung makin ramai.`][k]]
  }]
})

// ---------------------------------------------------------------- 13.4
const TANYA=['Jumlah dalam 10 menit','Tunggu yang pertama','Waktu yang ketiga','Di 5 menit pertama','Letak yang ketiga','Mobil sebelum truk']
define('peta','13.4',0,'Satu catatan, enam pertanyaan','Distribusi mana yang cocok dengan pertanyaannya?','Semua pertanyaan memakai catatan 7 kendaraan yang dipakai di seluruh bab ini, dengan laju 1 kendaraan per menit dan peluang truk 1/2. Pilih pertanyaannya, lalu lihat bagian catatan yang dipakai.',[
  [{q:0},'Berapa kendaraan dalam 10 menit?','Jumlahnya belum diketahui sebelum dihitung. Jadi dipakai Pois(10). Di catatan ini hasilnya 7.','Ganti ke waktu tunggu'],
  [{q:2},'Kapan kendaraan ketiga lewat?','Yang ditanyakan waktu, dan jumlahnya belum diketahui. Jadi dipakai Gamma(3, 1). Di catatan ini menit ke-3,45.','Kalau pasti ada 7'],
  [{q:4},'Kapan yang ketiga, kalau pasti ada 7?','Sekarang letaknya terbatas di 10 menit itu. Distribusinya 10 × Beta(3, 5), dengan rata-rata 3,75.','Hapus waktunya'],
  [{q:5},'Berapa mobil sebelum truk pertama?','Yang dipakai hanya urutannya. Setiap kendaraan seperti satu lemparan koin, jadi distribusinya Geom(1/2). Di catatan ini ada satu mobil.']
],()=>[pick('q','Pertanyaan',TANYA),({q})=>{
  const X=skala(10),on=[t=>true,t=>t<=1.25,t=>t<=3.45,t=>t<=5,t=>t<=3.45,t=>t<=1.91][q],ujung=[10,1.25,3.45,5,3.45,1.91][q]
  const s=kotak(X(0),12,X(ujung)-X(0),30,PUCAT)+garis(27)+TUJUH.map(([t,j])=>on(t)?tanda(j,X(t),27):j===1?silang(X(t),27,'#9aa9a5'):wajik(X(t),27,'#9aa9a5')).join('')+sumbu(X,44,10,2)
  const B=(a,k)=>batang(a,{dasar:106,puncak:10,aktif:k}),K=(f,hi,x)=>{const Z=skala(hi,20,300),m=Math.max(...seq(121,i=>f(hi*i/120)))*1.05,Y=v=>106-v/m*94;return garisTitik(seq(121,i=>[Z(hi*i/120),Y(f(hi*i/120))]),HIJAU,2.4)+ruas(Z(x),Y(0),Z(x),Y(f(x)),ABU,PUTUS)+titik(Z(x),Y(f(x)),4.8,TRUK)+sumbu(Z,106,hi,hi/5)}
  const g=[()=>B(seq(21,k=>pois(10,k)),7),()=>K(x=>Math.exp(-x),5,1.25),()=>K(x=>pdfGamma(x,3,1),10,3.45),()=>B(seq(8,k=>bin(7,.5,k)),4),()=>K(x=>pdfBeta(x/10,3,5)/10,10,3.45),()=>B(seq(9,k=>nbin(1,.5,k)),1)][q]()
  const d=[['Pois(10)','10','7 kendaraan'],['Expo(1)','1 menit','1,25 menit'],['Gamma(3, 1)','3 menit','menit ke-3,45'],['Bin(7, 1/2)','3,5','4 kendaraan'],['10 × Beta(3, 5)','3,75 menit','menit ke-3,45'],['Geom(1/2)','1','1 mobil']][q]
  return [svg(W,68,s,TANYA[q])+hint('Tanda × truk dan ◇ mobil. Daerah jingga, bagian catatan yang dipakai. Sumbu datar, menit sejak pukul 08.00.')+svg(W,130,g,`Distribusi ${d[0]}`)+hint([0,3,5].includes(q)?`Sumbu datar, ${q===5?'jumlah mobil sebelum truk pertama':'jumlah kendaraan'}. Tinggi batang, peluangnya. Batang jingga, hasil di catatan ini.`:'Sumbu datar, waktu dalam menit. Kurva, PDF-nya. Titik jingga, hasil di catatan ini.')+angka(['Distribusi',d[0]],['Rata-rata',d[1]],['Di catatan ini',d[2]]),
    ['Kita menghitung, dan jumlahnya belum diketahui. Pakai Poisson.','Kita menunggu satu kejadian. Pakai Eksponensial.','Kita menunggu beberapa kejadian, jadi jedanya dijumlahkan. Pakai Gamma.','Jumlah 7 sudah diketahui. Setiap kendaraan ada di separuh waktu pertama dengan peluang 1/2. Pakai Binomial.','Jumlah 7 sudah diketahui, jadi letaknya merata lalu diurutkan. Dibagi 10, hasilnya Beta.','Waktunya tidak ditanyakan. Hapus jamnya dan baca urutannya saja. Pakai Geometric.'][q]]
}])

define('sisip','13.4',3,'Baterai di satu garis waktu','Berapa baterai A yang habis sebelum baterai B yang pertama habis?','Setiap baterai yang habis langsung dicatat di garis waktu. Lingkaran hijau baterai A dan bintang baterai B. Histogramnya memuat 5.000 kali percobaan.',[
  [{a:2,b:3},'A rata-rata 2 jam, B rata-rata 3 jam','Sebelum baterai B pertama habis, rata-rata 1,45 baterai A sudah habis. Hitungan modelnya 3 ÷ 2 = 1,5.','Buat A cepat habis'],
  [{a:1,b:3},'A rata-rata 1 jam','Baterai A lebih sering habis. Rata-ratanya naik menjadi 3 baterai.','Buat keduanya sama'],
  [{a:3,b:3},'Umur rata-rata yang sama','Setiap kejadian adalah A atau B dengan peluang 1/2. Rata-ratanya 1 baterai A.']
],()=>{
  let benih=78
  return [range('a','Rata-rata umur A',1,6,2,' jam')+range('b','Rata-rata umur B',1,6,3,' jam')+button('baru','Percobaan lain'),({a,b},act)=>{
    if(act)benih=benihBaru()
    const r=acakan(benih),satu=()=>{const B=b*expo(r);return [proses(1/a,B,r),B]},[t,B]=satu(),h=seq(5000,()=>satu()[0].length),p=(1/b)/(1/a+1/b),K=14,c=seq(K+1,k=>h.filter(x=>x===k).length/5000),luar=h.filter(x=>x>K).length,X=skala(B*1.04,14,302)
    const s=garis(20,14,302)+t.map(x=>titik(X(x),20,4.6,HIJAU,'stroke="#0d6a58" stroke-width="1.2"')).join('')+bintang(X(B),20,8)
    return [svg(W,34,s,`Sebelum B habis, ${t.length} baterai A habis`)+hint(`Satu percobaan. Baterai B habis sesudah ${num(B)} jam, dan ${t.length?`sebelum itu ${t.length} baterai A habis`:'belum ada baterai A yang habis'}.`)+svg(W,136,batang(c,{dasar:112,puncak:10,acuan:seq(K+1,k=>nbin(1,p,k)),aktif:t.length<=K?t.length:-1}),`Rata-rata ${num(rerata(h))} baterai A`)+hint(`Sumbu datar, jumlah baterai A. Tinggi batang, persentase dari 5.000 percobaan. Batang jingga, hasil percobaan di atas. Titik, hitungan model.${luar?` Ada ${luar} hasil di atas ${K}.`:''}`)+angka(['Rata-rata simulasi',num(rerata(h)),'baterai A'],['Rata-rata model',num(b/a),`${b} ÷ ${a}`],['Peluang setiap kejadian B',persen(p)]),
      `Setiap baterai yang habis adalah B dengan peluang ${persen(p)}, tanpa melihat jamnya. Jadi jumlah baterai A sebelum itu mengikuti Geometric.`]
  }]
})

// ---------------------------------------------------------------- 13.5
// A right-continuous staircase from 0 to L.
const tanggaJalur=(t,L,X,Y)=>{const q=[[X(0),Y(0)]];t.forEach((v,i)=>q.push([X(v),Y(i)],[X(v),Y(i+1)]));q.push([X(L),Y(t.length)]);return q}
const sumbuTegak=(atas,Y,x0,x1)=>{const j=Math.max(1,Math.round(jarakSumbu(atas)));let s='';for(let v=0;v<=atas;v+=j)s+=(v?ruas(x0,Y(v),x1,Y(v),KISI):'')+teks(x0-6,Y(v)+4.5,num(v),'var(--quiet)','end');return s}
const LAJU5=[.2,2,10]
define('tangga','13.5',0,'Tangga hitungan','Berapa tinggi tangganya di menit ke-t?','Tangga naik satu setiap ada kendaraan yang lewat. Garis putus adalah rata-ratanya, yaitu laju dikali waktu. Geser t dan baca tingginya.',[
  [{t:2.5,l:2},'Laju 10 per menit, di menit ke-2,5','Di menit ke-2,5 tingginya 23. Rata-ratanya 25, jadi tangganya sedikit di bawah garis putus.','Geser ke ujung'],
  [{t:5,l:2},'Di ujung selang','Tangganya berhenti di 45, bukan 50. Selisih 5 masih wajar, karena simpangan bakunya sekitar 7.','Pakai laju 0,2'],
  [{t:5,l:0},'Laju yang sangat kecil','Rata-ratanya hanya 1 kejadian dalam 5 menit. Kali ini memang ada satu. Tekan “Jalankan lagi” beberapa kali, dan kadang tidak ada kejadian sama sekali.']
],()=>{
  let benih=26
  return [range('t','Waktu t, menit ke-',0,5,2.5,'',.1)+pick('l','Laju per menit',LAJU5.map(x=>num(x)),2)+button('baru','Jalankan lagi'),({t,l:i},act)=>{
    if(act)benih=benihBaru()
    const l=LAJU5[i],r=acakan(benih+i),n=undiPoisson(5*l,r),a=urutkan(seq(n,()=>5*r())),k=a.filter(x=>x<=t).length,X=skala(5,38,304),top=Math.max(n,5*l,2)*1.06,Y=v=>168-v/top*152
    const s=sumbuTegak(top,Y,38,304)+ruas(X(0),Y(0),X(5),Y(5*l),'#b88f7c',PUTUS)+garisTitik(tanggaJalur(a,5,X,Y),HIJAU,2.2)+ruas(X(t),Y(0),X(t),Y(k),ABU,PUTUS)+titik(X(t),Y(k),4.8,TRUK)+sumbu(X,168,5,1)
    return [svg(W,194,s,`Di menit ke-${num(t)} tingginya ${k}, di ujung ${n}`)+hint('Sumbu datar, waktu dalam menit. Sumbu tegak, jumlah kendaraan N(t) sejak menit ke-0.')+angka(['Tinggi di menit ke-t',num(k)],['Rata-rata di menit ke-t',num(l*t),`${num(l)} × ${num(t)}`],['Tinggi di ujung',num(n),`rata-rata ${num(5*l)}`]),
      n?t===5?`Sampai akhir menit ke-5 seluruhnya lewat ${n} kendaraan. Rata-rata modelnya ${num(5*l)}, dan satu kali jalan tidak harus sama dengan itu.`:`Sampai menit ke-${num(t)} sudah lewat ${k} dari ${n} kendaraan. ${k===n?'Sesudah kendaraan terakhir, garisnya mendatar sampai menit ke-5.':'Sisanya lewat sesudah itu.'}`:'Kali ini tidak ada kendaraan, jadi n = 0. Tangganya tetap digambar, yaitu garis mendatar di 0.']
  }]
})

define('pisahkode','13.5',3,'Dua tangga dari satu catatan','Bagaimana kejadiannya terbagi kalau p = 0,3?','Mulai dari kejadian dengan laju 10 per menit selama 5 menit. Setiap kejadian mendapat tanda 1 dengan peluang p. Lalu setiap tipe digambar sebagai tangganya sendiri.',[
  [{p:.3},'p = 0,3','Dari 48 kejadian, 15 menjadi tipe 1 dan 33 menjadi tipe 2. Rata-rata modelnya 15 dan 35.','Ubah p menjadi 0,5'],
  [{p:.5},'p = 0,5','Lebih banyak kejadian menjadi tipe 1. Sekarang ada 25 tipe 1 dan 23 tipe 2, dengan rata-rata sama-sama 25.','Coba p = 0'],
  [{p:0},'p = 0','Tipe 1 tidak punya kejadian. Tangganya mendatar di 0, dan semua kejadian menjadi tipe 2.']
],()=>{
  const buat=r=>{const n=undiPoisson(50,r);return seq(n,()=>[5*r(),r()]).sort((a,b)=>a[0]-b[0])}
  let a=buat(acakan(116))
  return [range('p','Peluang tipe 1, p',0,1,.3,'',.1)+button('baru','Jalankan lagi'),({p},act)=>{
    if(act)a=buat(acakan(benihBaru()))
    const t1=a.filter(q=>q[1]<p).map(q=>q[0]),t2=a.filter(q=>q[1]>=p).map(q=>q[0]),X=skala(5,38,304),top=Math.max(a.length,50)*1.04,Y=v=>168-v/top*152
    const s=sumbuTegak(top,Y,38,304)+garisTitik(tanggaJalur(a.map(q=>q[0]),5,X,Y),'#b9c7c2',2)+garisTitik(tanggaJalur(t2,5,X,Y),BIRU,2.2)+garisTitik(tanggaJalur(t1,5,X,Y),TRUK,2.2)+sumbu(X,168,5,1)+keterangan([[TRUK,'tipe 1'],[BIRU,'tipe 2'],['#b9c7c2','semua']],206)
    return [svg(W,214,s,`Tipe 1 ada ${t1.length}, tipe 2 ada ${t2.length}`)+hint('Sumbu datar, waktu dalam menit. Sumbu tegak, jumlah kejadian sejak menit ke-0.')+angka(['Semua',num(a.length),'rata-rata 50'],['Tipe 1',num(t1.length),`rata-rata ${num(50*p)}`],['Tipe 2',num(t2.length),`rata-rata ${num(50*(1-p))}`]),
      `Di satu kali jalan ini ${t1.length} + ${t2.length} = ${a.length}. Laju tipe 1 adalah 10 × ${num(p)} = ${num(10*p)}, dan laju tipe 2 adalah ${num(10*(1-p))}.`]
  }]
})

const TEBAR=[1,5,10]
define('persegi','13.5',4,'Titik di persegi','Apa yang terjadi kalau sisi perseginya dua kali lebih panjang?','Pilih panjang sisi L dan intensitas λ. Kode mengundi jumlah titik dari Poisson dengan rata-rata λL², lalu menyebarnya merata.',[
  [{L:5,l:2},'L = 5 dan λ = 10','Luas perseginya 25, jadi rata-ratanya 250 titik. Kali ini ada 253.','Perkecil sisinya menjadi 2'],
  [{L:2,l:2},'L = 2 dan λ = 10','Luasnya turun dari 25 menjadi 4, jadi rata-ratanya turun dari 250 menjadi 40. Kali ini ada 47 titik.','Kurangi intensitasnya'],
  [{L:5,l:0},'L = 5 dan λ = 1','Perseginya kembali besar, tapi titiknya jarang. Rata-ratanya 25, dan kali ini ada 21.']
],()=>{
  let benih=33
  return [range('L','Panjang sisi L',1,5,5)+pick('l','Intensitas λ',TEBAR.map(x=>num(x)),2)+button('baru','Jalankan lagi'),({L,l:i},act)=>{
    if(act)benih=benihBaru()
    const l=TEBAR[i],r=acakan(benih+10*i+L),n=undiPoisson(l*L*L,r),a=seq(n,()=>[L*r(),L*r()]),Z=v=>62+v*40,Y=v=>212-v*40
    const s=kotak(62,12,200,200,'#f7f9f8','stroke="#cfdad5" stroke-width="1"')+kotak(62,212-40*L,40*L,40*L,'#fff','stroke="#879b98" stroke-width="1.6"')+a.map(([x,y])=>silang(Z(x),Y(y),TRUK,2.6,1.4)).join('')+seq(6,v=>teks(Z(v),230,v)).join('')+seq(5,v=>teks(54,Y(v+1)+4.5,v+1,'var(--quiet)','end')).join('')
    return [svg(W,236,s,`${n} titik di persegi dengan sisi ${L}`)+hint('Sumbu datar, x. Sumbu tegak, y. Kotak putih, persegi yang dipakai.')+angka(['Jumlah titik',num(n)],['Rata-rata model',num(l*L*L),`${l} × ${L} × ${L}`],['Kalau keliru memakai λL',num(l*L),L>1?'terlalu kecil':'kebetulan sama']),
      `Luasnya ${L*L}, jadi rata-rata titiknya ${num(l)} × ${L*L} = ${num(l*L*L)}. ${n?'Hasil satu kali jalan boleh berbeda.':'Kali ini tidak ada titik, dan perseginya tetap digambar.'}`]
  }]
})
}

if(typeof document!=='undefined')init()
