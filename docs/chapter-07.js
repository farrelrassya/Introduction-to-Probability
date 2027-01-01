'use strict'
// Chapter 7. Two variables at once: tables, areas, covariance, categories and joint Normals. Everything stays inside this block.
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

// ---------------------------------------------------------------- cover
// One dot is one working day. The first dots of each group are the late days.
const hari=(b,y0,redup=-1)=>{
  const blok=(n,telat,x0,warna,i)=>seq(n,j=>titik(x0+14*Math.floor(j/5),y0+14*(j%5),5.2,j<telat?'var(--rust)':warna,redup===i?'opacity=".18"':'')).join('')
  return blok(25,b,17,'#9cc3d8',0)+blok(75,8-b,103,'#c9d6d0',1)
}
// The conclusion for every slider value. All nine reserve space, so nothing below them moves.
const simpul=b=>{
  const h=pct(b/25),t=pct((8-b)/75)
  return b===2?'Sama seringnya. Kalau dihitung per 25 hari, kamu rata-rata terlambat 2 kali di kedua kelompok.':b===5?'Kamu lebih sering terlambat saat hujan, 20% dari hari hujan dibanding 4% dari hari tanpa hujan.':`Kamu lebih sering terlambat saat ${b>2?`hujan, ${h} dari hari hujan dibanding ${t} dari hari tanpa hujan`:`tidak hujan, ${t} dari hari tanpa hujan dibanding ${h} dari hari hujan`}.`
}
// Both records stay visible, so the reader can always compare them.
const CATATAN=[[5,'Catatan awal'],[2,'Catatan lain']]
labs.hujan7=root=>{
  root.innerHTML=`<div class="kicker">Dua contoh, sama-sama 8 kali terlambat</div><div class="catatan7">${CATATAN.map(([b,n])=>`<button type="button" data-b="${b}"><b>${n}</b><span>${b} saat hujan</span><span>${8-b} tanpa hujan</span><em>${pct(b/25)} dan ${pct((8-b)/75)}</em></button>`).join('')}</div><p class="judul7"></p><div class="hujan7" role="status" aria-atomic="true"></div>${range('b','Dari 8 kali terlambat, berapa saat hujan?',0,8,5,' kali')}`
  const geser=$('input',root),tombol=$$('.catatan7 button',root)
  function tampil(){
    const b=+geser.value,pilihan=CATATAN.find(([n])=>n===b)
    $('output',root).textContent=b+' kali'
    geser.setAttribute('aria-valuetext',`${b} saat hujan, ${8-b} tanpa hujan`)
    tombol.forEach(t=>t.setAttribute('aria-pressed',+t.dataset.b===b))
    $('.judul7',root).textContent=pilihan?pilihan[1]:'Coba pembagian lain'
    const s=teks(12,12,'25 hari hujan','var(--deep)','start',TEBAL)+teks(W-11,12,'75 hari tanpa hujan','var(--deep)','end',TEBAL)+hari(b,29)
    $('.hujan7',root).innerHTML=svg(W,94,s,`Dari 25 hari hujan, kamu terlambat ${b} kali. Dari 75 hari tanpa hujan, kamu terlambat ${8-b} kali`)+hint('Satu titik adalah satu hari. Jingga berarti kamu terlambat.')+meter(`Hujan, ${b} dari 25 hari`,b/25,true)+meter(`Tanpa hujan, ${8-b} dari 75 hari`,(8-b)/75)+`<p class="rinci7"><span>${simpul(b)}</span>${seq(9,i=>`<i data-t="${simpul(i)}" aria-hidden="true"></i>`).join('')}</p>`
  }
  geser.oninput=tampil
  tombol.forEach(t=>t.onclick=()=>{geser.value=t.dataset.b;tampil()})
  tampil()
}

// ---------------------------------------------------------------- 7.1
define('tabel','7.1',0,'100 hari','Dibagi 100 hari, 25 hari, atau 75 hari?','Pilih kelompok hari yang dilihat. Pembaginya mengikuti kelompok itu. Penggeser mengubah berapa dari 8 keterlambatan yang terjadi saat hujan. Hari hujannya selalu 25 dan terlambatnya selalu 8 kali.',[
  [{v:0,b:5},'Dari semua 100 hari','Ada 5 titik jingga di kelompok hujan. Jadi 5 dari 100 hari adalah hari hujan saat kamu terlambat. Angka 5% ini belum menjawab seberapa sering kamu terlambat saat hujan.','Lihat hari hujan saja'],
  [{v:1,b:5},'Dari 25 hari hujan saja','Pertanyaannya tentang hari hujan, jadi pembaginya 25. Kamu terlambat di 5 dari 25 hari itu, yaitu 20%.','Lihat hari tanpa hujan'],
  [{v:2,b:5},'Dari 75 hari tanpa hujan saja','Tiga keterlambatan lainnya ada di sini. Kamu terlambat di 3 dari 75 hari, yaitu 4%. Bandingkan dengan 20% tadi.','Ubah 5 kali jadi 2'],
  [{v:0,b:2},'Kedua batangnya sama panjang','Totalnya tetap 8 kali terlambat, tapi sekarang hanya 2 yang terjadi saat hujan. Dari 25 hari hujan, 2 ÷ 25 = 8%. Dari 75 hari tanpa hujan, 6 ÷ 75 = 8%. Angka 2% di atas batang memakai semua 100 hari.']
],()=>[pick('v','Hari yang dilihat',['Semua','Hujan','Tidak hujan'])+range('b','Terlambat saat hujan',0,8,5,' kali'),({v,b})=>{
  const s=teks(12,12,'25 hari hujan','var(--deep)','start',TEBAL)+teks(W-11,12,'75 hari tidak hujan','var(--deep)','end',TEBAL)+hari(b,29,v===1?1:v===2?0:-1)
  const n=v===1?25:75,k=v===1?b:8-b,kapan=v===1?'hujan':'tidak hujan'
  const angka=v===0?metrics(['Hujan dan terlambat',pct(b/100),b+' dari 100'],['Hujan','25%','25 dari 100'],['Terlambat','8%','8 dari 100'])+meter(`Hujan, ${b} dari 25 hari`,b/25,true)+meter(`Tanpa hujan, ${8-b} dari 75 hari`,(8-b)/75):metrics(['Terlambat',pct(k/n),`${k} dari ${n}`],['Tepat waktu',pct(1-k/n),`${n-k} dari ${n}`])
  return [svg(W,94,s,`Dari 25 hari hujan, ${b} terlambat. Dari 75 hari tidak hujan, ${8-b} terlambat`)+hint('Satu titik adalah satu hari. Jingga berarti terlambat.')+angka,v===0?`Hari hujan saat kamu terlambat ada ${b}. Dari semua hari, ${b} ÷ 100 = ${pct(b/100)}. Dari hari hujan saja, ${b} ÷ 25 = ${pct(b/25)}. Dari 8 keterlambatan saja, ${b} ÷ 8 = ${pct(b/8)}. Pembaginya berbeda karena pertanyaannya berbeda.${b===2?' Kedua batang sama, jadi hujan dan terlambat saling bebas di catatan ini.':''}`:`Kelompok lain tidak dihitung, jadi pembaginya ${n}. Peluang terlambat saat ${kapan} adalah ${k} ÷ ${n} = ${pct(k/n)}. Tanpa melihat cuaca, peluangnya 8%.`]
}])

define('periksa','7.1',5,'Periksa tabel','Di catatan baru, apakah hujan dan terlambat saling bebas?','Catatan baru ini juga berisi 100 hari. Atur jumlah hari hujan, jumlah terlambat, dan berapa kali terlambat saat hujan. Batang hijau adalah isi sel. Garis jingga adalah isi sel kalau hujan dan terlambat saling bebas, yaitu hasil kali kedua peluang marginalnya.',[
  [{h:20,t:10,b:5},'Lima kali terlambat saat hujan','Ada 20 hari hujan dan 10 kali terlambat. Kalau saling bebas, 10% dari 20 hari hujan juga terlambat, yaitu 2 hari atau 2% dari 100. Isi selnya 5%, jadi keduanya tidak saling bebas.','Ubah 5 kali jadi 2'],
  [{h:20,t:10,b:2},'Keempat sel cocok','Semua batang tepat sampai di garisnya. Peluang terlambat sekarang 10% saat hujan dan 10% saat tidak hujan.','Ubah hujan jadi 50 hari'],
  [{h:50,t:10,b:2},'Tidak cocok lagi','Hari hujannya bertambah, tapi kamu masih hanya 2 kali terlambat saat hujan. Hasil kali tepinya 50% × 10% = 5%.','Ubah 2 kali jadi 5'],
  [{h:50,t:10,b:5},'Cocok lagi','Isi sel pertama 5%, sama dengan hasil kali tepinya. Tiga sel lainnya ikut cocok, karena semua totalnya tetap.']
],()=>[choose('h','Hari hujan',[[20,'20'],[50,'50']],20)+choose('t','Jumlah terlambat',[[10,'10'],[20,'20']],10)+range('b','Terlambat saat hujan',0,10,5,' kali'),({h,t,b})=>{
  const isi4=[b,h-b,t-b,100-h-t+b],kali=[h*t,h*(100-t),(100-h)*t,(100-h)*(100-t)].map(x=>x/100)
  const nama=['Hujan, terlambat','Hujan, tepat waktu','Tidak hujan, terlambat','Tidak hujan, tepat waktu'],X=skalaX(0,90,12,52)
  const s=nama.map((m,i)=>{const y=14+40*i;return teks(12,y,m,'var(--deep)','start')+kotak(12,y+7,W-64,13,'#edf2f0','rx="3"')+kotak(12,y+7,X(isi4[i])-12,13,HIJAU,'rx="3"')+ruas(X(kali[i]),y+3,X(kali[i]),y+24,'var(--rust)','style="stroke-width:3"')+teks(W-10,y+18,isi4[i]+'%','var(--deep)','end',TEBAL)}).join('')
  const sama=isi4.every((x,i)=>dekat(x,kali[i]))
  return [svg(W,164,s,`Isi sel ${isi4.join(', ')} persen. Hasil kali tepi ${kali.map(x=>num(x)).join(', ')} persen`)+hint('Garis jingga adalah hasil kali tepinya')+metrics(['Terlambat saat hujan',pct(b/h),`${b} dari ${h}`],['Saat tidak hujan',pct((t-b)/(100-h)),`${t-b} dari ${100-h}`]),`Untuk sel pertama, hasil kali tepinya ${h}% × ${t}% = ${num(h*t/100)}%, dan isinya ${b}%. ${sama?'Tiga sel lainnya juga cocok, jadi keduanya saling bebas.':'Satu sel yang berbeda sudah cukup, jadi keduanya tidak saling bebas.'}`]
}])

