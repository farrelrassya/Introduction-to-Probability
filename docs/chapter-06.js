'use strict'
// Chapter 6. Averages of powers, one generating function and dice sums. Everything stays inside this block.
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
const faktorial=n=>{let r=1;for(let i=2;i<=n;i++)r*=i;return r}
const kecil='⁰¹²³⁴⁵⁶⁷⁸⁹'
const naik=n=>[...String(n)].map(c=>kecil[+c]).join('')
const pangkat=n=>n===0?'1':n===1?'t':'t'+naik(n)

// Standard Normal. The tail is computed directly so small areas stay accurate.
const phi=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI)
const ekorSeri=z=>{
  let s=z,t=z
  for(let k=3;t>1e-17*s;k+=2){t*=z*z/k;s+=t}
  return .5-phi(z)*s
}
const ekor=z=>z<0?1-ekor(-z):z===0?.5:z<5?ekorSeri(z):phi(z)/z*(1-1/z**2+3/z**4-15/z**6)
const Phi=z=>ekor(-z)
const lognormal=(mu,sd)=>({
  f:x=>x>0?phi((Math.log(x)-mu)/sd)/(x*sd):0,
  F:x=>x>0?Phi((Math.log(x)-mu)/sd):0,
  G:x=>x>0?ekor((Math.log(x)-mu)/sd):1
})

// Percentages for places where "<" would be read aloud or misread.
const tulisP=p=>pct(p).replace('&lt;','kurang dari ').replace('&gt;','lebih dari ')

// Drawing helpers. X and Y map data to pixels.
const skalaX=(lo,hi,l=16,r=16)=>x=>l+(x-lo)/(hi-lo)*(W-l-r)
const skalaY=(top,dasar,puncak)=>y=>dasar-y/top*(dasar-puncak)
const garis=(f,a,b,X,Y,n=110)=>'M'+seq(n+1,i=>{const x=a+(b-a)*i/n;return P(X(x))+' '+P(Y(f(x)))}).join('L')
const daerah=(f,a,b,X,Y,n=110)=>b>a?garis(f,a,b,X,Y,n)+`L${P(X(b))} ${P(Y(0))}L${P(X(a))} ${P(Y(0))}Z`:''
// A curve that leaves the frame is cut there instead of being flattened.
const potongan=(f,a,b,X,Y,lo,hi,n=160)=>{
  let d='',pena=false
  for(let i=0;i<=n;i++){
    const x=a+(b-a)*i/n,y=f(x),di=Number.isFinite(y)&&y>=lo&&y<=hi
    if(di)d+=(pena?'L':'M')+P(X(x))+' '+P(Y(y))
    pena=di
  }
  return d
}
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

// ---------------------------------------------------------------- cover
labs.gaji6=root=>{
  root.innerHTML=`<div class="kicker">Gaji per bulan, dalam juta rupiah</div><div class="gaji6" role="status" aria-atomic="true"></div><div class="btns"><button type="button" class="go"></button><button type="button" class="back6">Ulangi</button></div>${range('g','Gaji manajer',5,29,9,' juta')}`
  const geser=$('input',root),tombol=$('button.go',root)
  const kalimat=g=>`Total ${16+g} juta, lalu ${16+g} ÷ 5 = ${num((16+g)/5,1)}. Urutan ketiga tetap 4 juta.`
  // Every sentence holds its place, so the slider never moves.
  const sisa=seq(25,i=>`<i aria-hidden="true" data-t="${kalimat(i+5)}"></i>`).join('')
  function tampil(){
    const g=+geser.value,data=[3,4,4,5,g],rata=sum(data)/5,X=skalaX(0,30,18,18)
    $('output',root).textContent=g+' juta'
    geser.setAttribute('aria-valuetext',g+' juta rupiah')
    let s=ruas(X(0),62,X(30),62,'#879b98')+[0,5,10,15,20,25,30].map(v=>ruas(X(v),62,X(v),66,'#879b98')+teks(X(v),80,v)).join('')
    s+=[[3,0],[4,0],[4,1],[5,0]].map(([x,j])=>titik(X(x),55-11*j,4.9,HIJAU,'stroke="#fff" stroke-width="1"')).join('')
    s+=titik(X(g),g===5?44:55,5.2,'var(--rust)','stroke="#fff" stroke-width="1"')+label(X(g)+(g<9?20:0),g===5?32:44,'Manajer')
    s+=segitiga(X(4),88,BIRU)+teks(X(4)-3,110,'Median',BIRU,'end',TEBAL)
    s+=segitiga(X(rata),88,'var(--green)')+teks(X(rata)+3,110,'Rata-rata','var(--green)','start',TEBAL)
    $('.gaji6',root).innerHTML=svg(W,116,s,`Gaji pegawai 3, 4, 4, 5, dan ${g} juta. Rata-rata ${num(rata,1)} juta dan median 4 juta`)+metrics(['Rata-rata',num(rata,1)+' juta'],['Median','4 juta'])+`<p class="total6"><span>${kalimat(g)}</span>${sisa}</p>`
    tombol.textContent=g===19?'Naikkan ke 29 juta':g<19?'Naikkan ke 19 juta':'Turunkan ke 19 juta'
  }
  geser.oninput=tampil
  tombol.onclick=()=>{geser.value=geser.value==='19'?29:19;tampil()}
  $('.back6',root).onclick=()=>{geser.value=9;tampil()}
  tampil()
}

// ---------------------------------------------------------------- 6.1
const GAJI=[3,4,4,5,9]
define('tebakan','6.1',0,'Tebak gaji','Seberapa jauh tebakanmu meleset?','Geser tebakanmu, lalu pilih cara menghitung selisihnya. Kelima gaji ikut dihitung, termasuk gaji manajer. Garis jingga menunjukkan selisih setiap gaji dari tebakanmu. Kurva di bawah menunjukkan rata-rata hasilnya untuk setiap tebakan.',[
  [{c:4,u:0},'Mulai dari 4 juta','Tebakannya 4 juta. Kuadratkan selisih kelima gaji dari angka itu, lalu hitung rata-ratanya. Tebakan itu meleset 5 juta dari gaji manajer, jadi kuadratnya 25.','Geser ke 5 juta'],
  [{c:5,u:0},'Titik paling rendah','Di 5 juta, rata-rata kuadratnya turun dari 5,4 menjadi 4,4. Tidak ada tebakan lain yang memberi rata-rata kuadrat selisih lebih kecil.','Hitung jaraknya saja'],
  [{c:5,u:1},'Sekarang tanpa kuadrat','Jarak setiap gaji dari 5 juta adalah 2, 1, 1, 0, dan 4. Rata-ratanya 1,6 juta.','Kembali ke 4 juta'],
  [{c:4,u:1},'Median memberi jarak paling kecil','Dengan tebakan 4 juta, rata-rata jaraknya turun menjadi 1,4 juta. Tidak ada tebakan lain yang memberi rata-rata jarak lebih kecil.']
],()=>[range('c','Tebakanmu',2,9,4,' juta',.5)+pick('u','Cara menghitung',['Kuadrat selisih','Jarak']),({c,u})=>{
  const beda=GAJI.map(g=>u?Math.abs(g-c):(g-c)**2),hasil=rerata(beda),f=t=>rerata(GAJI.map(g=>u?Math.abs(g-t):(g-t)**2))
  const X=skalaX(2,9,16,16),Y=skalaY(u?4.1:21,188,102),top=18
  let s=teks(16,11,'Gaji lima pegawai','var(--quiet)','start')
  s+=GAJI.map((g,i)=>{const y=top+5+12*i;return ruas(X(g),y,X(c),y,JINGGA,'style="stroke-width:5"')+titik(X(g),y,4.5,'var(--deep)')}).join('')
  s+=ruas(X(c),top-3,X(c),188,'var(--rust)',PUTUS)
  s+=lekuk(garis(f,2,9,X,Y,140))+sumbu(X,188,[2,3,4,5,6,7,8,9])+titik(X(c),Y(hasil),5,'var(--ink)','stroke="#fff" stroke-width="1.5"')
  s+=teks(c<5.5?W-16:16,98,u?'Rata-rata jarak':'Rata-rata kuadrat selisih','var(--green)',c<5.5?'end':'start',TEBAL)
  const daftar=beda.map(x=>num(x)).join(' + '),total=sum(beda)
  return [svg(W,210,s,`Tebakan ${num(c)} juta. ${u?'Rata-rata jarak':'Rata-rata kuadrat selisih'} ${num(hasil)}`)+hint('Gaji dan tebakan dalam juta rupiah')+metrics([u?'Rata-rata jarak':'Rata-rata kuadrat',num(hasil)],['Paling kecil',u?'1,4':'4,4',u?'tebakan 4 juta':'tebakan 5 juta']),`${daftar} = ${num(total)}. Dibagi lima orang, hasilnya ${num(hasil)}.${u?c===4?' Tebakan ini sama dengan median.':'':c===5?' Tebakan ini sama dengan rata-rata.':` Hasil ini juga sama dengan 4,4 + (5 − ${num(c)})².`}`]
}])

const TENGAH=[
  {nama:'Gaji kafe',nilai:[3,4,5,9],p:[1,2,1,1],n:5,satuan:' juta',apa:'pegawai',arti:'bergaji',ok:m=>m===4},
  {nama:'Satu dadu',nilai:[1,2,3,4,5,6],p:[1,1,1,1,1,1],n:6,satuan:'',apa:'sisi dadu',arti:'berangka',ok:m=>m>=3&&m<=4}
]
define('tengah','6.1',2,'Uji median','Di mana saja mediannya?','Pilih data dan geser garisnya. Hijau menandai nilai di garis itu atau lebih kecil. Jingga menandai nilai di garis itu atau lebih besar. Nilai yang tepat di garis masuk ke kedua kelompok. Kalau kedua kelompok masing-masing minimal 50%, letak garis itu adalah median.',[
  [{d:0,m:4},'Empat juta lolos','Tiga pegawai bergaji 4 juta atau kurang. Empat pegawai bergaji 4 juta atau lebih. Keduanya lebih dari separuh.','Geser ke 5 juta'],
  [{d:0,m:5},'Lima juta gagal','Hanya dua dari lima pegawai yang bergaji 5 juta atau lebih. Jadi 5 juta bukan median.','Ganti ke dadu'],
  [{d:1,m:3.5},'Di antara 3 dan 4','Tiga sisi dadu berangka 3,5 atau kurang, yaitu 1, 2, dan 3. Tiga sisi lainnya berangka 3,5 atau lebih. Keduanya tepat separuh.','Geser ke 4'],
  [{d:1,m:4},'Empat juga median','Empat sisi berangka 4 atau kurang, dan tiga sisi berangka 4 atau lebih. Jadi 3, 4, dan semua angka di antaranya adalah median.']
],()=>[pick('d','Data',TENGAH.map(t=>t.nama))+range('m','Letak garis',1,9,4,'',.5),({d,m})=>{
  const t=TENGAH[d],kiri=sum(t.p.filter((_,i)=>t.nilai[i]<=m)),kanan=sum(t.p.filter((_,i)=>t.nilai[i]>=m)),X=skalaX(0,10),Y=skalaY(2.2,92,26)
  let s=ruas(X(m),20,X(m),138,'var(--deep)',PUTUS)
  s+=t.nilai.map((x,i)=>{const y=Y(t.p[i]),h=92-y;return (x<=m?kotak(X(x)-9,y,x<m?18:9,h,HIJAU):'')+(x>=m?kotak(X(x)-(x>m?9:0),y,x>m?18:9,h,JINGGA):'')+teks(X(x),y-5,t.p[i]+'/'+t.n,'var(--deep)')}).join('')
  s+=sumbu(X,92,[0,2,4,6,8,10])+label(X(m),13,num(m)+t.satuan,'var(--deep)')
  s+=ruas(X(0),126,X(m),126,HIJAU,'style="stroke-width:5"')+ruas(X(m),134,X(10),134,JINGGA,'style="stroke-width:5"')
  const a=kiri>=t.n/2,b=kanan>=t.n/2,v=num(m)+t.satuan
  return [svg(W,142,s,`${t.nama}. ${kiri} dari ${t.n} bernilai ${v} atau kurang. ${kanan} dari ${t.n} bernilai ${v} atau lebih`)+meter(`${v} atau kurang`,kiri/t.n)+meter(`${v} atau lebih`,kanan/t.n,true),`${kiri} dari ${t.n} ${t.apa} ${t.arti} ${v} atau kurang, dan ${kanan} dari ${t.n} ${t.arti} ${v} atau lebih. ${a&&b?`Keduanya minimal separuh, jadi ${v} adalah median.`:`Bagian ${v} atau ${a?'lebih':'kurang'} belum mencapai separuh, jadi ${v} bukan median.`}`]
}])

