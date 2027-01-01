'use strict'
// Chapter 5. Areas, thresholds and waiting times. Everything stays inside this block.
{
const JINGGA='#e9955f',HIJAU='#48aa90',MUDA='#dcefe7',ABU='#d9e0dd'
const W=316

// Numbers. Minus signs use the proper character and never print -0.
const num=(x,d=2)=>number(+x.toFixed(d)||0,d).replace('-','−')
const P=x=>+x.toFixed(2)
const batas=(x,a,b)=>Math.min(b,Math.max(a,x))
const acakU=()=>{let u=0;while(!u)u=Math.random();return u}
const acakExpo=()=>-Math.log(acakU())
const acakZ=()=>Math.sqrt(-2*Math.log(acakU()))*Math.cos(2*Math.PI*Math.random())

// Standard Normal. The tail is computed directly so small areas stay accurate.
const phi=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI)
const ekorSeri=z=>{
  let s=z,t=z
  for(let k=3;t>1e-17*s;k+=2){t*=z*z/k;s+=t}
  return .5-phi(z)*s
}
const ekor=z=>z<0?1-ekor(-z):z===0?.5:z<5?ekorSeri(z):phi(z)/z*(1-1/z**2+3/z**4-15/z**6)
const Phi=z=>ekor(-z)

// Distributions used on several pages.
const logistic={f:x=>Math.exp(-Math.abs(x))/(1+Math.exp(-Math.abs(x)))**2,F:x=>1/(1+Math.exp(-x)),Q:u=>Math.log(u/(1-u))}
const rayleigh={f:x=>x>0?x*Math.exp(-x*x/2):0,F:x=>x>0?-Math.expm1(-x*x/2):0,Q:u=>Math.sqrt(-2*Math.log1p(-u))}
const NB=Math.log(.5)/Math.log(1-.6**4)
const ujian={
  F:x=>x<=0?0:x>=100?1:1-(1-(x/100)**4)**NB,
  f:x=>x<=0||x>=100?0:NB*(1-(x/100)**4)**(NB-1)*4*(x/100)**3/100,
  Q:u=>100*(1-(1-u)**(1/NB))**.25
}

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
const teks=(x,y,s,warna='var(--quiet)',jangkar='middle',o='')=>`<text x="${P(x)}" y="${P(y)}" font-size="13" text-anchor="${jangkar}" fill="${warna}" ${o}>${esc(s)}</text>`
// Keep a label inside the picture when its line is close to an edge.
const label=(x,y,s,warna='var(--rust)')=>{
  const w=String(s).length*3.7+4
  return teks(batas(x,w,W-w),y,s,warna,'middle','font-weight="650"')
}
const sumbu=(X,y,ticks,tulis=v=>num(v))=>ruas(X(ticks[0]),y,X(ticks[ticks.length-1]),y,'#879b98')+ticks.map(v=>ruas(X(v),y,X(v),y+4,'#879b98')+teks(X(v),y+18,tulis(v))).join('')

// A density above its CDF. The same x is marked in both pictures.
const duaKurva=({f,F,lo,hi,top,x,ticks,singgung=false,dariKiri=false,nama='',satuan=''})=>{
  const X=skalaX(lo,hi,34,12),A=skalaY(top,92,24),B=skalaY(1,188,122),p=F(x),g=f(x),px=X(x),py=B(p)
  let s=isi(daerah(f,lo,hi,X,A),MUDA)+isi(daerah(f,lo,x,X,A),JINGGA)+lekuk(garis(f,lo,hi,X,A))+ruas(X(lo),92,X(hi),92,'#879b98')
  s+=ruas(X(lo),122,X(hi),122,ABU,PUTUS)+sumbu(X,188,ticks)+teks(30,127,'1','var(--quiet)','end')+teks(30,192,'0','var(--quiet)','end')
  s+=lekuk(garis(F,lo,hi,X,B),'var(--deep)')
  s+=ruas(px,18,px,188,'var(--rust)',PUTUS)
  if(dariKiri)s+=ruas(X(lo),py,px,py)+isi(`M${P(px-5)} 179h10l-5 8z`,'var(--rust)')
  else s+=ruas(X(lo),py,px,py,'var(--rust)',PUTUS)
  if(singgung){
    // Stop the tangent at the frame so it never covers the axis labels.
    const d=(hi-lo)*.09,a=Math.max(lo,x-Math.min(d,g>0?p/g:d)),b=Math.min(hi,x+Math.min(d,g>0?(1.08-p)/g:d))
    s+=ruas(X(a),B(p+g*(a-x)),X(b),B(p+g*(b-x)),'var(--rust)','stroke-linecap="round" style="stroke-width:3.4"')
  }
  s+=titik(px,py,4.5,'var(--rust)','stroke="#fff" stroke-width="1.5"')
  s+=teks(px>W-54?40:W-12,14,'PDF','var(--green)',px>W-54?'start':'end','font-weight="650"')+teks(px>W-54?40:W-12,112,'CDF','var(--deep)',px>W-54?'start':'end','font-weight="650"')
  s+=label(px,13,(satuan?'':'x = ')+num(x,1)+satuan)
  return svg(W,210,s,`${nama}. Luas PDF sampai ${num(x,1)} adalah ${num(p,4)}, sama dengan tinggi CDF`)
}

// ---------------------------------------------------------------- 5.1
define('panah','5.1',0,'Anak panah','Berapa bagian papan yang berwarna jingga?','Pilih dua jarak dari pusat papan. Daerah di antara keduanya berwarna jingga di papan dan di kurva. Setelah itu lempar 100 anak panah acak.',[
  [{a:0,b:.5},'Setengah meter pertama','Jari-jari lingkaran jingga separuh jari-jari papan. Luasnya hanya seperempat papan, karena ½ × ½ = ¼. Jadi peluang mengenainya 25%.','Pindah ke cincin luar'],
  [{a:.5,b:1},'Lebarnya sama, peluangnya beda','Cincin luar juga selebar setengah meter, tetapi tempatnya jauh lebih luas. Kurvanya lebih tinggi di sana.','Lempar 100 anak panah'],
  [{a:.5,b:1,act:'lempar'},'Cocokkan dengan lemparan acak','Setiap titik adalah satu anak panah acak. Hitung bagian yang jatuh di cincin jingga, lalu bandingkan dengan 75%. Hasil acaknya bisa sedikit berbeda.']
],()=>{
  let panah=[]
  return [range('a','Jarak pertama',0,1,0,' m',.05)+range('b','Jarak kedua',0,1,.5,' m',.05)+button('lempar','Lempar 100 anak panah'),({a,b},aksi)=>{
    if(aksi==='lempar')panah=seq(100,()=>[Math.sqrt(acakU()),2*Math.PI*Math.random()])
    const lo=Math.min(a,b),hi=Math.max(a,b),p=hi*hi-lo*lo,R=62,cx=70,cy=78
    const kena=panah.filter(([r])=>r>lo&&r<=hi).length
    const lingkar=r=>r>0?`M${P(cx-R*r)} ${cy}a${P(R*r)} ${P(R*r)} 0 1 0 ${P(2*R*r)} 0a${P(R*r)} ${P(R*r)} 0 1 0 ${P(-2*R*r)} 0Z`:''
    const X=x=>164+138*x,Y=skalaY(2,140,24),f=x=>2*x
    let s=titik(cx,cy,R,MUDA,'stroke="var(--green)" stroke-width="2"')+isi(hi>lo?lingkar(hi)+lingkar(lo):'',JINGGA,'fill-rule="evenodd"')
    s+=[.25,.5,.75].map(r=>titik(cx,cy,R*r,'none','stroke="#8fb9ab" stroke-width="1"')).join('')+titik(cx,cy,2,'var(--deep)')
    s+=panah.map(([r,t])=>titik(cx+R*r*Math.cos(t),cy+R*r*Math.sin(t),2.1,r>lo&&r<=hi?'#7a2c10':'#4d7f73')).join('')
    s+=teks(cx,160,'Papan dari depan')
    s+=isi(daerah(f,0,1,X,Y,1),MUDA)+isi(daerah(f,lo,hi,X,Y,1),JINGGA)+lekuk(garis(f,0,1,X,Y,1))+sumbu(X,140,[0,.5,1])
    s+=ruas(X(0),24,X(0),140,'#879b98')+teks(X(0)-5,29,'2','var(--quiet)','end')+teks(X(0)-5,86,'1','var(--quiet)','end')+teks(X(0)+8,20,'PDF, f(x) = 2x','var(--green)','start')
    const gambar=svg(W,166,s,`Papan dan kurva PDF. Bagian jarak ${num(lo)} sampai ${num(hi)} meter punya luas ${num(p,4)}`)
    const kedua=panah.length?['Dari 100 lemparan',kena+' kena']:['Lebar cincin',num(hi-lo)+' m']
    let kata=hi===lo?'Kedua jaraknya sama, jadi daerahnya hanya berupa garis. Garis tidak punya luas, dan peluangnya nol.':lo===0?`Luas lingkaran sebanding dengan kuadrat jari-jarinya. Di sini bagian jingga menutupi ${num(hi)} × ${num(hi)} = ${num(p,4)} dari seluruh papan. Itu sebabnya peluangnya ${pct(p)}. Bagian jingga di bawah garis menunjukkan peluang yang sama.`:`Kurangi luas lingkaran besar dengan luas lingkaran kecil di tengah. Bagian papan yang tersisa adalah ${num(hi)}² − ${num(lo)}² = ${num(p,4)}. Itu sama dengan ${pct(p)} dari seluruh papan.`
    if(a>b)kata='Jarak pertama lebih besar, jadi kita baca dari yang kecil dulu. '+kata
    if(panah.length&&hi>lo)kata+=` Di putaran acak ini ${kena} dari 100 anak panah mendarat di daerah jingga.`
    return [gambar+hint('Jarak dari pusat dalam meter')+metrics(['Peluang',pct(p)],kedua),kata]
  }]
})