define('telur','7.1',6,'Telur ayam','Bisakah menebak yang menetas dari yang tidak menetas?','Peluang setiap telur menetas 60%. Pilih apakah banyak telurnya pasti atau acak, lalu atur banyak telur yang tidak menetas. Batang menunjukkan peluang banyak telur yang menetas.',[
  [{m:0,j:4},'Telurnya pasti 10','Empat tidak menetas, jadi enam lainnya pasti menetas.','Ubah 4 jadi 7'],
  [{m:0,j:7},'Petunjuknya sangat kuat','Kalau tujuh tidak menetas, yang menetas pasti tiga. Mengetahui Y langsung memberi tahu X.','Buat banyak telurnya acak'],
  [{m:1,j:7},'Banyak telurnya acak','Sekarang banyak telurnya mengikuti Pois(10). Walaupun tujuh tidak menetas, yang menetas masih mengikuti Pois(6).','Ubah 7 jadi 4'],
  [{m:1,j:4},'Batangnya tidak berubah','Banyak telur yang tidak menetas turun menjadi 4, tapi peluang untuk yang menetas tetap sama. X dan Y saling bebas.']
],()=>[pick('m','Banyak telur',['Pasti 10','Acak, Pois(10)'])+range('j','Tidak menetas',0,10,4,' telur'),({m,j})=>{
  const p=seq(15,i=>m?pois(6,i):+(i===10-j)),top=m?.19:1.12,X=i=>21+i*19.6,Y=skalaY(top,150,82)
  let s=teks(12,13,'Tidak menetas','var(--quiet)','start')+(j?'':teks(W-12,13,'Tidak ada','var(--deep)','end'))
  s+=seq(j,i=>`<ellipse cx="${20+i*20}" cy="31" rx="6.5" ry="9" fill="#e6ddcf" stroke="#a89a84" stroke-width="1.2"/>`).join('')
  s+=teks(12,57,'Banyak telur yang menetas','var(--quiet)','start')+p.map((v,i)=>v?batang(X(i),150,Y(v),13,m?HIJAU:'var(--rust)','rx="2"'):'').join('')+ruas(10,150,W-10,150,'#879b98')+seq(8,i=>teks(X(2*i),168,2*i)).join('')
  if(!m)s+=teks(X(10-j),Y(1)-5,'100%','var(--rust)','middle',TEBAL)
  return [svg(W,174,s,m?`${j} telur tidak menetas. Yang menetas mengikuti Poisson dengan rata-rata 6`:`${j} telur tidak menetas. Yang menetas pasti ${10-j}`)+hint('Banyak telur yang menetas')+metrics(['Rata-rata yang menetas',num(m?6:10-j)],['Peluang tepat 6',pct(m?pois(6,6):+(j===4))]),m?`Kamu tahu ${j} telur tidak menetas, tapi belum tahu banyak telur seluruhnya. Untuk yang menetas, peluangnya tetap dihitung dari Pois(6).`:`Banyak telurnya pasti 10, jadi yang menetas 10 − ${j} = ${10-j}.`]
}])

define('irisan','7.1',11,'Persegi dan lingkaran','Apakah nilai X membatasi nilai Y?','Titik dipilih secara seragam di dalam bentuk ini. Geser garis X. Gambar kanan menunjukkan PDF bersyarat Y di garis itu. Selama garis potongnya punya panjang, luas PDF ini selalu 1.',[
  [{b:1,x:0},'Garis di tengah lingkaran','Garis potongnya sepanjang 2, jadi Y bisa dari −1 sampai 1.','Geser X ke 0,8'],
  [{b:1,x:.8},'Garis potongnya lebih pendek','Y hanya bisa dari −0,6 sampai 0,6. Nilai X memberi petunjuk tentang Y, jadi keduanya tidak saling bebas.','Ganti ke persegi'],
  [{b:0,x:.8},'Sekarang di persegi','Di dalam persegi bersisi 1, garis potongnya dari 0 sampai 1.','Geser X ke 0,2'],
  [{b:0,x:.2},'Rentang Y tetap sama','Di mana pun garisnya berada di dalam persegi, Y tetap seragam dari 0 sampai 1. X dan Y saling bebas.']
],()=>{
  const awan=[seq(150,()=>[Math.random(),Math.random()]),seq(150,()=>{const r=Math.sqrt(Math.random()),a=2*Math.PI*Math.random();return [r*Math.cos(a),r*Math.sin(a)]})]
  return [pick('b','Bentuk',['Persegi','Lingkaran'],1)+range('x','X',-1,1,0,'',.1),({b,x})=>{
    const U=62,cx=82,cy=86,X=v=>cx+U*v,Y=v=>cy-U*v,ada=b?Math.abs(x)<.999:x>-.001
    const a=b?-Math.sqrt(Math.max(0,1-x*x)):0,c=b?-a:1,f=ada?1/(c-a):0,x1=196,L=72
    let s=(b?titik(cx,cy,U,MUDA,'stroke="#48aa90" stroke-width="1.5"'):kotak(X(0),Y(1),U,U,MUDA,'stroke="#48aa90" stroke-width="1.5"'))+awan[b].map(([p,q])=>titik(X(p),Y(q),1.5,'var(--green)','opacity=".55"')).join('')
    s+=ruas(X(x),18,X(x),154,'var(--rust)',PUTUS)+(ada?ruas(X(x),Y(a),X(x),Y(c),'var(--rust)','style="stroke-width:4"'):'')
    s+=ruas(x1,18,x1,154,'#879b98')+[-1,0,1].map(v=>ruas(x1-4,Y(v),x1,Y(v),'#879b98')+teks(x1-8,Y(v)+4.5,num(v),'var(--quiet)','end')).join('')
    if(ada)s+=kotak(x1,Y(c),L*f,Y(a)-Y(c),JINGGA,'fill-opacity=".75"')
    s+=[-1,0,1].map(v=>teks(X(v),172,num(v))).join('')+teks(W-10,172,'PDF Y di garis ini','var(--quiet)','end')+label(X(x),12,'X = '+num(x))
    if(b&&!ada)s+=titik(X(x),Y(0),5,'var(--rust)','stroke="#fff" stroke-width="1.5"')
    const rentang=`${num(a)} sampai ${num(c)}`
    return [svg(W,178,s,ada?`${b?'Lingkaran':'Persegi'}. Di X = ${num(x)}, Y dari ${rentang}`:`${b?'Lingkaran':'Persegi'}. Di X = ${num(x)}, PDF marginal X nol`)+metrics(['Y yang mungkin',ada?rentang:b?'Hanya 0':'Tidak ada'],['Tinggi PDF Y',ada?num(f):'Tidak ada']),ada?`Panjang garis potongnya ${num(c-a)}. Supaya luasnya 1, tingginya 1 ÷ ${num(c-a)} = ${num(f)}.`:b?`Garis ini hanya menyentuh lingkaran di satu titik, yaitu Y = 0. Panjang potongannya nol, jadi PDF marginal X di sini juga nol. Rumus PDF bersyarat tidak bisa dipakai, karena pembaginya nol.`:`X tidak pernah bernilai ${num(x)}, karena garis ini ada di luar persegi. PDF marginal X di sini nol, jadi rumus PDF bersyarat tidak bisa dipakai.`]
  }]
})

define('kulkas','7.1',12,'Rusak duluan','Mana yang rusak lebih dulu?','Atur umur rata-rata kedua barang. Satu titik adalah satu rumah di simulasi, dengan satu kulkas dan satu kompor. Titik hijau berarti kulkasnya rusak duluan. Umur di 200 rumah ini diundi, jadi persentasenya bisa sedikit berbeda dari hitungan.',[
  [{a:5,b:10},'Kulkas 5 tahun, kompor 10 tahun','Laju kulkas 0,2 per tahun dan laju kompor 0,1 per tahun. Peluang kulkas rusak duluan 0,2 ÷ 0,3, sekitar 66,7%.','Umur kulkas jadi 10 tahun'],
  [{a:10,b:10},'Umur rata-ratanya sama','Kedua lajunya sama, jadi menurut hitungan peluangnya 50%. Di 200 rumah yang diundi, hasilnya tidak harus tepat 100 rumah.','Umur kompor jadi 5 tahun'],
  [{a:10,b:5},'Sekarang kompor lebih cepat rusak','Laju kompor dua kali laju kulkas. Peluang kulkas rusak duluan tinggal sepertiga.']
],()=>[range('a','Umur rata-rata kulkas',2,20,5,' tahun')+range('b','Umur rata-rata kompor',2,20,10,' tahun')+button('ulang','Ambil 200 rumah lagi'),({a,b})=>{
  const t=seq(200,()=>[acakE(a),acakE(b)]),dulu=t.filter(([x,y])=>x<y).length,luar=t.filter(([x,y])=>x>30||y>30).length,X=skalaX(0,30,36,14),Y=skalaY(30,160,24),p=b/(a+b)
  let s=isi(`M${X(0)} ${Y(0)}L${X(30)} ${Y(30)}H${X(0)}Z`,MUDA)+isi(`M${X(0)} ${Y(0)}L${X(30)} ${Y(30)}V${Y(0)}Z`,'#fbeadd')
  s+=t.map(([x,y])=>titik(X(Math.min(30,x)),Y(Math.min(30,y)),2.3,x<y?'var(--green)':'var(--rust)','opacity=".8"')).join('')+ruas(X(0),Y(0),X(30),Y(30),'var(--deep)',PUTUS)
  s+=sumbu(X,160,[0,10,20,30])+[10,20,30].map(v=>teks(30,Y(v)+4.5,v,'var(--quiet)','end')).join('')+teks(10,12,'Umur kompor (tahun)','var(--quiet)','start')
  return [svg(W,184,s,`Dari 200 rumah di simulasi, kulkas rusak duluan di ${dulu} rumah. Menurut hitungan peluangnya ${tulisP(p)}`)+hint('Umur kulkas (tahun)')+metrics(['Menurut hitungan',pct(p)],['Di 200 rumah ini',pct(dulu/200),dulu+' rumah']),`Laju kulkas 1/${a} dan laju kompor 1/${b} per tahun. Peluang kulkas rusak duluan ${b} ÷ (${a} + ${b}) = ${pct(p)}.${luar?` Ada ${luar} rumah di luar gambar, ditaruh di tepi.`:''}`]
}])

const cauchyEkor=c=>1-2/Math.PI*Math.atan(c)
define('cauchy','7.1',13,'Ekor Cauchy','Seberapa sering hasilnya jauh dari nol?','Jingga adalah kurva Cauchy, yaitu distribusi X dibagi Y. Hijau adalah Normal baku. Geser jaraknya untuk menghitung peluang hasilnya lebih jauh dari nol daripada jarak itu, ke kiri maupun ke kanan. Gambar berhenti di −12 dan 12, tapi persentasenya ikut menghitung ekor di luar gambar.',[
  [{c:1},'Jaraknya dari nol lebih dari 1','Untuk Cauchy peluangnya tepat 50%. Untuk Normal baku sekitar 31,7%.','Geser ke 3'],
  [{c:3},'Jaraknya dari nol lebih dari 3','Cauchy masih memberi sekitar 20,5%. Normal tinggal 0,27%.','Geser ke 10'],
  [{c:10},'Jaraknya dari nol lebih dari 10','Sekitar 1 dari 16 angka Cauchy masih sejauh ini. Untuk Normal baku, hampir tidak pernah terjadi.']
],()=>[range('c','Jarak dari nol',.5,10,1,'',.5),({c})=>{
  const X=skalaX(-12,12,12,12),Y=skalaY(.43,140,24),f=t=>1/(Math.PI*(1+t*t)),a=cauchyEkor(c),b=2*ekor(c)
  let s=isi(daerah(f,-12,-c,X,Y,160)+daerah(f,c,12,X,Y,160),'#f3b78d')+isi(daerah(phi,-12,-c,X,Y,160)+daerah(phi,c,12,X,Y,160),HIJAU)
  s+=lekuk(garis(f,-12,12,X,Y,240),'var(--rust)')+lekuk(garis(phi,-12,12,X,Y,240))+sumbu(X,140,[-10,-5,0,5,10])+ruas(X(-12),140,X(12),140,'#879b98')
  s+=ruas(X(-c),24,X(-c),140,'var(--deep)',PUTUS)+ruas(X(c),24,X(c),140,'var(--deep)',PUTUS)+teks(12,14,'Cauchy','var(--rust)','start',TEBAL)+teks(W-12,14,'Normal baku','var(--green)','end',TEBAL)
  return [svg(W,164,s,`Peluang jaraknya dari nol lebih dari ${num(c)}. Cauchy ${tulisP(a)}, Normal baku ${tulisP(b)}`)+metrics(['Cauchy',pct(a)],['Normal baku',pct(b)]),`Dari 1.000 angka Cauchy, rata-rata ada ${number(Math.round(1000*a))} yang jaraknya dari nol lebih dari ${num(c)}. Untuk Normal baku, ${1000*b<.5?'rata-ratanya kurang dari satu':'rata-rata ada '+number(Math.round(1000*b))}.`]
}])