const SD12=Math.sqrt(12),LN2=lognormal(0,Math.sqrt(2*Math.log(2)))
const tiga=y=>2/(Math.PI*(1+y*y)**2),tigaF=y=>.5+(y/(1+y*y)+Math.atan(y))/Math.PI
define('kembar','6.1',5,'Dua sebaran','Rata-rata dan variansnya sama','Pilih satu pasangan. Segitiga menandai rata-ratanya. Bandingkan ekor kiri dan ekor kanan kedua sebaran.',[
  [{k:0},'Dua permainan','Kedua permainan punya rata-rata 9 dan varians 0,9. Sebaran pertama memanjang ke kiri, dan yang kedua memanjang ke kanan.','Ganti ke Log-Normal'],
  [{k:1},'Puncaknya berjauhan','Rata-ratanya 2 dan variansnya 12. Log-Normal menumpuk di dekat nol, lalu ekornya memanjang ke kanan.','Ganti ke kurva t₃'],
  [{k:2},'Sama-sama simetris','Nilai t₃ sudah dibagi √3, jadi rata-ratanya 0 dan variansnya 1 seperti Normal baku. Kurvanya lebih tinggi di tengah, dan di ujungnya turun lebih lambat.']
],()=>[pick('k','Pasangan',['Dua permainan','Normal dan Log-Normal','Normal dan t₃']),({k})=>{
  if(k===0){
    const a=seq(11,i=>bin(10,.9,i)),b=seq(11,i=>bin(10,.1,i)),X=skalaX(3.4,14.6),Y=y0=>skalaY(.42,y0,y0-62)
    const baris=(nilai,geser,y0,w,nama,sisi)=>nilai.map((p,i)=>{const x=i+geser;return x>=4&&x<=14?batang(X(x),y0,Y(y0)(p),17,w,'rx="2"'):''}).join('')+ruas(X(3.4),y0,X(14.6),y0,'#879b98')+teks(sisi==='start'?16:W-16,y0-52,nama,'var(--deep)',sisi,TEBAL)+segitiga(X(9),y0+1)
    const s=baris(a,0,76,HIJAU,'Permainan pertama','start')+baris(b,8,160,JINGGA,'Permainan kedua','end')+seq(6,i=>teks(X(4+2*i),184,4+2*i)).join('')
    return [svg(W,190,s,'Dua sebaran poin dengan rata-rata 9. Yang pertama paling tinggi 10, yang kedua paling rendah 8')+hint('Poin 4 sampai 14. Poin lain terlalu jarang untuk terlihat.')+metrics(['Poin 7 ke bawah',pct(sum(a.slice(0,8))),'permainan pertama'],['Poin 7 ke bawah','0%','permainan kedua']),'Poin 9 adalah yang paling sering di kedua permainan, dengan peluang 38,74%. Bedanya ada di ekor. Permainan kedua tidak pernah berakhir di bawah 8 poin.']
  }
  const d=k===1?{lo:-8,hi:14,top:.72,f:x=>phi((x-2)/SD12)/SD12,g:LN2.f,mu:2,ticks:[-8,-4,0,4,8,12],nama:'Log-Normal',n:2*ekor(3),l:LN2.G(2+3*SD12)}:{lo:-4,hi:4,top:.68,f:phi,g:tiga,mu:0,ticks:[-4,-2,0,2,4],nama:'t₃',n:2*ekor(3),l:2*(1-tigaF(3))}
  const X=skalaX(d.lo,d.hi),Y=skalaY(d.top,146,18)
  let s=isi(daerah(d.g,k===1?.001:d.lo,d.hi,X,Y,420),'#f8dcc6')+isi(daerah(d.f,d.lo,d.hi,X,Y,160),HIJAU,'fill-opacity=".28"')
  s+=lekuk((k===1?`M${P(X(d.lo))} ${P(Y(0))}L`+garis(d.g,0,d.hi,X,Y,520).slice(1):garis(d.g,d.lo,d.hi,X,Y,200)),'var(--rust)')+lekuk(garis(d.f,d.lo,d.hi,X,Y,160))
  s+=sumbu(X,146,d.ticks)+ruas(X(d.lo),146,X(d.hi),146,'#879b98')+segitiga(X(d.mu),148)
  s+=teks(W-16,24,d.nama,'var(--rust)','end',TEBAL)+teks(W-16,42,'Normal','var(--green)','end',TEBAL)
  return [svg(W,170,s,`Kurva Normal dan ${d.nama} dengan rata-rata dan varians yang sama`)+hint('Peluang berjarak lebih dari tiga simpangan baku')+metrics(['Normal',pct(d.n)],[d.nama,pct(d.l)]),k===1?'Nilai yang jaraknya lebih dari tiga simpangan baku dari rata-rata muncul sekitar enam kali lebih sering di Log-Normal daripada di Normal. Semuanya ada di sisi kanan, karena nilai Log-Normal tidak pernah negatif.':'Nilai yang jaraknya lebih dari tiga simpangan baku dari rata-rata muncul sekitar lima kali lebih sering di t₃ daripada di Normal. Rata-rata dari pangkat empatnya tak berhingga.']
}])

// ---------------------------------------------------------------- 6.2
const KURIR=[{nama:'Citra',x:[28,38],p:[.8,.2]},{nama:'Dodi',x:[32,22],p:[.8,.2]}]
define('kurir','6.2',0,'Dua kurir','Apa yang terlihat setelah dipangkatkan?','Pilih kurir dan pangkatnya. Selisih setiap waktu dari 30 menit dibagi simpangan bakunya, yaitu 4 menit. Hasilnya dipangkatkan, lalu dikalikan peluangnya. Batang bawah menunjukkan sumbangan setiap waktu, dan semuanya dijumlahkan.',[
  [{k:0,n:2},'Citra, pangkat dua','Selisih 28 dan 38 dari 30 adalah −2 dan +8 menit. Dibagi 4 menit, hasilnya −0,5 dan +2. Setelah dikuadratkan dan dikalikan peluangnya, tandanya hilang dan jumlahnya 1.','Pangkat tiga'],
  [{k:0,n:3},'Tandanya terlihat lagi','Hari yang lambat memberi +1,6 dan hari biasanya −0,1. Jumlahnya +1,5, karena selisih besar Citra terjadi saat dia 8 menit lebih lambat.','Ganti ke Dodi'],
  [{k:1,n:3},'Dodi kebalikan dari Citra','Selisih besar Dodi terjadi saat dia 8 menit lebih cepat. Hari itu memberi −1,6, dan jumlahnya −1,5.','Pangkat empat'],
  [{k:1,n:4},'Selisih besar makin berpengaruh','Hari Dodi tiba dalam 22 menit menyumbang 3,2 dari total 3,25. Hari biasanya hanya menyumbang 0,05, padahal jauh lebih sering.']
],()=>[pick('k','Kurir',['Citra','Dodi'])+choose('n','Pangkat',[[1,'1'],[2,'2'],[3,'3'],[4,'4']],2),({k,n})=>{
  const d=KURIR[k],z=d.x.map(x=>(x-30)/4),b=z.map((v,i)=>d.p[i]*v**n),total=sum(b),X=skalaX(20,40),Y0=150,S=13
  let s=teks(16,11,'Peluang setiap waktu','var(--quiet)','start')+d.x.map((x,i)=>batang(X(x),62,62-34*d.p[i],26,HIJAU,'rx="2"')+teks(X(x),57-34*d.p[i],num(d.p[i]*100)+'%','var(--deep)','middle',TEBAL)).join('')
  s+=sumbu(X,62,[20,25,30,35,40])+segitiga(X(30),64)
  s+=ruas(X(20),Y0,X(40),Y0,'#879b98')+b.map((v,i)=>batang(X(d.x[i]),Y0,Y0-S*v,26,v<0?'#7ea9bf':JINGGA,'rx="2"')+teks(X(d.x[i]),v<0?Y0+S*-v+15:Y0-S*v-5,(v>0?'+':'')+num(v),'var(--deep)','middle',TEBAL)).join('')
  s+=teks(d.x[1]>30?16:W-16,Y0-24,'Sumbangannya','var(--quiet)',d.x[1]>30?'start':'end')
  const arti=['','Selalu 0','Selalu 1','Kemencengan','Kurtosis + 3'][n]
  const langkah=z.map((v,i)=>`${num(d.p[i],1)} × ${v<0?'('+num(v)+')':num(v)}${n>1?naik(n):''}`).join(' + ')
  return [svg(W,188,s,`${d.nama}. Sumbangan pangkat ${n} adalah ${b.map(v=>num(v)).join(' dan ')}`)+hint('Waktu kirim dalam menit, rata-ratanya 30')+metrics(['Jumlah',num(total)],['Artinya',arti]),`${langkah} = ${num(total)}. ${n===1?'Selisih plus dan minus, setelah dikalikan peluangnya, selalu berjumlah nol.':n===2?'Selisihnya sudah dibagi simpangan baku, jadi hasilnya 1 untuk kedua kurir.':n===3?`Selisih besar ${d.nama} terjadi saat dia lebih ${total>0?'lambat':'cepat'} dari rata-rata, jadi tandanya ${total>0?'plus':'minus'}.`:`Kurangi 3 untuk mendapat kurtosis ${num(total-3)}. Kedua kurir mendapat angka yang sama, karena pangkat genap menghilangkan tanda.`}`]
}])