define('tanjakan','5.1',4,'PDF dan CDF','Satu nilai x, dua gambar','Pilih kurva dan geser x. Luas jingga di gambar atas dan tinggi titik di gambar bawah selalu menunjukkan angka yang sama, yaitu peluang sampai x. Garis tebal di titik itu menunjukkan kemiringan CDF, dan angkanya sama dengan tinggi PDF di x.',[
  [{k:0,x:0},'Tepat di tengah','Kurva Logistic simetris. Separuh luasnya ada di kiri nol, jadi titik di CDF berada di ketinggian 0,5.','Geser ke 2'],
  [{k:0,x:2},'CDF mulai landai','Di x = 2 PDF sudah rendah. CDF masih naik, tetapi kenaikannya jauh lebih pelan.','Ganti ke Rayleigh'],
  [{k:1,x:2},'Rayleigh mulai dari nol','Nilai Rayleigh selalu positif. Bagian yang belum berwarna jingga adalah peluang nilainya lebih dari 2.']
],()=>[pick('k','Kurva',['Logistic','Rayleigh'])+range('x','Nilai x',-4,4,0,'',.1),({k,x})=>{
  const d=k?rayleigh:logistic,p=d.F(x),g=d.f(x)
  const gambar=duaKurva({...d,lo:-5,hi:5,top:k?.66:.27,x,ticks:[-4,-2,0,2,4],singgung:true,nama:k?'Rayleigh':'Logistic'})
  let kata=k&&x<=0?'Rayleigh tidak punya nilai di bawah nol. Luasnya masih nol, dan CDF masih mendatar.':`Tinggi PDF di sini ${num(g,3)}. Kalau x bergeser 0,1, CDF naik kira-kira ${num(g,3)} × 0,1 = ${num(g*.1,4)}.`
  if(k&&x>0)kata+=` Peluang nilainya lebih dari ${num(x,1)} adalah ${pct(1-p)}.`
  if(!k&&x!==0)kata+=` Peluang di antara ${num(-Math.abs(x),1)} dan ${num(Math.abs(x),1)} adalah ${pct(2*d.F(Math.abs(x))-1)}.`
  return [gambar+metrics(['Luas sampai x',pct(p)],['Tinggi PDF',num(g,3),'kemiringan CDF']),kata]
}])

// ---------------------------------------------------------------- 5.2
define('penggaris','5.2',0,'Penggaris','Peluang dibaca dari panjang','Geser letak dan panjang bagian yang kamu pilih. Peluangnya hanya berubah kalau panjangnya berubah.',[
  [{c:0,p:12},'12 cm pertama','Penggaris ini panjangnya 30 cm. Bagian jingga panjangnya 12 cm. Semua bagian yang sama panjang punya peluang yang sama, jadi peluang jarimu menunjuk bagian jingga 12/30 = 40%.','Pindah ke ujung lain'],
  [{c:18,p:12},'Letaknya pindah','Bagian jingga sekarang ada di ujung kanan. Panjangnya masih 12 cm, jadi peluangnya tetap.','Tunjuk 100 titik'],
  [{c:18,p:12,act:'tunjuk'},'Titik acak di penggaris','Seratus titik ditunjuk secara acak. Menurut model, sekitar 40 titik jatuh di daerah jingga. Hasil acaknya bisa lebih atau kurang.']
],()=>{
  let acak=[]
  return [range('c','Mulai dari',0,30,0,' cm')+range('p','Panjang bagian',0,30,12,' cm')+button('tunjuk','Tunjuk 100 titik'),({c,p},aksi)=>{
    if(aksi==='tunjuk')acak=seq(100,()=>[30*Math.random(),Math.random()])
    const d=Math.min(30,c+p),L=d-c,X=skalaX(0,30),kena=acak.filter(([x])=>x>c&&x<=d).length
    let s=teks(16,16,'PDF setinggi 1/30 di semua tempat','var(--green)','start')
    s+=kotak(X(0),28,X(30)-X(0),62,MUDA)+kotak(X(c),28,X(d)-X(c),62,JINGGA)+jalur(`M${X(0)} 90V28H${X(30)}V90`,'fill="none" stroke="var(--green)" stroke-width="2.4"')
    s+=acak.map(([x,y])=>titik(X(x),35+48*y,2.2,x>c&&x<=d?'#7a2c10':'#4d7f73')).join('')
    s+=kotak(X(0),94,X(30)-X(0),34,'#f6e3b4','rx="3" stroke="#c39a45"')
    s+=seq(31,i=>ruas(X(i),94,X(i),i%5?100:105,'#8a6a25','style="stroke-width:1.1"')).join('')+seq(7,i=>teks(batas(X(i*5),24,W-25),121,i*5,'#5e4714')).join('')
    if(L>0&&!acak.length)s+=label(X(c+L/2),64,num(L)+' cm','#5a210b')
    const kedua=acak.length?['Dari 100 titik',kena+' kena']:['Panjang bagian',num(L)+' cm']
    let kata=L>0?`Lebar ${num(L)} cm dikali tinggi 1/30 memberi ${num(L)}/30 = ${num(L/30,3)}.`:'Bagian ini tidak punya panjang, jadi peluangnya nol.'
    if(c+p>30)kata+=` Penggaris berakhir di 30 cm, jadi hanya ${num(L)} cm yang ikut dihitung.`
    if(acak.length&&L>0)kata+=` Kali ini ${kena} dari 100 titik jatuh di daerah jingga.`
    return [svg(W,134,s,`Penggaris 30 cm. Bagian dari ${num(c)} sampai ${num(d)} cm berwarna jingga`)+metrics(['Peluang',pct(L/30)],kedua),kata]
  }]
})