define('lampu','7.1',14,'Asal lampu','Lampumu buatan pabrik mana?','Umur rata-rata lampu pabrik A 4 tahun dan pabrik B 1 tahun. Pilih yang kamu tahu, lampunya mati di sekitar umur t atau masih menyala setelah t tahun. Kurva menunjukkan peluang lampu itu buatan pabrik B.',[
  [{k:0,t:0,p:50},'Mati hampir saat dinyalakan','Di awal, kerapatan lampu B empat kali kerapatan lampu A. Jadi peluangnya 80% buatan B.','Mati di umur 2 tahun'],
  [{k:0,t:2,p:50},'Mati di umur 2 tahun','Umur yang lebih panjang lebih cocok dengan pabrik A. Peluang B turun menjadi sekitar 47%.','Mati di umur 8 tahun'],
  [{k:0,t:8,p:50},'Mati di umur 8 tahun','Kita tahu lampunya mati di umur 8 tahun. Peluang buatan B sekitar 0,98%.','Ganti jadi masih menyala'],
  [{k:1,t:8,p:50},'Masih menyala setelah 8 tahun','Ini informasi yang berbeda, karena kita belum tahu kapan lampunya mati. Peluang buatan B sekitar 0,25%.']
],()=>[pick('k','Yang kamu tahu',['Mati di umur t','Masih menyala setelah t'])+range('t','Umur t',0,8,0,' tahun',.5)+range('p','Lampu dari B di toko',10,90,50,'%',10),({k,t,p})=>{
  const q=p/100,mati=x=>q/((1-q)*.25*Math.exp(.75*x)+q),hidup=x=>q/((1-q)*Math.exp(.75*x)+q),f=k?hidup:mati,g=k?mati:hidup,X=skalaX(0,8,48,16),Y=skalaY(1,150,30),h=f(t)
  let s=[0,.5,1].map(v=>ruas(X(0),Y(v),X(8),Y(v),v?'#dfe7e3':'#879b98')+teks(42,Y(v)+4.5,v*100+'%','var(--quiet)','end')).join('')+lekuk(garis(g,0,8,X,Y),'#c3cfca')+lekuk(garis(f,0,8,X,Y),k?BIRU:'var(--rust)')
  s+=[0,2,4,6,8].map(v=>teks(X(v),169,v)).join('')+ruas(X(t),Y(h),X(t),150,'var(--deep)',PUTUS)+titik(X(t),Y(h),5,'var(--ink)','stroke="#fff" stroke-width="1.5"')+teks(10,14,'Peluang buatan pabrik B','var(--quiet)','start')
  const A=k?Math.exp(-t/4):.25*Math.exp(-t/4),B=Math.exp(-t),d=x=>num(x,x<.001?6:4)
  return [svg(W,174,s,`${k?'Masih menyala setelah':'Mati di umur'} ${num(t)} tahun. Peluang buatan pabrik B ${tulisP(h)}`)+hint('Umur t (tahun)')+metrics(['Buatan B',pct(h)],['Buatan A',pct(1-h)]),`${k?`Peluang bertahan lebih dari ${num(t)} tahun`:`Kerapatan di umur ${num(t)} tahun`} adalah ${d(B)} untuk B dan ${d(A)} untuk A. Kalikan dengan ${p}% dan ${100-p}%, lalu bagi bagian B dengan jumlahnya. Kurva abu-abu untuk pilihan yang lain.`]
}])

// ---------------------------------------------------------------- 7.2
define('pasangan','7.2',0,'Semua pasangan','Berapa rata-rata lama menunggu?','Pilih waktu datang yang boleh, misalnya tiap 10 menit. Artinya mereka bisa datang pukul 12.00, 12.10, 12.20, dan seterusnya sampai 13.00, jadi ada 7 waktu. Satu kotak adalah satu pasangan waktu, dan semuanya sama mungkin. Makin jingga, makin lama menunggu.',[
  [{n:3},'Tiga waktu datang','Angka di kotak adalah lama menunggu dalam menit. Jumlah kesembilan angkanya 240, lalu dibagi 9.','Setiap 10 menit'],
  [{n:7},'Tujuh waktu datang','Waktunya 12.00, 12.10, dan seterusnya sampai 13.00. Ada 7 waktu untuk setiap teman, jadi ada 7 × 7 = 49 pasangan. Rata-ratanya turun menjadi sekitar 22,9 menit.','Setiap menit'],
  [{n:61},'Setiap menit','Dari 12.00 sampai 13.00 ada 61 pilihan waktu, karena pukul 12.00 dan 13.00 ikut dihitung. Jadi ada 61 × 61 = 3.721 pasangan. Rata-ratanya sekitar 20,3 menit. Kalau semua waktu di antaranya juga boleh, hasilnya tepat 20 menit.']
],()=>[choose('n','Waktu datang yang mungkin',[[3,'Tiap 30 menit'],[7,'Tiap 10 menit'],[13,'Tiap 5 menit'],[61,'Tiap menit']],3),({n})=>{
  const sisi=196,u=sisi/n,x0=66,y0=22,langkah=60/(n-1)
  let s=''
  for(let d=0;d<n;d++){
    let q=''
    for(let i=0;i+d<n;i++)for(const [a,b] of d?[[i,i+d],[i+d,i]]:[[i,i]])q+=`M${P(x0+a*u)} ${P(y0+sisi-(b+1)*u)}h${P(u)}v${P(u)}h-${P(u)}z`
    s+=isi(q,JINGGA,`fill-opacity="${P(.06+.94*d/(n-1))}" ${n<20?'stroke="#fff" stroke-width="1"':''}`)
  }
  if(n<8)for(let i=0;i<n;i++)for(let j=0;j<n;j++)s+=`<text x="${P(x0+(i+.5)*u)}" y="${P(y0+sisi-(j+.5)*u+4.5)}" font-size="13" text-anchor="middle" fill="var(--ink)">${num(Math.abs(i-j)*langkah)}</text>`
  s+=[0,30,60].map(m=>{const q=(m/60*(n-1)+.5)*u;return teks(x0+(n>20&&m===0?4:n>20&&m===60?sisi-4:q),y0+sisi+17,jam(m))+teks(x0-7,y0+sisi-q+4.5,jam(m),'var(--quiet)','end')}).join('')+teks(10,13,'Teman kedua','var(--quiet)','start')
  const total=20*n*(n+1)
  return [svg(W,y0+sisi+24,s,`${n} kali ${n} pasangan waktu. Rata-rata menunggu ${num(total/n**2)} menit`)+hint('Teman pertama')+metrics(['Banyak pasangan',number(n*n)],['Rata-rata menunggu',num(total/n**2)+' menit']),`Jumlah semua lama menunggu ${number(total)} menit. Dibagi ${number(n*n)} pasangan, hasilnya ${num(total/n**2)} menit.`]
}])

define('janjian','7.2',2,'Coba janjian','Seberapa dekat simulasi dengan 20 menit?','Pilih waktu datang kedua teman, atau buat banyak janji dengan waktu acak. Di histogram, setiap batang adalah rentang 5 menit. Titik hitam menunjukkan tinggi batang menurut rumus peluangnya.',[
  [{a:10,b:40},'Satu janji','Yang satu datang pukul 12.10 dan yang lain pukul 12.40. Yang datang duluan menunggu 30 menit.','Buat 1.000 janji acak'],
  [{a:10,b:40,act:'ribu'},'Seribu janji','Semua waktu datangnya acak. Menunggu sebentar lebih sering terjadi daripada menunggu hampir satu jam.','Buat 10.000 janji acak'],
  [{a:10,b:40,act:'puluh'},'Sepuluh ribu janji','Bandingkan rata-ratanya dengan 20 menit. Hasilnya acak, jadi tidak harus tepat sama.']
],()=>[choose('a','Teman pertama datang',seq(7,i=>[10*i,jam(10*i)]),10)+choose('b','Teman kedua datang',seq(7,i=>[10*i,jam(10*i)]),40)+button('ribu','1.000 janji')+button('puluh','10.000 janji',''),({a,b},aksi)=>{
  const m={ribu:1000,puluh:10000}[aksi]
  if(!m){
    const X=skalaX(0,60,28,28),w=Math.abs(a-b)
    let s=ruas(X(a),66,X(b),66,JINGGA,'style="stroke-width:9"')+sumbu(X,92,[0,15,30,45,60],jam)+ruas(X(a),66,X(a),92,'#879b98',PUTUS)+ruas(X(b),66,X(b),92,'#879b98',PUTUS)+titik(X(a),66,7,BIRU,'stroke="#fff" stroke-width="1.5"')+titik(X(b),66,7,'var(--green)','stroke="#fff" stroke-width="1.5"')
    s+=label(X(a),30,'Teman pertama',BIRU)+label(X(b),50,'Teman kedua','var(--green)')
    return [svg(W,116,s,`Teman pertama datang ${jam(a)}, teman kedua ${jam(b)}. Menunggu ${w} menit`)+metrics(['Menunggu',w+' menit'],['Datang duluan',w?jam(Math.min(a,b)):'Bersamaan']),w?`${jam(Math.max(a,b))} dikurangi ${jam(Math.min(a,b))} sama dengan ${w} menit. Lama menunggunya sama, siapa pun yang datang duluan.`:'Keduanya datang bersamaan, jadi tidak ada yang menunggu.']
  }
  const t=seq(m,()=>60*Math.abs(Math.random()-Math.random())),h=Array(12).fill(0)
  t.forEach(x=>h[Math.min(11,Math.floor(x/5))]++)
  const F=x=>2*x-x*x,teori=seq(12,i=>F((i+1)/12)-F(i/12)),X=skalaX(0,60,16,16),Y=skalaY(Math.max(.17,...h.map(x=>x/m))*1.08,140,28),r=rerata(t)
  const s=h.map((v,i)=>kotak(X(5*i)+1,Y(v/m),X(5)-X(0)-2,140-Y(v/m),HIJAU)+titik(X(5*i+2.5),Y(teori[i]),2.8,'var(--deep)','stroke="#fff" stroke-width=".8"')).join('')+sumbu(X,140,[0,15,30,45,60])+segitiga(X(r),142,'var(--rust)')+teks(W-12,20,'● menurut rumus','var(--deep)','end')
  return [svg(W,164,s,`${number(m)} janji acak. Rata-rata menunggu ${num(r)} menit`)+hint('Lama menunggu (menit)')+metrics([`Rata-rata ${number(m)} janji`,num(r)+' menit'],['Menurut rumus','20 menit']),`Batang pertama memuat ${pct(h[0]/m)} janji, sedangkan peluang menunggu kurang dari 5 menit menurut rumus ${pct(teori[0])}. Kalau batang lebih tinggi dari titiknya, rentang itu muncul lebih sering dari perkiraan. Segitiga menandai rata-rata janji acak ini.`]
}])