const CERMIN=[
  {nama:'10 koin',mu:5,nilai:seq(11,i=>i),p:seq(11,i=>bin(10,.5,i)),lo:-1,hi:11,ticks:[0,2,4,6,8,10]},
  {nama:'Peluang 20%',mu:2,nilai:seq(11,i=>i),p:seq(11,i=>bin(10,.2,i)),lo:-5,hi:9,ticks:[-4,-2,0,2,4,6,8]},
  {nama:'−4, 1, 5',mu:0,nilai:[-4,1,5],p:[1/3,1/2,1/6],bobot:['1/3','1/2','1/6'],lo:-6.5,hi:6.5,ticks:[-6,-4,-2,0,2,4,6]}
]
define('cermin','6.2',3,'Uji cermin','Kedua sisi seimbang, apakah pasti simetris?','Kotak putus-putus adalah sebaran yang dicerminkan di rata-ratanya. Selisih setiap nilai dari rata-rata dipangkatkan, lalu dikalikan peluangnya. Bandingkan jumlahnya di kiri dan di kanan.',[
  [{k:0,n:3},'Sepuluh koin seimbang','Batangnya tepat mengisi kotak cerminnya. Jumlah di kiri dan di kanan sama besar, jadi totalnya nol.','Peluang gambar jadi 20%'],
  [{k:1,n:3},'Peluang gambar 20%','Batangnya tidak cocok dengan cerminnya. Jumlah di kanan lebih besar, jadi totalnya positif.','Coba nilai −4, 1, dan 5'],
  [{k:2,n:3},'Totalnya nol, bentuknya tidak simetris','Nilai −4, 1, dan 5 punya peluang 1/3, 1/2, dan 1/6. Setelah dipangkatkan tiga dan dikalikan peluangnya, totalnya nol. Cerminnya tetap tidak cocok.','Pangkat lima'],
  [{k:2,n:5},'Pangkat lima memberi hasil lain','Sekarang jumlah di kanan lebih besar. Satu total yang bernilai nol belum membuktikan sebarannya simetris.']
],()=>[pick('k','Sebaran',CERMIN.map(c=>c.nama))+choose('n','Pangkat',[[1,'1'],[3,'3'],[5,'5']],3),({k,n})=>{
  const d=CERMIN[k],X=skalaX(d.lo,d.hi),Y=skalaY(Math.max(...d.p)*1.06,92,18),w=Math.min(20,(X(1)-X(0))*.72)
  const b=d.nilai.map((x,i)=>d.p[i]*(x-d.mu)**n),kiri=-sum(b.filter(v=>v<0)),kanan=sum(b.filter(v=>v>0)),total=kanan-kiri
  let s=d.nilai.map((x,i)=>d.p[i]>.0004?batang(X(x),92,Y(d.p[i]),w,x<d.mu?'#7ea9bf':x>d.mu?JINGGA:ABU,'rx="2"'):'').join('')
  s+=d.nilai.map((x,i)=>d.p[i]>.0004?batang(X(2*d.mu-x),92,Y(d.p[i]),w+4,'none',`stroke="var(--deep)" stroke-width="1.3" stroke-dasharray="3 3"`):'').join('')
  if(d.bobot)s+=d.nilai.map((x,i)=>teks(X(x),Y(d.p[i])-5,d.bobot[i],'var(--deep)','middle',TEBAL)).join('')
  s+=sumbu(X,92,d.ticks)+ruas(X(d.lo),92,X(d.hi),92,'#879b98')+segitiga(X(d.mu),94)
  const m=Math.max(kiri,kanan),R=118,c=W/2
  s+=kotak(c-R*kiri/m,136,R*kiri/m,16,'#7ea9bf','rx="2"')+kotak(c,136,R*kanan/m,16,JINGGA,'rx="2"')+ruas(c,128,c,160,'var(--deep)')+teks(c-6,174,'Kiri −'+num(kiri),'var(--deep)','end',TEBAL)+teks(c+6,174,'Kanan +'+num(kanan),'var(--deep)','start',TEBAL)
  const nol=Math.abs(total)<1e-9*m,rinci=d.bobot?d.nilai.map((x,i)=>`${d.bobot[i]} × ${x<0?'('+num(x**n)+')':num(x**n)}`).join(' + ')+` = ${nol?'0':num(total)}. `:''
  return [svg(W,182,s,`${d.nama}. Pangkat ${n}. Sumbangan kiri ${num(kiri)} dan kanan ${num(kanan)}`)+hint('Segitiga menandai rata-rata')+metrics(['Total',nol?'0':num(total)],['Cocok dengan cermin',k?'Tidak':'Ya']),rinci+(n===1?'Dengan pangkat satu, totalnya selalu nol untuk sebaran apa pun yang punya rata-rata.':nol?k?'Jumlah di kiri dan di kanan sama besar, tapi bentuknya berbeda dari cerminnya.':'Setiap nilai di kiri punya pasangan di kanan dengan jarak dan peluang yang sama.':'Jumlah di kanan lebih besar, jadi sebaran ini tidak simetris.')]
}])

const BENTUK=[
  {nama:'Normal',skew:0,kurt:0,jauh:2*ekor(3)},
  {nama:'Uniform',skew:0,kurt:-1.2,jauh:0},
  {nama:'Expo(1)',skew:2,kurt:6,jauh:Math.exp(-4)},
  {nama:'Pois(4)',skew:.5,kurt:.25,jauh:1-sum(seq(11,i=>pois(4,i)))}
]
define('bentuk','6.2',5,'Empat bentuk','Apa arti kemencengan dan kurtosisnya?','Semua bentuk sudah digeser dan diskalakan supaya rata-ratanya 0 dan simpangan bakunya 1. Garis putus-putus adalah Normal sebagai pembanding.',[
  [{k:0},'Normal','Bentuknya simetris dan dipakai sebagai patokan. Kemencengan dan kurtosisnya sama-sama nol.','Ganti ke Uniform'],
  [{k:1},'Uniform','Bentuknya juga simetris, jadi kemencengannya nol. Kurtosis Uniform −1,2. Sebaran lain yang nilainya terbatas bisa punya kurtosis positif.','Ganti ke Eksponensial'],
  [{k:2},'Eksponensial','Ekornya hanya ada di kanan dan turun lebih lambat dari Normal. Kemencengannya 2 dan kurtosisnya 6.','Ganti ke Poisson'],
  [{k:3},'Poisson dengan rata-rata 4','Bentuknya sudah mirip lonceng. Masih ada sedikit ekor ke kanan.']
],()=>[pick('k','Bentuk',BENTUK.map(b=>b.nama)),({k})=>{
  const d=BENTUK[k],X=skalaX(-3.5,5),Y=skalaY(1.04,140,18),r=Math.sqrt(3)
  let s=''
  if(k===0)s+=isi(daerah(phi,-3.5,5,X,Y),MUDA)+lekuk(garis(phi,-3.5,5,X,Y))
  if(k===1)s+=kotak(X(-r),Y(.5/r),X(r)-X(-r),140-Y(.5/r),MUDA)+lekuk(`M${P(X(-r))} 140V${P(Y(.5/r))}H${P(X(r))}V140`)
  if(k===2){const f=z=>Math.exp(-z-1);s+=isi(daerah(f,-1,5,X,Y),MUDA)+lekuk(`M${P(X(-1))} 140L`+garis(f,-1,5,X,Y).slice(1))}
  if(k===3)s+=seq(15,i=>batang(X((i-4)/2),140,Y(2*pois(4,i)),15,HIJAU,'fill-opacity=".6"')).join('')
  if(k)s+=lekuk(garis(phi,-3.5,5,X,Y),'var(--deep)',PUTUS+' style="stroke-width:1.6"')
  s+=sumbu(X,140,[-3,-2,-1,0,1,2,3,4,5])+ruas(X(-3.5),140,X(5),140,'#879b98')+teks(W-16,24,d.nama,'var(--green)','end',TEBAL)+(k?teks(W-16,42,'Normal putus-putus','var(--deep)','end'):'')
  return [svg(W,164,s,`${d.nama} dengan rata-rata 0 dan simpangan baku 1. Kemencengan ${num(d.skew)} dan kurtosis ${num(d.kurt)}`)+hint('Selisih dari rata-rata, dalam simpangan baku')+metrics(['Kemencengan',num(d.skew)],['Kurtosis',num(d.kurt)]),`Peluang sebuah nilai berjarak lebih dari tiga simpangan baku dari rata-rata adalah ${pct(d.jauh)}.${k===0?'':k===1?' Nilai paling jauh hanya sekitar 1,73 simpangan baku dari rata-rata.':k===2?' Untuk Normal, peluangnya hanya 0,27%.':' Angka ini hampir sama dengan Normal, yaitu 0,27%.'}`]
}])

// ---------------------------------------------------------------- 6.3
const SD6=Math.sqrt(35/12)
define('antre','6.3',0,'Catat antrean','Seberapa jauh rata-rata catatanmu bisa meleset?','Supaya taksirannya bisa diperiksa, kita pakai toko buatan. Di sana antrean 1, 2, 3, 4, 5, dan 6 menit sama mungkin, jadi rata-rata sebenarnya 3,5 menit. Atur banyaknya pelanggan, lalu catat ulang.',[
  [{n:4},'Mulai dari catatan contoh','Di toko sungguhan, rata-rata sebenarnya tidak kamu ketahui. Toko ini buatan, jadi kita tahu angkanya, yaitu 3,5 menit. Rata-rata catatan 3, 1, 1, dan 5 menit adalah 2,5, satu menit di bawahnya.','Catat 4 orang lain'],
  [{n:4,act:'catat'},'Sekarang catatan acak','Keempat waktu ini dipilih acak oleh komputer. Rata-ratanya bisa lebih dekat atau lebih jauh dari 3,5 menit, yaitu garis jingga.','Ulangi 200 kali'],
  [{n:4,act:'ulang'},'Dua ratus catatan','Setiap catatan memuat 4 orang. Batang bawah menunjukkan 200 rata-rata yang didapat. Menurut rumus, simpangan bakunya sekitar 0,85 menit. Angka itu menggambarkan seberapa jauh rata-rata catatan biasanya meleset dari 3,5.','Catat 16 orang'],
  [{n:16,act:'ulang'},'Sekarang 16 orang','Setiap catatan sekarang empat kali lebih banyak. Menurut rumus, simpangan baku rata-ratanya turun menjadi separuh, sekitar 0,43 menit.']
],()=>{
  let data=[3,1,1,5],rata=[],contoh=true
  const ambil=n=>seq(n,()=>1+randomInt(6))
  return [range('n','Banyak pelanggan',4,64,4,'',4)+button('catat','Catat ulang')+button('ulang','Ulangi 200 kali',''),({n},aksi)=>{
    contoh=!aksi&&n===4
    if(!aksi){rata=[];data=contoh?[3,1,1,5]:ambil(n)}
    if(aksi==='catat'){rata=[];data=ambil(n)}
    if(aksi==='ulang'){rata=seq(200,()=>rerata(data=ambil(n)))}
    const X=skalaX(.6,6.4),h=seq(6,i=>data.filter(x=>x===i+1).length),m=Math.max(...h),r=rerata(data),sd=SD6/Math.sqrt(n)
    let s=teks(16,12,rata.length?'Catatan terakhir':contoh?'Catatan contoh':'Catatan acak','var(--quiet)','start')+h.map((c,i)=>c?batang(X(i+1),72,72-34*c/m,22,HIJAU,'rx="2"')+teks(X(i+1),67-34*c/m,c,'var(--deep)'):'').join('')
    s+=sumbu(X,72,[1,2,3,4,5,6])+segitiga(X(r),74,'var(--green)')
    s+=teks(16,112,rata.length?'200 rata-rata':'Rata-ratanya','var(--quiet)','start')
    if(rata.length){
      const kel=seq(20,i=>rata.filter(x=>x>=1+.25*i-1e-9&&x<1.25+.25*i-1e-9||i===19&&x===6).length),t=Math.max(...kel)
      s+=kel.map((c,i)=>c?kotak(X(1+.25*i)+.7,180-52*c/t,X(.25)-X(0)-1.4,52*c/t,'#9fcfc0'):'').join('')
    }else s+=titik(X(r),172,6,'var(--green)')
    s+=ruas(X(3.5),117,X(3.5),180,'var(--rust)',PUTUS)+label(X(3.5),112,'3,5')+sumbu(X,180,[1,2,3,4,5,6])
    const dalam=rata.filter(x=>Math.abs(x-3.5)<=.5+1e-9).length
    return [svg(W,202,s,`${n} pelanggan dengan rata-rata ${num(r)} menit. Rata-rata sebenarnya 3,5 menit`)+hint('Waktu antre dalam menit')+metrics([rata.length?'Rata-rata terakhir':'Rata-rata catatan',num(r)+' menit'],['Simpangan baku rata-rata',num(sd)+' menit','dari rumus σ/√n']),rata.length?`Dari 200 pengulangan, ${dalam} rata-rata berjarak paling jauh 0,5 menit dari 3,5. Angka ini bisa berubah kalau kamu mengulang.`:`${n===4?data.join(' + ')+' = '+sum(data)+', lalu dibagi 4 menjadi '+num(r)+'.':`Total ${sum(data)} menit dibagi ${n} orang sama dengan ${num(r)} menit.`} ${dekat(r,3.5)?'Kali ini sama dengan rata-rata sebenarnya.':`Selisihnya ${num(Math.abs(r-3.5))} menit dari 3,5.`}`]
  }]
})