define('skala','5.2',5,'Geser dan skala','Mengubah angkanya atau mengubah kurvanya?','Mulai dari U di antara 0 dan 1. Pilih apa yang diubah, lalu atur pengali dan tambahannya. Periksa luas daerah jingga.',[
  [{m:0,k:1,s:0},'Uniform baku','U ada di antara 0 dan 1. Lebarnya 1 dan tingginya 1, jadi luasnya satu.','Hitung 3U + 1'],
  [{m:0,k:3,s:1},'Angkanya yang diubah','Semua nilai U dikali 3 lalu ditambah 1. Kotaknya melebar tiga kali. Supaya luasnya tetap satu, tingginya turun menjadi sepertiga.','Ubah kurvanya'],
  [{m:1,k:3,s:1},'Sekarang kurvanya yang diubah','Tinggi kurva dikali 3 lalu ditambah 1. Tingginya tidak pernah kembali ke nol, jadi luasnya tidak ada habisnya.']
],()=>[pick('m','Yang diubah',['Angka U','Tinggi PDF'])+range('k','Kalikan dengan',1,4,1,'',.5)+range('s','Lalu tambah',0,3,0,'',.5),({m,k,s:g})=>{
  const lo=-.6,hi=7.6,X=skalaX(lo,hi),top=m?Math.max(1,k+g)*1.08:1.08,Y=skalaY(top,138,26),blok=(a,b,h,w,o='')=>kotak(X(a),Y(h),X(b)-X(a),Y(0)-Y(h),w,o)
  let s
  if(m){
    s=(g>0?blok(lo,hi,g,JINGGA):'')+blok(0,1,k+g,JINGGA)+lekuk(`M${P(X(lo))} ${P(Y(g))}H${P(X(0))}V${P(Y(k+g))}H${P(X(1))}V${P(Y(g))}H${P(X(hi))}`)
  }else s=blok(g,g+k,1/k,JINGGA)+lekuk(`M${P(X(g))} ${P(Y(0))}V${P(Y(1/k))}H${P(X(g+k))}V${P(Y(0))}`)
  s+=jalur(`M${P(X(0))} ${P(Y(0))}V${P(Y(1))}H${P(X(1))}V${P(Y(0))}`,`fill="none" stroke="var(--deep)" stroke-width="1.6" ${PUTUS}`)
  s+=sumbu(X,138,[0,1,2,3,4,5,6,7])+teks(W-16,18,'Garis putus-putus adalah U','var(--deep)','end')
  const rumus=(v,a,b)=>`${a===1?'':num(a)}${v}${b?' + '+num(b):''}`
  const gambar=svg(W,162,s,m?`Kurva ${rumus('f',k,g)}`:`Uniform dari ${num(g)} sampai ${num(g+k)} dengan tinggi ${num(1/k,3)}`)
  if(m){
    const sah=g===0&&k===1
    return [gambar+metrics(['Tinggi baru',num(k)+' × tinggi lama'+(g?' + '+num(g):'')],['Luas',g?'Tak hingga':num(k)]),sah?'Kurvanya belum berubah. Luasnya masih satu.':g?`Di luar 0 sampai 1, tinggi kurvanya masih ${num(g)}. Daerah itu terus memanjang ke kiri dan ke kanan, jadi kurva ini tidak bisa menjadi PDF.`:`Lebarnya tetap 1, tetapi tingginya menjadi ${num(k)}. Luasnya ${num(k)}, padahal PDF harus punya luas satu.`]
  }
  return [gambar+metrics([rumus('U',k,g),`${num(g)} sampai ${num(g+k)}`],['Tinggi PDF',num(1/k,3)]),`${k>1?`Lebarnya ${num(k)} dan tingginya 1/${num(k)}. Hasil kalinya satu. Karena selangnya melebar ${num(k)} kali, tingginya harus dibagi ${num(k)}.`:'Lebar dan tingginya sama-sama 1, jadi luasnya satu.'} ${g?`Tambahan ${num(g)} hanya memindahkan letaknya.`:''}`.trim()]
}])

// ---------------------------------------------------------------- 5.3
define('persentil','5.3',0,'Nilai ujian','Dari persentil ke nilai ujian','Sebaran nilainya contoh buatan. Geser persentil, misalnya 79% untuk angka undian 0,79. Ikuti garis dari sumbu kiri ke kurva CDF, lalu turun ke nilai ujiannya.',[
  [{u:50},'Siswa yang ada di tengah','Sebaran nilai ini contoh buatan, dengan nilai tengah 60. Di gambar bawah, mulai dari ketinggian 0,5 atau persentil 50%. Garisnya menyentuh kurva, lalu turun ke nilai 60.','Cari posisi Fred'],
  [{u:79},'Fred mendapat 72','Fred ada di persentil 79%, sama dengan ketinggian 0,79. Garisnya turun ke nilai 72. Luas jingga di gambar atas adalah bagian siswa dengan nilai di bawah Fred.','Naik ke 95%'],
  [{u:95},'Lima persen teratas','Untuk mengungguli 95% siswa, nilainya harus sekitar 82. Kurva CDF sudah landai, jadi persentil naik pelan di sini.']
],()=>[range('u','Persentil',1,99,50,'%'),({u})=>{
  const x=ujian.Q(u/100)
  return [duaKurva({...ujian,lo:0,hi:100,top:.026,x,ticks:[0,20,40,60,80,100],dariKiri:true,nama:'Nilai ujian',satuan:' poin'})+hint('Bentuk sebaran nilai ini contoh buatan')+metrics(['Persentil',u+'%'],['Nilai ujian',num(x,1)]),`Ada ${u}% siswa dengan nilai di bawah ${num(x,1)}. Kalau komputer mengundi U = ${num(u/100)}, kita catat nilai ${num(x,1)}. Kalau diulang dengan banyak U, nilainya akan menumpuk di bagian CDF yang curam.`]
}])

define('pabrik','5.3',3,'Ubah angka acak','Uniform masuk, bentuk baru keluar','Pilih bentuk yang diinginkan dan banyak angkanya. Setiap angka U dimasukkan ke F⁻¹. Gambar atas menunjukkan U dan gambar bawah menunjukkan hasilnya.',[
  [{k:0,n:20,act:'undi'},'Mulai dengan 20 angka','Dua puluh angka acak masih terlihat berantakan. Baca contoh perhitungan angka pertama di bawah gambar.','Pakai 2.000 angka'],
  [{k:0,n:2000,act:'undi'},'Polanya mulai terlihat','Batang U hampir rata. Setelah diubah, angkanya menumpuk di sekitar nol dan mengikuti garis Logistic.','Ganti ke Rayleigh'],
  [{k:1,n:2000},'Angka yang sama, rumus yang berbeda','Angka U di atas tidak diundi ulang. Hanya rumus pengubahnya yang diganti, dan bentuk hasilnya ikut berubah.']
],()=>{
  let u=[]
  return [pick('k','Bentuk hasil',['Logistic','Rayleigh'])+choose('n','Banyak angka',[[20,'20'],[200,'200'],[2000,'2.000']],20)+button('undi','Undi ulang'),({k,n},aksi)=>{
    if(aksi==='undi'||u.length!==n)u=seq(n,acakU)
    const d=k?rayleigh:logistic,x=u.map(d.Q),lo=k?0:-6,hi=k?4:6,m=16,lebar=(hi-lo)/m
    const cu=seq(10,()=>0),cx=seq(m,()=>0)
    let luar=0
    u.forEach(v=>cu[Math.min(9,Math.floor(v*10))]++)
    x.forEach(v=>{const i=Math.floor((v-lo)/lebar);if(i<0||i>=m)luar++;else cx[i]++})
    const XU=skalaX(0,1),X=skalaX(lo,hi),tu=Math.max(...cu.map(c=>c/n*10),1.4),tx=Math.max(...cx.map(c=>c/n/lebar),(k?.61:.25)*1.12),A=skalaY(tu,66,20),B=skalaY(tx,184,112)
    let s=cu.map((c,i)=>kotak(XU(i/10)+1,A(c/n*10),XU(.1)-XU(0)-2,66-A(c/n*10),HIJAU,'rx="1.5"')).join('')+ruas(XU(0),A(1),XU(1),A(1),'var(--deep)',PUTUS)
    s+=sumbu(XU,66,[0,.5,1])+teks(16,13,'U sebelum diubah','var(--green)','start')
    s+=cx.map((c,i)=>kotak(X(lo+i*lebar)+1,B(c/n/lebar),X(lo+lebar)-X(lo)-2,184-B(c/n/lebar),JINGGA,'rx="1.5"')).join('')+lekuk(garis(d.f,lo,hi,X,B),'var(--deep)')
    s+=sumbu(X,184,k?[0,1,2,3,4]:[-6,-3,0,3,6])+teks(16,105,'Hasil F⁻¹(U)','var(--rust)','start')
    const med=k?d.Q(.5):0,a=u.filter(v=>v<.5).length,b=x.filter(v=>v<med).length
    const contoh=k?'akar dari −2 log(1 − U)':'log(U / (1 − U))'
    return [svg(W,206,s,`Histogram ${n} angka Uniform dan hasil ubahannya`)+hint('Angka acak baru dari browser'+(luar?` · ${luar} hasil di luar gambar`:''))+metrics(['U di bawah 0,5',pct(a/n,1)],[`Hasil di bawah ${num(med)}`,pct(b/n,1)]),`Angka pertama, U, sekitar ${num(u[0],3)}. Rumus ${contoh} memberi ${num(x[0],3)}. Komputer memakai U sebelum dibulatkan. Di kedua contoh ini F⁻¹ selalu naik, jadi urutan angkanya tidak pernah tertukar. Karena itu kedua persentase di atas sama.`]
  }]
})