define('timbangan','7.2',3,'Dua timbangan','Rata-rata berapa beda hasilnya?','Atur simpangan baku kesalahan kedua timbangan. Kurva hijau adalah selisihnya dengan tanda. Kurva jingga adalah selisih mutlaknya, yaitu besar selisih tanpa tanda.',[
  [{a:1,b:1},'Keduanya 1 gram','Varians selisihnya 1 + 1 = 2. Rata-rata selisih mutlaknya sekitar 1,13 gram.','Timbangan pertama jadi 2 gram'],
  [{a:2,b:1},'Satu timbangan kurang teliti','Simpangan baku timbangan pertama naik menjadi 2 gram. Varians selisihnya menjadi 4 + 1 = 5.','Timbangan kedua jadi 2 gram'],
  [{a:2,b:2},'Keduanya 2 gram','Kedua simpangan baku sekarang dua kali lipat dari contoh pertama. Rata-rata selisih mutlaknya juga dua kali lipat, sekitar 2,26 gram.']
],()=>[range('a','Simpangan baku timbangan pertama',.5,3,1,' gram',.5)+range('b','Simpangan baku timbangan kedua',.5,3,1,' gram',.5),({a,b})=>{
  const v=a*a+b*b,sd=Math.sqrt(v),e=sd*Math.sqrt(2/Math.PI),X=skalaX(-10,10),Y=skalaY(2*phi(0)/sd*1.05,140,36),f=x=>phi(x/sd)/sd
  let s=isi(daerah(x=>2*f(x),0,10,X,Y,200),'#f8dcc6')+isi(daerah(f,-10,10,X,Y,200),HIJAU,'fill-opacity=".3"')+lekuk(garis(f,-10,10,X,Y,200))+lekuk(`M${P(X(0))} 140L`+garis(x=>2*f(x),0,10,X,Y,200).slice(1),'var(--rust)')
  s+=sumbu(X,140,[-10,-5,0,5,10])+ruas(X(e),30,X(e),140,'var(--deep)',PUTUS)+teks(X(e)+4,24,`rata-rata ${num(e)}`,'var(--deep)','start',TEBAL)
  return [svg(W,164,s,`Varians selisih ${num(v)}. Rata-rata selisih mutlak ${num(e)} gram`)+hint('Selisih hasil kedua timbangan (gram)')+metrics(['Varians selisih',num(v)+' gram²'],['Rata-rata selisih mutlak',num(e)+' gram']),`Variansnya ${num(a)}² + ${num(b)}² = ${num(v)}. Akarnya ${kira(sd).slice(0,1)==='='?'':'sekitar '}${num(sd)}. Kalikan dengan √(2/π), sekitar 0,80. Tanpa pembulatan di tengah jalan, hasilnya ${num(e)} gram.`]
}])

// ---------------------------------------------------------------- 7.3
const SUHU=[28,30,32,34]
const kov=(a,b)=>rerata(a.map((x,i)=>x*b[i]))-rerata(a)*rerata(b)
define('esteh','7.3',0,'Empat hari','Hari mana yang membuat kovariansnya positif?','Setiap titik adalah satu hari. Kotaknya dibentuk oleh selisih suhu dan selisih penjualan dari rata-ratanya. Luas kotak adalah besar hasil kalinya. Warna hijau berarti hasil kalinya positif, dan jingga berarti negatif. Kovariansnya adalah rata-rata keempat hasil kali itu.',[
  [{h:1,g:60},'Hari pertama','Suhunya 3 °C di bawah rata-rata dan penjualannya 20 gelas di bawah rata-rata. Hasil kalinya +60.','Lihat keempat hari'],
  [{h:0,g:60},'Keempat hari','Semua kotaknya hijau. Jumlah hasil kalinya 140. Kita mencari rata-rata dari empat hari ini saja, jadi dibagi 4 dan hasilnya 35.','Hari keempat jadi 0 gelas'],
  [{h:0,g:0},'Hari terpanas tidak laku','Misalnya warung tutup di hari keempat. Rata-rata penjualannya ikut turun, dan kovariansnya menjadi negatif.']
],()=>[choose('h','Hari yang dilihat',[[0,'Semua'],[1,'1'],[2,'2'],[3,'3'],[4,'4']],1)+range('g','Penjualan hari ke-4',0,60,60,' gelas',10),({h,g})=>{
  const y=[20,30,50,g],my=rerata(y),c=kov(SUHU,y),kali=SUHU.map((x,i)=>(x-31)*(y[i]-my)),X=skalaX(27,35,40,14),Y=skalaY(65,156,22)
  let s=SUHU.map((x,i)=>h&&h!==i+1||!kali[i]?'':kotak(Math.min(X(x),X(31)),Math.min(Y(y[i]),Y(my)),Math.abs(X(x)-X(31)),Math.abs(Y(y[i])-Y(my)),kali[i]>0?HIJAU:JINGGA,'fill-opacity=".32"')).join('')
  s+=ruas(X(31),22,X(31),156,'#879b98',PUTUS)+ruas(X(27),Y(my),X(35),Y(my),'#879b98',PUTUS)+sumbu(X,156,SUHU)+ruas(X(27),156,X(35),156,'#879b98')+[0,20,40,60].map(v=>teks(34,Y(v)+4.5,v,'var(--quiet)','end')).join('')
  s+=SUHU.map((x,i)=>titik(X(x),Y(y[i]),6,h&&h!==i+1?'#b9c9c2':'var(--deep)','stroke="#fff" stroke-width="1.5"')).join('')+teks(10,12,'Gelas terjual','var(--quiet)','start')
  const tanda=(x,d=2)=>(x>0?'+':'')+num(x,d),i=h-1
  return [svg(W,180,s,`Penjualan ${y.join(', ')} gelas. Kovarians ${num(c)}`)+hint('Suhu (°C). Garis putus-putus adalah rata-rata.')+(h?metrics(['Selisih suhu',tanda(SUHU[i]-31)+' °C'],['Selisih gelas',tanda(y[i]-my)],['Hasil kali',tanda(kali[i])]):metrics(['Kovarians',num(c)+' °C·gelas'],['Korelasi',num(c/Math.sqrt(5*kov(y,y)))])),h?`Rata-rata suhunya 31 °C dan rata-rata penjualannya ${num(my)} gelas. Hari ke-${h} menyumbang ${tanda(kali[i])}.`:`Hasil kali keempat hari ${kali.map(x=>tanda(x)).join(', ')}. Jumlahnya ${num(sum(kali))}, lalu dibagi 4 menjadi ${num(c)}.`]
}])

const HUB=[
  {nama:'Y = X',p:[[-1,-1,1/3],[0,0,1/3],[1,1,1/3]],c:'Y selalu sama dengan X, jadi keduanya naik bersama.'},
  {nama:'Y = −X',p:[[-1,1,1/3],[0,0,1/3],[1,-1,1/3]],c:'Y turun saat X naik.'},
  {nama:'Y = X²',p:[[-1,1,1/3],[0,0,1/3],[1,1,1/3]],c:'Y turun lalu naik, jadi kedua sisi saling menghapus. Y tetap ditentukan oleh X.'},
  {nama:'Koin terpisah',p:[-1,0,1].flatMap(x=>[[x,-1,1/6],[x,1,1/6]]),c:'Y berasal dari koin lain, jadi X dan Y saling bebas.'}
]
define('nol','7.3',2,'Kovarians nol','Apakah nol berarti tidak ada hubungan?','X bernilai −1, 0, atau 1 dengan peluang yang sama. Pilih cara membuat Y. Bandingkan kovariansnya dengan perubahan peluang Y = 1 setelah X diketahui.',[
  [{k:0},'Y selalu sama dengan X','Titiknya naik di satu garis lurus. Kovariansnya positif, sekitar 0,67.','Ganti ke Y = X²'],
  [{k:2},'Kovariansnya nol','Padahal kalau X = 1, Y pasti 1. Tanpa tahu X, peluang Y = 1 hanya 2/3. Jadi keduanya tidak saling bebas.','Ganti ke koin terpisah'],
  [{k:3},'Nol karena saling bebas','Y bernilai −1 atau 1 menurut koin lain. Kovariansnya juga nol, dan mengetahui X tidak mengubah peluang Y.']
],()=>[pick('k','Cara membuat Y',HUB.map(h=>h.nama)),({k})=>{
  const {p,c,nama}=HUB[k],E=f=>sum(p.map(([x,y,w])=>w*f(x,y))),v=E((x,y)=>x*y)-E(x=>x)*E((x,y)=>y),q=sum(p.filter(a=>a[1]===1).map(a=>a[2])),r=3*sum(p.filter(a=>a[0]===1&&a[1]===1).map(a=>a[2]))
  const X=skalaX(-1.5,1.5,60,60),Y=y=>82-50*y
  let s=[-1,0,1].map(a=>ruas(X(-1.4),Y(a),X(1.4),Y(a),'#e3eae6')+ruas(X(a),22,X(a),142,'#e3eae6')+teks(X(a),172,num(a))+teks(50,Y(a)+4.5,num(a),'var(--quiet)','end')).join('')
  s+=p.map(([x,y,w])=>titik(X(x),Y(y),8+36*w,x===1?'var(--rust)':'var(--green)','fill-opacity=".85"')+teks(X(x),Y(y)+4.5,w>.2?'1/3':'1/6','#fff','middle',TEBAL)).join('')+teks(10,12,'Y','var(--quiet)','start')
  return [svg(W,178,s,`${nama}. Kovarians ${num(v)}`)+hint('X. Angka di titik adalah peluangnya.')+metrics(['Kovarians',num(v)],['Peluang Y = 1',pct(q)],['Kalau X = 1',pct(r)]),c+(dekat(q,r)?' Peluang Y = 1 tetap sama setelah X diketahui.':` Peluang Y = 1 berubah dari ${pct(q)} menjadi ${pct(r)} kalau X = 1.`)]
}])

define('satuan','7.3',4,'Ganti satuan','Apa yang berubah kalau satuannya diganti?','Empat hari dan semua titiknya tetap sama. Ganti satuan suhu atau satuan penjualan, lalu lihat kovarians dan korelasinya.',[
  [{s:0,g:0},'Celsius dan gelas','Kovariansnya 35. Kalau dibagi dengan hasil kali kedua simpangan baku, hasilnya sekitar 0,99. Itu korelasinya.','Ganti ke Fahrenheit'],
  [{s:1,g:0},'Fahrenheit dan gelas','Setiap selisih suhu menjadi 1,8 kali lebih besar. Kovariansnya naik menjadi 63, tapi korelasinya tetap.','Ganti gelas ke lusin'],
  [{s:1,g:1},'Fahrenheit dan lusin','Satu lusin adalah 12 gelas, jadi kovariansnya dibagi 12. Korelasinya masih sekitar 0,99.']
],()=>[pick('s','Satuan suhu',['Celsius','Fahrenheit'])+pick('g','Satuan penjualan',['Gelas','Lusin']),({s:f,g:l})=>{
  const su=x=>f?1.8*x+32:x,ge=y=>l?y/12:y,x=SUHU.map(su),y=[20,30,50,60].map(ge),c=kov(x,y),a=Math.sqrt(kov(x,x)),b=Math.sqrt(kov(y,y)),X=skalaX(27,35,40,16),Y=skalaY(66,140,22)
  const s=sumbu(X,140,SUHU,v=>num(su(v)))+ruas(X(27),140,X(35),140,'#879b98')+[12,24,36,48,60].map(v=>ruas(X(27),Y(v),X(35),Y(v),'#e3eae6')+teks(34,Y(v)+4.5,num(ge(v)),'var(--quiet)','end')).join('')+SUHU.map((v,i)=>titik(X(v),Y([20,30,50,60][i]),6,'var(--deep)','stroke="#fff" stroke-width="1.5"')).join('')+teks(10,12,l?'Terjual (lusin)':'Terjual (gelas)','var(--quiet)','start')
  return [svg(W,164,s,`Kovarians ${num(c)}, korelasi ${num(c/a/b)}`)+hint(f?'Suhu (°F)':'Suhu (°C)')+metrics(['Kovarians',num(c),`${f?'°F':'°C'}·${l?'lusin':'gelas'}`],['Korelasi',num(c/a/b),'tanpa satuan']),`Simpangan bakunya ${num(a)} ${f?'°F':'°C'} dan ${num(b)} ${l?'lusin':'gelas'}. Jadi ${num(c)} ÷ (${num(a)} × ${num(b)}), sekitar ${num(c/a/b)}.`]
}])