define('pembagi','6.3',3,'Kenapa n − 1','Dibagi empat atau dibagi tiga?','Data tetap 3, 1, 1, dan 5. Geser titik acuannya dan bandingkan kedua jumlah kuadrat. Setelah itu buat 1.000 catatan acak untuk membandingkan pembaginya.',[
  [{c:3.5},'Ukur dari rata-rata sebenarnya','Garis hijau diukur dari 2,5, yaitu rata-rata datamu. Garis jingga diukur dari 3,5, yaitu rata-rata sebenarnya di toko buatan. Jumlah kuadrat hijau 11, dan yang jingga 15.','Geser ke 2,5'],
  [{c:2.5},'Keduanya sama di sini','Kalau acuannya juga 2,5, kedua jumlah sama. Titik acuan lain memberi jumlah yang lebih besar untuk data ini.','Buat 1.000 catatan'],
  [{c:3.5,act:'ulang'},'Bandingkan pembaginya','Setiap catatan acak memuat 4 pelanggan. Varians sebenarnya sekitar 2,92 menit². Lihat pembagi mana yang rata-rata taksirannya lebih dekat ke angka itu.']
],()=>[range('c','Titik acuan',1,5,3.5,' menit',.5)+button('ulang','Buat 1.000 catatan'),({c},aksi)=>{
  if(aksi==='ulang'){
    let a=0
    for(let i=0;i<1000;i++){const x=seq(4,()=>1+randomInt(6)),r=rerata(x);a+=sum(x.map(v=>(v-r)**2))}
    a/=1000
    const X=v=>118+v*48,V=35/12,baris=(y,t,v,w)=>teks(110,y+14,t,'var(--deep)','end')+kotak(118,y,48*v,22,w,'rx="3"')+teks(110+48*v,y+16,num(v),'#fff','end',TEBAL)
    const s=baris(32,'Dibagi n = 4',a/4,'#35708c')+baris(72,'Dibagi n − 1 = 3',a/3,'var(--green)')+ruas(X(V),22,X(V),102,'var(--rust)',PUTUS)+label(X(V),14,'Varians sebenarnya 2,92')
    return [svg(W,110,s,`Rata-rata dari seribu catatan. Dibagi empat ${num(a/4)}, dibagi tiga ${num(a/3)}, sebenarnya 2,92`)+hint('Rata-rata taksiran varians dari 1.000 catatan')+metrics(['Dibagi 4',num(a/4),num(a/4/V*100,0)+'% dari 2,92'],['Dibagi 3',num(a/3),num(a/3/V*100,0)+'% dari 2,92']),'Menurut rumus, rata-rata semua taksiran dengan pembagi 4 hanya 75% dari varians sebenarnya. Dengan pembagi 3, rata-ratanya sama dengan varians sebenarnya. Satu taksiran tetap bisa lebih besar atau lebih kecil.']
  }
  const D=[3,1,1,5],X=skalaX(.6,6.4),b=sum(D.map(x=>(x-c)**2)),L=x=>118+x*4.1
  let s=ruas(X(2.5),20,X(2.5),92,'var(--green)',PUTUS)+ruas(X(c),20,X(c),92,'var(--rust)',PUTUS)
  s+=c===2.5?label(X(2.5),13,'2,5','var(--deep)'):label(X(2.5),13,'2,5','var(--green)')+label(X(c),13,num(c))
  s+=D.map((x,i)=>{const y=29+17*i;return ruas(X(x),y-3,X(2.5),y-3,HIJAU,'style="stroke-width:4"')+ruas(X(x),y+3,X(c),y+3,JINGGA,'style="stroke-width:4"')+titik(X(x),y,5,'var(--deep)')}).join('')
  s+=sumbu(X,92,[1,2,3,4,5,6])
  s+=teks(110,134,'Dari 2,5','var(--deep)','end')+kotak(118,121,11*4.1,18,HIJAU,'rx="3"')+teks(L(11)+6,135,'11','var(--deep)','start',TEBAL)
  s+=teks(110,160,'Dari '+num(c),'var(--deep)','end')+kotak(118,147,b*4.1,18,JINGGA,'rx="3"')+teks(L(b)+6,161,num(b),'var(--deep)','start',TEBAL)
  return [svg(W,172,s,`Jumlah kuadrat selisih dari 2,5 adalah 11. Dari ${num(c)} adalah ${num(b)}`)+hint('Jumlah kuadrat selisih empat waktu antre'),c===2.5?'Acuan ini sama dengan rata-rata datanya, jadi jumlahnya paling kecil.':`Selisih kedua jumlah adalah ${num(b-11)}. Itu sama dengan 4 × (2,5 − ${num(c)})², sesuai rumus di atas.`]
}])

// ---------------------------------------------------------------- 6.4
const M2=t=>.25+.5*Math.exp(t)+.25*Math.exp(2*t),M2a=t=>.5*Math.exp(t)+.5*Math.exp(2*t)
define('kurva','6.4',0,'Kurva MGF','Dari tiga nilai menjadi satu kurva','Geser t. Setiap jumlah gambar x diubah menjadi e pangkat (tx), lalu dirata-rata menurut peluangnya. Garis singgung adalah garis lurus yang menyentuh kurva di satu titik dan searah dengannya.',[
  [{t:0,g:0},'Mulai dari t = 0','Di t = 0, e pangkat (tx) bernilai 1 untuk 0, 1, maupun 2 gambar, karena pangkatnya nol. Rata-ratanya juga 1, jadi kurva melewati titik (0, 1).','Geser ke 0,1'],
  [{t:.1,g:0},'Geser sedikit ke kanan','Tinggi kurva naik dari 1 menjadi sekitar 1,108. Kenaikan 0,108 dibagi pergeseran 0,1 hasilnya sekitar 1,08.','Lihat garis singgung'],
  [{t:0,g:1},'Kemiringan di t = 0','Garis jingga menyentuh kurva di titik (0, 1). Kalau t bertambah 1, garis itu naik 1. Jadi kemiringannya 1, sama dengan rata-rata jumlah gambar.']
],()=>[range('t','Nilai t',-1,1,0,'',.1)+pick('g','Tampilkan',['Titik','Garis singgung']),({t,g})=>{
  const X=skalaX(-1,1,34,16),Y=skalaY(3.6,142,16),m=M2(t),k=M2a(t),nol=Math.abs(t)<1e-9
  let s=[1,2,3].map(v=>ruas(X(-1),Y(v),X(1),Y(v),ABU,PUTUS)+teks(26,Y(v)+4,v,'var(--quiet)','end')).join('')
  s+=ruas(X(0),16,X(0),142,ABU)+lekuk(garis(M2,-1,1,X,Y))
  if(g){const a=Math.max(-1,t-.7,t-m/k),b=Math.min(1,t+.7,t+(3.6-m)/k);s+=ruas(X(a),Y(m+k*(a-t)),X(b),Y(m+k*(b-t)),'var(--rust)','style="stroke-width:3"')}
  s+=ruas(X(t),Y(m),X(t),142,'var(--rust)',PUTUS)+titik(X(t),Y(m),5,'var(--rust)','stroke="#fff" stroke-width="1.5"')+sumbu(X,142,[-1,-.5,0,.5,1])+teks(W/2+9,176,'t','var(--quiet)')+teks(44,26,'M(t)','var(--green)','start',TEBAL)
  const e=[0,1,2].map(x=>num(Math.exp(t*x),3)),naikan=num(Math.abs(m-1),3)
  return [svg(W,180,s,`Kurva MGF dua koin. Di t = ${num(t,1)} tingginya ${num(m,3)} dan kemiringannya ${num(k)}`)+(g?metrics(['Kemiringan',num(k)],['Tinggi kurva',num(m)]):grid(['Jumlah gambar','Peluang','Diubah menjadi'],[['0','¼',e[0]],['1','½',e[1]],['2','¼',e[2]]])+metrics(['Tinggi kurva',num(m,3),'rata-rata hasil ubahannya'])),g?nol?'Di t = 0, kemiringannya tepat 1. Kenaikan dibagi pergeseran memberi 1,08 untuk pergeseran 0,1. Untuk pergeseran yang lebih kecil, hasilnya makin dekat ke 1.':`Di t = ${num(t,1)}, kemiringannya ${num(k)}. Untuk mendapat rata-rata jumlah gambar, kemiringannya harus diukur di t = 0.`:`¼ × ${e[0]} + ½ × ${e[1]} + ¼ × ${e[2]}, hasilnya ${nol?'1':'sekitar '+num(m,3)}.${nol?'':` Dari t = 0, tingginya ${t>0?'naik':'turun'} ${naikan}. Dibagi pergeseran ${num(Math.abs(t),1)}, hasilnya sekitar ${num(Math.abs((m-1)/t))}.`}`]
}])

const SUKU=[
  {nama:'Dua koin',f:M2,m:[1,1,1.5,2.5,4.5,8.5,16.5]},
  {nama:'Normal baku',f:t=>Math.exp(t*t/2),m:[1,0,1,0,3,0,15]},
  {nama:'Expo(1)',f:t=>t<1?1/(1-t):Infinity,m:[1,1,2,6,24,120,720]}
]
const suku=(c,n)=>n===0?'1':c===0?'0':(dekat(c,1)?'':num(c,3))+pangkat(n)
define('suku','6.4',3,'Tambah suku','Seberapa cepat deretnya mendekati MGF?','Pilih distribusi dan pangkat terakhir yang dipakai. Garis jingga adalah jumlah semua suku sampai pangkat itu. Garis hijau adalah MGF yang sebenarnya.',[
  [{d:0,m:0},'Mulai dari angka 1','Suku pertama selalu M(0) = 1. Garisnya masih mendatar.','Tambah suku t'],
  [{d:0,m:1},'Tambah suku t','Angka di depan t adalah E(X), yaitu 1. Sekarang garis jingga menyinggung kurva di t = 0.','Tambah suku t²'],
  [{d:0,m:2},'Tambah suku t²','E(X²) nilainya 1,5. Bagi dengan 2!, yaitu 2, dan hasilnya 0,75. Jadi sukunya 0,75t². Garis jingga mulai melengkung mengikuti kurvanya.','Tambah sampai t⁴'],
  [{d:0,m:4},'Makin banyak suku','Kedua garis hampir berimpit di gambar ini. Suku t³ memakai momen ketiga, dan suku t⁴ memakai momen keempat.']
],()=>[pick('d','Distribusi',SUKU.map(s=>s.nama))+range('m','Pangkat terakhir',0,6,0),({d,m})=>{
  const q=SUKU[d],c=q.m.map((v,n)=>v/faktorial(n)),f=t=>sum(c.slice(0,m+1).map((v,n)=>v*t**n)),X=skalaX(-1.3,1.3,34,16),Y=skalaY(4,142,16)
  let s=[1,2,3,4].map(v=>ruas(X(-1.3),Y(v),X(1.3),Y(v),ABU,PUTUS)+teks(26,Y(v)+4,v,'var(--quiet)','end')).join('')+ruas(X(0),16,X(0),142,ABU)
  s+=lekuk(potongan(q.f,-1.3,1.3,X,Y,0,4,260))+lekuk(potongan(f,-1.3,1.3,X,Y,0,4,260),'var(--rust)','stroke-dasharray="7 4"')+sumbu(X,142,[-1,-.5,0,.5,1])+ruas(X(-1.3),142,X(1.3),142,'#879b98')+titik(X(0),Y(1),4.5,'var(--deep)')
  s+=teks(44,34,'MGF','var(--green)','start',TEBAL)+teks(44,52,'Suku dijumlahkan','var(--rust)','start',TEBAL)
  const daftar=c.slice(0,m+1).map((v,n)=>suku(v,n)).filter(v=>v!=='0').join(' + ')
  return [svg(W,164,s,`${q.nama}. Jumlah suku sampai pangkat ${m} dibandingkan dengan MGF`)+hint(daftar)+metrics(m?[`Momen ke-${m}`,num(q.m[m])]:['Tinggi di t = 0','1'],['Suku terakhir',suku(c[m],m)]),m===0?'Dengan satu suku, kita baru tahu tinggi kurvanya di t = 0.':`Momen ke-${m} adalah ${num(q.m[m])}. Bagi dengan ${m}!, yaitu ${faktorial(m)}. Angka di depan ${pangkat(m)} menjadi ${num(c[m],3)}.${c[m]===0?' Momen ganjil Normal bernilai nol, jadi kurvanya tidak berubah.':''}${d===2&&m?' Deret ini hanya sampai ke MGF untuk t di antara −1 dan 1.':''}`]
}])