define('sisaluas','5.3',5,'Luas di atas CDF','Satu luas, dua arah memotong','Daerah di antara CDF dan garis setinggi satu punya luas E(X). Pilih arah potongan dan tambah jumlahnya.',[
  [{k:0,a:0,n:5},'Potong tegak','Setiap potongan di jarak x setinggi P(X > x). Lima potongan sudah memberi perkiraan yang lumayan.','Pakai 25 potongan'],
  [{k:0,a:0,n:25},'Potongannya makin tipis','Bentuk potongan sekarang mengikuti kurva. Jumlah luasnya hampir sama dengan rata-rata jarak, yaitu dua pertiga meter.','Potong mendatar'],
  [{k:0,a:1,n:25},'Daerahnya sama','Sekarang setiap potongan mendatar sepanjang F⁻¹(p). Luas daerahnya tidak berubah, jadi jumlahnya menuju angka yang sama.']
],()=>[pick('k','Variabel',['Anak panah','Rayleigh'])+pick('a','Arah potongan',['Tegak','Mendatar'])+range('n','Banyak potongan',2,40,5),({k,a,n})=>{
  const F=k?rayleigh.F:x=>batas(x,0,1)**2,Q=k?rayleigh.Q:Math.sqrt,hi=k?4:1,E=k?Math.sqrt(Math.PI/2):2/3,X=skalaX(0,hi,30,16),Y=skalaY(1,158,20)
  const w=a?1/n:hi/n,isi1=seq(n,i=>{const c=(i+.5)*w;return a?Q(c):1-F(c)}),jumlah=sum(isi1)*w
  let s=kotak(X(0),Y(1),X(hi)-X(0),Y(0)-Y(1),'#f6f9f7')
  s+=isi1.map((v,i)=>a?kotak(X(0),Y((i+1)*w),X(Math.min(hi,v))-X(0),Y(0)-Y(w),i%2?JINGGA:'#f2b48c','stroke="#fff" stroke-width=".7"'):kotak(X(i*w),Y(1),X(w)-X(0),Y(1-v)-Y(1),i%2?JINGGA:'#f2b48c','stroke="#fff" stroke-width=".7"')).join('')
  s+=ruas(X(0),Y(1),X(hi),Y(1),'var(--quiet)',PUTUS)+lekuk(garis(F,0,hi,X,Y),'var(--deep)')+sumbu(X,158,k?[0,1,2,3,4]:[0,.25,.5,.75,1])+teks(25,25,'1','var(--quiet)','end')+teks(25,162,'0','var(--quiet)','end')+teks(W-20,148,'CDF','var(--deep)','end','font-weight="650"')
  const i=Math.floor(n/2),c=(i+.5)*w,satuan=k?'':' meter'
  return [svg(W,182,s,`Daerah di atas CDF dipotong ${a?'mendatar':'tegak'} menjadi ${n} bagian`)+metrics(['Jumlah luas potongan',num(jumlah,4)],['E(X)',num(E,4)]),`${a?`Potongan di ketinggian p = ${num(c,3)} panjangnya F⁻¹(p) = ${num(isi1[i],3)}${satuan}.`:`Potongan di x = ${num(c,3)} tingginya P(X > x) = ${num(isi1[i],3)}.`} Kalikan setiap potongan dengan tebal ${num(w,3)} lalu jumlahkan. Dengan angka sebelum pembulatan, selisih dari E(X) sekitar ${num(Math.abs(jumlah-E),4)}.${k?' Rayleigh masih punya sedikit nilai di atas 4, tetapi luasnya terlalu kecil untuk terlihat.':''}`]
}])

// ---------------------------------------------------------------- 5.4
define('nilaibaku','5.4',0,'Nilai baku','Berapa persen siswa yang nilainya lebih tinggi?','Atur rata-rata, simpangan baku, dan nilai yang kamu cari. Daerah jingga menunjukkan bagian siswa yang nilainya lebih tinggi menurut model Normal.',[
  [{m:70,s:8,x:70},'Mulai dari rata-rata','Nilaimu 86, tapi kita mulai dari 70 sebagai pembanding. Kurvanya simetris, jadi separuh siswa ada di atas 70 dan separuhnya di bawah.','Naik ke 78'],
  [{m:70,s:8,x:78},'Satu simpangan baku di atas','Nilai 78 berjarak 8 dari rata-rata. Itu tepat satu simpangan baku, jadi nilai bakunya 1.','Naik ke 86'],
  [{m:70,s:8,x:86},'Nilaimu 86','Jaraknya sekarang dua simpangan baku. Ekor jingga tinggal sekitar 2,3% dari seluruh siswa.','Simpangan baku jadi 12'],
  [{m:70,s:12,x:86},'Nilai yang sama, ujian yang berbeda','Simpangan bakunya naik dari 8 jadi 12, jadi nilai siswa lebih tersebar. Angka 86 sekarang hanya 1,33 simpangan baku di atas rata-rata, dan lebih banyak siswa yang melewatinya.']
],()=>[range('m','Rata-rata',50,80,70)+range('s','Simpangan baku',5,15,8)+range('x','Nilai yang dicari',40,100,86),({m,s:sd,x})=>{
  const lo=25,hi=115,X=skalaX(lo,hi),Y=skalaY(.083,140,26),f=v=>phi((v-m)/sd)/sd,z=(x-m)/sd,p=ekor(z)
  let s=isi(daerah(f,lo,hi,X,Y),MUDA)+isi(daerah(f,x,hi,X,Y),JINGGA)+lekuk(garis(f,lo,hi,X,Y,160))
  s+=ruas(X(m),Y(f(m)),X(m),140,'var(--green)',PUTUS)+ruas(X(x),22,X(x),140)+sumbu(X,140,[40,60,80,100])+ruas(X(lo),140,X(hi),140,'#879b98')
  s+=label(X(x),15,'z = '+num(z))
  const seribu=1000*p
  return [svg(W,164,s,`Kurva Normal dengan rata-rata ${m} dan simpangan baku ${sd}. Luas di atas ${x} adalah ${num(p,4)}`)+metrics(['Nilai baku',num(z)],['Di atas '+x,pct(p)]),`Hitung (${x} − ${m}) / ${sd} = ${num(z)}. ${z===0?'Nilainya tepat di rata-rata.':`Nilai ini ${num(Math.abs(z))} simpangan baku di ${z>0?'atas':'bawah'} rata-rata.`} Dari 1.000 siswa, ${seribu<.5?'hampir tidak ada':'kira-kira '+num(seribu,0)+' orang'} yang mendapat nilai lebih tinggi.`]
}])

define('pita','5.4',5,'Aturan 68–95–99,7','Berapa banyak yang ada di dekat rata-rata?','Geser jarak dari rata-rata dalam satuan simpangan baku. Undi 1.000 nilai untuk membandingkan peluang dengan hasil acak.',[
  [{k:1},'Satu simpangan baku','Ambil semua nilai yang jaraknya kurang dari satu simpangan baku. Daerahnya memuat sekitar 68% peluang.','Lebarkan jadi dua'],
  [{k:2},'Dua simpangan baku','Lebar daerahnya menjadi dua kali, tapi peluangnya cuma naik sekitar 27 poin persentase, dari 68% ke 95%. Kurvanya sudah lebih rendah di bagian tambahan itu.','Lebarkan jadi tiga'],
  [{k:3},'Tiga simpangan baku','Hampir semua nilai sudah masuk. Di luar daerah ini tinggal sekitar 3 dari 1.000 nilai.','Undi 1.000 nilai'],
  [{k:2,act:'undi'},'Cocokkan dengan undian','Daerah jingganya kembali ke dua simpangan baku. Batang menunjukkan 1.000 nilai Normal acak. Bandingkan bagian yang masuk ke daerah jingga dengan 95%.']
],()=>{
  let z=[]
  return [range('k','Jarak dari rata-rata',.5,3.5,1,' SD',.02)+button('undi','Undi 1.000 nilai'),({k},aksi)=>{
    if(aksi==='undi')z=seq(1000,acakZ)
    const X=skalaX(-4,4),Y=skalaY(.47,140,18),p=1-2*ekor(k)
    let s=isi(daerah(phi,-4,4,X,Y),MUDA)+isi(daerah(phi,-k,k,X,Y),JINGGA,z.length?'opacity=".45"':'')
    if(z.length){
      const w=.25,c=seq(32,()=>0)
      z.forEach(v=>{const i=Math.floor((v+4)/w);if(i>=0&&i<32)c[i]++})
      s+=c.map((v,i)=>{const h=v/1000/w,t=-4+(i+.5)*w;return kotak(X(t-w/2)+.8,Y(h),X(w)-X(0)-1.6,140-Y(h),Math.abs(t)<k?'#d97a42':HIJAU,'rx="1"')}).join('')
    }
    s+=lekuk(garis(phi,-4,4,X,Y,160))+ruas(X(-k),36,X(-k),140)+ruas(X(k),36,X(k),140)+sumbu(X,140,[-4,-3,-2,-1,0,1,2,3,4])
    const dalam=z.filter(v=>Math.abs(v)<k).length
    return [svg(W,164,s,`Kurva Normal baku. Luas di antara −${num(k)} dan ${num(k)} adalah ${num(p,4)}`)+hint('Jarak dari rata-rata dalam simpangan baku (SD)')+metrics(['Peluang di dalam',pct(p)],z.length?['Dari 1.000 undian',number(dalam)]:['Peluang di luar',pct(2*ekor(k))]),`Kalau rata-rata ujian 70 dan simpangan bakunya 8, daerah ini berisi nilai dari ${num(70-8*k,1)} sampai ${num(70+8*k,1)}. ${z.length?`Di undian ini ${number(dalam)} dari 1.000 nilai masuk ke daerah itu.`:'Kedua ekornya sama besar, jadi masing-masing berisi '+pct(ekor(k))+'.'}`]
  }]
})