define('dualampu','7.3',5,'Dua lampu','Kalau lampu pertama awet, apakah yang terakhir juga?','Setiap titik adalah satu pasang lampu dengan umur Expo(1). Pilih apakah titiknya memakai umur lampu X dan Y, atau waktu mati pertama L dan terakhir M.',[
  [{k:0},'Umur X dan Y','Kedua lampu saling bebas. Umur X tidak memberi petunjuk tentang umur Y, jadi korelasinya menurut hitungan nol.','Urutkan waktunya'],
  [{k:1},'Mati pertama dan terakhir','Untuk pasangan yang sama, angka yang lebih kecil menjadi L dan yang lebih besar menjadi M. Semua titiknya ada di atas garis, dan korelasinya menurut hitungan sekitar 0,45.','Ambil pasangan baru'],
  [{k:1,act:'ulang'},'Pasangan lain','Korelasi dari 300 pasang lampu berubah setiap kali diambil. Hasil menurut hitungannya tetap 0,45.']
],()=>{
  let data=seq(300,()=>[acakE(1),acakE(1)])
  return [pick('k','Titiknya',['X dan Y','L dan M'])+button('ulang','Ambil 300 pasang lagi'),({k},aksi)=>{
    if(aksi)data=seq(300,()=>[acakE(1),acakE(1)])
    const t=data.map(([a,b])=>k?[Math.min(a,b),Math.max(a,b)]:[a,b]),r=korel(t.map(a=>a[0]),t.map(a=>a[1])),luar=t.filter(a=>Math.max(...a)>5).length,X=skalaX(0,5,36,16),Y=skalaY(5,160,24)
    let s=t.map(([a,b])=>titik(X(Math.min(5,a)),Y(Math.min(5,b)),2.4,'var(--green)','opacity=".65"')).join('')+(k?ruas(X(0),Y(0),X(5),Y(5),'var(--rust)',PUTUS):'')
    s+=sumbu(X,160,[0,1,2,3,4,5])+[1,2,3,4,5].map(v=>teks(30,Y(v)+4.5,v,'var(--quiet)','end')).join('')+teks(10,12,k?'M, mati terakhir (tahun)':'Y, umur lampu kedua (tahun)','var(--quiet)','start')
    return [svg(W,184,s,`300 pasang lampu. Korelasi dari titik ini ${num(r)}`)+hint(k?'L, mati pertama (tahun)':'X, umur lampu pertama (tahun)')+metrics(['Korelasi 300 titik',num(r)],['Menurut hitungan',k?'0,45':'0']),(k?'M tidak pernah lebih kecil dari L, jadi daerah di bawah garis selalu kosong.':'Titiknya paling rapat di dekat nol, karena umur pendek lebih sering terjadi.')+(luar?` Ada ${luar} titik di luar gambar, ditaruh di tepi.`:'')]
  }]
})

define('kelereng','7.3',6,'Ambil kelereng','Apa pengaruh tidak mengembalikan kelereng?','Kantongnya selalu berisi 60% kelereng putih. Atur isi kantong dan banyak yang diambil. Hijau tanpa pengembalian, dan jingga dengan pengembalian.',[
  [{N:10,n:5},'Ambil 5 dari 10','Tanpa pengembalian, variansnya sekitar 0,67. Dengan pengembalian, variansnya 1,2.','Isi kantong jadi 500'],
  [{N:500,n:5},'Ambil 5 dari 500','Isi kantong hampir tidak berubah setelah setiap pengambilan. Kedua sebarannya hampir sama.','Kembali ke 10, ambil 1'],
  [{N:10,n:1},'Ambil satu saja','Tidak ada pengambilan kedua, jadi kedua cara sama persis.','Ambil semuanya'],
  [{N:10,n:10},'Ambil semuanya','Tanpa pengembalian, kamu pasti mendapat 6 kelereng putih. Variansnya 0.']
],()=>[choose('N','Isi kantong',[[10,'10'],[50,'50'],[500,'500']],10)+range('n','Kelereng diambil',1,10,5),({N,n})=>{
  const w=.6*N,a=seq(n+1,k=>hg(w,N-w,n,k)),b=seq(n+1,k=>bin(n,.6,k)),f=(N-n)/(N-1),v=n*.24,u=(W-24)/(n+1),L=Math.min(13,u*.36),Y=skalaY(Math.max(...a,...b)*1.05,136,28)
  const s=a.map((p,k)=>{const x=12+u*(k+.5);return batang(x-L/2-.5,136,Y(p),L,HIJAU,'rx="1.5"')+batang(x+L/2+.5,136,Y(b[k]),L,JINGGA,'rx="1.5"')+teks(x,154,k)}).join('')+ruas(10,136,W-10,136,'#879b98')+teks(10,14,'Tanpa pengembalian','var(--green)','start',TEBAL)+teks(W-10,14,'Dikembalikan','var(--rust)','end',TEBAL)
  return [svg(W,160,s,`Ambil ${n} dari ${N}. Varians tanpa pengembalian ${num(f*v)}, dengan pengembalian ${num(v)}`)+hint('Banyak kelereng putih')+metrics(['Tanpa pengembalian',num(f*v),'varians'],['Dikembalikan',num(v),'varians'],['Faktor koreksi',num(f,3)]),`Faktornya (${N} − ${n}) ÷ (${N} − 1) = ${num(f,3)}. Kalikan dengan ${n} × 0,6 × 0,4 = ${num(v)}, dan hasilnya ${num(f*v)}.`]
}])

// ---------------------------------------------------------------- 7.4
const MINUM=[.5,.3,.2]
const multi=(x,p=MINUM)=>faktorial(sum(x))/x.reduce((r,k)=>r*faktorial(k),1)*x.reduce((r,k,i)=>r*p[i]**k,1)
define('pesanan','7.4',0,'Isi pesanan','Berapa peluang isi pesanan ini?','Atur banyak kopi dan teh. Sisanya jus, supaya totalnya 10. Di gambar bawah, setiap kotak adalah satu kemungkinan isi pesanan. Makin gelap, makin besar peluangnya.',[
  [{k:5,t:3},'Lima kopi, tiga teh, dua jus','Ada 2.520 urutan dengan isi ini. Kalikan dengan peluang satu urutan, dan hasilnya sekitar 8,5%.','Ubah satu kopi jadi jus'],
  [{k:4,t:3},'Empat kopi, tiga teh, tiga jus','Pemesannya tetap 10 orang, satu orang mengganti kopi dengan jus. Urutannya lebih banyak, yaitu 4.200. Tapi jus lebih jarang dipilih daripada kopi, jadi peluang satu urutannya turun.','Ubah semua jadi kopi'],
  [{k:10,t:0},'Sepuluh kopi','Hanya ada satu urutan. Peluangnya 0,5 pangkat 10, sekitar 0,1%.']
],()=>[range('k','Kopi',0,10,5)+range('t','Teh',0,10,3),({k,t})=>{
  const j=10-k-t,ok=j>=0,u=14.5,x0=120,y0=72,warna=[BIRU,'#2f8f77',JINGGA],huruf=ok?[...'K'.repeat(k)+'T'.repeat(t)+'J'.repeat(j)]:[]
  let s=huruf.map((h,i)=>{const m='KTJ'.indexOf(h);return kotak(12+29.4*i,6,25,25,warna[m],'rx="5"')+`<text x="${P(24.5+29.4*i)}" y="23" font-size="13" text-anchor="middle" font-weight="650" fill="${m===2?'var(--ink)':'#fff'}">${h}</text>`}).join('')
  for(let a=0;a<=10;a++)for(let b=0;a+b<=10;b++)s+=kotak(x0+a*u,y0+(10-b)*u,u-1,u-1,'var(--green)',`fill-opacity="${P(.07+.93*multi([a,b,10-a-b])/.0851)}"`)
  if(ok)s+=`<rect x="${P(x0+k*u-1)}" y="${P(y0+(10-t)*u-1)}" width="${u+1}" height="${u+1}" fill="none" stroke="var(--rust)" stroke-width="2.6"/>`
  s+=[0,5,10].map(v=>teks(x0+(v+.5)*u,y0+11*u+14,v)+teks(x0-7,y0+(10-v+.5)*u+4,v,'var(--quiet)','end')).join('')+teks(x0-26,y0+12,'Teh','var(--quiet)','end')+teks(x0+11*u+8,y0+11*u+14,'Kopi','var(--quiet)','start')
  if(!ok){const x=x0+(k+.5)*u,y=y0+(10.5-t)*u;s+=teks(12,24,`Tidak mungkin, kopi dan teh sudah ${k+t}`,'var(--rust)','start',TEBAL)+ruas(x-6,y-6,x+6,y+6,'var(--rust)','style="stroke-width:3"')+ruas(x-6,y+6,x+6,y-6,'var(--rust)','style="stroke-width:3"')}
  if(!ok)return [svg(W,252,s,`Kopi ${k} dan teh ${t} lebih dari 10`)+metrics(['Kopi dan teh',k+t,'lebih dari 10 pesanan'],['Peluang isi ini','0%']),`Hanya ada 10 pesanan, jadi kopi dan teh tidak bisa berjumlah ${k+t}. Tanda silang ada di luar daerah yang mungkin, dan peluangnya 0.`]
  const p=multi([k,t,j]),c=faktorial(10)/faktorial(k)/faktorial(t)/faktorial(j)
  return [svg(W,252,s,`${k} kopi, ${t} teh, ${j} jus. Peluang ${tulisP(p)}`)+metrics(['Banyak urutan',number(c)],['Peluang isi ini',pct(p)]),`Peluang satu urutan 0,5${naik(k)} × 0,3${naik(t)} × 0,2${naik(j)} = ${pct(p/c,6)}. Dikali ${number(c)} urutan, hasilnya ${pct(p)}.`]
}])

const KAT=[['Kopi',.5],['Teh',.3],['Jus',.2],['Teh atau jus',.5]]
define('gabung','7.4',3,'Gabungkan','Bagaimana kalau dua minuman dihitung bersama?','Pilih minuman yang dihitung. Untuk setiap orang hanya ada dua kemungkinan, memesan minuman itu atau tidak.',[
  [{g:1},'Hitung teh saja','Setiap orang memesan teh dengan peluang 0,3. Banyak tehnya mengikuti Bin(10, 0,3).','Hitung jus saja'],
  [{g:2},'Hitung jus saja','Peluangnya 0,2, jadi batangnya bergeser ke kiri.','Gabungkan teh dan jus'],
  [{g:3},'Teh atau jus','Peluang satu orang memilih salah satunya 0,3 + 0,2 = 0,5. Banyaknya mengikuti Bin(10, 0,5).']
],()=>[pick('g','Yang dihitung',KAT.map(k=>k[0]),1),({g})=>{
  const [nama,p]=KAT[g],a=seq(11,k=>bin(10,p,k)),m=a.indexOf(Math.max(...a)),X=k=>24+26.8*k,Y=skalaY(.33,136,20)
  const s=a.map((v,k)=>batang(X(k),136,Y(v),18,k===m?'var(--rust)':HIJAU,'rx="2"')+teks(X(k),154,k)).join('')+ruas(10,136,W-10,136,'#879b98')+teks(X(m),Y(a[m])-6,pct(a[m]),'var(--rust)','middle',TEBAL)
  return [svg(W,160,s,`${nama} mengikuti Binomial 10 dengan peluang ${num(p)}`)+hint(`Banyak pesanan ${nama.toLowerCase()}`)+metrics(['Distribusi',`Bin(10, ${num(p)})`],['Rata-rata',num(10*p)]),`${g===3?'Peluangnya 0,3 + 0,2 = 0,5. ':''}Rata-ratanya 10 × ${num(p)} = ${num(10*p)}, dan hasil yang paling mungkin ${m} pesanan.`]
}])