define('selang','6.4',5,'Batas nilai t','Sampai t berapa luasnya masih berhingga?','X mengikuti Expo(1). Tinggi kurva atas adalah e pangkat (tx) dikali PDF X, dan luas di bawahnya sama dengan M(t). Kurva bawah menunjukkan M(t) untuk setiap t.',[
  [{t:0},'Mulai dari t = 0','Kurva atas masih sama dengan PDF Eksponensial. Luasnya 1.','Geser ke 0,5'],
  [{t:.5},'Ekornya turun lebih lambat','Luasnya sekarang 1/(1 − 0,5) = 2. Sebagian ekornya ada di luar gambar.','Geser ke 0,8'],
  [{t:.8},'Mendekati batas','Luasnya sudah 5. Kurva bawah makin curam saat t mendekati 1.','Geser ke 1'],
  [{t:1},'Tepat di batas','Tinggi kurva atas selalu 1. Setiap bergeser satu satuan ke kanan, luasnya bertambah 1, dan ini tidak pernah berhenti. Luasnya tak berhingga, jadi M(1) tidak ada.']
],()=>[range('t','Nilai t',-2,1.5,0,'',.1),({t})=>{
  const ada=t<1-1e-9,M=ada?1/(1-t):0,X=skalaX(0,8,34,12),Y=skalaY(1.5,76,16),f=x=>Math.exp((t-1)*x),B=skalaX(-2,1.5,34,12),C=skalaY(6,182,118)
  const ujung=t>1+1e-9?Math.min(8,Math.log(1.5)/(t-1)):8
  let s=isi(daerah(f,0,ujung,X,Y)+(ujung<8?`M${P(X(ujung))} ${P(Y(1.5))}H${P(X(8))}V76H${P(X(ujung))}Z`:''),ada?JINGGA:'#f3c6a7')+lekuk(potongan(f,0,8,X,Y,0,1.5,200),'var(--rust)')+sumbu(X,76,[0,2,4,6,8])+teks(W-12,11,'eᵗˣ × PDF','var(--rust)','end',TEBAL)+teks(26,Y(1)+4,'1','var(--quiet)','end')
  s+=[2,4,6].map(v=>ruas(B(-2),C(v),B(1.5),C(v),ABU,PUTUS)+teks(26,C(v)+4,v,'var(--quiet)','end')).join('')+ruas(B(1),112,B(1),182,'var(--quiet)',PUTUS)+lekuk(potongan(v=>v<1?1/(1-v):NaN,-2,1,B,C,0,6,400))+sumbu(B,182,[-2,-1,0,1])+ruas(B(-2),182,B(1.5),182,'#879b98')+teks(44,118,'M(t)','var(--green)','start',TEBAL)
  s+=ada?M<=6?titik(B(t),C(M),5,'var(--rust)','stroke="#fff" stroke-width="1.5"'):isi(`M${P(B(t))} 114l-5 8h10z`,'var(--rust)'):kotak(B(1)+1,118,B(1.5)-B(1)-1,64,'#f3c6a7','fill-opacity=".5"')+ruas(B(t),118,B(t),182)
  return [svg(W,204,s,ada?`Luas di t = ${num(t,1)} adalah ${num(M)}`:`Di t = ${num(t,1)} luasnya tak berhingga`)+hint('Sumbu atas adalah x, sumbu bawah adalah t')+metrics(['M(t)',ada?num(M):'Tak berhingga'],['Batas t','t < 1']),ada?`1/(1 − ${t<0?'('+num(t,1)+')':num(t,1)}) = ${num(M)}.${M>6?' Titiknya sudah di atas gambar.':''}`:t>1+1e-9?'Kurva atas naik saat x membesar. Luasnya bertambah makin cepat dan tidak berhenti di angka mana pun.':'Di t = 1, eˣ dikali e⁻ˣ selalu 1. Luas sampai x = 8 sudah 8, lalu terus bertambah.']
}])

// ---------------------------------------------------------------- 6.5
const DERET=[
  {nama:'Waktu tunggu',f:x=>Math.exp(-x),lo:0,hi:16,ticks:[0,4,8,12,16],c:[1,1,1,1,1,1,1],tulis:['1','t','t²','t³','t⁴','t⁵','t⁶'],k:['1','1','1','1','1','1','1'],rumus:'1/(1 − t)'},
  {nama:'Normal baku',f:phi,lo:-5,hi:5,ticks:[-4,-2,0,2,4],c:[1,0,1/2,0,1/8,0,1/48],tulis:['1','','t²/2','','t⁴/8','','t⁶/48'],k:['1','0','1/2','0','1/8','0','1/48'],rumus:'e pangkat t²/2'}
]
define('deret','6.5',0,'Dari deret ke momen','Satu suku untuk setiap momen','Pilih distribusi dan pangkat n. Kalikan angka di depan tⁿ dengan n!, dan hasilnya momen ke-n. Luas di gambar adalah integral yang nilainya sama. Dengan deret, integral itu tidak perlu dihitung.',[
  [{d:0,n:1},'Rata-rata waktu tunggu','Angka di depan t adalah 1. Kalikan dengan 1!, yaitu 1. Rata-rata menunggunya 1 jam.','Momen kedua'],
  [{d:0,n:2},'Momen kedua','Angka di depan t² juga 1. Kalikan dengan 2!, yaitu 2. Momen keduanya 2 jam², dan variansnya 2 − 1² = 1 jam².','Normal baku'],
  [{d:1,n:2},'Normal baku, pangkat dua','Angka di depan t² adalah ½. Dikali 2! hasilnya 1. Rata-ratanya nol, jadi variansnya juga 1.','Pangkat empat'],
  [{d:1,n:4},'Normal baku, pangkat empat','Angka di depan t⁴ adalah 1/8. Dikali 4!, yaitu 24, hasilnya 3. Angka 3 inilah yang dikurangkan di rumus kurtosis.']
],()=>[pick('d','Distribusi',DERET.map(d=>d.nama))+range('n','Pangkat n',1,6,1),({d,n})=>{
  const q=DERET[d],g=x=>x**n*q.f(x),momen=q.c[n]*faktorial(n),ys=seq(321,i=>g(q.lo+(q.hi-q.lo)*i/320)),top=Math.max(...ys)*1.1,ganjil=d===1&&n%2===1
  const X=skalaX(q.lo,q.hi),dasar=ganjil?82:132,Y=y=>dasar-y/top*(dasar-(ganjil?22:22))
  let s=ganjil?isi(daerah(g,q.lo,0,X,Y),'#7ea9bf')+isi(daerah(g,0,q.hi,X,Y),JINGGA):isi(daerah(g,q.lo,q.hi,X,Y,200),JINGGA)
  s+=lekuk(garis(g,q.lo,q.hi,X,Y,200),'var(--rust)')+ruas(X(q.lo),dasar,X(q.hi),dasar,'#879b98')+sumbu(X,132+(ganjil?10:0),q.ticks)
  s+=teks(d?W-16:W-16,15,`x${n>1?naik(n):''} dikali PDF`,'var(--rust)','end',TEBAL)+teks(d?16:120,d?15:15,(ganjil?'Luas bertanda = ':'Luas = ')+num(momen),'var(--deep)',d?'start':'middle',TEBAL)
  const baris='<div class="pillsV deret6" aria-label="Deret MGF">'+q.tulis.map((v,i)=>v?i===n?`<b>${v}</b>`:`<span>${v}</span>`:'').join('<i aria-hidden="true">+</i>').replace(/(<i aria-hidden="true">\+<\/i>)+/g,'$1')+'</div>'
  return [svg(W,ganjil?166:156,s,`${ganjil?'Luas bertanda':'Luas'} di bawah x pangkat ${n} dikali PDF adalah ${num(momen)}`)+hint(`Deret untuk ${q.rumus}, ditulis sampai t⁶`)+baris+metrics([`Angka di depan ${pangkat(n)}`,q.k[n]],[`Momen ke-${n}`,num(momen)+(d?'':' jam'+(n>1?naik(n):''))]),ganjil?`Deretnya tidak punya suku ${pangkat(n)}, jadi momen ke-${n} adalah 0. Bagian biru ada di bawah sumbu, jadi dihitung negatif. Bagian jingga dihitung positif, dan jumlah keduanya nol.`:`${q.k[n]} × ${n}! = ${q.k[n]} × ${faktorial(n)} = ${num(momen)}.${d===0&&n===2?' Kurangi dengan kuadrat rata-rata, yaitu 1, untuk mendapat varians 1 jam².':''}`]
}])

define('lognormal','6.5',3,'Log-Normal','Rata-rata tertarik ke kanan','Y = e pangkat X, dan X ~ N(0, σ²). Atur σ dan bandingkan letak modus, median, dan rata-ratanya.',[
  [{s:.3},'Hampir simetris','Dengan σ = 0,3, ketiga titik masih berdekatan di sekitar 1.','Ubah σ ke 0,8'],
  [{s:.8},'Ketiganya berpisah','Median tetap 1. Rata-ratanya naik ke 1,38, dan modusnya turun ke 0,53.','Ubah σ ke 1,2'],
  [{s:1.2},'Ekornya makin panjang','Median masih 1, sedangkan rata-ratanya sudah lebih dari 2. Sedikit nilai yang sangat besar menariknya ke kanan.']
],()=>[range('s','Simpangan baku X, yaitu σ',.2,1.5,.3,'',.1),({s:sd})=>{
  const d=lognormal(0,sd),mod=Math.exp(-sd*sd),rata=Math.exp(sd*sd/2),X=skalaX(0,6),Y=skalaY(d.f(mod)*1.08,112,16),skew=(rata**2+2)*Math.sqrt(rata**2-1)
  let s=isi(daerah(d.f,0,6,X,Y,420),MUDA)+lekuk(garis(d.f,0,6,X,Y,420))+sumbu(X,112,[0,1,2,3,4,5,6])
  const baris=(y,x,nama,w)=>ruas(X(0),y,X(6),y,ABU)+ruas(X(x),112,X(x),Y(d.f(x)),w,'stroke-dasharray="2 3" style="stroke-width:1.4"')+titik(X(x),y,5.5,w,'stroke="#fff" stroke-width="1.5"')+`<rect x="196" y="${y-9}" width="104" height="18" fill="#fff"/>`+teks(W-16,y+5,`${nama} ${num(x)}`,w,'end',TEBAL)
  s+=baris(146,mod,'Modus','#35708c')+baris(166,1,'Median','var(--deep)')+baris(186,rata,'Rata-rata','var(--rust)')
  const diAtas=ekor(sd/2)
  return [svg(W,198,s,`Kurva Log-Normal. Modus ${num(mod)}, median 1, rata-rata ${num(rata)}`)+hint('Nilai Y sampai 6. Ekornya masih berlanjut.')+metrics(['Rata-rata',num(rata)],['Kemencengan',num(skew,1)]),`Hanya ${pct(diAtas,1)} nilai Y yang lebih besar dari rata-ratanya. Separuh nilainya tetap di bawah 1, berapa pun σ yang kamu pilih.`]
}])