// ---------------------------------------------------------------- 5.5
define('ingat','5.5',0,'Sisa waktu tunggu','Potong waktu yang sudah lewat, lalu perbesar','Pilih jenis jadwal, sudah berapa lama kamu menunggu, dan berapa menit lagi yang ditanyakan. Gambar atas menghitung waktu sejak kamu tiba. Gambar bawah cuma memuat waktu setelah kamu menunggu.',[
  [{k:0,s:0,t:10},'Baru tiba di halte','Di sini 10 menit adalah rata-rata. Kamu bisa menunggu lebih lama, bahkan sampai setengah jam. Lihat dulu peluang harus menunggu lebih dari 10 menit.','Sudah menunggu 30 menit'],
  [{k:0,s:30,t:10},'Setengah jam sudah lewat','Peluang harus menunggu lebih dari 10 menit lagi tetap 36,79%. Jadi peluang bus tiba dalam 10 menit ke depan juga tetap, sekitar 63%. Lama menunggu tadi tidak membuat bus lebih mungkin segera datang.','Ganti ke jadwal tepat'],
  [{k:1,s:0,t:3},'Bus datang tepat setiap 10 menit','Di sini kamu tidak mungkin menunggu lebih dari 10 menit, jadi batasnya kita ganti jadi 3 menit. Kamu datang di waktu acak. Waktu tunggunya merata dari 0 sampai 10 menit, dan peluang lebih dari 3 menit adalah 70%.','Sudah menunggu 6 menit'],
  [{k:1,s:6,t:3},'Tinggal empat menit','Setelah menunggu 6 menit, sisa waktu paling lama 4 menit. Hanya menit terakhir yang membuatmu menunggu lebih dari 3 menit lagi. Peluangnya 1 dari 4.']
],()=>[pick('k','Jadwal bus',['Exponential','Tepat tiap 10 menit'])+range('s','Sudah menunggu',0,30,0,' menit')+range('t','Tambahan waktu',1,20,10,' menit'),({k,s:lalu,t})=>{
  if(k&&lalu>=10)return [svg(W,60,kotak(16,12,W-32,36,'var(--sand)','rx="8"')+teks(W/2,35,'Bus sudah datang','var(--rust)','middle','font-weight="650"'),'Bus sudah datang')+metrics(['Dari awal',pct(Math.max(0,1-t/10))],[`Setelah ${lalu} menit`,'—']),'Pada jadwal ini bus selalu datang dalam 10 menit. Menunggu selama itu tidak mungkin terjadi, jadi tidak ada sisa waktu yang bisa dihitung. Turunkan waktu yang sudah lewat.']
  const f=k?x=>x>=0&&x<=10?.1:0:x=>x<0?0:.1*Math.exp(-x/10),G=k?x=>batas(1-x/10,0,1):x=>Math.exp(-x/10)
  const hi=k?12:60,ujung=k?10:60,g0=G(lalu),fs=x=>f(lalu+x)/g0,awal=G(t),p=G(lalu+t)/g0
  const X=skalaX(0,hi),A=skalaY(.112,72,20),tinggi=Math.max(.1,fs(0)),B=skalaY(tinggi*1.12,178,112),akhir=k?10-lalu:hi
  const arsir=(h,a,b,Y,w,o='')=>b>a?isi(`M${P(X(a))} ${P(Y(0))}L`+garis(h,a,b,X,Y,90).slice(1)+`L${P(X(b))} ${P(Y(0))}Z`,w,o):''
  let s=arsir(f,0,Math.min(lalu,ujung),A,ABU)+arsir(f,lalu,ujung,A,HIJAU,'opacity=".55"')+arsir(f,Math.min(lalu+t,ujung),ujung,A,JINGGA)
  s+=lekuk(`M${P(X(0))} 72L`+garis(f,0,ujung,X,A).slice(1)+`L${P(X(ujung))} 72`)+sumbu(X,72,k?[0,2,4,6,8,10,12]:[0,10,20,30,40,50,60])+teks(W-16,14,'Sejak tiba di halte','var(--quiet)','end')
  if(lalu)s+=ruas(X(lalu),16,X(lalu),72,'var(--deep)')
  s+=arsir(fs,0,akhir,B,HIJAU,'opacity=".55"')+arsir(fs,Math.min(t,akhir),akhir,B,JINGGA)
  s+=lekuk(`M${P(X(0))} 178L`+garis(fs,0,akhir,X,B).slice(1)+`L${P(X(akhir))} 178`,'var(--deep)')+sumbu(X,178,k?[0,2,4,6,8,10,12]:[0,10,20,30,40,50,60])+teks(W-16,111,'Sisa waktu setelah '+lalu+' menit','var(--deep)','end')
  const kata=k?`Sisa waktunya merata dari 0 sampai ${num(10-lalu)} menit. ${t>=10-lalu?`Bus pasti datang sebelum ${t} menit berikutnya.`:`Bagian yang lebih dari ${t} menit panjangnya ${num(10-lalu-t)} dari ${num(10-lalu)} menit.`} ${lalu?'Waktu yang sudah lewat mengubah peluangnya.':'Kamu baru tiba, jadi kedua angka masih sama.'}`:`Bagi luas jingga di gambar atas dengan luas yang tersisa. Hasilnya ${num(G(lalu+t),4)} / ${num(g0,4)} = ${num(p,4)}. ${lalu?`Angkanya sama seperti saat kamu baru tiba. Rata-rata sisa waktunya tetap 10 menit, jadi rata-rata totalnya ${lalu+10} menit.`:'Kamu baru tiba, jadi belum ada yang dibuang.'}`
  return [svg(W,202,s,`Peluang menunggu lebih dari ${t} menit lagi setelah ${lalu} menit adalah ${num(p,4)}`)+hint(`Jingga berarti menunggu lebih dari ${t} menit lagi`)+metrics(['Dari awal',pct(awal)],[`Setelah ${lalu} menit`,pct(p)]),kata]
}])