define('tahu','7.4',4,'Kopi diketahui','Berapa teh di antara sisanya?','Atur banyak kopi yang sudah diketahui. Batang hijau adalah peluang banyak teh setelah itu. Titik jingga adalah peluang sebelum banyak kopinya diketahui.',[
  [{c:4},'Ada 4 kopi','Pemesannya tetap 10 orang, jadi enam lainnya pasti teh atau jus. Peluang teh 0,3 dan jus 0,2, totalnya 0,5. Di antara keduanya, peluang teh 0,3 ÷ 0,5 = 0,6.','Kopi naik jadi 8'],
  [{c:8},'Ada 8 kopi','Tinggal dua pesanan untuk teh atau jus. Rata-rata tehnya 2 × 0,6 = 1,2.','Kopi jadi 10'],
  [{c:10},'Semuanya kopi','Tidak ada pesanan lain, jadi banyak tehnya pasti 0.']
],()=>[range('c','Banyak kopi',0,10,4),({c})=>{
  const n=10-c,a=seq(11,k=>k>n?0:bin(n,.6,k)),b=seq(11,k=>bin(10,.3,k)),X=k=>24+26.8*k,Y=skalaY(Math.max(.34,...a)*1.1,136,26)
  const s=a.map((v,k)=>(v?batang(X(k),136,Y(v),18,HIJAU,'rx="2"'):'')+titik(X(k),Y(b[k]),3.6,'var(--rust)','stroke="#fff" stroke-width="1"')+teks(X(k),154,k)).join('')+ruas(10,136,W-10,136,'#879b98')+teks(W-10,14,'● sebelum kopi diketahui','var(--rust)','end')
  return [svg(W,160,s,`Kopi ${c}. Banyak teh ${n?`mengikuti Binomial ${n} dengan peluang 0,6`:'pasti 0'}`)+hint('Banyak pesanan teh')+metrics(['Distribusi teh',n?`Bin(${n}, 0,6)`:'Pasti 0'],['Rata-rata teh',num(.6*n)]),n?`Sisa pesanannya 10 − ${c} = ${n}. Rata-rata tehnya ${n} × 0,6 = ${num(.6*n)}. Sebelum banyak kopinya diketahui, rata-ratanya 3.`:'Sisa pesanannya 0. Sebelum banyak kopinya diketahui, rata-rata tehnya 3.']
}])

define('taksir','7.4',6,'Taksir peluang','Nilai p mana yang paling cocok dengan data?','Statwoman melawan Overfitter 36 kali dalam 360 pertarungan. Geser p dan lihat seberapa besar peluang untuk mendapat tepat 36 pertarungan.',[
  [{p:6},'Coba p = 6%','Kalau p hanya 6%, rata-ratanya 21,6 pertarungan. Mendapat 36 pertarungan jarang terjadi.','Coba p = 10%'],
  [{p:10},'Puncak kurvanya','Di p = 36 ÷ 360 = 10%, peluang mendapat tepat 36 mencapai nilai terbesarnya, sekitar 7%.','Coba p = 15%'],
  [{p:15},'Terlalu besar','Rata-ratanya menjadi 54 pertarungan, jadi peluang mendapat tepat 36 turun lagi.']
],()=>[range('p','Nilai p yang dicoba',2,20,6,'%'),({p})=>{
  const f=x=>bin(360,x/100,36),top=f(10),v=f(p),X=skalaX(2,20,20,20),Y=skalaY(top,140,34)
  const s=isi(daerah(f,2,20,X,Y,160),MUDA)+lekuk(garis(f,2,20,X,Y,160))+sumbu(X,140,[2,5,10,15,20],x=>x+'%')+ruas(X(p),Y(v),X(p),140,'var(--rust)',PUTUS)+titik(X(p),Y(v),5,'var(--rust)','stroke="#fff" stroke-width="1.5"')+teks(10,14,'Peluang tepat 36 dari 360','var(--quiet)','start')
  return [svg(W,164,s,`Di p = ${p} persen, peluang tepat 36 pertarungan ${tulisP(v)}`)+hint('Nilai p')+metrics(['Peluang tepat 36',pct(v)],['Dibanding puncaknya',pct(v/top)]),`Kalau p = ${p}%, rata-ratanya 360 × ${num(p/100)} = ${num(3.6*p,1)} pertarungan. ${p===10?'Angka itu tepat sama dengan datanya.':'Datanya 36 pertarungan.'}`]
}])

define('total','7.4',7,'Total tetap atau acak','Apakah banyak kopi memberi petunjuk tentang teh?','Pilih apakah totalnya tetap 10 atau mengikuti Pois(10). Kolom di dalam garis jingga menunjukkan kemungkinan banyak teh kalau banyak kopinya sudah diketahui.',[
  [{m:0,c:2},'Totalnya tetap, kopi 2','Masih ada 8 pesanan lain, teh atau jus. Di antara keduanya, peluang teh 0,3 ÷ 0,5 = 0,6. Rata-rata tehnya 8 × 0,6 = 4,8.','Kopi naik jadi 8'],
  [{m:0,c:8},'Kopinya 8','Hanya tersisa 2 pesanan. Rata-rata tehnya turun menjadi 1,2, karena totalnya tidak bertambah.','Buat totalnya acak'],
  [{m:1,c:8},'Totalnya acak, kopi 8','Banyak kopi dan teh sekarang saling bebas. Rata-rata tehnya 3.','Kopi turun jadi 2'],
  [{m:1,c:2},'Rata-rata tehnya tetap 3','Kopinya hanya 2, tapi rata-rata tehnya tidak berubah. Banyak kopi tidak memberi petunjuk.']
],()=>[pick('m','Total pesanan',['Tetap 10','Acak, Pois(10)'])+range('c','Banyak kopi',0,10,2),({m,c})=>{
  const u=16,x0=98,y0=10,g=(a,b)=>m?pois(5,a)*pois(3,b):a+b>10?0:multi([a,b,10-a-b]),top=m?pois(5,5)*pois(3,3):.0851,r=m?3:.6*(10-c)
  let s=''
  for(let a=0;a<=10;a++)for(let b=0;b<=10;b++)s+=kotak(x0+a*u,y0+(10-b)*u,u-1,u-1,'var(--green)',`fill-opacity="${g(a,b)?P(.05+.95*g(a,b)/top):.03}"`)
  s+=`<rect x="${P(x0+c*u-1.5)}" y="${y0-1.5}" width="${u+2}" height="${11*u+2}" fill="none" stroke="var(--rust)" stroke-width="2.4"/>`+titik(x0+(c+.5)*u,y0+(10.5-r)*u,4.5,'var(--ink)','stroke="#fff" stroke-width="1.5"')
  s+=[0,5,10].map(v=>teks(x0+(v+.5)*u,y0+11*u+17,v)+teks(x0-7,y0+(10-v+.5)*u+4,v,'var(--quiet)','end')).join('')+teks(x0-30,y0+12,'Teh','var(--quiet)','end')+teks(x0+11*u+8,y0+11*u+17,'Kopi','var(--quiet)','start')
  return [svg(W,208,s,`Total ${m?'acak':'tetap 10'}. Kalau kopi ${c}, rata-rata teh ${num(r)}`)+hint('Titik hitam adalah rata-rata teh di kolom itu')+metrics([`Rata-rata teh, kopi ${c}`,num(r)],['Korelasi kopi dan teh',m?'0':'−0,65']),m?'Rata-rata tehnya 10 × 0,3 = 3, berapa pun banyak kopinya. Gambar berhenti di 10 untuk kopi dan teh, tapi dengan total acak keduanya bisa lebih dari 10. Rata-rata dan korelasinya dihitung dari semua kemungkinan.':`Sisa pesanannya 10 − ${c} = ${10-c}. Rata-rata tehnya ${10-c} × 0,6 = ${num(r)}.`]
}])

// ---------------------------------------------------------------- 7.5
define('sensor','7.5',0,'Dua sensor','Apa yang terjadi kalau kedua angkanya dijumlahkan?','Ada 400 pengukuran hasil simulasi. Pilih angka yang digambar. Di histogram, titik hitam menunjukkan perkiraan tinggi batang dari peluang teoretisnya. Batang paling ujung juga memuat angka yang lebih jauh.',[
  [{k:0},'Angka dari sensor B','Dilihat sendiri, angka dari B mengikuti N(0, 1), sama seperti angka dari A.','Lihat pasangannya'],
  [{k:1},'Pasangan A dan B','B selalu sama dengan A atau lawan tandanya. Semua titik jatuh di dua garis, dan tidak ada yang di luar garis itu.','Jumlahkan keduanya'],
  [{k:2},'Jumlahnya','Saat tandanya dibalik, jumlahnya tepat 0. Peluangnya 50%, jadi muncul satu batang yang sangat tinggi.']
],()=>{
  const ambil=()=>seq(400,()=>{const x=acakZ();return [x,Math.random()<.5?x:-x]})
  let data=ambil()
  return [pick('k','Yang digambar',['Angka B','Pasangan','A + B'])+button('ulang','Ukur 400 kali lagi'),({k},aksi)=>{
    if(aksi)data=ambil()
    if(k===1){
      const X=v=>158+30*v,Y=v=>94-23*v,t=data.filter(a=>Math.abs(a[0])<=3.5)
      const s=ruas(X(-3.6),Y(0),X(3.6),Y(0),'#dfe7e3')+ruas(X(0),Y(-3.6),X(0),Y(3.6),'#dfe7e3')+t.map(([a,b])=>titik(X(a),Y(b),2.6,a===b?'var(--green)':'var(--rust)','opacity=".6"')).join('')+[-3,-2,-1,1,2,3].map(v=>teks(X(v),194,num(v))).join('')+[-3,3].map(v=>teks(36,Y(v)+4.5,num(v),'var(--quiet)','end')).join('')+teks(X(0),194,'0')+teks(36,Y(0)+4.5,'0','var(--quiet)','end')+teks(W-10,12,'tanda tetap','var(--green)','end',TEBAL)+teks(W-10,178,'tanda dibalik','var(--rust)','end',TEBAL)+teks(10,12,'B','var(--quiet)','start')
      return [svg(W,200,s,'Semua pasangan jatuh di garis B = A atau B = minus A')+hint('Angka dari sensor A')+metrics(['Kalau A = 1,2','1,2 atau −1,2','angka dari B'],['Korelasi','0','menurut hitungan']),'Kalau A diketahui, B tinggal dua kemungkinan. Jadi A dan B tidak saling bebas, walaupun korelasinya nol.']
    }
    const v=data.map(([a,b])=>k?a+b:b),R=k?6:4,n=4*R+1,h=Array(n).fill(0),G=x=>k?.5*(Phi(x/2)+(x>0?1:0)):Phi(x)
    v.forEach(x=>h[batas(Math.round(x/.5)+2*R,0,n-1)]++)
    const teori=seq(n,i=>{const c=(i-2*R)*.5;return 400*((i===n-1?1:G(c+.25))-(i?G(c-.25):0))}),X=skalaX(-R-.3,R+.3,14,14),Y=skalaY(Math.max(...h,...teori)*1.06,140,26),w=X(.5)-X(0)-1.5
    const nol=v.filter(x=>x===0).length
    const s=h.map((m,i)=>batang(X((i-2*R)*.5),140,Y(m),w,k&&i===2*R?'var(--rust)':HIJAU,'')).join('')+teori.map((m,i)=>titik(X((i-2*R)*.5),Y(m),2.5,'var(--deep)','stroke="#fff" stroke-width=".8"')).join('')+ruas(X(-R),140,X(R),140,'#879b98')+(k?[-6,-4,-2,0,2,4,6]:[-4,-2,0,2,4]).map(a=>teks(X(a),158,num(a))).join('')+teks(10,14,'● perkiraan teoretis','var(--deep)','start')
    return [svg(W,164,s,k?`Jumlah A dan B tepat 0 pada ${nol} dari 400 pengukuran`:'Sebaran angka dari sensor B mengikuti Normal baku')+hint(k?'A + B':'Angka dari sensor B')+(k?metrics(['Jumlahnya tepat 0',nol+' kali','dari 400'],['Menurut hitungan','50%']):metrics(['Rata-rata 400 angka',num(rerata(v))],['Menurut hitungan','0'])),k?`Batang jingga memuat ${nol} jumlah yang tepat 0 dan beberapa jumlah lain yang dekat dengan 0. Distribusi Normal tidak pernah memberi peluang 50% pada satu angka. Kalau variansnya lebih dari nol, peluang setiap angka 0%. Kalau hasilnya selalu sama, peluangnya 100%.`:'Membalik tanda dengan koin tidak mengubah sebaran ini, karena Normal baku simetris.']
  }]
})