const WEI=[[1/3,'1/3'],[1,'1'],[2,'2']]
define('weibull','6.5',4,'Umur barang','Makin tua, makin awet atau makin rapuh?','Barang sudah bertahan s tahun. Kurva menunjukkan peluangnya bertahan satu tahun lagi, dengan λ = 1. Garis putus-putus menunjukkan peluang barang baru.',[
  [{g:0,s:0},'Barang baru','Dengan γ = 1/3, barang baru bertahan lebih dari satu tahun dengan peluang 36,79%.','Majukan ke 8 tahun'],
  [{g:0,s:8},'Sudah 8 tahun','Peluang bertahan satu tahun lagi naik menjadi sekitar 92%. Di model ini, barang yang sudah lama bertahan lebih mungkin bertahan setahun lagi.','Ganti ke γ = 1'],
  [{g:1,s:8},'Umur tidak berpengaruh','Dengan γ = 1 kita kembali ke Eksponensial. Barang berumur 8 tahun punya peluang yang sama dengan barang baru, yaitu 36,79%.','Ganti ke γ = 2'],
  [{g:2,s:8},'Barang yang aus','Dengan γ = 2, barang berumur 8 tahun hampir pasti rusak dalam setahun. Peluang bertahannya kurang dari 0,01%.','Ubah ke 1 tahun'],
  [{g:2,s:1},'Umur satu tahun','Nilai γ tetap 2, hanya umurnya yang berubah. Peluang bertahan setahun lagi sekitar 5%, masih jauh di bawah barang baru.']
],()=>[pick('g','Nilai γ',WEI.map(w=>w[1]))+range('s','Umur barang',0,10,0,' tahun',.5),({g,s:u})=>{
  const [c,nama]=WEI[g],h=x=>Math.exp(x**c-(x+1)**c),p=h(u),X=skalaX(0,10,44,14),Y=skalaY(1,138,18)
  let s=[.5,1].map(v=>ruas(X(0),Y(v),X(10),Y(v),ABU,PUTUS)+teks(38,Y(v)+4,v*100+'%','var(--quiet)','end')).join('')+teks(38,142,'0%','var(--quiet)','end')
  if(g!==1)s+=ruas(X(0),Y(Math.exp(-1)),X(10),Y(Math.exp(-1)),'var(--deep)',PUTUS)+teks(g===0&&u>=6?X(1):W-14,Y(Math.exp(-1))+(g===0?17:-6),'Barang baru','var(--deep)',g===0&&u>=6?'start':'end')
  s+=lekuk(garis(h,0,10,X,Y,200))+sumbu(X,138,[0,2,4,6,8,10])+ruas(X(u),Y(p),X(u),138,'var(--rust)',PUTUS)+titik(X(u),Y(p),5,'var(--rust)','stroke="#fff" stroke-width="1.5"')
  return [svg(W,160,s,`Peluang bertahan satu tahun lagi pada umur ${num(u,1)} tahun adalah ${tulisP(p)}`)+hint('Umur barang dalam tahun')+metrics(['Bertahan setahun lagi',pct(p)],['Barang baru',pct(Math.exp(-1))]),g===0?u?'Peluangnya lebih besar daripada barang baru. Di model Weibull dengan γ di bawah 1, makin tua barangnya, makin besar peluangnya bertahan setahun lagi.':'Umurnya masih nol, jadi kedua peluangnya sama.':g===1?'Garisnya mendatar, jadi umur tidak mengubah peluangnya. Ini sifat tanpa ingatan dari §5.5.':u?'Peluangnya lebih kecil daripada barang baru. Di model ini, makin tua barangnya, makin besar peluangnya rusak dalam setahun ke depan.':'Umurnya masih nol, jadi kedua peluangnya sama.']
}])

// ---------------------------------------------------------------- 6.6
define('aplikasi','6.6',0,'Dua aplikasi','Satu total, banyak pasangan','Atur rata-rata pesanan dari A dan B, lalu pilih totalnya. Batang jingga tersusun dari semua pasangan yang menghasilkan total itu.',[
  [{a:2,b:3,k:5},'Total lima pesanan','Batang jingga terdiri dari 6 pasangan, dari 0 + 5 sampai 5 + 0. Tingginya sama dengan peluang Poisson dengan rata-rata 5.','A jadi 4, B jadi 1'],
  [{a:4,b:1,k:5},'A lebih ramai dari B','Rata-rata A sekarang 4 dan B 1. Peluang setiap pasangan berubah, tapi jumlahnya tetap 17,55% karena rata-rata totalnya masih 5.','Pilih total 8'],
  [{a:4,b:1,k:8},'Total delapan pesanan','Rata-rata totalnya tetap 5, tapi sekarang yang dicari total 8. Ada 9 pasangan. Peluangnya turun karena 8 lebih jauh dari rata-rata itu.']
],()=>[range('a','Rata-rata A',.5,6,2,'',.5)+range('b','Rata-rata B',.5,6,3,'',.5)+range('k','Total pesanan',0,12,5),({a,b,k})=>{
  const L=a+b,X=i=>22+i*14,total=seq(21,i=>pois(L,i)),top=Math.max(...total)*1.08,Y=skalaY(top,176,84)
  const mini=(l,x0,nama)=>{const q=seq(11,i=>pois(l,i)),t=Math.max(...q);return q.map((p,i)=>kotak(x0+i*12,52-32*p/t,9,32*p/t,'#9fcfc0')).join('')+ruas(x0-2,52,x0+132,52,'#879b98')+[0,5,10].map(i=>teks(x0+4.5+i*12,67,i)).join('')+teks(x0,12,`${nama} · rata-rata ${num(l,1)}`,'var(--deep)','start',TEBAL)}
  let s=mini(a,16,'A')+mini(b,172,'B')+total.map((p,i)=>i===k?'':batang(X(i),176,Y(p),10,HIJAU,'rx="1.5"')).join('')
  let h=0
  const bagian=seq(k+1,i=>pois(a,i)*pois(b,k-i))
  s+=bagian.map((p,i)=>{const y1=Y(h),y2=Y(h+=p);return kotak(X(k)-6,y2,12,Math.max(.4,y1-y2-.8),i%2?'#c4642f':JINGGA)}).join('')
  s+=ruas(16,176,W-10,176,'#879b98')+[0,5,10,15,20].map(i=>teks(X(i),194,i)).join('')+teks(W-16,94,'Total A + B','var(--green)','end',TEBAL)
  const contoh=k===0?'0 + 0':k===1?'0 + 1 dan 1 + 0':k===2?'0 + 2, 1 + 1, dan 2 + 0':`0 + ${k}, 1 + ${k-1}, sampai ${k} + 0`
  return [svg(W,198,s,`Poisson dengan rata-rata ${num(L,1)}. Peluang total ${k} adalah ${tulisP(pois(L,k))}`)+metrics([`Peluang total ${k}`,pct(pois(L,k))],['Rata-rata total',num(L,1)]),`Ada ${k+1} pasangan, yaitu ${contoh}. Kalau peluang semua pasangan dijumlahkan, hasilnya ${tulisP(sum(bagian))}. Rumus Poisson dengan rata-rata ${num(L,1)} memberi angka yang sama.`]
}])

define('salin','6.6',2,'B menyalin A','Apa yang terjadi kalau keduanya tidak saling bebas?','Di contoh ini kedua aplikasi punya rata-rata yang sama, mulai dari 2 pesanan per jam. Pilih apakah B bekerja sendiri atau hanya menyalin A.',[
  [{m:0,l:2},'B bekerja sendiri','Kedua aplikasi rata-rata membawa 2 pesanan dan saling bebas. Totalnya Poisson, dengan rata-rata dan varians 4.','Biarkan B menyalin A'],
  [{m:1,l:2},'Semua angka ganjil hilang','Total sekarang selalu dua kali pesanan A. Rata-ratanya masih 4, tapi variansnya naik menjadi 8.','Rata-rata A jadi 4'],
  [{m:1,l:4},'Masih bukan Poisson','Rata-rata A naik dari 2 jadi 4 pesanan, dan B tetap menyalinnya. Rata-rata totalnya 8 dan variansnya 16. Untuk Poisson, kedua angka itu harus sama.']
],()=>[pick('m','Cara kerja B',['Saling bebas','Menyalin A'])+range('l','Rata-rata tiap aplikasi',1,5,2,'',.5),({m,l})=>{
  const p=seq(23,i=>m?i%2?0:pois(l,i/2):pois(2*l,i)),X=i=>20+i*12.6,top=Math.max(...p)*1.1,Y=skalaY(top,136,20)
  let s=p.map((v,i)=>v>0?batang(X(i),136,Y(v),9.5,m?JINGGA:HIJAU,'rx="1.5"'):'').join('')+ruas(12,136,W-12,136,'#879b98')+[0,2,4,6,8,10,12,14,16,18,20,22].map(i=>teks(X(i),154,i)).join('')+segitiga(X(2*l),158)
  s+=teks(W-16,24,m?'Total = 2 × A':'Total = A + B',m?'var(--rust)':'var(--green)','end',TEBAL)
  return [svg(W,170,s,`${m?'B menyalin A':'A dan B saling bebas'}. Rata-rata total ${num(2*l)} dan varians ${num(m?4*l:2*l)}`)+hint('Total pesanan. Segitiga menandai rata-rata.')+metrics(['Rata-rata total',num(2*l)],['Varians total',num(m?4*l:2*l)]),m?`Total tujuh pesanan tidak mungkin terjadi, karena tujuh bukan dua kali bilangan bulat. Di Poisson, peluang total tujuh adalah ${tulisP(pois(2*l,7))}.`:`MGF keduanya boleh dikalikan karena saling bebas. Hasilnya Poisson dengan rata-rata ${num(l)} + ${num(l)} = ${num(2*l)}.`]
}])