const CONTOHBUS=[0,5,55,62,70,78,100,120]
const kunjungan=tepat=>{
  const fred=120*Math.random(),bus=[]
  if(tepat){
    const awal=10*Math.random()
    for(let i=-1;i<14;i++)bus.push(awal+10*i)
  }else{
    let t=-300
    while(t<=120){bus.push(t);t+=10*acakExpo()}
    bus.push(t)
  }
  const i=bus.findIndex(b=>b>fred)
  return {fred,bus,lalu:bus[i-1],nanti:bus[i]}
}
define('halte','5.5',6,'Fred di halte','Kenapa Fred sering terjebak di selang yang panjang?','Pilih kota lalu datangkan Fred ke halte. Setiap kedatangan memakai jadwal acak yang baru. Daerah jingga adalah selang yang Fred temui.',[
  [{k:0,act:'contoh'},'Lihat satu jadwal contoh','Satu selang berarti waktu dari satu bus ke bus berikutnya. Jadwal ini contoh yang sengaja dipilih, jadi rata-rata selangnya tidak harus 10 menit. Ada satu selang selama 50 menit dan enam selang yang lebih pendek. Selang panjang itu mengisi 50 dari 120 menit di gambar.','Datang di waktu acak'],
  [{k:0,act:'datang'},'Satu kedatangan acak','Garis tegak menunjukkan saat Fred tiba. Dia menunggu sampai bus berikutnya di sebelah kanan.','Ulangi 1.000 kali'],
  [{k:0,act:'seribu'},'Rata-rata di Blotchville','Menurut model, Fred rata-rata menunggu 10 menit. Selang yang dia temui rata-rata 20 menit, padahal rata-rata semua selang hanya 10 menit. Bandingkan dengan hasil acak di layar.','Pindah ke Blissville'],
  [{k:1,act:'seribu'},'Rata-rata di Blissville','Semua selang di sini sama panjang. Tidak ada selang panjang yang bisa menjebak Fred, jadi rata-rata menunggunya sekitar 5 menit.']
],()=>{
  let v,kota,contoh=false,jumlah=0,tunggu=0,selang=0
  const hitung=()=>{jumlah++;tunggu+=v.nanti-v.fred;selang+=v.nanti-v.lalu}
  return [pick('k','Kota',['Blotchville','Blissville'])+button('datang','Fred datang lagi')+button('seribu','Datang 1.000 kali',''),({k},aksi)=>{
    if(k!==kota||!v){kota=k;jumlah=tunggu=selang=0;if(aksi!=='contoh'&&aksi!=='seribu')aksi='datang'}
    if(aksi==='contoh'){contoh=true;jumlah=tunggu=selang=0;v={fred:23,bus:CONTOHBUS,lalu:5,nanti:55}}
    if(aksi==='datang'||aksi==='seribu'){
      if(contoh||aksi==='seribu'||jumlah>=1000)jumlah=tunggu=selang=0
      contoh=false
      for(let i=0;i<(aksi==='seribu'?1000:1);i++){v=kunjungan(k);hitung()}
    }
    const X=skalaX(0,120),a=Math.max(0,v.lalu),b=Math.min(120,v.nanti),panjang=v.nanti-v.lalu,lama=v.nanti-v.fred
    let s=kotak(X(0),40,X(120)-X(0),40,MUDA,'rx="4"')+kotak(X(a),40,X(b)-X(a),40,'#f2b48c')+kotak(X(v.fred),40,X(b)-X(v.fred),40,JINGGA)
    s+=v.bus.filter(t=>t>=0&&t<=120).map(t=>ruas(X(t),40,X(t),80,'var(--deep)')+kotak(X(t)-6,84,12,9,'var(--deep)','rx="2"')+titik(X(t)-3,94.5,1.9,'#22383b')+titik(X(t)+3,94.5,1.9,'#22383b')).join('')
    s+=ruas(X(v.fred),26,X(v.fred),80,'var(--rust)','style="stroke-width:2.6"')+label(X(v.fred),19,'Fred')+sumbu(X,106,[0,30,60,90,120])
    const banyak=jumlah>1,gambar=svg(W,130,s,`Jadwal bus selama 120 menit. Fred tiba di menit ${num(v.fred,1)} dan menunggu ${num(lama,1)} menit`)
    const isi2=banyak?metrics(['Rata-rata menunggu',num(tunggu/jumlah,1)+' menit'],['Rata-rata selang ditemui',num(selang/jumlah,1)+' menit']):metrics(['Fred menunggu',num(lama,1)+' menit'],['Selang yang ditemui',num(panjang,1)+' menit'])
    let kata
    if(contoh)kata='Dari tujuh selang, hanya satu yang panjangnya 50 menit. Peluang Fred tiba di dalamnya tetap 50/120, atau sekitar 42%. Selang yang panjang memberi lebih banyak tempat untuk tiba.'
    else if(banyak)kata=k?`Dari ${number(jumlah)} kedatangan, rata-rata menunggunya ${num(tunggu/jumlah,2)} menit. Semua selang panjangnya 10 menit, dan Fred bisa tiba di titik mana pun di dalamnya.`:`Dari ${number(jumlah)} kedatangan, rata-rata menunggunya ${num(tunggu/jumlah,2)} menit. Menurut model, bus sebelumnya lewat rata-rata 10 menit sebelum Fred tiba dan bus berikutnya datang rata-rata 10 menit sesudahnya. Jadi selang yang dia temui rata-rata 20 menit.`
    else kata=`Bus terakhir lewat ${num(v.fred-v.lalu,1)} menit sebelum Fred tiba. Bus berikutnya datang ${num(lama,1)} menit kemudian. Satu kedatangan belum menunjukkan pola, jadi ulangi beberapa kali.`
    return [gambar+hint((contoh?'Jadwal contoh yang sudah dipilih':banyak?`Gambar menunjukkan kedatangan terakhir dari ${number(jumlah)}`:'Jadwal acak baru')+' · dalam menit')+isi2,kata]
  }]
})

// ---------------------------------------------------------------- 5.6
const JARAKCONTOH=[1.4,.5,.9,1.6,.3,.8,1.9,.6,1.1,.4,2.1,.7,1.2,.5]
define('arus','5.6',0,'Email masuk','Menghitung email atau menunggu email pertama?','Atur laju email dan geser batas waktunya. Tangga naik satu setiap ada email. Buat jadwal baru untuk melihat hasil acak lain.',[
  [{l:4,t:.25,act:'contoh'},'Seperempat jam pertama','Jadwal ini contoh yang sudah dipilih. Garis jingga menandai menit ke-15, yaitu 0,25 jam. Email pertama baru masuk pada menit ke-21, jadi sampai garis jingga belum ada email.','Geser ke satu jam'],
  [{l:4,t:1},'Batasnya sampai satu jam','Tangga sudah naik beberapa kali. Tinggi tangga di garis jingga adalah banyaknya email sampai saat itu.','Buat jadwal acak'],
  [{l:4,t:1,act:'baru'},'Jadwal acak yang baru','Jarak antar-email diundi dari Exponential. Banyaknya email bisa berubah setiap kali diundi. Menurut model, rata-ratanya 4 per jam.']
],()=>{
  let jarak,contoh=true
  const buat=()=>{const a=[];for(let s=0;s<31;){const d=acakExpo();a.push(d);s+=d}return a}
  return [range('l','Laju',1,10,4,' per jam')+range('t','Batas waktu',.25,3,1,' jam',.25)+button('baru','Buat jadwal baru'),({l,t},aksi)=>{
    if(aksi==='contoh'||!jarak){contoh=true;jarak=[...JARAKCONTOH,...JARAKCONTOH,...JARAKCONTOH]}
    if(aksi==='baru'){contoh=false;jarak=buat()}
    let jalan=0
    const waktu=jarak.map(d=>(jalan+=d)/l),tampil=waktu.filter(x=>x<=3),n=waktu.filter(x=>x<=t).length
    const X=skalaX(0,3,30,14),atas=Math.max(4,tampil.length),Y=skalaY(atas,128,20)
    let d=`M${P(X(0))} ${P(Y(0))}`,e=''
    tampil.forEach((x,i)=>{d+=`H${P(X(x))}V${P(Y(i+1))}`;if(x<=t)e+=`H${P(X(x))}V${P(Y(i+1))}`})
    d+=`H${P(X(3))}`
    let s=isi(`M${P(X(0))} ${P(Y(0))}${e}H${P(X(t))}V${P(Y(0))}Z`,'#f6cfb4')+lekuk(d)+ruas(X(0),Y(0),X(3),Y(0),'#879b98')+teks(25,Y(0)+4,'0','var(--quiet)','end')+teks(25,Y(atas)+5,atas,'var(--quiet)','end')
    s+=teks(X(t)+(t>2.6?-9:9),Y(n)-5,String(n),'var(--rust)',t>2.6?'end':'start','font-weight="700" stroke="white" stroke-width="4" paint-order="stroke"')+ruas(X(t),14,X(t),164)+titik(X(t),Y(n),4.5,'var(--rust)','stroke="#fff" stroke-width="1.5"')
    s+=tampil.map(x=>kotak(X(x)-5,146,10,8,x<=t?'var(--rust)':HIJAU,'rx="1.5" stroke="#fff" stroke-width=".8"')+jalur(`M${P(X(x)-4)} 147.5l4 3 4-3`,'fill="none" stroke="#fff" stroke-width="1"')).join('')
    s+=sumbu(X,164,[0,1,2,3])
    const nol=Math.exp(-l*t),pertama=waktu[0]*60
    return [svg(W,188,s,`Ada ${n} email sampai ${num(t)} jam. Email pertama datang setelah ${num(pertama,0)} menit`)+hint((contoh?'Jadwal contoh yang sudah dipilih':'Jadwal acak baru')+' · waktu dalam jam')+metrics([`Email sampai ${num(t)} jam`,n],['Email pertama',num(pertama,1)+' menit']),`${n?'Email pertama sudah datang sebelum batas waktu, jadi banyaknya email paling sedikit satu.':'Email pertama datang setelah batas waktu, jadi banyaknya email masih nol.'} Model memberi rata-rata ${num(l)} × ${num(t)} = ${num(l*t)} email. Peluang belum ada email sama sekali adalah e<sup>−${num(l*t)}</sup> = ${pct(nol)}.${n?` Peluang tepat ${n} email ${pct(pois(l*t,n))}.`:''}`]
  }]
})