define('elips','7.5',3,'Atur korelasi','Bagaimana korelasi mengubah bentuknya?','X dan Y membentuk Normal bivariat, dan masing-masing N(0, 1). Di sepanjang satu garis tepi, kerapatannya sama. Untuk korelasi di antara −1 dan 1, peluang jatuh di daerah dalam 50%, dan di seluruh daerah berwarna 90%.',[
  [{r:0},'Korelasi nol','Garis tepinya berbentuk lingkaran. Nilai X tidak memberi petunjuk tentang Y.','Naikkan ke 0,75'],
  [{r:.75},'Korelasi 0,75','Bentuknya menjadi elips yang miring. Saat X besar, Y cenderung besar juga.','Naikkan ke 1'],
  [{r:1},'Korelasi tepat 1','Y selalu sama dengan X, jadi semua titik ada di satu garis. Garis tidak punya luas, jadi tidak ada PDF bersama.']
],()=>[range('r','Korelasi',-1,1,0,'',.05),({r})=>{
  r=+r.toFixed(2)
  const tau=Math.sqrt(Math.max(0,1-r*r)),satu=Math.abs(r)===1,X=v=>158+28*v,Y=v=>88-28*v
  const el=q=>'M'+seq(73,i=>{const a=Math.PI*i/36,z=q*Math.cos(a);return P(X(z))+' '+P(Y(r*z+tau*q*Math.sin(a)))}).join('L')+'Z'
  const R9=Math.sqrt(-2*Math.log(.1)),R5=Math.sqrt(2*Math.log(2))
  let s=ruas(X(-4),Y(0),X(4),Y(0),'#dfe7e3')+ruas(X(0),Y(-2.8),X(0),Y(2.8),'#dfe7e3')
  s+=satu?ruas(X(-2.9),Y(-r*2.9),X(2.9),Y(r*2.9),'var(--rust)','style="stroke-width:4"'):isi(el(R9),MUDA,'stroke="#48aa90" stroke-width="2"')+isi(el(R5),HIJAU,'fill-opacity=".55" stroke="#2f8f77" stroke-width="2"')
  s+=[-4,-2,0,2,4].map(v=>teks(X(v),182,num(v))).join('')+[-2,2].map(v=>teks(28,Y(v)+4.5,num(v),'var(--quiet)','end')).join('')+teks(10,14,'Y','var(--quiet)','start')
  const f=1/(2*Math.PI*tau)
  return [svg(W,188,s,`Korelasi ${num(r)}. ${satu?'Semua titik di satu garis':'Kerapatan di tengah '+num(f,3)}`)+hint('X')+metrics(['√(1 − ρ²)',kira(tau)],['Kerapatan di (0, 0)',satu?'Tidak ada':num(f,3)]),satu?`Y selalu sama dengan ${r>0?'':'−'}X, dan garisnya berlanjut di luar gambar. Karena itu elips 50% dan 90% tidak bisa digambar. Rumus PDF-nya membagi dengan √(1 − ρ²) = 0, jadi tidak bisa dipakai.`:`Kerapatan di tengah 1 ÷ (2π√(1 − ρ²)) ≈ ${num(f,3)}, dihitung sebelum akarnya dibulatkan. ${r?'Makin dekat korelasinya ke −1 atau 1, makin sempit elipsnya dan makin tinggi kerapatan di tengahnya.':'Di Normal bivariat, korelasi nol berarti X dan Y saling bebas.'}`]
}])

define('selisih','7.5',5,'Jumlah dan selisih','Apakah jumlahnya memberi petunjuk tentang selisihnya?','X dan Y diambil secara terpisah dari distribusi yang sama, jadi keduanya saling bebas. Pilih N(0, 1), atau seragam dari −1 sampai 1. Letak mendatar setiap titik adalah X + Y, dan letak tegaknya X − Y. Garis jingga menunjukkan jumlah yang sudah diketahui.',[
  [{k:0,s:0},'Dua angka Normal','X dan Y masing-masing dari N(0, 1). Titiknya menyebar sama ke semua arah. Kalau jumlahnya 0, simpangan baku selisihnya sekitar 1,41.','Ubah jumlah jadi 1,5'],
  [{k:0,s:1.5},'Simpangan bakunya tetap','Jumlahnya sekarang 1,5, tapi sebaran selisihnya tidak berubah. Jumlah dan selisihnya saling bebas.','Ganti ke seragam'],
  [{k:1,s:1.5},'Dua angka seragam','X dan Y sekarang masing-masing seragam dari −1 sampai 1, dan tetap saling bebas. Kalau jumlahnya 1,5, selisihnya hanya bisa dari −0,5 sampai 0,5.','Ubah jumlah jadi 0'],
  [{k:1,s:0},'Rentangnya melebar','Kalau jumlahnya 0, selisihnya bisa dari −2 sampai 2. Jadi jumlahnya memberi petunjuk tentang selisihnya, walaupun kovarians jumlah dan selisih tetap nol.']
],()=>{
  const awan=[seq(500,()=>[acakZ(),acakZ()]),seq(500,()=>[2*Math.random()-1,2*Math.random()-1])].map(a=>a.map(([x,y])=>[x+y,x-y]))
  return [pick('k','Asal X dan Y',['N(0, 1)','Seragam −1 sampai 1'])+range('s','Jumlah yang diketahui',-1.5,1.5,0,'',.5),({k,s:j})=>{
    const U=k?40:20,X=v=>158+U*v,Y=v=>94-U*v,B=k?2:4,sd=k?(2-Math.abs(j))/Math.sqrt(3):Math.SQRT2,t=awan[k].filter(([a,b])=>Math.abs(a)<=B*1.05&&Math.abs(b)<=B*1.05)
    let s=ruas(X(-B),Y(0),X(B),Y(0),'#dfe7e3')+ruas(X(0),Y(-B),X(0),Y(B),'#dfe7e3')+(k?isi(`M${X(-2)} ${Y(0)}L${X(0)} ${Y(2)}L${X(2)} ${Y(0)}L${X(0)} ${Y(-2)}Z`,MUDA):'')+t.map(([a,b])=>titik(X(a),Y(b),2.1,'var(--green)','opacity=".6"')).join('')
    s+=k?ruas(X(j),Y(2-Math.abs(j)),X(j),Y(Math.abs(j)-2),'var(--rust)','style="stroke-width:3.5"'):ruas(X(j),Y(B),X(j),Y(-B),'var(--rust)','style="stroke-width:3.5"')
    s+=[-B,-B/2,0,B/2,B].map(v=>teks(X(v),194,num(v))+teks(66,Y(v)+4.5,num(v),'var(--quiet)','end')).join('')+teks(10,14,'X − Y','var(--quiet)','start')
    return [svg(W,200,s,`${k?'Seragam':'Normal'}. Jumlah ${num(j)}, simpangan baku selisih ${num(sd)}`)+hint('X + Y')+metrics(['Simpangan baku selisih',num(sd),`kalau jumlahnya ${num(j)}`],['Kovarians','0','jumlah dan selisih']),k?`Kalau jumlahnya ${num(j)}, selisihnya seragam dari ${num(Math.abs(j)-2)} sampai ${num(2-Math.abs(j))}. Rentangnya berubah kalau jumlahnya berubah.`:'Selisihnya mengikuti N(0, 2), berapa pun jumlahnya. Simpangan bakunya √2, sekitar 1,41.']
  }]
})

define('sampel','7.5',6,'Rata-rata dan varians','Apakah rata-rata sampel memberi petunjuk tentang variansnya?','Setiap titik adalah satu sampel berisi 5 angka. Letak mendatarnya rata-rata sampel, dan letak tegaknya varians sampel. Kelima angka itu diambil dari distribusi dengan rata-rata 1 dan varians 1. Ganti distribusinya, lalu bandingkan pola titiknya.',[
  [{k:0},'Data Normal','Menurut hitungan, korelasinya nol. Untuk data Normal, rata-rata dan varians sampelnya bahkan saling bebas.','Ganti ke Eksponensial'],
  [{k:1},'Data Eksponensial','Titiknya cenderung naik ke kanan. Sampel dengan angka yang sangat besar punya rata-rata dan varians yang besar.','Ambil sampel baru'],
  [{k:1,act:'ulang'},'Sampel baru','Korelasi dari 300 titik ini berubah sedikit. Menurut hitungan, nilainya sekitar 0,69.']
],()=>{
  const ambil=()=>[()=>1+acakZ(),()=>acakE(1)].map(f=>seq(300,()=>{const x=seq(5,f),m=rerata(x);return [m,sum(x.map(v=>(v-m)**2))/4]}))
  let data=ambil()
  return [pick('k','Asal data',['N(1, 1)','Expo(1)'])+button('ulang','Ambil 300 sampel lagi'),({k},aksi)=>{
    if(aksi)data=ambil()
    const t=data[k],r=korel(t.map(a=>a[0]),t.map(a=>a[1])),X=skalaX(-.5,3,36,16),Y=skalaY(5,160,24),luar=t.filter(([a,b])=>a>3||a<-.5||b>5).length
    const s=t.map(([a,b])=>titik(X(batas(a,-.5,3)),Y(Math.min(5,b)),2.6,k?'var(--rust)':'var(--green)','opacity=".6"')).join('')+sumbu(X,160,[0,1,2,3])+ruas(X(-.5),160,X(3),160,'#879b98')+[1,2,3,4,5].map(v=>teks(30,Y(v)+4.5,v,'var(--quiet)','end')).join('')+teks(10,12,'Varians sampel','var(--quiet)','start')
    return [svg(W,184,s,`300 sampel. Korelasi rata-rata dan varians sampel ${num(r)}`)+hint('Rata-rata sampel')+metrics(['Korelasi 300 titik',num(r)],['Menurut hitungan',k?'0,69':'0']),`${k?'Angka Eksponensial yang besar menaikkan rata-rata dan varians sekaligus. Untuk sampel berisi 5 angka, rumus memberi kovarians 2/5. Dibagi kedua simpangan baku, √(1/5) dan √1,7, korelasinya sekitar 0,69.':'Kalau semua data digeser dengan angka yang sama, rata-ratanya berubah tapi variansnya tetap.'}${luar?` Ada ${luar} titik di luar gambar, ditaruh di tepi.`:''}`]
  }]
})

define('campur','7.5',7,'Campur dua angka','Bagaimana membuat pasangan yang berkorelasi?','Ada 300 pasang angka X dan Y yang saling bebas. Z sama dengan X, dan W adalah campuran ρX + √(1 − ρ²)Y. Geser ρ dan lihat titiknya bergerak.',[
  [{r:0},'ρ = 0','W sama dengan Y, jadi Z dan W saling bebas.','Naikkan ρ ke 0,6'],
  [{r:.6},'ρ = 0,6','W = 0,6X + 0,8Y. Titiknya mulai condong ke kanan atas, dan varians W tetap 1.','Naikkan ρ ke 1'],
  [{r:1},'ρ = 1','Y tidak dipakai lagi. W sama dengan X, jadi semua titik ada di satu garis.','Ubah ρ jadi −0,6'],
  [{r:-.6},'ρ = −0,6','Pengali X menjadi negatif, sedangkan pengali Y tetap 0,8. Titiknya condong ke kanan bawah.']
],()=>{
  const ambil=()=>seq(300,()=>[acakZ(),acakZ()])
  let data=ambil()
  return [range('r','ρ',-1,1,0,'',.1)+button('ulang','Ambil 300 pasang lagi'),({r},aksi)=>{
    if(aksi)data=ambil()
    r=+r.toFixed(1)
    const tau=Math.sqrt(Math.max(0,1-r*r)),t=data.map(([x,y])=>[x,r*x+tau*y]),c=korel(t.map(a=>a[0]),t.map(a=>a[1])),X=v=>158+28*v,Y=v=>94-24*v,dalam=t.filter(a=>Math.abs(a[0])<=3.5&&Math.abs(a[1])<=3.5)
    const s=ruas(X(-3.5),Y(0),X(3.5),Y(0),'#dfe7e3')+ruas(X(0),Y(-3.4),X(0),Y(3.4),'#dfe7e3')+dalam.map(([a,b])=>titik(X(a),Y(b),2.6,'var(--green)','opacity=".65"')).join('')+[-3,-2,-1,0,1,2,3].map(v=>teks(X(v),196,num(v))).join('')+[-2,0,2].map(v=>teks(42,Y(v)+4.5,num(v),'var(--quiet)','end')).join('')+teks(10,14,'W','var(--quiet)','start')
    return [svg(W,202,s,`Korelasi yang diminta ${num(r)}. Korelasi 300 titik ${num(c)}`)+hint('Z')+metrics(['Korelasi yang diminta',num(r)],['Korelasi 300 titik',num(c)]),`√(1 − ρ²) ${kira(tau)}, jadi W ${kira(tau).slice(0,1)} ${num(r)}X + ${num(tau)}Y. Sebelum dibulatkan, kuadrat kedua pengalinya berjumlah 1, jadi varians W tetap 1.${300-dalam.length?` Ada ${300-dalam.length} titik di luar gambar.`:''}`]
  }]
})