define('perjalanan','6.6',3,'Waktu total','Motor, lalu kereta','Rata-rata motor 20 menit dan kereta 40 menit. Atur simpangan baku keduanya dan waktu yang kamu siapkan.',[
  [{a:3,b:4,c:70},'Siapkan 70 menit','Simpangan baku waktu motor 3 menit, dan simpangan baku waktu kereta 4 menit. Untuk totalnya √(3² + 4²) = 5 menit. Batas 70 berjarak dua simpangan baku dari rata-rata 60.','Naikkan simpangan baku kereta'],
  [{a:3,b:8,c:70},'Kereta lebih sulit ditebak','Simpangan baku kereta naik menjadi 8 menit. Rata-rata totalnya tetap 60, tapi peluang lebih lama dari 70 menit naik menjadi sekitar 12%.','Siapkan 80 menit'],
  [{a:3,b:8,c:80},'Tambah sepuluh menit','Peluang perjalanannya lebih lama dari 80 menit tinggal sekitar 1%.']
],()=>[range('a','Simpangan baku motor',1,8,3,' menit')+range('b','Simpangan baku kereta',1,8,4,' menit')+range('c','Waktu yang disiapkan',50,90,70,' menit',5),({a,b,c})=>{
  const sd=Math.hypot(a,b),f=(m,d)=>x=>phi((x-m)/d)/d,X=skalaX(0,100),Y=skalaY(phi(0)/Math.min(a,b)*1.16,140,30),p=ekor((c-60)/sd),T=f(60,sd)
  let s=isi(daerah(T,0,100,X,Y,240),MUDA)+isi(daerah(T,c,100,X,Y,120),JINGGA)+lekuk(garis(f(20,a),0,100,X,Y,400),'#7ea9bf')+lekuk(garis(f(40,b),0,100,X,Y,400),'#35708c')+lekuk(garis(T,0,100,X,Y,400))
  s+=sumbu(X,140,[0,20,40,60,80,100])+ruas(X(c),17,X(c),140,'var(--rust)',PUTUS)+label(X(c),12,c+' menit')
  s+=label(X(20),Y(phi(0)/a)-6,'Motor','#35708c')+label(X(40),Y(phi(0)/b)-6,'Kereta','#35708c')+teks(c===55||c===60?X(c)+6:c===65?X(c)-6:X(60),Math.min(Y(phi(0)/sd)-6,134),'Total','var(--green)',c===55||c===60?'start':c===65?'end':'middle',TEBAL)
  return [svg(W,164,s,`Waktu total Normal dengan rata-rata 60 dan simpangan baku ${num(sd)}. Peluang lebih dari ${c} menit ${tulisP(p)}`)+hint('Waktu dalam menit')+metrics(['Simpangan baku total',num(sd)+' menit'],['Lebih lama dari '+c,pct(p)]),`${a}² + ${b}² = ${a*a+b*b}, dan akarnya ${Number.isInteger(sd)?'':'sekitar '}${num(sd)}. ${c===60?'Batasnya tepat di rata-rata, jadi peluangnya separuh.':`Batas ${c} berjarak ${num(Math.abs(c-60)/sd)} simpangan baku ${c>60?'di atas':'di bawah'} rata-rata 60.`}`]
}])

// ---------------------------------------------------------------- 6.7
const caraDadu=n=>{
  let a=[1]
  for(let i=0;i<n;i++){const b=Array(a.length+6).fill(0);a.forEach((v,j)=>{for(let k=1;k<=6;k++)b[j+k]+=v});a=b}
  return a
}
define('dadu','6.7',0,'Jumlah mata dadu','Ada berapa cara untuk setiap jumlah mata?','Semua dadu seimbang dan saling bebas. Atur banyak dadu dan jumlah mata yang dicari. Tinggi batang adalah banyaknya cara, yaitu koefisien t pangkat jumlah itu.',[
  [{n:2,s:7},'Dua dadu berjumlah 7','Caranya 1 + 6, 2 + 5, 3 + 4, lalu tiga cara dengan urutan terbalik. Totalnya 6 cara.','Tiga dadu, jumlah 10'],
  [{n:3,s:10},'Tiga dadu berjumlah 10','Dadunya jadi tiga dan jumlah yang dicari 10. Ada 27 cara dari 216 kemungkinan. Mendaftar dengan tangan masih bisa, tapi mulai melelahkan.','Enam dadu, jumlah 18'],
  [{n:6,s:18},'Enam dadu berjumlah 18','Ada 3.431 cara dari 46.656 kemungkinan. Komputer mendapatnya dengan mengalikan deret satu dadu enam kali.']
],()=>[range('n','Banyak dadu',1,6,2)+range('s','Jumlah mata yang dicari',1,36,7),({n,s:j})=>{
  const a=caraDadu(n),total=6**n,c=a[j]||0,m=Math.max(...a),X=i=>14+i*8,Y=v=>136-v/m*104
  let s=a.map((v,i)=>v?batang(X(i),136,Y(v),6.4,i===j?'var(--rust)':HIJAU,'rx="1"'):'').join('')+ruas(10,136,W-8,136,'#879b98')+[0,6,12,18,24,30,36].map(i=>ruas(X(i),136,X(i),140,'#879b98')+teks(X(i),154,i)).join('')
  s+=c?ruas(X(j),19,X(j),Y(c)-2,'var(--rust)',PUTUS)+label(X(j),14,number(c)+' cara'):ruas(X(j),19,X(j),136,'var(--rust)',PUTUS)+label(X(j),14,'0 cara')
  return [svg(W,158,s,`${n} dadu. Jumlah ${j} bisa didapat dengan ${number(c)} cara dari ${number(total)}`)+hint(`Jumlah mata dari ${n} dadu`)+metrics(['Banyak cara',number(c),'dari '+number(total)],['Peluang',pct(c/total)]),c?`Di hasil kali deretnya ada suku ${c===1?'':number(c)}t${naik(j)}. Bagi ${number(c)} dengan 6${n>1?naik(n):''} = ${number(total)} untuk mendapat peluangnya.`:`Jumlah ${j} tidak mungkin. Dengan ${n} dadu, jumlah terkecil ${n} dan terbesar ${6*n}.`]
}])

define('potong','6.7',2,'Tiga suku','Hitung terlalu banyak, lalu perbaiki','Enam dadu dilempar. Pilih jumlahnya dan banyak suku yang dipakai. Garis jingga adalah banyak cara yang sebenarnya.',[
  [{s:18,j:1},'Tanpa batas atas','Kalau sebuah dadu boleh berangka lebih dari 6, ada 6.188 cara mendapat 18. Hitungan ini terlalu banyak.','Kurangi yang berlebih'],
  [{s:18,j:2},'Buang angka di atas 6','Kurangi 6 × 462 = 2.772. Hasilnya 3.416, sekarang sedikit terlalu kecil.','Tambah lagi 15 cara'],
  [{s:18,j:3},'Perbaiki yang terbuang dua kali','Ada 15 cara dengan dua dadu di atas 6, dan semuanya terkurangi dua kali. Tambahkan lagi 15, hasilnya 3.431.']
],()=>[range('s','Jumlah mata enam dadu',6,21,18)+range('j','Banyak suku',1,3,1),({s:t,j})=>{
  const asli=caraDadu(6)[t],k=t-6,b=seq(3,i=>k-6*i>=0?(-1)**i*C(6,i)*C(k-6*i+5,5):0),jumlah=seq(3,i=>sum(b.slice(0,i+1))),m=Math.max(...jumlah)
  const L=v=>92+v/m*150
  let s=''
  for(let i=0;i<j;i++){const y=30+34*i;s+=teks(84,y+15,i?i+1+' suku':'1 suku','var(--deep)','end')+kotak(92,y,L(jumlah[i])-92,21,i===j-1?HIJAU:'#b6dccf','rx="3"')+teks(L(jumlah[i])+6,y+16,number(jumlah[i]),'var(--deep)','start',TEBAL)}
  s+=ruas(L(asli),22,L(asli),128,'var(--rust)',PUTUS)+label(L(asli),14,'Sebenarnya '+number(asli))
  const nama=['Tanpa batas atas','Satu dadu di atas 6','Dua dadu di atas 6'],rumus=[`C(${k+5}, 5)`,k>=6?`6 × C(${k-1}, 5)`:'Belum ada',k>=12?`15 × C(${k-7}, 5)`:'Belum ada']
  return [svg(W,132,s,`Jumlah ${t}. Setelah ${j} suku hasilnya ${number(jumlah[j-1])}, sebenarnya ${number(asli)}`)+grid(['Suku','Hitungan','Nilai'],seq(j,i=>[nama[i],rumus[i],(i&&b[i]?i===1?'−':'+':'')+number(Math.abs(b[i]))]),j-1)+hint(`C(${k+5}, 5) berarti banyaknya cara memilih 5 dari ${k+5}`),jumlah[j-1]===asli?`Hasilnya sudah sama dengan banyak cara yang sebenarnya.${j<3&&b[j]===0?' Suku berikutnya bernilai nol untuk jumlah ini.':j>1&&b[j-1]===0?' Suku terakhir bernilai nol, karena jumlahnya terlalu kecil.':''}`:jumlah[j-1]>asli?`Masih kelebihan ${number(jumlah[j-1]-asli)} cara. Cara dengan angka di atas 6 belum dibuang.`:`Sekarang kurang ${number(asli-jumlah[j-1])} cara. Cara yang memuat dua dadu di atas 6 terbuang dua kali.`]
}])

define('bola','6.7',4,'Pasangan bola','Berapa kelompok yang semuanya masuk?','Kamu melempar lima bola, dan setiap lemparan saling bebas. Garis menghubungkan bola yang masuk. Pilih ukuran kelompok, lalu ulangi lemparannya.',[
  [{p:.6,k:2},'Tiga bola masuk','Contoh ini kita pilih sendiri. Bola 1, 2, dan 4 masuk. Pasangan yang keduanya masuk ada tiga, yaitu 1 dan 2, 1 dan 4, serta 2 dan 4.','Lempar lagi'],
  [{p:.6,k:2,act:'lempar'},'Satu ronde acak','Kalau X bola masuk, banyak pasangannya X(X − 1)/2. Angkanya bisa berubah kalau kamu melempar lagi.','Ulangi 1.000 ronde'],
  [{p:.6,k:2,act:'seribu'},'Rata-rata banyak ronde','Ada 10 pasangan bola. Lemparannya saling bebas, jadi peluang satu pasangan masuk semua 0,6 × 0,6 = 0,36. Menurut rumus, rata-ratanya 10 × 0,36 = 3,6.']
],()=>{
  let masuk=[1,1,0,1,0],total=0,ronde=0,contoh=true
  return [range('p','Peluang masuk',.1,.9,.6,'',.1)+range('k','Bola per kelompok',1,3,2)+button('lempar','Lempar lima bola')+button('seribu','Ulangi 1.000 ronde',''),({p,k},aksi)=>{
    contoh=!aksi
    if(contoh){masuk=[1,1,0,1,0];total=ronde=0}
    const main=()=>{masuk=seq(5,()=>+(Math.random()<p))}
    if(aksi==='lempar'){total=ronde=0;main()}
    if(aksi==='seribu'){total=0;ronde=1000;for(let i=0;i<1000;i++){main();total+=C(sum(masuk),k)}}
    const O=seq(5,i=>[158+62*Math.sin(2*Math.PI*i/5),80-62*Math.cos(2*Math.PI*i/5)]),ya=seq(5,i=>i).filter(i=>masuk[i]),x=ya.length
    let s=''
    if(k===2)for(const i of ya)for(const j of ya)if(i<j)s+=ruas(...O[i],...O[j],'var(--green)','style="stroke-width:3"')
    if(k===3)for(const i of ya)for(const j of ya)for(const l of ya)if(i<j&&j<l)s+=isi(`M${[i,j,l].map(v=>O[v].map(P).join(' ')).join('L')}Z`,HIJAU,'fill-opacity=".28" stroke="var(--green)" stroke-width="1.6"')
    s+=O.map(([a,b],i)=>titik(a,b,15,masuk[i]?'var(--green)':'#fff',`stroke="${masuk[i]?'#fff':'#879b98'}" stroke-width="2"`)+teks(a,b+5,i+1,masuk[i]?'#fff':'var(--quiet)','middle',TEBAL)).join('')
    const c=C(x,k),teori=C(5,k)*p**k,nama=k===1?'bola':k===2?'pasangan':'kelompok tiga'
    return [svg(W,160,s,`${x} dari lima bola masuk. Ada ${c} ${nama} yang semuanya masuk`)+hint(ronde?'Ronde terakhir. Bola hijau masuk.':contoh?'Contoh ronde. Bola hijau masuk, bola putih tidak.':'Ronde acak. Bola hijau masuk, bola putih tidak.')+metrics(ronde?['Rata-rata 1.000 ronde',num(total/ronde)]:[k===1?'Bola yang masuk':'Yang semuanya masuk',c+' '+nama],['Menurut rumus',num(teori,3),'rata-rata jangka panjang']),ronde?`Rumusnya ${C(5,k)} × ${num(p,1)}${k>1?naik(k):''} = ${num(teori,3)}. Rata-rata dari ronde acak ${num(total/ronde,3)}.`:`${x} bola masuk. ${k===1?'Setiap bola dihitung sendiri.':x<k?`Butuh ${k} bola untuk membentuk satu ${nama}.`:`Ada ${c} cara memilih ${k} dari ${x} bola itu.`}`]
  }]
})