const TUGASCONTOH=[.25,.9,1.8,.6,1.3,.4]
define('giliran','5.6',5,'Tiga siswa','Yang pertama cepat, yang terakhir lama','Atur banyak siswa dan rata-rata waktunya. Garis hijau menandai siswa pertama yang selesai, dan garis jingga menandai yang terakhir.',[
  [{n:3,m:6,act:'contoh'},'Satu contoh','Ketiga siswa mulai bersamaan. Tahap pertama berakhir saat satu siswa selesai. Tahap terakhir hanya menunggu satu orang.','Coba waktu acak'],
  [{n:3,m:6,act:'sekali'},'Waktu acak yang baru','Setiap siswa mendapat waktu Exponential dengan rata-rata 6 jam. Urutan selesainya bisa berubah.','Ulangi 1.000 kali'],
  [{n:3,m:6,act:'seribu'},'Bandingkan rata-ratanya','Menurut model, siswa pertama rata-rata selesai setelah 2 jam dan semuanya setelah 11 jam. Lihat apakah hasil acaknya mendekati.']
],()=>{
  let dasar=[],contoh=true,uji=null
  return [range('n','Banyak siswa',2,6,3)+range('m','Rata-rata per siswa',1,12,6,' jam')+button('sekali','Kerjakan lagi')+button('seribu','Ulangi 1.000 kali',''),({n,m},aksi)=>{
    if(aksi==='contoh'||!dasar.length){dasar=TUGASCONTOH;contoh=true;uji=null}
    if(aksi==='sekali'){dasar=seq(6,acakExpo);contoh=false;uji=null}
    if(aksi==='seribu'){
      uji={n,a:0,b:0};contoh=false
      for(let i=0;i<1000;i++){dasar=seq(6,acakExpo);const w=dasar.slice(0,n);uji.a+=Math.min(...w)/1000;uji.b+=Math.max(...w)/1000}
    }
    if(uji&&uji.n!==n)uji=null
    const w=dasar.slice(0,n).map(x=>x*m),urut=[...w].sort((a,b)=>a-b),awal=urut[0],akhir=urut[n-1]
    const langkah=[.1,.2,.5,1,2,5,10,20,50].find(x=>akhir/x<=5)||100,atas=langkah*Math.max(1,Math.ceil(akhir/langkah)),X=skalaX(0,atas,62,18),bawah=20+n*24
    let s=w.map((x,i)=>{const y=22+i*24,c=x===awal?'var(--green)':x===akhir?JINGGA:'#a9cfc1';return teks(56,y+13,'Siswa '+(i+1),'var(--quiet)','end')+kotak(X(0),y,X(x)-X(0),17,c,'rx="3"')}).join('')
    s+=urut.map((x,i)=>ruas(X(x),16,X(x),bawah,i===0?'var(--green)':i===n-1?'var(--rust)':'#8fa9a1',PUTUS)).join('')+sumbu(X,bawah,seq(Math.round(atas/langkah)+1,i=>i*langkah),v=>num(v,1))
    const model=seq(n,i=>m/(n-i)),total=sum(model)
    const angka=uji?metrics(['Rata-rata pertama',num(uji.a*m,1)+' jam'],['Rata-rata terakhir',num(uji.b*m,1)+' jam']):metrics(['Siswa pertama',num(awal,1)+' jam'],['Siswa terakhir',num(akhir,1)+' jam'])
    return [svg(W,bawah+26,s,`${n} siswa. Yang pertama selesai setelah ${num(awal,1)} jam dan yang terakhir setelah ${num(akhir,1)} jam`)+hint((contoh?'Waktu contoh yang sudah dipilih':uji?'Gambar menunjukkan ulangan terakhir':'Waktu acak baru')+' · dalam jam')+angka,`Saat ${n} siswa masih bekerja, tahap pertama rata-rata ${num(m)}/${n} = ${num(m/n)} jam. Setelah itu pembaginya turun satu demi satu. Rata-rata sampai semua selesai ${model.map(x=>num(x)).join(' + ')} = ${num(total)} jam.${n===3&&m===6?' Kalau mulai pukul 1 siang, itu berarti tengah malam.':''}`]
  }]
})

// ---------------------------------------------------------------- 5.7
const LOMPATCONTOH=[168,172,165,180,176,171,184,179]
const tandaiRekor=h=>{let m=-Infinity;return h.map(x=>x>m?(m=x,true):false)}
const lompat=n=>seq(n,()=>175+8*acakZ())
define('rekor','5.7',0,'Rekor lompat','Makin lama, rekor makin jarang pecah','Atur banyak pelompat, lalu undi lompatannya lagi. Titik jingga adalah lompatan yang menjadi rekor. Lompatan pertama selalu jingga, karena belum ada pembanding. Garis putus-putus adalah rekor yang berlaku saat itu.',[
  [{n:5,act:'contoh'},'Lima pelompat','Pelompat keempat mencapai 180 cm. Pelompat kelima hanya mencapai 176 cm. Di contoh ini ia belum mengalahkan rekor sebelumnya.','Undi sepuluh lompatan'],
  [{n:10,act:'lompat'},'Sepuluh lompatan acak','Pelompatnya sekarang sepuluh. Pelompat terakhir punya peluang 1/10 untuk memecahkan rekor, karena dia harus mengalahkan sembilan orang.','Ulangi 1.000 kali'],
  [{n:10,act:'seribu'},'Rata-rata dari 1.000 lomba','Rata-rata hasil acak seharusnya dekat dengan 1 + 1/2 + 1/3 sampai 1/10, yaitu sekitar 2,93.']
],()=>{
  let h=[],contoh=true,uji=null
  return [range('n','Banyak pelompat',2,40,8)+button('lompat','Lompat lagi')+button('seribu','Ulangi 1.000 kali',''),({n},aksi)=>{
    if(aksi==='contoh'||!h.length){h=[...LOMPATCONTOH];contoh=true;uji=null}
    if(aksi==='lompat'){h=lompat(40);contoh=false;uji=null}
    if(aksi==='seribu'){
      uji={n,r:0,g:0};contoh=false
      for(let i=0;i<1000;i++){h=lompat(40);const r=tandaiRekor(h.slice(0,n));uji.r+=r.filter(Boolean).length/1000;uji.g+=r.filter((x,j)=>x&&j&&r[j-1]).length/1000}
    }
    if(uji&&uji.n!==n)uji=null
    if(h.length<n){h=[...h,...lompat(40-h.length)];contoh=false}
    if(contoh&&n>8)contoh=false
    const v=h.slice(0,n),r=tandaiRekor(v),k=r.filter(Boolean).length,ganda=r.filter((x,j)=>x&&j&&r[j-1]).length
    const lo=Math.min(...v)-4,hi=Math.max(...v)+3,X=i=>24+(i+.5)*(W-40)/n,Y=y=>146-(y-lo)/(hi-lo)*116
    let s='',m=0,d=''
    v.forEach((x,i)=>{if(r[i]){d+=m?`H${P(X(i))}V${P(Y(x))}`:`M${P(X(i))} ${P(Y(x))}`;m=x}})
    s+=jalur(d+`H${P(W-12)}`,`fill="none" stroke="var(--rust)" stroke-width="1.6" ${PUTUS}`)
    s+=v.map((x,i)=>ruas(X(i),Y(x),X(i),146,r[i]?'#f2b48c':ABU,`style="stroke-width:${n>20?2:4}"`)+titik(X(i),Y(x),r[i]?(n>20?4:5.5):(n>20?3:4),r[i]?'var(--rust)':HIJAU,'stroke="#fff" stroke-width="1"')).join('')
    s+=ruas(20,146,W-12,146,'#879b98')+v.map((x,i)=>n<=12||i===0||(i+1)%5===0&&n<=20||(i+1)%10===0?teks(X(i),163,i+1):'').join('')
    s+=label(W-34,Y(m)-9,num(m,0)+' cm')
    const H=sum(seq(n,i=>1/(i+1)))
    return [svg(W,170,s,`${n} pelompat dengan ${k} rekor`)+hint((contoh?'Tinggi lompatan contoh':uji?'Gambar menunjukkan lomba terakhir':'Tinggi lompatan acak')+' · nomor pelompat di bawah')+metrics(uji?['Rata-rata 1.000 lomba',num(uji.r)+' rekor']:['Rekor kali ini',k],['Rata-rata model',num(H)]),`Sebelum lomba, masing-masing dari ${n} atlet punya kesempatan yang sama untuk menjadi yang terbaik. Peluang atlet terakhir memecahkan rekor adalah 1/${n}, yaitu ${pct(1/n)}. ${contoh&&n===5?'Tiga titik jingga menunjukkan tiga rekor yang tercatat, termasuk lompatan pertama.':uji?`Rekor dua kali berturut-turut rata-rata muncul ${num(uji.g)} kali per lomba. Model memberi 1 − 1/${n} = ${num(1-1/n)}.`:`Di lomba ini ${ganda?'ada '+ganda:'tidak ada'} rekor yang langsung menyusul rekor sebelumnya.`}`]
  }]
})