// ---------------------------------------------------------------- 7.6
define('anabeni','7.6',0,'Ana dan Beni','Dibagi 100 hari atau 25 hari hujan?','Pilih orang dan pertanyaannya. Sel jingga adalah hari yang dihitung. Sel hijau adalah semua hari yang menjadi pembaginya.',[
  [{o:0,q:0},'Hujan dan terlambat','Ana terlambat di 5 hari hujan. Pembaginya semua 100 hari. Ini peluang dari distribusi bersama.','Tanya terlambat saja'],
  [{o:0,q:1},'Terlambat, tanpa melihat cuaca','Jumlahkan keterlambatan di hari hujan dan di hari tanpa hujan, 5 + 3 = 8 kali. Pembaginya masih 100. Ini peluang marginal.','Tanya kalau hujan'],
  [{o:0,q:2},'Terlambat kalau hujan','Sekarang pembaginya hanya 25 hari hujan. Ini peluang bersyarat, dan hasilnya 20%.','Ganti ke Beni'],
  [{o:1,q:2},'Beni saat hujan','Jumlah hari hujan dan jumlah terlambatnya sama dengan Ana. Tapi Beni hanya terlambat di 2 hari hujan, yaitu 8%.']
],()=>[pick('o','Orang',['Ana','Beni'])+pick('q','Peluang yang dicari',['Hujan dan terlambat','Terlambat','Terlambat kalau hujan']),({o,q})=>{
  const b=o?2:5,isi3=[[b,25-b,25],[8-b,67+b,75],[8,92,100]],kol=[142,212,280],x0=[108,177,248],lebar=[65,67,60],y=i=>34+38*i
  const pembilang=q===1?[2,0]:[0,0],pembagi=q===2?[0,2]:[2,2],atas=isi3[pembilang[0]][pembilang[1]],bawah=isi3[pembagi[0]][pembagi[1]]
  const warna=(i,j)=>i===pembilang[0]&&j===pembilang[1]?'#f6c6a4':i===pembagi[0]&&j===pembagi[1]?'#a9d9c8':'#f1f5f3'
  let s=['Terlambat','Tepat','Total'].map((t,j)=>teks(kol[j],22,t)).join('')
  s+=isi3.map((r,i)=>teks(10,y(i)+22,['Hujan','Tidak hujan','Total'][i],'var(--deep)','start')+r.map((v,j)=>kotak(x0[j],y(i),lebar[j],34,warna(i,j),'rx="5"')+`<text x="${kol[j]}" y="${y(i)+22}" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="${warna(i,j)==='#f1f5f3'?500:700}">${v}</text>`).join('')).join('')
  const nama=['Distribusi bersama','Distribusi marginal','Distribusi bersyarat'][q]
  return [svg(W,152,s,`${o?'Beni':'Ana'}. ${atas} dibagi ${bawah} sama dengan ${tulisP(atas/bawah)}`)+hint('Banyak hari di catatan '+(o?'Beni':'Ana'))+metrics(['Peluang',pct(atas/bawah),`${atas} dari ${bawah}`],['Berasal dari',nama]),`${atas} ÷ ${bawah} = ${pct(atas/bawah)}. ${q===0?'Kedua kejadian harus terjadi di hari yang sama.':q===1?`Delapan hari itu terdiri dari ${b} hari hujan dan ${8-b} hari tanpa hujan.`:'Hari tanpa hujan tidak ikut dihitung.'}`]
}])

// ---------------------------------------------------------------- 7.7
const ISI=seq(6,a=>seq(6-a,b=>[a,b,5-a-b])).flat()
define('bola','7.7',0,'Lempar lima bola','Apakah simulasinya mendekati 4,12%?','Satu putaran berarti lima bola dilempar. Setiap batang adalah satu kemungkinan isi kotak A, B, dan C. Batang jingga adalah isi 2, 0, dan 3. Titik hitam menunjukkan perkiraan tinggi batang dari peluang teoretisnya.',[
  [{},'Satu putaran','Contoh ini kita pilih sendiri. Kotak A berisi 2 bola, B kosong, dan C berisi 3.','Coba 1.000 putaran'],
  [{act:'ribu'},'Seribu putaran','Menurut hitungan, sekitar 41 dari 1.000 putaran memberi isi 2, 0, dan 3. Hasil acaknya tidak harus tepat 41.','Coba 10.000 putaran'],
  [{act:'puluh'},'Sepuluh ribu putaran','Menurut hitungan, sekitar 412 putaran cocok. Dengan putaran sebanyak ini, batangnya biasanya lebih dekat ke titik hitam.']
],()=>{
  const lempar=()=>{const x=[0,0,0];for(let i=0;i<5;i++)x[randomInt(3)]++;return x}
  return [button('ribu','1.000 putaran')+button('puluh','10.000 putaran','')+button('satu','Satu putaran',''),(_,aksi)=>{
    const n={ribu:1000,puluh:10000}[aksi]
    if(!n){
      const x=aksi?lempar():[2,0,3],cocok=x[0]===2&&!x[1]
      const s=x.map((m,i)=>{const a=14+100*i;return `<path d="M${a} 34V112H${a+88}V34" fill="none" stroke="var(--deep)" stroke-width="2.4" stroke-linejoin="round"/>`+seq(m,j=>titik(a+17+27*(j%3),99-25*Math.floor(j/3),10.5,cocok?'var(--rust)':HIJAU)).join('')+teks(a+44,22,'Kotak '+'ABC'[i],'var(--deep)','middle',TEBAL)+teks(a+44,131,m+' bola')}).join('')
      return [svg(W,138,s,`Isi kotak A, B, dan C adalah ${x.join(', ')}`)+metrics(['Isi A, B, C',x.join(', ')],['Cocok dengan 2, 0, 3',cocok?'Ya':'Tidak']),`${x.join(' + ')} = 5 bola. Satu putaran hanya bisa cocok atau tidak cocok, jadi kita perlu lebih banyak putaran.`]
    }
    const h=ISI.map(()=>0)
    for(let i=0;i<n;i++){const x=lempar();h[ISI.findIndex(v=>v[0]===x[0]&&v[1]===x[1])]++}
    const teori=ISI.map(v=>multi(v,[1/3,1/3,1/3])),q=ISI.findIndex(v=>v[0]===2&&!v[1]),x=i=>18+13.1*i+4*ISI[i][0],Y=skalaY(Math.max(...teori,...h.map(v=>v/n))*1.08,136,26)
    const s=h.map((v,i)=>batang(x(i),136,Y(v/n),10,i===q?'var(--rust)':'#9fcfc0','rx="1"')+titik(x(i),Y(teori[i]),2.5,'var(--deep)','stroke="#fff" stroke-width=".8"')).join('')+ruas(10,136,W-10,136,'#879b98')+seq(6,a=>{const m=ISI.map((v,i)=>v[0]===a?x(i):0).filter(Boolean);return teks(rerata(m),154,a)}).join('')+teks(W-10,14,'● peluang teoretis','var(--deep)','end')
    return [svg(W,160,s,`${number(n)} putaran. Isi 2, 0, 3 muncul ${number(h[q])} kali`)+hint('Banyak bola di kotak A. Di setiap kelompok, isi B naik dari 0.')+metrics(['Isi 2, 0, 3',number(h[q])+' kali','dari '+number(n)],['Persentase',pct(h[q]/n),'menurut hitungan 4,12%']),`${number(h[q])} ÷ ${number(n)} = ${pct(h[q]/n)}. Selisihnya ${num(Math.abs(h[q]/n-10/243)*100)} poin persentase dari hitungan 4,12%.`]
  }]
})

define('rataan','7.7',4,'Rata-rata berjalan','Apakah rata-ratanya makin stabil?','Garis menunjukkan rata-rata dari semua angka sejauh ini. Hijau untuk Normal baku dan jingga untuk Cauchy. Setiap perubahan mengambil angka acak yang baru.',[
  [{n:100},'Seratus angka','Kedua garis dimulai dari satu angka, lalu setiap angka baru ikut dirata-rata.','Ambil 1.000 angka'],
  [{n:1000},'Seribu angka','Garis Normal biasanya mendekati 0. Garis Cauchy bisa melompat jauh saat muncul satu angka yang sangat besar.','Ambil 10.000 angka'],
  [{n:10000},'Sepuluh ribu angka','Simpangan baku rata-rata Normal sekarang 0,01. Distribusi rata-rata Cauchy tetap sama dengan distribusi satu angkanya.']
],()=>[choose('n','Banyak angka',[[100,'100'],[1000,'1.000'],[10000,'10.000']],100)+button('ulang','Ambil angka baru'),({n})=>{
  const buat=f=>{let s=0;const a=[];for(let i=1;i<=n;i++){s+=f();if(i===1||i%(n/100)===0)a.push([i,s/i])}return a}
  const a=buat(acakZ),b=buat(()=>acakZ()/acakZ()),X=skalaX(0,n,32,22),Y=v=>86-18*v
  const lukis=t=>'M'+t.map(([i,v])=>P(X(i))+' '+P(Y(batas(v,-3.5,3.5)))).join('L'),luar=[['Normal',a],['Cauchy',b]].filter(([,t])=>t.some(v=>Math.abs(v[1])>3.5)).map(v=>v[0])
  const s=[-3,0,3].map(v=>ruas(X(0),Y(v),X(n),Y(v),v?'#e3eae6':'#879b98')+teks(26,Y(v)+4.5,num(v),'var(--quiet)','end')).join('')+lekuk(lukis(b),'var(--rust)')+lekuk(lukis(a))+[0,n/2,n].map(v=>teks(X(v),172,number(v))).join('')+teks(10,13,'Cauchy','var(--rust)','start',TEBAL)+teks(W-10,13,'Normal','var(--green)','end',TEBAL)
  const u=a[a.length-1][1],v=b[b.length-1][1]
  return [svg(W,178,s,`Setelah ${number(n)} angka, rata-rata Normal ${num(u,3)} dan rata-rata Cauchy ${num(v,3)}`)+hint('Banyak angka yang sudah dirata-rata')+metrics(['Rata-rata Normal',num(u,3)],['Rata-rata Cauchy',num(v,3)]),`Menurut rumus, simpangan baku rata-rata Normal 1/√${number(n)} = ${num(1/Math.sqrt(n),3)}. Cauchy tidak punya simpangan baku.${luar.length?` Bagian garis ${luar.join(' dan ')} di luar gambar ditaruh di tepi.`:''}`]
}])
}

if(typeof document!=='undefined')init()