// ---------------------------------------------------------------- 6.8
const SDK=Math.sqrt(Math.log(2)),LNK=lognormal(Math.log(5)-Math.log(2)/2,SDK)
const KASIR=[
  {nama:'Kasir 1',tulis:'Unif(0, 10)',v:25/3,skew:0,kurt:-1.2,G:x=>batas(1-x/10,0,1)},
  {nama:'Kasir 2',tulis:'N(5, 4)',v:4,skew:0,kurt:0,f:x=>phi((x-5)/2)/2,G:x=>ekor((x-5)/2)},
  {nama:'Kasir 3',tulis:'Expo(1/5)',v:25,skew:2,kurt:6,f:x=>Math.exp(-x/5)/5,G:x=>Math.exp(-x/5)},
  {nama:'Kasir 4',tulis:'Log-Normal',v:25,skew:4,kurt:38,f:LNK.f,G:LNK.G}
]
define('kasir','6.8',0,'Empat kasir','Siapa yang paling sering melewati batas waktu?','Rata-rata waktu tunggu di setiap kasir 5 menit. Pilih kasir dan batas waktunya, lalu lihat seberapa sering pelanggan menunggu lebih lama dari batas itu.',[
  [{k:1,b:10},'Kasir kedua','Waktunya mengikuti Normal dengan rata-rata 5 dan simpangan baku 2 menit. Batas 10 menit berjarak 2,5 simpangan baku di atas rata-rata, jadi jarang terlewati.','Kasir ketiga'],
  [{k:2,b:10},'Kasir ketiga','Variansnya naik menjadi 25 menit². Sekitar 13,5% pelanggan menunggu lebih dari 10 menit.','Kasir keempat'],
  [{k:3,b:10},'Kasir keempat','Rata-rata dan variansnya sama dengan kasir ketiga. Di batas 10 menit, peluangnya lebih kecil, sekitar 10,6%.','Batas 40 menit'],
  [{k:3,b:40},'Urutannya berbalik','Di kasir keempat, sekitar 1 dari 560 pelanggan menunggu lebih dari 40 menit. Di kasir ketiga hanya sekitar 1 dari 3.000.']
],()=>[pick('k','Kasir',KASIR.map(x=>x.nama),1)+range('b','Batas waktu',5,45,10,' menit',5),({k,b})=>{
  const d=KASIR[k],X=skalaX(-1,46,16,10),Y=skalaY(.2,122,26),p=d.G(b)
  let s
  if(k===0)s=kotak(X(0),Y(.1),X(10)-X(0),122-Y(.1),MUDA)+(b<10?kotak(X(b),Y(.1),X(10)-X(b),122-Y(.1),JINGGA):'')+lekuk(`M${P(X(0))} 122V${P(Y(.1))}H${P(X(10))}V122`)
  else{const a=k===1?-1:0;s=isi(daerah(d.f,a,46,X,Y,460),MUDA)+isi(daerah(d.f,b,46,X,Y,200),JINGGA)+lekuk((k===2?`M${P(X(0))} 122L`:'M')+garis(d.f,a,46,X,Y,460).slice(1))}
  s+=sumbu(X,122,[0,10,20,30,40])+ruas(X(-1),122,X(46),122,'#879b98')+segitiga(X(5),124)+ruas(X(b),17,X(b),122,'var(--rust)',PUTUS)+label(X(b),12,b+' menit')+teks(b>=35?X(b)-8:W-10,32,d.tulis,'var(--green)','end',TEBAL)
  const sering=p===0?'Tidak pernah':p<1e-7?'Hampir tidak pernah':'1 dari '+(p>.2?num(1/p,1):number(p<.001?+(1/p).toPrecision(2):Math.round(1/p)))
  return [svg(W,146,s,`${d.nama}, ${d.tulis}. Rata-rata 5 menit. Peluang lebih dari ${b} menit ${tulisP(p)}`)+hint('Waktu tunggu dalam menit. Segitiga menandai rata-rata.')+metrics(['Varians (menit²)',num(d.v)],['Kemencengan',num(d.skew)],['Kurtosis',num(d.kurt)])+metrics([`Lebih dari ${b} menit`,pct(p)],['Seberapa sering',sering]),k===0?b<10?`Waktunya merata sampai 10 menit. Sisa dari ${b} sampai 10 menit adalah ${10-b} dari 10 bagian.`:'Kasir ini selalu selesai paling lama dalam 10 menit.':k===1?'Waktu tunggu tidak mungkin negatif, tapi model Normal ini memberi peluang 0,62% untuk waktu di bawah nol. Jadi modelnya hanya pendekatan.':`Peluang menunggu lebih dari ${b} menit adalah ${tulisP(KASIR[2].G(b))} di kasir ketiga dan ${tulisP(KASIR[3].G(b))} di kasir keempat. Varians keduanya sama.`]
}])

// ---------------------------------------------------------------- 6.9
const CARA6=caraDadu(6)
define('simulasi','6.9',0,'Lempar enam dadu','Apakah simulasinya mendekati 7,35%?','Satu putaran berarti enam dadu dilempar bersama. Batang jingga menunjukkan bagian putaran yang berjumlah 18. Titik hitam menunjukkan bagian menurut hitungan.',[
  [{},'Satu putaran','Contoh ini kita pilih sendiri. Angkanya 1, 2, 3, 3, 4, dan 5, jadi jumlahnya 18. Dari satu putaran, jumlah 18 muncul satu kali.','Coba 1.000 putaran'],
  [{act:'ribu'},'Seribu putaran','Menurut hitungan, sekitar 74 dari 1.000 putaran berjumlah 18. Hasil acaknya tidak harus tepat 74.','Coba 10.000 putaran'],
  [{act:'puluh'},'Sepuluh ribu putaran','Menurut hitungan, jumlah 18 muncul sekitar 735 kali. Dengan putaran sebanyak ini, batangnya biasanya lebih dekat ke titik hitam.']
],()=>{
  let h=Array(37).fill(0),n=1,akhir=[1,2,3,3,4,5]
  h[18]=1
  return [button('ribu','1.000 putaran')+button('puluh','10.000 putaran','')+button('satu','Satu putaran',''),(_,aksi)=>{
    const m={ribu:1000,puluh:10000,satu:1}[aksi]
    if(m){h=Array(37).fill(0);n=m;for(let i=0;i<m;i++){akhir=seq(6,()=>1+randomInt(6));h[sum(akhir)]++}}
    else{h=Array(37).fill(0);h[18]=n=1;akhir=[1,2,3,3,4,5]}
    const X=i=>6+(i-5)*9.5,top=n===1?1.15:Math.max(...h.map(v=>v/n),4332/46656)*1.12,Y=skalaY(top,136,18)
    let s=h.map((v,i)=>v?batang(X(i),136,Y(v/n),7.4,i===18?'var(--rust)':'#9fcfc0','rx="1"'):'').join('')+(n>1?CARA6.map((v,i)=>v?titik(X(i),Y(v/46656),2.6,'var(--deep)','stroke="#fff" stroke-width=".8"'):'').join(''):'')
    s+=ruas(8,136,W-8,136,'#879b98')+[6,12,18,24,30,36].map(i=>teks(X(i),154,i)).join('')+(n===1?label(X(sum(akhir)),Y(1)-5,'1 kali'):teks(W-10,24,'● menurut hitungan','var(--deep)','end'))
    const dadu=n===1?`<div class="die4 dadu6">${akhir.map(v=>`<b>${String.fromCodePoint(9855+v)}</b>`).join('')}</div>`:''
    return [svg(W,158,s,`${number(n)} putaran. Jumlah 18 muncul ${number(h[18])} kali`)+hint(n===1?`Jumlah ${aksi?'putaran ini':'di contoh ini'} ${sum(akhir)}`:'Jumlah mata enam dadu di setiap putaran')+dadu+metrics(['Jumlah 18',number(h[18])+' kali','dari '+number(n)],['Persentase',pct(h[18]/n),'menurut hitungan 7,35%']),n===1?`${akhir.join(' + ')} = ${sum(akhir)}. Satu putaran hanya bisa memberi 0% atau 100%, jadi kita perlu lebih banyak putaran.`:`${number(h[18])} ÷ ${number(n)} = ${pct(h[18]/n)}. Selisihnya ${num(Math.abs(h[18]/n-3431/46656)*100)} poin persentase dari hitungan 7,35%.`]
  }]
})

define('goyah','6.9',4,'Taksiran momen','Momen tinggi butuh lebih banyak data','Setiap titik adalah satu taksiran dari data Normal baku yang baru. Taksirannya sudah dibagi momen yang sebenarnya, jadi angka 1 berarti tepat. Pilih momen dan banyak datanya.',[
  [{k:2,n:100},'Momen kedua','Ada 40 taksiran, masing-masing dari 100 data. Menurut rumus, simpangan bakunya 14% dari momen sebenarnya.','Momen keenam'],
  [{k:6,n:100},'Momen keenam','Banyak datanya sama, tapi simpangan baku menurut rumus naik menjadi 67%. Taksiran 15 menjadi 15 ÷ 15 = 1, dan taksiran 30 menjadi 2.','Pakai 10.000 data'],
  [{k:6,n:10000},'Seratus kali lebih banyak data','Simpangan baku menurut rumus turun menjadi sepersepuluhnya, karena akar dari 100 adalah 10. Titik yang terlihat hanya 40 contoh acak.']
],()=>[choose('k','Momen',[[2,'Kedua'],[4,'Keempat'],[6,'Keenam']],2)+choose('n','Banyak data',[[100,'100'],[1000,'1.000'],[10000,'10.000']],100)+button('ulang','Taksir lagi'),({k,n})=>{
  const benar={2:1,4:3,6:15}[k],dua={2:3,4:105,6:10395}[k],rel=Math.sqrt((dua-benar*benar)/n)/benar
  const t=seq(40,()=>{let a=0;for(let i=0;i<n;i++)a+=acakZ()**k;return a/n/benar}),X=skalaX(0,4)
  const luar=t.filter(x=>x>4).length
  let s=kotak(X(Math.max(0,1-rel)),22,X(1+rel)-X(Math.max(0,1-rel)),84,'#f8dcc6')+ruas(X(1),22,X(1),106)+t.map((x,i)=>titik(X(Math.min(4,x)),28+i*1.9,3.2,'var(--green)','fill-opacity=".75"')).join('')+label(X(1),14,'Tepat')
  s+=sumbu(X,106,[0,1,2,3,4],v=>v+' ×')
  return [svg(W,130,s,`Empat puluh taksiran momen ke-${k} dari ${number(n)} data. Simpangan baku menurut rumus ${num(rel*100,0)} persen`)+hint('Taksiran dibagi momen yang sebenarnya')+metrics(['Momen sebenarnya',num(benar)],['Simpangan baku taksiran',num(rel*100,rel<.1?1:0)+'%','dari momen sebenarnya']),`Titik paling atas berasal dari taksiran ${num(t[0]*benar)}. Dibagi ${num(benar)}, hasilnya ${num(t[0])}. Daerah jingga menunjukkan satu simpangan baku menurut rumus.${luar?` Ada ${luar} taksiran di luar gambar, ditaruh di tepi kanan.`:''}`]
}])
}

if(typeof document!=='undefined')init()