// ---------------------------------------------------------------- 5.8
const TIGA=[
  {nama:'Uniform',tulis:'Unif(0, 10)',f:x=>x>=0&&x<=10?.1:0,F:x=>batas(x/10,0,1),sd:10/Math.sqrt(12),potong:[0,10]},
  {nama:'Normal',tulis:'N(5, 4)',f:x=>phi((x-5)/2)/2,F:x=>Phi((x-5)/2),sd:2,potong:[-2,16]},
  {nama:'Exponential',tulis:'Expo(1/5)',f:x=>x<0?0:.2*Math.exp(-x/5),F:x=>x<0?0:-Math.expm1(-x/5),sd:5,potong:[0,16]}
]
define('tigakurva','5.8',0,'Tiga kurva','Rata-ratanya sama, peluangnya berbeda','Pilih distribusi waktu tunggu di kasir. Ketiganya punya rata-rata 5 menit. Atur kedua batas dan baca luasnya.',[
  [{k:0,a:2,b:5},'Uniform','Semua waktu dari 0 sampai 10 menit punya tinggi yang sama. Selang 2 sampai 5 menit mengambil 3 dari 10 menit.','Ganti ke Normal'],
  [{k:1,a:2,b:5},'Normal','Waktunya menumpuk di sekitar 5 menit, jadi selang yang sama memuat lebih banyak peluang. Model Normal di sini hanya pendekatan, karena waktu tunggu tidak mungkin negatif.','Ganti ke Exponential'],
  [{k:2,a:2,b:5},'Exponential','Banyak pelanggan menunggu sebentar, dan sedikit yang menunggu sangat lama. Luas di antara 2 dan 5 menit kembali turun.']
],()=>[pick('k','Distribusi',['Uniform','Normal','Exponential'])+range('a','Batas pertama',0,15,2,' menit',.5)+range('b','Batas kedua',0,15,5,' menit',.5),({k,a,b})=>{
  const d=TIGA[k],lo=Math.min(a,b),hi=Math.max(a,b),p=d.F(hi)-d.F(lo),X=skalaX(-2,16),Y=skalaY(.215,142,22),[c,e]=d.potong
  const dalam=daerah(d.f,batas(lo,c,e),batas(hi,c,e),X,Y),tepi=`M${P(X(c))} ${P(Y(0))}L`+garis(d.f,c,e,X,Y,160).slice(1)+`L${P(X(e))} ${P(Y(0))}`
  let s=isi(tepi+'Z',MUDA)+isi(dalam,JINGGA)+lekuk(k===2?tepi.slice(0,tepi.lastIndexOf('L')):tepi)+ruas(X(-2),142,X(16),142,'#879b98')+sumbu(X,142,[0,5,10,15])
  s+=ruas(X(lo),32,X(lo),142,'var(--rust)',PUTUS)+ruas(X(hi),32,X(hi),142,'var(--rust)',PUTUS)+isi(`M${P(X(5))} 142.5l-5 7h10z`,'var(--deep)')+teks(W-16,18,d.tulis,'var(--green)','end','font-weight="650"')
  let kata=lo===hi?'Kedua batasnya sama. Satu titik tidak punya lebar, jadi peluangnya nol.':`F(${num(hi)}) − F(${num(lo)}) = ${num(d.F(hi),4)} − ${num(d.F(lo),4)} = ${num(p,4)}.`
  kata+=k===1?` Kurva Normal juga memberi peluang ${pct(d.F(0))} untuk waktu di bawah nol. Untuk waktu tunggu, periksa dulu apakah itu masih masuk akal.`:k?' Lajunya 1/5 per menit, jadi rata-rata dan simpangan bakunya sama-sama 5 menit.':' Tinggi kurvanya 1/10, jadi peluangnya sebanding dengan panjang selang.'
  return [svg(W,166,s,`${d.nama} dengan rata-rata 5 menit. Luas dari ${num(lo)} sampai ${num(hi)} adalah ${num(p,4)}`)+hint('Segitiga menandai rata-rata, dalam menit')+metrics(['Peluang di antara',pct(p)],['Simpangan baku',num(d.sd)+' menit']),kata]
}])

// ---------------------------------------------------------------- 5.9
define('simpangan','5.9',0,'Varians atau SD','Angka ketiga yang sering tertukar','Perintah pnorm menerima tiga angka, yaitu batas x, rata-rata, lalu simpangan baku. Atur varians dan batasnya, lalu pilih apa yang kamu ketik sebagai angka ketiga. Kurva hijau adalah yang kamu maksud. Kurva jingga adalah yang dihitung R.',[
  [{k:0,v:3,x:12},'Masukkan akar dari 3','Kita ingin N(10, 3) dengan varians 3. R menerima simpangan baku, jadi angka ketiganya sqrt(3). Kedua kurvanya berimpit.','Ketik angka 3'],
  [{k:1,v:3,x:12},'R tetap menjawab','Sekarang R membaca 3 sebagai simpangan baku. Kurvanya terlalu lebar dan jawabannya meleset, tanpa pesan kesalahan.','Geser batas ke 10'],
  [{k:1,v:3,x:10},'Kesalahan yang tersembunyi','Tepat di rata-rata, kedua jawaban sama-sama 0,5. Uji satu titik saja bisa membuat kesalahan ini tidak terlihat.']
],()=>[pick('k','Angka ketiga di R',['Simpangan baku','Varians'])+range('v','Varians',1,6,3)+range('x','Batas x',4,16,12,'',.5),({k,v,x})=>{
  const sd=Math.sqrt(v),pakai=k?v:sd,lo=-2,hi=22,X=skalaX(lo,hi),Y=skalaY(phi(0)/sd*1.12,140,24),f=t=>phi((t-10)/sd)/sd,g=t=>phi((t-10)/pakai)/pakai,benar=Phi((x-10)/sd),hasil=Phi((x-10)/pakai)
  let s=isi(daerah(g,lo,x,X,Y),'#f6cfb4')+lekuk(garis(f,lo,hi,X,Y,170))+lekuk(garis(g,lo,hi,X,Y,170),'var(--rust)',PUTUS)+ruas(X(x),22,X(x),140)+sumbu(X,140,[0,5,10,15,20])+ruas(X(lo),140,X(hi),140,'#879b98')+label(X(x),15,'x = '+num(x,1))
  const akar=Number.isInteger(sd)?String(sd):`sqrt(${v})`,kode=`pnorm(${x}, 10, ${k?v:akar})`
  const beda=Math.abs(hasil-benar)
  return [svg(W,164,s,`Dua kurva Normal dengan rata-rata 10. R menghitung ${num(hasil,4)} dan jawaban yang benar ${num(benar,4)}`)+hint(`<code>${kode}</code>`)+metrics(['Hasil R',num(hasil,4)],['Yang dimaksud',num(benar,4)]),k?`R memakai simpangan baku ${v}, padahal yang benar ${num(sd,3)}. ${v===1?'Akar dari 1 adalah 1, jadi kali ini kebetulan tidak ada bedanya.':x===10?'Batasnya tepat di rata-rata, jadi kedua hasilnya sama walaupun kurvanya berbeda.':`Hasilnya meleset ${num(beda,4)}.`}`:`Simpangan bakunya akar dari ${v}, yaitu ${num(sd,3)}. Nilai bakunya (${num(x,1)} − 10) / ${num(sd,3)} = ${num((x-10)/sd,3)}, dan luas di kirinya ${num(benar,4)}.`]
}])
}

if(typeof document!=='undefined')init()
