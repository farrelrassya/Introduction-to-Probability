'use strict'
// Chapter 12. Markov chain Monte Carlo. Everything stays inside this block.
{
const BIRU='#35708c',JINGGA='#e9955f',HIJAU='#48aa90',MUDA='#dcefe7',UNGU='#8a7cb8',PUCAT='#f6dccb'
const W=316

// Numbers. Minus signs use the proper character and never print -0.
const num=(x,d=2)=>number(+x.toFixed(d)||0,d).replace('-','−')
const P=x=>+x.toFixed(2)
const batas=(x,a,b)=>Math.min(b,Math.max(a,x))
// A small positive share is never shown as 0, and a share below 1 is never shown as 100.
const persen=(p,d=1)=>{const x=100*p,u=10**-d;return x>1e-7&&x<u/2?'<'+num(u,d)+'%':x<100-1e-7&&x>=100-u/2?'>'+num(100-u,d)+'%':num(x,d)+'%'}
// A difference in percentage points. Zero is written only when the difference really is zero.
const poin=x=>(x<1e-12?'0':100*x<.05?'kurang dari 0,1':num(100*x,1))+' poin persentase'
const angka=(...a)=>metrics(...a.map(m=>m.map(x=>String(x).replace(/<(?=\d)/g,'&lt;').replace(/>(?=\d)/g,'&gt;'))))
const fpb=(a,b)=>b?fpb(b,a%b):a
const pecah=(a,b)=>{const g=fpb(a,b);return b===g?String(a/g):a/g+'/'+b/g}
const rerata=a=>{let s=0;for(const x of a)s+=x;return s/a.length}
const ragam=a=>{const m=rerata(a);let s=0;for(const x of a)s+=(x-m)**2;return s/(a.length-1)}

// Drawing helpers.
const kotak=(x,y,w,h,warna,o='')=>`<rect x="${P(x)}" y="${P(y)}" width="${P(Math.max(0,w))}" height="${P(Math.max(0,h))}" fill="${warna}" ${o}/>`
const titik=(x,y,r,warna,o='')=>`<circle cx="${P(x)}" cy="${P(y)}" r="${r}" fill="${warna}" ${o}/>`
const ruas=(x1,y1,x2,y2,warna='var(--rust)',o='')=>`<path d="M${P(x1)} ${P(y1)}L${P(x2)} ${P(y2)}" fill="none" stroke="${warna}" stroke-width="1.8" ${o}/>`
const garisTitik=(a,warna,tebal=1.8,o='')=>`<path d="M${a.map(([x,y])=>P(x)+' '+P(y)).join('L')}" fill="none" stroke="${warna}" stroke-width="${tebal}" stroke-linejoin="round" ${o}/>`
const PUTUS='stroke-dasharray="4 4"',TEBAL='font-weight="650"'
// A thin white outline keeps text readable when a line passes behind it.
const teks=(x,y,s,warna='var(--quiet)',jangkar='middle',o='')=>`<text x="${P(x)}" y="${P(y)}" font-size="13" text-anchor="${jangkar}" fill="${warna}" ${warna==='#fff'?'':'paint-order="stroke" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"'} ${o}>${esc(s)}</text>`

// A seeded generator. The first sample is the same for all readers, and the buttons draw new ones.
const acakan=benih=>()=>{
  benih=benih+0x6D2B79F5|0
  let t=Math.imul(benih^benih>>>15,1|benih)
  t=t+Math.imul(t^t>>>7,61|t)^t
  return ((t^t>>>14)>>>0)/4294967296
}
const benihBaru=()=>randomInt(2**31)
const normal=r=>{let u;do u=r();while(!u);return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*r())}
const expo=r=>-Math.log(1-r())
// Gamma with shape of at least 1, by the method of Marsaglia and Tsang.
const undiGamma=(a,r)=>{const d=a-1/3,c=1/Math.sqrt(9*d);for(;;){const x=normal(r),v=(1+c*x)**3;if(v>0&&Math.log(1-r())<x*x/2+d-d*v+d*Math.log(v))return d*v}}
const undiBeta=(a,b,r)=>{const x=undiGamma(a,r);return x/(x+undiGamma(b,r))}
const undiPoisson=(m,r)=>{let k=0,t=expo(r);while(t<m){k++;t+=expo(r)}return k}
const lnGamma=z=>{if(z<7)return lnGamma(z+1)-Math.log(z);const u=1/(z*z);return (z-.5)*Math.log(z)-z+.5*Math.log(2*Math.PI)+(1/12-u*(1/360-u/1260))/z}
// At an end of the interval this is the limit from inside. It is used only with a and b of at least 1.
const pdfBeta=(x,a,b)=>x<0||x>1?0:Math.exp(lnGamma(a+b)-lnGamma(a)-lnGamma(b)+(a===1?0:(a-1)*Math.log(x))+(b===1?0:(b-1)*Math.log(1-x)))
const pdfNormal=(x,m,v)=>Math.exp(-((x-m)**2)/(2*v))/Math.sqrt(2*Math.PI*v)

// Chains. A row is the state we leave, a column the state we enter.
const kali=(v,Q)=>seq(Q[0].length,j=>sum(v.map((x,i)=>x*Q[i][j])))
const sesudah=(v,Q,n)=>{for(let k=0;k<n;k++)v=kali(v,Q);return v}
const pasti=(i,n)=>seq(n,j=>i===j?1:0)

const PANAH='#5f857d',R=17
const simpul=([x,y],s,o={})=>`<circle class="simpul" cx="${P(x)}" cy="${P(y)}" r="${o.r||R}" fill="${o.isi||'#fff'}" stroke="${o.garis||'#3c6f66'}" stroke-width="${o.tebal||1.6}"/><text x="${P(x)}" y="${P(y+5)}" font-size="${o.huruf||14}" text-anchor="middle" fill="${o.teks||'#173f3a'}" font-weight="650">${esc(s)}</text>`
const kepala=(x,y,a,warna)=>`<path d="M${P(x)} ${P(y)}l${P(-9*Math.cos(a-.45))} ${P(-9*Math.sin(a-.45))}L${P(x-9*Math.cos(a+.45))} ${P(y-9*Math.sin(a+.45))}z" fill="${warna}"/>`
// l bends the arrow to its right, g moves the label further to that side.
const panah=(a,b,s='',{l=0,g=11,w=PANAH,t=1.8,di=.5,r=R}={})=>{
  const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,c=[(a[0]+b[0])/2+2*l*nx,(a[1]+b[1])/2+2*l*ny]
  const geser=(p,d)=>{const q=Math.hypot(c[0]-p[0],c[1]-p[1]);return [p[0]+(c[0]-p[0])/q*d,p[1]+(c[1]-p[1])/q*d]}
  const p=geser(a,r),e=geser(b,r+2),f=geser(b,r+8),bez=k=>[0,1].map(i=>(1-k)**2*p[i]+2*k*(1-k)*c[i]+k*k*f[i]),m=bez(di),tanda=l<0?-1:1
  return garisTitik(l?seq(13,i=>bez(i/12)):[p,f],w,t)+kepala(e[0],e[1],Math.atan2(b[1]-c[1],b[0]-c[0]),w)+(s?teks(m[0]+nx*g*tanda,m[1]+ny*g*tanda+4.5,s,'var(--deep)'):'')
}
const putar=(a,arah,s='',w=PANAH,naik=0)=>{
  const k=10,cx=a[0]+(R+6)*Math.cos(arah),cy=a[1]+(R+6)*Math.sin(arah),q=seq(15,i=>{const z=arah+Math.PI+1.05+(2*Math.PI-2.3)*i/14;return [cx+k*Math.cos(z),cy+k*Math.sin(z)]}),u=q[14],v=q[13]
  const z=Math.atan2(u[1]-v[1],u[0]-v[0])+.35
  return garisTitik(q,w)+kepala(u[0]+5*Math.cos(z),u[1]+5*Math.sin(z),z,w)+(s?teks(cx+25*Math.cos(arah),cy+(19+naik)*Math.sin(arah)+4.5,s,'var(--deep)'):'')
}
// Bars with an orange tick at a reference value.
const deretBatang=(nilai,{x0=30,x1=300,dasar=140,puncak=24,maks=1,acuan=null,nama=nilai.map((_,i)=>i+1),angka=true,warna=HIJAU,lebar=34,tulis=persen}={})=>{
  const n=nilai.length,u=(x1-x0)/n,w=Math.min(lebar,u-5),Y=v=>dasar-v/maks*(dasar-puncak)
  return nilai.map((v,i)=>{
    const x=x0+u*(i+.5),naik=acuan?Y(v)-Y(acuan[i]):0,atas=acuan&&naik>-3&&naik<26?Math.min(Y(v),Y(acuan[i])):Y(v)
    return kotak(x-w/2,Y(v),w,dasar-Y(v),Array.isArray(warna)?warna[i]:warna,'rx="2"')+(acuan?ruas(x-w/2-3,Y(acuan[i]),x+w/2+3,Y(acuan[i]),'var(--rust)','style="stroke-width:2.6"'):'')+(angka?teks(x,atas-7,tulis(v),'var(--deep)','middle',TEBAL):'')+(nama[i]===undefined?'':teks(x,dasar+17,nama[i]))
  }).join('')+ruas(x0,dasar,x1,dasar,'#879b98')
}
// A histogram of counts, with the calculated curve drawn over it.
const jarakSumbu=m=>{const b=10**Math.floor(Math.log10(m/3));return b*[1,2,5,10].find(k=>m/(k*b)<=4)}
const hitungKelas=(a,lo,hi,n)=>{const c=seq(n,()=>0);for(const x of a){const i=Math.floor((x-lo)/(hi-lo)*n);if(i>=0&&i<n)c[i]++}return c}
const gambarHist=(c,{lo,hi,tanda,kurva,titikTeori,x0=48,x1=306,dasar=150,puncak=14,warna=HIJAU,maks=0})=>{
  const teori=kurva?seq(91,i=>{const x=lo+(hi-lo)*i/90;return [x,kurva(x)]}):[]
  const atas=Math.max(maks,1,...c,...teori.map(q=>q[1]),...(titikTeori||[]))*1.04,Y=v=>dasar-v/atas*(dasar-puncak),X=x=>x0+(x-lo)/(hi-lo)*(x1-x0),w=(x1-x0)/c.length,j=jarakSumbu(atas)
  let s=''
  for(let v=0;v<=atas;v+=j)s+=(v?ruas(x0,Y(v),x1,Y(v),'#cfdad5'):'')+teks(x0-7,Y(v)+4.5,num(v),'var(--quiet)','end')
  s+=c.map((v,i)=>kotak(x0+w*i+.5,Y(v),w-1,dasar-Y(v),warna)).join('')+ruas(x0,dasar,x1,dasar,'#879b98')
  if(kurva)s+=garisTitik(teori.map(([x,y])=>[X(x),Y(y)]),'var(--rust)',2)
  if(titikTeori)s+=titikTeori.map((v,i)=>titik(x0+w*(i+.5),Y(v),3.4,'var(--rust)','stroke="#fff" stroke-width="1"')).join('')
  return s+tanda.map(([x,t])=>teks(X(x),dasar+18,t)).join('')
}
// A trace. Every column of the picture keeps its first, lowest, highest and last record, so no jump or pause is lost.
const jejak=(a,X,Y,x0,x1,warna,tebal=1.3)=>{
  const n=a.length,k=x1-x0
  if(n<=3*k)return garisTitik([...a].map((v,i)=>[X(i),Y(v)]),warna,tebal)
  const q=[]
  for(let p=0;p<k;p++){
    const i=Math.floor(p*n/k),j=Math.max(i+1,Math.floor((p+1)*n/k));let lo=i,hi=i
    for(let t=i;t<j;t++){if(a[t]<a[lo])lo=t;if(a[t]>a[hi])hi=t}
    for(const t of [...new Set([i,Math.min(lo,hi),Math.max(lo,hi),j-1])].sort((p,q)=>p-q))q.push([X(t),Y(a[t])])
  }
  return garisTitik(q,warna,tebal)
}
const daftarKata=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+(a.length>2?',':'')+' dan '+a[a.length-1]
const keterangan=(a,y=10)=>{let x=8,s='';for(const [w,t] of a){s+=kotak(x,y-9,12,12,w,'rx="2"')+teks(x+17,y+1.5,t,'var(--deep)','start');x+=29+t.length*6.8}return s}

// ---------------------------------------------------------------- cover
const RUMAH=[10,20,30,40],gang=i=>'Gang '+(i+1)
// One night. The coin points left or right, and a quieter street is accepted with the ratio of the two numbers of houses.
const semalam=(i,r)=>{const j=i+(r()<.5?-1:1);return j<0||j>3?[i,j,false]:[r()<RUMAH[j]/RUMAH[i]?j:i,j]}
labs.sate12=root=>{
  let a=[0],usul=null,r=acakan(5),banyak=false
  root.innerHTML='<div class="kicker"></div><div class="papan12"></div><p class="kunci12">Batang hijau adalah persentase malam yang sudah tercatat di tiap gang. Garis jingga adalah persentase yang diinginkan, yaitu 10%, 20%, 30%, dan 40%.</p><p class="rinci12" role="status" aria-atomic="true"></p><div class="btns"><button type="button" class="go">Malam berikutnya</button><button type="button">+100 malam</button><button type="button">Ulangi</button></div>'
  const pesan=(i,j,k)=>j<0||j>3?`Koin menunjuk ke luar deretan gang. Bu Sari tetap di ${gang(i)}, dan malam ini dicatat lagi di sana.`:RUMAH[j]>RUMAH[i]?`Koin menunjuk ke ${gang(j)} yang rumahnya lebih banyak. Bu Sari pindah ke sana.`:`Koin menunjuk ke ${gang(j)} yang rumahnya lebih sedikit. Peluang pindahnya ${RUMAH[j]}/${RUMAH[i]}. Kali ini Bu Sari ${k===j?'pindah.':`tetap di ${gang(i)}, dan malam ini dicatat lagi di sana.`}`
  const mulai='Tekan “Malam berikutnya”. Lihat arah koinnya, lalu lihat apakah Bu Sari pindah atau tetap.',ramai=n=>`Sudah ${num(n)} malam. Apakah ujung batang hijaunya sudah dekat dengan garis jingga?`
  const semua=[mulai,ramai(99999),...seq(4,i=>[i-1,i+1].flatMap(j=>[pesan(i,j,j),pesan(i,j,i)])).flat()]
  function tampil(){
    const n=a.length,k=a[n-1],c=RUMAH.map((_,i)=>a.filter(x=>x===i).length/n)
    let s=RUMAH.map((h,i)=>{const x=7+77*i;return kotak(x,4,70,42,i===k?JINGGA:MUDA,`rx="8" stroke="${i===k?'#b04c22':'#b9d4c8'}" stroke-width="${i===k?2.4:1}"`)+`<text x="${x+35}" y="21" font-size="14" text-anchor="middle" fill="#173f3a" ${TEBAL}>${gang(i)}</text><text x="${x+35}" y="38" font-size="13" text-anchor="middle" fill="#173f3a">${h} rumah</text>`}).join('')
    if(usul&&!banyak){const [i,j]=usul,x=42+77*i,d=j>i?1:-1;s+=ruas(x,58,x+d*(j<0||j>3?26:65),58,'#b04c22')+kepala(x+d*(j<0||j>3?33:72),58,d>0?0:Math.PI,'#b04c22')+titik(x,58,3.5,'#b04c22')}
    s+=deretBatang(c,{x0:4,x1:312,dasar:144,puncak:88,maks:Math.max(.5,...c),acuan:RUMAH.map(h=>h/100),nama:[],lebar:44})
    const akhir=a.slice(-12),u=25
    s+=teks(8,170,'Riwayat, paling banyak 12 malam terakhir','var(--quiet)','start')+akhir.map((g,i)=>kotak(8+u*i,177,u-3,22,i===akhir.length-1?JINGGA:MUDA,'rx="3"')+`<text x="${8+u*i+11}" y="192.5" font-size="13" text-anchor="middle" fill="#173f3a">${g+1}</text>`).join('')
    $('.kicker',root).textContent=`Malam ke-${num(n)}, Bu Sari di ${gang(k)}`
    $('.papan12',root).innerHTML=svg(W,202,s,`Sesudah ${num(n)} malam, persentase malam di Gang 1 sampai 4 adalah ${c.map(x=>persen(x)).join(', ')}`)
    const t=banyak?ramai(n):usul?pesan(...usul,k):mulai
    $('.rinci12',root).innerHTML=`<span>${t}</span>${semua.map(v=>`<i data-t="${v}" aria-hidden="true"></i>`).join('')}`
  }
  const maju=()=>{const i=a[a.length-1],[k,j]=semalam(i,r);usul=[i,j];a.push(k)}
  $$('button',root).forEach((b,z)=>b.onclick=()=>{
    if(z===2){a=[0];usul=null;banyak=false;r=acakan(benihBaru())}
    else{banyak=z===1;for(let k=0;k<(z?100:1);k++)maju()}
    tampil()
  })
  tampil()
}

// ---------------------------------------------------------------- 12.1
define('usul','12.1',0,'Satu usulan','Seberapa mungkin Bu Sari jadi pindah?','Pilih gang malam ini dan arah koinnya. Tinggi batang mengikuti banyak rumah. Batang mendatar di bawahnya menunjukkan peluang pindah dan peluang tetap.',[
  [{i:1,k:1},'Ke gang yang lebih ramai','Bu Sari ada di Gang 2, dan koinnya menunjuk ke Gang 3. Rumah di sana lebih banyak, jadi ia pasti pindah.','Mulai dari Gang 3, koin ke kiri'],
  [{i:2,k:0},'Ke gang yang lebih sepi','Gang 2 punya 20 rumah, sedangkan Gang 3 punya 30. Jadi peluang pindahnya 20/30, atau 2/3. Dengan peluang 1/3 ia tetap di Gang 3.','Coba di ujung deretan'],
  [{i:0,k:0},'Tidak ada gang di sebelah kiri','Koin menunjuk ke luar deretan. Bu Sari tetap di Gang 1, dan malam berikutnya dicatat lagi di sana.']
],()=>[pick('i','Gang malam ini',RUMAH.map((_,i)=>gang(i)),1)+pick('k','Arah koin',['Kiri','Kanan'],1),({i,k})=>{
  const j=i+(k?1:-1),ada=j>=0&&j<4,p=ada?Math.min(1,RUMAH[j]/RUMAH[i]):0,X=z=>43+77*z,Y=h=>96-h*1.7,d=k?1:-1
  let s=RUMAH.map((h,z)=>kotak(X(z)-22,Y(h),44,96-Y(h),z===i?JINGGA:ada&&z===j?HIJAU:'#cfe2da','rx="3"')+teks(X(z),Y(h)-7,h+' rumah','var(--deep)')+teks(X(z),113,gang(z),'var(--deep)','middle',z===i?TEBAL:'')).join('')+ruas(8,96,308,96,'#879b98')
  s+=titik(X(i),128,4,'#b04c22')+ruas(X(i),128,X(i)+d*(ada?63:24),128,'#b04c22')+kepala(X(i)+d*(ada?71:32),128,d>0?0:Math.PI,'#b04c22')
  s+=kotak(8,166,300,20,PUCAT,'rx="4"')+kotak(8,166,300*p,20,HIJAU,'rx="4"')+(p?teks(8,158,`pindah ${pecah(Math.min(RUMAH[j],RUMAH[i]),RUMAH[i])}`,'var(--deep)','start',TEBAL):'')+(p<1?teks(308,158,`tetap ${ada?pecah(RUMAH[i]-RUMAH[j],RUMAH[i]):1}`,'var(--rust)','end',TEBAL):'')
  return [svg(W,192,s,ada?`Dari ${gang(i)} diusulkan ke ${gang(j)}, peluang pindah ${persen(p)}`:`Dari ${gang(i)} koin menunjuk ke luar deretan`)+hint('Jingga, gang malam ini. Hijau tua, gang yang diusulkan koin.')+angka(['Perbandingan rumah',ada?`${RUMAH[j]} ÷ ${RUMAH[i]}`:'tidak ada'],['Peluang pindah',ada?(p===1?'1':pecah(RUMAH[j],RUMAH[i])):'0',ada&&p<1?'sekitar '+persen(p):'']),
    !ada?`Tidak ada gang di arah itu. Malam berikutnya dicatat lagi di ${gang(i)}.`:p===1?`Perbandingannya lebih dari 1, jadi usulannya pasti diterima. Malam berikutnya Bu Sari di ${gang(j)}.`:`Kalau dicoba 120 kali dari gang ini dengan arah koin ini, Bu Sari pindah rata-rata ${num(120*p)} kali. Di ${num(120-120*p)} percobaan lainnya ia tetap, dan malam berikutnya dicatat lagi di ${gang(i)}.`]
}])

const KELUAR=[1/2,3/4,5/6,3/8],ARUSGANG=RUMAH.map((h,i)=>h/100*KELUAR[i])
define('ulang','12.1',3,'Catatan ulang','Apa jadinya kalau catatan ulangnya dibuang?','Bu Sari berjalan 20.000 malam dari Gang 1. Pilih apakah semua malam dihitung, atau hanya malam saat ia baru pindah gang. Garis jingga adalah bagian yang diinginkan.',[
  [{c:0},'Semua malam dihitung','Bagian tiap gang dekat dengan 10%, 20%, 30%, dan 40%. Malam saat usulannya ditolak ikut dihitung.','Buang catatan ulangnya'],
  [{c:1},'Hanya malam sesudah pindah','Gang 4 seharusnya paling besar, tapi sekarang bagiannya hanya sekitar 25%, hampir sama dengan Gang 2. Bu Sari biasanya bertahan lama di Gang 4, dan malam-malam itu hilang dari hitungan.']
],()=>{
  let benih=21
  return [pick('c','Malam yang dihitung',['Semua malam','Hanya sesudah pindah'])+button('baru','Perjalanan lain'),({c},act)=>{
    if(act)benih=benihBaru()
    const r=acakan(benih),a=[0];for(let k=1;k<20000;k++)a.push(semalam(a[k-1],r)[0])
    const d=c?a.filter((g,i)=>i&&g!==a[i-1]):a,v=RUMAH.map((_,i)=>d.filter(g=>g===i).length/d.length),t=RUMAH.map(h=>h/100),h=ARUSGANG.map(x=>x/sum(ARUSGANG))
    return [svg(W,168,deretBatang(v,{x0:8,x1:308,dasar:142,puncak:24,maks:.5,acuan:t,nama:RUMAH.map((_,i)=>gang(i)),lebar:46}),`Dari ${num(d.length)} malam, bagian tiap gang ${v.map(x=>persen(x)).join(', ')}`)+hint('Tinggi batang, bagian dari malam yang dihitung.')+angka(['Malam yang dihitung',num(d.length),'dari 20.000'],['Gang 4',persen(v[3]),c?'hitungan 25%, target 40%':'target 40%']),
      c?`Dalam jangka panjang, bagian yang muncul adalah ${h.map(x=>persen(x)).join(', ')}. Itu sebanding dengan target dikali peluang meninggalkan tiap gang.`:'Tetap di tempat juga satu langkah rantai. Lamanya bertahan di Gang 4 itulah yang membuat bagiannya menjadi 40%.']
  }]
})

define('arus','12.1',4,'Usulan yang tidak seimbang','Kenapa arus yang diterima selalu sama besar?','Sekarang hanya ada Gang A dengan 10 rumah dan Gang B dengan 30 rumah. Anggap pembagiannya sudah sesuai target, jadi dari 1.200 malam rata-rata 300 di A dan 900 di B. Atur seberapa sering Bu Sari mengusulkan pindah.',[
  [{u:50,v:50},'Usulan sama sering','Dari A rata-rata ada 150 usulan, dan dari B 450 usulan. Supaya seimbang, usulan dari B diterima dengan peluang 1/3. Jadi yang pindah rata-rata 150 di kedua arah.','Ubah kedua peluang usulannya'],
  [{u:90,v:20},'Dari A lebih sering diusulkan','Dari A rata-rata ada 270 usulan. Hanya 180 yang diterima, supaya sama dengan banyak perjalanan dari B. Jadi peluang terimanya 2/3.','Buat B tidak pernah mengusulkan A'],
  [{u:90,v:0},'Hanya satu arah','Dari B tidak pernah ada usulan ke A. Kalau usulan dari A tetap diterima, Gang A makin lama makin kosong. Jadi usulannya selalu ditolak.']
],()=>[range('u','Dari A mengusulkan B',0,100,50,'%',10)+range('v','Dari B mengusulkan A',0,100,50,'%',10),({u,v})=>{
  const f=3*u,g=9*v,t=Math.min(f,g),L=x=>x/900*296,aturan=(x,y)=>!x?'tidak pernah diusulkan':y>=x?'1':pecah(y,x)
  const baris=(y,nama,x,w)=>teks(10,y,nama,'var(--deep)','start',TEBAL)+teks(306,y,`diusulkan ${num(x)}, diterima ${num(t)}`,'var(--deep)','end')+kotak(10,y+8,L(x),24,PUCAT,'rx="3" stroke="#d9a888"')+kotak(10,y+8,L(t),24,w,'rx="3"')
  return [svg(W,128,baris(18,'A ke B',f,HIJAU)+baris(80,'B ke A',g,BIRU),`Usulan A ke B ${f}, B ke A ${g}, yang diterima ${t} di kedua arah`)+hint('Panjang batang adalah rata-rata dari 1.200 malam, kalau pembagiannya sudah sesuai target. Bagian pucat adalah usulan yang ditolak.')+angka(['Peluang terima A ke B',aturan(f,g)],['Peluang terima B ke A',aturan(g,f)]),
    !f&&!g?'Tidak ada usulan sama sekali. Bu Sari tidak pernah pindah, jadi gang awalnya menentukan semuanya.':!t?'Usulannya hanya satu arah, jadi tidak ada yang boleh diterima. Bu Sari tidak bisa berpindah gang, walaupun targetnya tetap stasioner.':f===g?'Banyak usulannya sudah sama di kedua arah. Tidak ada yang perlu ditolak.':`Dari ${f>g?'A':'B'} rata-rata ada ${num(Math.max(f,g))} usulan. Hanya ${num(t)} yang diterima, supaya sama dengan banyak perjalanan dari ${f>g?'B':'A'}.`]
}])

const QGANG=[[1/2,1/2,0,0],[1/4,1/4,1/2,0],[0,1/3,1/6,1/2],[0,0,3/8,5/8]]
define('sebaran','12.1',5,'Peluang di malam ke-n','Apakah peluangnya selalu mendekati target?','Batang hijau adalah peluang Bu Sari ada di tiap gang sesudah n malam berlalu. Garis jingga adalah targetnya. Pilih deretan gang, lalu geser banyak malamnya.',[
  [{c:0,n:3},'Empat gang, sesudah 3 malam','Bu Sari mulai di Gang 1. Peluang di Gang 1 dan 2 masih terlalu besar. Gang 4 baru mendapat 12,5%.','Tunggu sampai 30 malam'],
  [{c:0,n:30},'Sesudah 30 malam','Keempat batangnya sudah sangat dekat dengan garis jingga. Pengaruh Gang 1 sebagai tempat mulai hampir hilang.','Ganti ke dua gang kembar'],
  [{c:1,n:30},'Dua gang dengan rumah sama banyak','Di sini koin diganti. Setiap malam Bu Sari selalu mengusulkan gang sebelah, dan usulannya selalu diterima. Sesudah 30 malam ia pasti ada di Gang A lagi.','Tambah satu malam'],
  [{c:1,n:31},'Sesudah 31 malam','Sekarang ia pasti di Gang B. Target 50% dan 50% memang stasioner, tapi peluangnya terus bolak-balik dan tidak pernah mendekat.']
],()=>[pick('c','Deretan gang',['Empat gang','Dua gang kembar'])+range('n','Banyak malam berlalu',0,40,3),({c,n})=>{
  const v=c?sesudah([1,0],[[0,1],[1,0]],n):sesudah(pasti(0,4),QGANG,n),t=c?[.5,.5]:RUMAH.map(h=>h/100),beda=Math.max(...v.map((x,i)=>Math.abs(x-t[i])))
  return [svg(W,168,deretBatang(v,{x0:c?60:8,x1:c?256:308,dasar:142,puncak:24,acuan:t,nama:c?['Gang A','Gang B']:RUMAH.map((_,i)=>gang(i)),lebar:46}),`Sesudah ${n} malam, peluang di tiap gang ${v.map(x=>persen(x)).join(', ')}`)+hint(`Peluang dihitung tepat, tanpa simulasi. Di awal, sebelum koin pertama, Bu Sari pasti di ${c?'Gang A':'Gang 1'}.`)+angka(['Jarak terbesar ke target',poin(beda)],['Target',c?'50% dan 50%':'10%, 20%, 30%, 40%']),
    c?'Rantai ini punya periode 2. Distribusinya tetap 50% dan 50% hanya kalau gang awalnya juga diundi sama rata.':beda<.0005?'Peluangnya sudah hampir sama dengan target. Nilai tepatnya masih berbeda sangat sedikit.':`Sesudah ${n} malam, gang awal masih memengaruhi peluangnya.`]
}])

define('usulan','12.1',6,'Rantai untuk Zipf','Di mana rantainya bisa tetap di tempat?','Pilih rantai usulan atau rantai sesudah usulannya diterima atau ditolak. M adalah banyak nilainya, jadi berlaku untuk kedua rantai. Nilai a hanya dipakai di rantai yang kedua. Titik-titik mewakili nilai di antara 3 dan M − 1.',[
  [{v:0,a:1,m:10},'Rantai usulan','Semua panah punya peluang 1/2. Panah yang kembali ke tempatnya sendiri hanya ada di 1 dan di M.','Terapkan aturan terima'],
  [{v:1,a:1,m:10},'Sesudah aturan terima, a = 1','Langkah ke angka yang lebih kecil tetap 50%. Langkah ke angka yang lebih besar kadang ditolak, jadi sekarang 2, 3, dan M − 1 juga bisa tetap di tempat.','Naikkan a menjadi 2'],
  [{v:1,a:2,m:10},'Dengan a = 2','Nilai besar makin jarang muncul di target, jadi usulan naik makin sering ditolak. Dari 1 ke 2 peluangnya tinggal 12,5%.']
],()=>[pick('v','Rantai',['Usulan','Sesudah terima atau tolak'])+range('a','Nilai a',.5,3,1,'',.5)+range('m','Nilai M',6,30,10),({v,a,m})=>{
  const K=[[23,88],[86,88],[149,88],[230,88],[293,88]],naik=i=>v?.5*(i/(i+1))**a:.5,tul=p=>v?persen(p):'1/2'
  const isi=[1,2,3,m-1,m],diam=i=>i===m?.5:(i===1?.5:0)+.5-naik(i)
  let s=''
  ;[[0,1],[1,2],[3,4]].forEach(([p,q])=>{s+=panah(K[p],K[q],tul(naik(isi[p])),{l:-14})+panah(K[q],K[p],tul(.5),{l:-14})})
  s+=[[172,175],[204,207]].map(([p,q])=>ruas(p,88,q,88,PANAH)+kepala(q+4,88,0,PANAH)+kepala(p-4,88,Math.PI,PANAH)).join('')+teks(189.5,91,'…','var(--deep)','middle',TEBAL)
  s+=K.map((k,i)=>(diam(isi[i])>1e-9?putar(k,-Math.PI/2,tul(diam(isi[i])),'#b04c22',13):'')+simpul(k,['1','2','3','M−1','M'][i],{huruf:i===3?12:14,isi:'#eef5f1'})).join('')
  return [svg(W,136,s,v?`Peluang dari 1 ke 2 adalah ${persen(naik(1))}, dari 2 ke 1 adalah 50%`:'Rantai usulan dengan peluang 1/2 di setiap panah')+hint('Panah melengkung di atas ke nilai yang lebih besar, di bawah ke nilai yang lebih kecil. Panah melingkar berarti tetap di tempat.')+angka(['Dari 2 ke 3',tul(naik(2))],['Tetap di 2',v?persen(diam(2)):'0'],['Tetap di M',tul(.5)]),
    v?`Dari 2, usulan ke 3 diterima dengan peluang ${persen((2/3)**a)}. Setengahnya ${persen(naik(2))}, karena 3 hanya diusulkan separuh waktu.`:'Setiap baris dan setiap kolom berjumlah 1. Jadi rantai usulan ini punya distribusi stasioner yang sama rata, belum Zipf.']
}])

const BANYAK=[200,2000,20000]
// n records, the first one chosen, and n - 1 proposals. At 1 and 10 half of the proposals are to stay.
const rantaiZipf=(a,n,r)=>{let i=1,ujung=0,tolak=0;const c=seq(10,()=>0);c[0]=1;for(let k=1;k<n;k++){const j=i+(r()<.5?-1:1);if(j<1||j>10)ujung++;else if(r()<(i/j)**a)i=j;else tolak++;c[i-1]++}return [c,tolak,ujung]}
define('zipf','12.1',6,'Catatan Zipf','Seberapa dekat catatannya dengan PMF Zipf?','Rantai mulai di 1 dan hanya memakai perbandingan iᵃ dan jᵃ. Batang hijau adalah bagian catatan di setiap nilai 1 sampai 10. Garis jingga adalah PMF Zipf.',[
  [{a:1,n:0},'Baru 200 catatan','Rantai hanya bergeser satu angka setiap langkah, jadi 200 catatan belum cukup. Nilai 1 baru mendapat 13%, padahal menurut PMF Zipf bagiannya 34,1%.','Ambil 20.000 catatan'],
  [{a:1,n:2},'Dengan 20.000 catatan','Batangnya sekarang dekat dengan garis jingga. Rantainya sama sekali tidak memakai jumlah 1 + 1/2 + … + 1/10.','Naikkan a menjadi 2'],
  [{a:2,n:2},'Dengan a = 2','Nilai 1 sekarang mendapat lebih dari separuh catatan. Nilai besar jarang dikunjungi.']
],()=>{
  let benih=23
  return [range('a','Nilai a',.5,3,1,'',.5)+pick('n','Banyak catatan',BANYAK.map(x=>num(x)))+button('baru','Rantai lain'),({a,n},act)=>{
    if(act)benih=benihBaru()
    const N=BANYAK[n],[c,tolak,ujung]=rantaiZipf(a,N,acakan(benih)),h=seq(10,i=>(i+1)**-a),Z=sum(h),t=h.map(x=>x/Z),v=c.map(x=>x/N),beda=Math.max(...v.map((x,i)=>Math.abs(x-t[i])))
    return [svg(W,160,deretBatang(v,{x0:8,x1:308,dasar:134,puncak:14,maks:Math.max(...v,...t)*1.05,acuan:t,angka:false,lebar:22}),`Dari ${num(N)} catatan, nilai 1 muncul ${persen(v[0])} dan hitungannya ${persen(t[0])}`)+hint('Sumbu datar, nilai 1 sampai 10. Tinggi batang, bagian dari semua catatan.')+angka(['Nilai 1',persen(v[0]),'PMF '+persen(t[0])],['Nilai 2',persen(v[1]),'PMF '+persen(t[1])],['Jarak terbesar',poin(beda)]),
      `Dari ${num(N-1)} usulan, ${num(tolak)} ditolak. Ada juga ${num(ujung)} usulan di ujung yang memang mengusulkan untuk tetap. Semuanya menjadi catatan ulang dan ikut dihitung.`]
  }]
})

const kelasBeta=seq(6,i=>[i/5,num(i/5)])
define('potongan','12.1',7,'Bagian dari waktu tunggu','Dari mana angka Beta muncul?','Waktu menunggu di bank adalah jumlah a potongan. Waktu di kantor pos adalah jumlah b potongan. Semua potongan saling bebas dan punya distribusi Expo(1). W adalah bagian waktu di bank.',[
  [{a:3,b:2},'Tiga potongan dan dua potongan','Batang atas adalah satu kali menunggu. W adalah panjang hijau dibagi panjang seluruhnya. Histogram di bawah mengulanginya 5.000 kali.','Tambah potongan di bank'],
  [{a:6,b:2},'Bagian bank lebih besar','Sekarang ada enam potongan hijau, jadi W biasanya lebih besar. Histogramnya bergeser ke kanan.','Buat keduanya banyak'],
  [{a:6,b:6},'Enam dan enam','W berkumpul di sekitar 0,5. Setiap W di histogram ini dibuat dari potongan baru, jadi semuanya saling bebas.']
],()=>{
  let benih=8
  return [range('a','Potongan di bank, a',1,6,3)+range('b','Potongan di kantor pos, b',1,6,2)+button('baru','Menunggu lagi'),({a,b},act)=>{
    if(act)benih=benihBaru()
    const r=acakan(benih),e=seq(12,()=>expo(r)),x=e.slice(0,a),y=e.slice(6,6+b),X=sum(x),T=X+sum(y),w=seq(5000,()=>{let p=0,q=0;for(let i=0;i<a;i++)p+=expo(r);for(let i=0;i<b;i++)q+=expo(r);return p/(p+q)})
    let s='',z=8;[...x,...y].forEach((v,i)=>{const L=v/T*300;s+=kotak(z,24,L,24,i<a?HIJAU:JINGGA,'stroke="#fff" stroke-width="1.4"');z+=L})
    s+=teks(8,16,`bank ${num(X)}`,'var(--green)','start',TEBAL)+teks(308,16,`kantor pos ${num(T-X)}`,'var(--rust)','end',TEBAL)
    s+=gambarHist(hitungKelas(w,0,1,20),{lo:0,hi:1,tanda:kelasBeta,kurva:t=>250*pdfBeta(t,a,b),puncak:66,dasar:192})
    return [svg(W,216,s,`W satu kali menunggu ${num(X/T)}. Rata-rata 5.000 nilai W ${num(rerata(w),3)}`)+hint('Histogram, banyak W di setiap kelas selebar 0,05. Garis jingga adalah PDF Beta dikali 5.000 nilai dan lebar kelas 0,05, supaya tingginya bisa dibandingkan dengan batang.')+angka(['W kali ini',num(X/T),`${num(X)} ÷ ${num(T)}`],['Rata-rata 5.000 W',num(rerata(w),3),`hitungan ${pecah(a,a+b)}`]),
      `Setiap potongan dibuat dari satu angka U dengan −log(1 − U). Satu nilai W di sini memakai ${a+b} angka acak.`]
  }]
})

const TARGET=[[4.1,5.2],[2,2],[1.5,6]]
const lnBeta=([a,b],x)=>(a-1)*Math.log(x)+(b-1)*Math.log(1-x)
// Independence sampler: every proposal is a fresh point from Unif(0, 1).
const rantaiBeta=(ab,n,r,w=.5)=>{const o=new Float64Array(n);let t=0;o[0]=w;for(let k=1;k<n;k++){const u=r();if(u>0&&Math.log(r())<lnBeta(ab,u)-lnBeta(ab,w)){w=u;t++}o[k]=w}return [o,t]}
define('beta','12.1',8,'Beta dengan usulan Uniform','Apakah catatannya mengikuti kurva Beta?','Setiap usulan adalah titik baru dari Unif(0, 1). Rantai mulai di 0,5. Kalau usulannya ditolak, nilai yang lama dicatat lagi.',[
  [{t:0,n:0},'Baru 200 catatan','Beberapa batang menonjol karena nilai yang sama dicatat berkali-kali. Garis jingga adalah targetnya.','Ambil 20.000 catatan'],
  [{t:0,n:2},'Dengan 20.000 catatan','Histogramnya sudah mengikuti kurva. Rata-rata catatannya juga dekat dengan 4,1/9,3, atau sekitar 0,441.','Ganti targetnya'],
  [{t:2,n:2},'Target yang lebih sempit','Sebagian besar titik Uniform jatuh di tempat yang PDF-nya kecil. Usulan jadi lebih sering ditolak, dan catatan ulangnya lebih banyak.']
],()=>{
  let benih=4
  return [pick('t','Target Beta',TARGET.map(([a,b])=>`a = ${num(a)} b = ${num(b)}`))+pick('n','Banyak catatan',BANYAK.map(x=>num(x)))+button('baru','Rantai lain'),({t,n},act)=>{
    if(act)benih=benihBaru()
    const N=BANYAK[n],[a,b]=TARGET[t],[w,ok]=rantaiBeta(TARGET[t],N,acakan(benih)),m=rerata(w)
    return [svg(W,176,gambarHist(hitungKelas(w,0,1,20),{lo:0,hi:1,tanda:kelasBeta,kurva:x=>N/20*pdfBeta(x,a,b)}),`Dari ${num(N)} catatan, rata-ratanya ${num(m,3)} dan hitungannya ${num(a/(a+b),3)}`)+hint('Sumbu datar, nilai W. Sumbu tegak, banyak catatan di setiap kelas selebar 0,05. Garis jingga adalah PDF Beta dikali banyak catatan dan lebar kelas.')+angka(['Rata-rata catatan',num(m,3),'hitungan '+num(a/(a+b),3)],['Usulan diterima',persen(ok/(N-1)),`${num(ok)} dari ${num(N-1)}`]),
      `Dari ${num(N-1)} usulan, ${num(N-1-ok)} ditolak. Setiap penolakan menambah satu catatan dengan nilai yang sama seperti sebelumnya.`]
  }]
})

// Two proposals for the same target: a fresh point, or a small shift of at most 0.05.
const rantaiGeser=(ab,n,r,w)=>{const o=new Float64Array(n);let t=0;o[0]=w;for(let k=1;k<n;k++){const u=w+.1*r()-.05;if(u>0&&u<1&&Math.log(r())<lnBeta(ab,u)-lnBeta(ab,w)){w=u;t++}o[k]=w}return [o,t]}
const DUAUSUL=[rantaiBeta,rantaiGeser],CARA=['Titik baru dari 0 sampai 1','Geser paling jauh 0,05'],WARNA3=[BIRU,JINGGA,UNGU],AWAL3=[.05,.5,.95]
define('jeda','12.1',10,'Jeda antarcatatan','Seberapa mirip dua catatan yang berjarak k langkah?','Target kedua rantai sama, yaitu Beta dengan a = 4,1 dan b = 5,2. Setiap titik adalah sepasang catatan. Batang di bawah adalah korelasi untuk jeda 1 sampai 40, dihitung dari 50.000 catatan.',[
  [{u:0,k:1},'Usulan dari mana saja, jeda 1','Banyak titik tepat di garis miring, karena usulannya ditolak dan nilainya sama. Korelasinya sekitar 0,39.','Tambah jedanya'],
  [{u:0,k:10},'Jeda 10','Titiknya menyebar tanpa arah yang jelas. Sesudah 10 langkah, nilai lama hampir tidak membantu menebak nilai baru.','Ganti dengan geseran kecil'],
  [{u:1,k:10},'Geseran kecil, jeda 10','Semua titik masih dekat dengan garis miring. Sepuluh geseran kecil belum membawa rantainya ke tempat yang jauh.','Tambah jeda sampai 40'],
  [{u:1,k:40},'Geseran kecil, jeda 40','Korelasinya masih jauh dari 0. Catatan dari rantai ini membawa informasi baru jauh lebih lambat.']
],()=>{
  const data=DUAUSUL.map((f,i)=>{const [w]=f(TARGET[0],50000,acakan(31+i),.45),m=rerata(w),v=ragam(w);return [w,seq(41,k=>{let s=0;for(let i=0;i+k<w.length;i++)s+=(w[i]-m)*(w[i+k]-m);return s/(w.length-k)/v})]})
  return [pick('u','Cara mengusulkan',CARA)+range('k','Jeda k',1,40,1),({u,k})=>{
    const [w,c]=data[u],X=x=>98+x*132,Y=y=>140-y*124
    let s=kotak(98,16,132,124,'#f7faf8','stroke="#cfdad5"')+ruas(98,140,230,16,'#cfdad5')+seq(300,i=>titik(X(w[160*i+500]),Y(w[160*i+500+k]),1.9,BIRU,'opacity=".55"')).join('')
    s+=teks(164,156,'catatan ke-n')+`<text x="88" y="78" font-size="13" text-anchor="middle" fill="var(--quiet)" transform="rotate(-90 88 78)">catatan ke-(n+${k})</text>`
    s+=seq(40,i=>{const v=c[i+1],h=v*44;return kotak(36+6.7*i,Math.min(222,222-h),5,Math.max(.8,Math.abs(h)),i+1===k?'#b04c22':HIJAU)}).join('')+ruas(34,222,306,222,'#879b98')+teks(28,182,'1','var(--quiet)','end')+teks(28,226,'0','var(--quiet)','end')+[1,10,20,30,40].map(i=>teks(38.5+6.7*(i-1),242,i)).join('')
    return [svg(W,248,s,`Korelasi pada jeda ${k} adalah ${num(c[k])}`)+hint('Atas, 300 pasang catatan. Bawah, korelasi untuk setiap jeda. Batang jingga adalah jeda yang dipilih.')+angka([`Korelasi jeda ${k}`,Math.abs(c[k])<.005?'dekat 0':num(c[k])],[k===1?'Korelasi jeda 2':'Korelasi jeda 1',num(c[k===1?2:1])]),
      Math.abs(c[k])<.05?'Di jeda ini korelasinya sudah dekat dengan 0. Nilai kecil yang tersisa bisa berasal dari simulasinya sendiri.':`Catatan yang berjarak ${k} langkah masih cenderung mirip. Kalau yang satu besar, yang lain biasanya juga besar.`]
  }]
})
const LANGKAH3=[50,500,5000]
define('tigaawal','12.1',11,'Tiga titik awal','Kapan ketiga rantai terlihat bercampur?','Tiga rantai mengejar target yang sama, tapi mulai di 0,05, 0,5, dan 0,95. Pilih cara mengusulkan dan banyak langkahnya.',[
  [{u:0,n:0},'Usulan dari mana saja','Dalam beberapa langkah saja ketiga warna sudah bercampur. Bagian datar menunjukkan usulan yang ditolak.','Ganti dengan geseran kecil'],
  [{u:1,n:0},'Geseran kecil, 50 langkah','Hampir semua usulan diterima, tapi ketiga rantai masih terpisah menurut titik awalnya. Rata-rata ketiganya sangat berbeda.','Jalankan 5.000 langkah'],
  [{u:1,n:2},'Geseran kecil, 5.000 langkah','Sekarang ketiga warna melewati daerah yang sama berkali-kali. Rata-ratanya juga sudah berdekatan.']
],()=>{
  let benih=12
  return [pick('u','Cara mengusulkan',CARA)+pick('n','Banyak langkah',LANGKAH3.map(x=>num(x)))+button('baru','Tiga rantai lain'),({u,n},act)=>{
    if(act)benih=benihBaru()
    const N=LANGKAH3[n],a=AWAL3.map((w,i)=>DUAUSUL[u](TARGET[0],N+1,acakan(benih+977*i),w)),X=i=>40+i/N*264,Y=v=>140-v*120
    let s=[0,.5,1].map(v=>ruas(40,Y(v),304,Y(v),v?'#cfdad5':'#879b98')+teks(33,Y(v)+4.5,num(v),'var(--quiet)','end')).join('')+a.map(([w],i)=>jejak(w,X,Y,40,304,WARNA3[i],1.3)).join('')
    s+=teks(40,158,'0')+teks(172,158,num(N/2))+teks(304,158,num(N),'var(--quiet)','end')+keterangan(AWAL3.map((w,i)=>[WARNA3[i],'mulai '+num(w)]),180)
    const m=a.map(([w])=>rerata(w)),t=sum(a.map(q=>q[1]))/(3*N)
    return [svg(W,188,s,`Rata-rata ketiga rantai ${m.map(x=>num(x)).join(', ')}`)+hint('Sumbu datar, nomor langkah. Sumbu tegak, nilai W.')+angka(['Rata-rata tiap rantai',m.map(x=>num(x)).join(' · '),'hitungan 0,44'],['Usulan diterima',persen(t),'dari ketiga rantai']),
      Math.max(...m)-Math.min(...m)>.1?'Rata-ratanya masih bergantung pada titik awal. Rantai seperti ini perlu jauh lebih banyak langkah.':'Ketiga rantai memberi rata-rata yang mirip. Itu pertanda baik, tapi belum membuktikan semua daerah sudah dikunjungi.']
  }]
})

// Four sealed packs and a backpack. Weight in kg, profit in points of Rp10.000.
const BARANG=[['Beras',6,10,'B'],['Gula',4,5,'G'],['Madu',5,8,'M'],['Kurma',5,8,'K']]
const berat=x=>sum(x.map((v,j)=>v*BARANG[j][1])),nilaiTas=x=>sum(x.map((v,j)=>v*BARANG[j][2]))
const isiTas=w=>seq(16,i=>seq(4,j=>i>>j&1)).filter(x=>berat(x)<=w)
const balik=(x,j)=>x.map((v,i)=>i===j?1-v:v)
const QTas=(S,b)=>S.map((x,i)=>{const q=S.map(()=>0);for(let j=0;j<4;j++){const k=S.findIndex(y=>String(y)===String(balik(x,j)));if(k>=0)q[k]+=Math.min(1,Math.exp(b*(nilaiTas(S[k])-nilaiTas(x))))/4}q[i]=1-sum(q);return q})
define('ransel','12.1',12,'Isi ransel','Apa yang terjadi kalau satu barang terpilih?','Ransel ini kuat membawa paling berat 10 kg. Barang yang terpilih akan masuk kalau tadinya di luar, dan keluar kalau tadinya di dalam. Kalau ranselnya jadi terlalu berat, isinya tetap.',[
  [{act:'b0'},'Beras masuk','Ranselnya kosong, lalu beras 6 kg terpilih. Beratnya masih di bawah 10 kg, jadi beras masuk.','Pilih madu'],
  [{act:'b2'},'Madu tidak bisa masuk','Beras dan madu beratnya 11 kg. Isi ranselnya tetap beras saja, dan keadaan itu dicatat sekali lagi.','Pilih gula'],
  [{act:'b1'},'Gula masuk','Beras dan gula tepat 10 kg, jadi boleh. Untungnya 15 poin.','Pilih beras lagi'],
  [{act:'b0'},'Beras keluar','Barang yang sudah di dalam akan keluar kalau terpilih lagi. Sekarang ranselnya hanya berisi gula.']
],()=>{
  let x=[0,0,0,0],kata='Ranselnya masih kosong. Pilih satu barang untuk mulai.',coba=null
  return [BARANG.map((b,j)=>button('b'+j,b[0],'pilihan')).join('')+button('acak','Undi satu barang'),(_,act)=>{
    if(act){
      const j=act==='acak'?randomInt(4):+act[1],y=balik(x,j),ok=berat(y)<=10;coba=ok?null:berat(y)
      kata=ok?(y[j]?`${BARANG[j][0]} masuk ke ransel.`:`${BARANG[j][0]} keluar dari ransel.`)+' Kalau barang yang sama terpilih lagi, kita kembali ke isi sebelumnya.':`${BARANG[j][0]} tidak jadi masuk, karena beratnya akan menjadi ${berat(y)} kg. Isi ransel tetap dan dicatat lagi.`
      if(ok)x=y
    }
    let s=BARANG.map(([n,w,g],j)=>{const X=8+j%2*153,Y=6+Math.floor(j/2)*58;return kotak(X,Y,147,50,x[j]?MUDA:'#f4f6f5',`rx="8" stroke="${x[j]?'#3c8f79':'#ccd8d3'}" stroke-width="${x[j]?2:1}"`)+`<text x="${X+10}" y="${Y+21}" font-size="14" fill="#173f3a" ${TEBAL}>${n}</text><text x="${X+10}" y="${Y+40}" font-size="13" fill="#475f63">${w} kg, ${g} poin</text>`+(x[j]?`<path d="M${X+124} ${Y+16}l5 6l9 -11" fill="none" stroke="#00695b" stroke-width="2.6"/>`:'')}).join('')
    const b=berat(x),L=v=>v/16*300
    s+=teks(8,142,`di ransel ${b} kg`,'var(--deep)','start',TEBAL)+teks(8+L(10),142,'batas 10 kg','var(--rust)')+kotak(8,150,300,18,'#eef2f0','rx="4"')+kotak(8,150,L(b),18,HIJAU,'rx="4"')+(coba?kotak(8+L(b),150,L(coba-b),18,PUCAT,'stroke="#d9a888"'):'')+ruas(8+L(10),147,8+L(10),172,'var(--rust)','style="stroke-width:2.6"')
    return [svg(W,178,s,`Isi ransel ${b} kg dengan untung ${nilaiTas(x)} poin`)+hint('Centang hijau berarti barangnya ada di ransel. Bagian pucat adalah barang yang tidak jadi masuk.')+angka(['Berat',b+' kg','batas 10 kg'],['Untung',nilaiTas(x)+' poin','1 poin sama dengan Rp10.000']),kata]
  }]
})

const S10=isiTas(10),S20=isiTas(20)
define('muat','12.1',13,'Genap dan ganjil','Kapan banyak barangnya berganti genap dan ganjil?','Kita mulai dengan ransel kosong, lalu di setiap langkah satu barang terpilih secara acak. Batangnya adalah peluang ada 0 sampai 4 barang di ransel. Berat keempat barangnya 20 kg.',[
  [{w:1,n:7},'Semua barang muat, langkah ke-7','Setiap langkah pasti menambah atau mengurangi satu barang. Sesudah langkah ganjil, banyak barangnya pasti 1 atau 3.','Tambah satu langkah'],
  [{w:1,n:8},'Langkah ke-8','Sekarang banyak barangnya pasti 0, 2, atau 4. Peluangnya terus berganti, jadi rantainya punya periode 2.','Ganti batasnya jadi 10 kg'],
  [{w:0,n:8},'Dengan batas 10 kg','Beberapa pilihan ditolak, misalnya madu saat beras sudah di ransel. Rantainya bisa tetap di tempat, jadi genap dan ganjil tidak lagi bergantian.']
],()=>[pick('w','Batas berat',['10 kg','20 kg'],1)+range('n','Banyak langkah',0,40,7),({w,n})=>{
  const S=w?S20:S10,v=sesudah(S.map(x=>sum(x)?0:1),QTas(S,0),n),c=seq(5,k=>sum(v.filter((_,i)=>sum(S[i])===k))),g=c[1]+c[3]
  return [svg(W,172,deretBatang(c,{x0:8,x1:308,dasar:142,puncak:24,nama:['0','1','2','3','4'],lebar:40}),`Sesudah ${n} langkah, peluang banyak barang ganjil ${persen(g)}`)+hint('Sumbu datar, banyak barang di ransel. Peluangnya dihitung tepat, tanpa simulasi.')+angka(['Peluang ganjil',persen(g)],['Isi yang boleh',S.length,'dari 16 pilihan']),
    w?`Langkah ke-${n} ${n%2?'ganjil':'genap'}, jadi banyak barangnya juga pasti ${n%2?'ganjil':'genap'}.`:n<2?'Setiap barang bisa masuk ke ransel kosong, jadi belum ada penolakan di langkah pertama.':'Peluang banyak barang yang genap dan yang ganjil sama-sama lebih dari 0. Kesempatan tetap di tempat membuat rantainya aperiodik.']
}])

const URUT=S10.map((x,i)=>i).sort((a,b)=>nilaiTas(S10[a])-nilaiTas(S10[b])||(a-b)),hurufTas=x=>BARANG.filter((_,j)=>x[j]).map(b=>b[3]).join('')||'–'
const iMK=S10.findIndex(x=>hurufTas(x)==='MK'),iBG=S10.findIndex(x=>hurufTas(x)==='BG')
const bobotTas=b=>{const w=S10.map(x=>Math.exp(b*nilaiTas(x))),Z=sum(w);return w.map(x=>x/Z)}
define('bobot','12.1',14,'Bobot menurut untung','Apa yang berubah kalau β dinaikkan?','Batangnya adalah peluang stasioner kesembilan isi ransel, diurutkan dari untung terkecil. B berarti beras, G gula, M madu, dan K kurma. Jadi MK berarti madu dan kurma. Baris bawah adalah untungnya dalam poin.',[
  [{b:0},'β sama dengan 0','Untungnya belum dipakai. Kesembilan isi ransel punya peluang 1/9, atau sekitar 11%.','Naikkan β jadi 0,2'],
  [{b:.2},'β sama dengan 0,2','Madu dan kurma, yang untungnya 16, mendapat 26,5%. Dari beras dan gula rantainya masih mudah keluar, rata-rata sesudah 7,9 langkah.','Naikkan β jadi 1'],
  [{b:1},'β sama dengan 1','Sekarang madu dan kurma mendapat 68%. Tapi kalau rantainya sedang di beras dan gula, rata-rata butuh 590 langkah untuk keluar dari sana.']
],()=>[range('b','Nilai β',0,1,0,'',.05),({b})=>{
  const p=bobotTas(b),v=URUT.map(i=>p[i]),keluar=(Math.exp(-10*b)+Math.exp(-5*b))/4
  let s=deretBatang(v,{x0:42,x1:310,dasar:134,puncak:22,maks:Math.max(.3,...v),nama:URUT.map(i=>hurufTas(S10[i])),lebar:22,tulis:x=>persen(x,0),warna:URUT.map(i=>i===iMK?HIJAU:i===iBG?JINGGA:'#a9cfc2')})
  s+=teks(8,151,'isi','var(--quiet)','start')+teks(8,171,'untung','var(--quiet)','start')+URUT.map((i,k)=>teks(42+268/9*(k+.5),171,nilaiTas(S10[i]),'var(--deep)')).join('')
  return [svg(W,178,s,`Peluang madu dan kurma ${persen(p[iMK])}, peluang beras dan gula ${persen(p[iBG])}`)+hint('Hijau tua, madu dan kurma, yang untungnya tertinggi. Jingga, beras dan gula, yang untungnya hanya sedikit di bawahnya.')+angka(['Madu dan kurma',persen(p[iMK])],['Keluar dari beras dan gula',num(1/keluar,keluar<.1?0:1)+' langkah','rata-rata sampai keluar']),
    b===0?'Semua isi sama mungkin, jadi rantai ini tidak mencari untung yang besar.':`Peluang madu dan kurma ${num(Math.exp(b))} kali peluang beras dan gula, karena untungnya selisih 1 poin. Untuk keluar dari beras dan gula, satu barang harus dikeluarkan. Kalau yang terpilih beras, peluang terimanya ${persen(Math.exp(-10*b))}. Kalau gula, ${persen(Math.exp(-5*b))}.`]
}])

const RENCANA=[()=>.1,()=>1,k=>k/400],ALUR=[]
const alurTas=c=>{if(!ALUR[c]){let v=S10.map(x=>sum(x)?0:1);const o=[v],Q={};for(let k=1;k<=400;k++){const b=RENCANA[c](k);v=kali(v,Q[b]??=QTas(S10,b));o.push(v)}ALUR[c]=o}return ALUR[c]}
define('naik','12.1',15,'β yang naik perlahan','Sesudah 400 langkah, cara mana yang paling mungkin memberi untung 16 poin?','Kita mulai dengan ransel kosong, lalu menjalankan 400 langkah. Garis hijau adalah peluang isinya madu dan kurma, dengan untung 16. Garis jingga adalah peluang isinya beras dan gula, dengan untung 15.',[
  [{c:0,n:400},'β tetap 0,1','Rantainya bebas berkeliling, tapi tidak lama bertahan di isi terbaik. Di langkah ke-400, peluang isinya madu dan kurma hanya 18,6%.','Pakai β tetap 1'],
  [{c:1,n:400},'β tetap 1','Peluang isinya beras dan gula langsung sekitar 33%, lalu hampir tidak berubah. Rantai yang sudah sampai di sana jarang bisa keluar.','Naikkan β perlahan'],
  [{c:2,n:400},'β naik dari hampir 0 ke 1','Di akhir, peluang isi terbaik 48,7%. Itu lebih tinggi dari dua cara tadi, tapi beras dan gula masih punya peluang 32,4%. Hasil terbaik tetap tidak dijamin.']
],()=>[pick('c','Nilai β',['Tetap 0,1','Tetap 1','Naik sampai 1'])+range('n','Banyak langkah',0,400,400,'',20),({c,n})=>{
  const o=alurTas(c),X=k=>46+k/400*258,Y=v=>140-v/.6*120,b=n?RENCANA[c](n):0
  let s=[0,.2,.4,.6].map(v=>ruas(46,Y(v),304,Y(v),v?'#cfdad5':'#879b98')+teks(40,Y(v)+4.5,persen(v,0),'var(--quiet)','end')).join('')
  if(n)s+=garisTitik(seq(n+1,k=>[X(k),Y(o[k][iBG])]),JINGGA,2.4)+garisTitik(seq(n+1,k=>[X(k),Y(o[k][iMK])]),HIJAU,2.4)
  s+=titik(X(n),Y(o[n][iBG]),4,JINGGA,'stroke="#fff"')+titik(X(n),Y(o[n][iMK]),4,HIJAU,'stroke="#fff"')+[0,100,200,300,400].map(k=>teks(X(k),158,k)).join('')+keterangan([[HIJAU,'madu dan kurma'],[JINGGA,'beras dan gula']],180)
  return [svg(W,188,s,`Di langkah ke-${n}, peluang madu dan kurma ${persen(o[n][iMK])}, peluang beras dan gula ${persen(o[n][iBG])}`)+hint('Sumbu datar, nomor langkah. Sumbu tegak, peluang yang dihitung tepat.')+angka(['Madu dan kurma',persen(o[n][iMK])],['Beras dan gula',persen(o[n][iBG])],['β di langkah ini',n?num(b):'belum mulai']),
    c===2?'Di awal β kecil, jadi rantainya bebas pindah. Makin lama β makin besar, jadi isi yang untungnya besar makin jarang ditinggalkan. Tidak ada jaminan isi terakhirnya yang terbaik.':c?'Kalau rantainya lebih dulu sampai di beras dan gula, satu barang harus dikeluarkan dulu. Dengan β = 1 langkah itu hampir selalu ditolak.':'Dengan β sekecil ini, peluangnya cepat menuju distribusi stasioner. Distribusi itu sendiri belum terpusat di isi terbaik.']
}])

const VAR=[.25,1,4],SKALA=[['dugaan awal',UNGU],['data',JINGGA],['sesudah data',HIJAU]]
define('presisi','12.1',16,'Dugaan awal dan data','Seberapa dekat dugaan barunya ke data?','Ungu adalah dugaan awal tentang suhu θ. Jingga menunjukkan seberapa cocok setiap θ dengan angka termometer y. Hijau adalah dugaan sesudah melihat y.',[
  [{y:3,m:0,s:1,t:2},'Termometer membaca 3 °C','Varians termometer 1, dan varians dugaan awal 4. Data lebih presisi, jadi mendapat bobot 80%. Dugaan barunya berpusat di 2,4 °C.','Pakai termometer yang kurang teliti'],
  [{y:3,m:0,s:2,t:2},'Termometer kurang teliti','Sekarang kedua variansnya 4. Bobotnya sama besar, jadi pusatnya 1,5 °C, tepat di tengah 0 dan 3.','Perkecil varians dugaan awal'],
  [{y:3,m:0,s:2,t:0},'Sudah yakin sejak awal','Dugaan awal punya varians 0,25, jadi bobotnya sekitar 94%. Data hanya menggeser pusatnya ke sekitar 0,18 °C.']
],()=>[range('y','Angka termometer y',-4,8,3,' °C')+range('m','Pusat dugaan awal μ',-4,8,0,' °C')+pick('s','Varians termometer σ²',VAR.map(x=>num(x)),1)+pick('t','Varians dugaan awal τ²',VAR.map(x=>num(x)),2),({y,m,s:si,t:ti})=>{
  const a=VAR[si],b=VAR[ti],v=1/(1/a+1/b),w=v/a,c=w*y+(1-w)*m,lo=-7,hi=11,X=x=>10+(x-lo)/(hi-lo)*296,atas=pdfNormal(0,0,v)*1.06,Y=p=>136-p/atas*116,g=(p,q)=>seq(181,i=>{const x=lo+(hi-lo)*i/180;return [X(x),Y(pdfNormal(x,p,q))]})
  let s=`<path d="M${X(lo)} 136L${g(c,v).map(([p,q])=>P(p)+' '+P(q)).join('L')}L${X(hi)} 136Z" fill="${MUDA}"/>`+garisTitik(g(m,b),UNGU,2)+garisTitik(g(y,a),JINGGA,2)+garisTitik(g(c,v),HIJAU,2.6)+ruas(10,136,306,136,'#879b98')+[-6,-4,-2,0,2,4,6,8,10].map(x=>teks(X(x),154,num(x,0))).join('')+keterangan(SKALA.map(([n,w])=>[w,n]),177)
  return [svg(W,184,s,`Dugaan sesudah data berpusat di ${num(c)} dengan varians ${num(v)}`)+hint('Sumbu datar, suhu θ dalam °C. Kurva jingga diskalakan supaya luasnya 1.')+angka(['Bobot data',persen(w),'(1/σ²) ÷ (1/σ² + 1/τ²)'],['Pusat dugaan baru',num(c)+' °C'],['Variansnya',num(v)]),
    `Presisinya ${num(1/a)} dari termometer dan ${num(1/b)} dari dugaan awal. Jumlahnya ${num(1/a+1/b)}, jadi varians yang baru 1 ÷ ${num(1/a+1/b)}, ${Math.abs(100*v-Math.round(100*v))<1e-9?'yaitu':'sekitar'} ${num(v)}.`]
}])

// Random walk Metropolis for theta with y = 3, mu = 0, sigma^2 = 1, tau^2 = 4.
const logTeta=x=>-((3-x)**2)/2-x*x/8
const rantaiTeta=(d,n,r,x=3)=>{const o=new Float64Array(n),ganti=new Uint8Array(n);let l=logTeta(x),t=0;o[0]=x;for(let k=1;k<n;k++){const u=x+d*normal(r),m=logTeta(u);if(Math.log(1-r())<m-l){x=u;l=m;t++;ganti[k]=1}o[k]=x}return [o,t,ganti]}
define('histteta','12.1',17,'Histogram θ','Apakah catatannya mengikuti distribusi yang dihitung?','Rantai memakai d = 1 dan berjalan sampai 20.000 catatan. Separuh pertama dibuang. Pilih berapa dari 10.000 catatan sisanya yang digambar. Garis jingga berasal dari distribusi Normal dengan rata-rata 2,4 dan varians 0,8.',[
  [{n:0},'200 catatan','Bentuknya masih kasar. Setiap kali usulan ditolak, nilai yang sama dicatat lagi, jadi beberapa batang cepat meninggi.','Pakai 10.000 catatan'],
  [{n:2},'10.000 catatan','Histogramnya mengikuti kurva Normal. Rata-rata dan varians catatannya dekat dengan 2,4 dan 0,8. Nilai dari rantai lain akan sedikit berbeda.']
],()=>{
  let benih=4
  return [pick('n','Catatan yang digambar',['200','2.000','10.000'])+button('baru','Rantai lain'),({n},act)=>{
    if(act)benih=benihBaru()
    const M=[200,2000,10000][n],[o,,g]=rantaiTeta(1,20000,acakan(benih)),d=Array.from(o.slice(10000,10000+M)),m=rerata(d),v=ragam(d),ulang=M-sum([...g.slice(10000,10000+M)]),lo=Math.min(-2,Math.floor(Math.min(...d))),hi=Math.max(7,Math.ceil(Math.max(...d)))
    return [svg(W,176,gambarHist(hitungKelas(d,lo,hi,2*(hi-lo)),{lo,hi,tanda:seq(hi-lo+1,i=>lo+i).filter(x=>x%2===0).map(x=>[x,num(x,0)]),kurva:x=>M*.5*pdfNormal(x,2.4,.8)}),`Rata-rata ${num(M)} catatan ${num(m,3)}, variansnya ${num(v,3)}`)+hint('Sumbu datar, suhu θ dalam °C. Sumbu tegak, banyak catatan di setiap kelas selebar 0,5. Garis jingga adalah PDF dikali banyak catatan dan lebar kelas.')+angka(['Rata-rata catatan',num(m,3),'hitungan 2,4'],['Varians catatan',num(v,3),'hitungan 0,8']),
      `Dari ${num(M)} catatan ini, ${num(ulang)} sama dengan catatan sebelumnya karena usulannya ditolak. Semuanya tetap dihitung di histogram.`]
  }]
})

const JARAK=[100,1,.01],CATAT=[100,1000,10000]
define('lintasan','12.1',18,'Tiga ukuran langkah','Rantai mana yang paling sering berkeliling di daerah target?','Ketiga rantai mulai di 3 dan mengejar target yang sama. Bedanya hanya simpangan baku usulannya, d. Skala tegak ketiga grafik selalu sama.',[
  [{n:0},'100 catatan pertama','Dengan d = 100 garisnya datar lama, karena hampir semua usulan jatuh jauh di luar. Dengan d = 0,01 garisnya juga hampir datar, tapi karena langkahnya terlalu kecil.','Lihat 10.000 catatan'],
  [{n:2},'10.000 catatan','Rantai d = 1 naik turun melewati daerah target berkali-kali. Rantai d = 0,01 menerima hampir semua usulan, tapi hanya bergerak di sebagian daerahnya.','Lihat 1.000 catatan'],
  [{n:1},'1.000 catatan','Bagian datar di d = 100 terlihat jelas di sini. Setiap bagian datar adalah nilai yang dicatat berulang kali.']
],()=>{
  let benih=40
  return [pick('n','Banyak catatan',CATAT.map(x=>num(x)))+button('baru','Tiga rantai lain'),({n},act)=>{
    if(act)benih=benihBaru()
    const N=CATAT[n],a=JARAK.map((d,i)=>{const [o,,g]=rantaiTeta(d,10000,acakan(benih+977*i));let t=0;for(let k=1;k<N;k++)t+=g[k];return [o.slice(0,N),t]})
    const lo=Math.min(-1,...a.map(([o])=>Math.floor(Math.min(...o)))),hi=Math.max(6,...a.map(([o])=>Math.ceil(Math.max(...o))))
    let s=''
    a.forEach(([o],i)=>{const y0=20+104*i,Y=v=>y0+72-(v-lo)/(hi-lo)*72;s+=teks(36,y0-6,'d = '+num(JARAK[i]),'var(--deep)','start',TEBAL)+[lo,2.4,hi].map(v=>ruas(36,Y(v),306,Y(v),v===2.4?'#cdb9ae':'#cfdad5',v===2.4?PUTUS:'')+teks(30,Y(v)+4.5,num(v),'var(--quiet)','end')).join('')+jejak(o,k=>36+k/(N-1)*270,Y,36,306,[JINGGA,HIJAU,BIRU][i],N>5000?1:1.4)})
    s+=teks(36,318,'1')+teks(171,318,num(N/2))+teks(306,318,num(N),'var(--quiet)','end')
    return [svg(W,326,s,JARAK.map((d,i)=>`d ${num(d)}, diterima ${persen(a[i][1]/(N-1))}`).join('. '))+hint('Sumbu datar, nomor catatan n. Sumbu tegak, nilai θ. Garis putus menandai rata-rata target, 2,4.')+angka(...JARAK.map((d,i)=>['d = '+num(d),persen(a[i][1]/(N-1))+' diterima',`nilai ${num(Math.min(...a[i][0]),1)} sampai ${num(Math.max(...a[i][0]),1)}`])),
      `Dari ${num(N-1)} usulan, yang diterima ${num(a[0][1])} untuk d = 100, ${num(a[1][1])} untuk d = 1, dan ${num(a[2][1])} untuk d = 0,01. Banyak yang diterima belum berarti daerah targetnya sudah dijelajahi.`]
  }]
})

// ---------------------------------------------------------------- 12.2
// Drinks in rows, snacks in columns. Weights are buyers out of ten.
const PESAN=[[4,2],[1,3]],MINUM=['Kopi','Teh'],KUDAP=['pisang','roti']
const undiMinum=(y,r)=>r()*(PESAN[0][y]+PESAN[1][y])<PESAN[0][y]?0:1,undiKudap=(x,r)=>r()*(PESAN[x][0]+PESAN[x][1])<PESAN[x][0]?0:1
define('pesanan','12.2',0,'Satu undian demi satu','Bagian mana yang diundi ulang sekarang?','Angka di kotak adalah banyak pembeli dari setiap 10. Mulai dari teh dan roti, lalu undi minuman dan camilan bergantian. Kotak jingga adalah pasangan yang sekarang.',[
  [{n:0},'Pasangan awal','Kita mulai dari teh dan roti. Pasangan awal ini boleh dipilih sendiri.','Undi minumannya'],
  [{n:1},'Minuman diundi, rotinya tetap','Lihat kolom roti saja. Ada 2 pembeli kopi dan 3 pembeli teh. Jadi peluang kopi 2/5, dan kali ini hasilnya kopi.','Undi camilannya'],
  [{n:2},'Camilan diundi, kopinya tetap','Sekarang lihat baris kopi. Ada 4 pembeli pisang dan 2 pembeli roti, jadi peluang pisang 2/3. Satu putaran selesai.','Lanjut sampai 8 undian'],
  [{n:8},'Empat putaran','Setiap undian memakai hasil yang paling baru. Kadang hasilnya sama seperti sebelumnya, dan itu tetap dicatat.']
],()=>{
  const buat=r=>{const a=[[1,1]];for(let k=1;k<=12;k++){const [x,y]=a[k-1];a.push(k%2?[undiMinum(y,r),y]:[x,undiKudap(x,r)])}return a}
  let a=buat(acakan(7))
  return [range('n','Banyak undian',0,12,0)+button('baru','Undian lain'),({n},act)=>{
    if(act)a=buat(acakan(benihBaru()))
    const [x,y]=a[n],minum=n%2===1,X=j=>92+108*j,Y=i=>26+54*i
    let s=KUDAP.map((t,j)=>teks(X(j)+50,18,t,'var(--deep)','middle',n&&minum&&j===y?TEBAL:'')).join('')+MINUM.map((t,i)=>teks(82,Y(i)+29,t,'var(--deep)','end',n&&!minum&&i===x?TEBAL:'')).join('')
    PESAN.forEach((r,i)=>r.forEach((w,j)=>{const ini=i===x&&j===y,lihat=n&&(minum?j===y:i===x);s+=kotak(X(j),Y(i),100,46,ini?JINGGA:lihat?MUDA:'#f4f6f5',`rx="8" stroke="${ini?'#b04c22':lihat?'#3c8f79':'#ccd8d3'}" stroke-width="${ini?2.6:lihat?1.8:1}"`)+`<text x="${X(j)+50}" y="${Y(i)+(lihat?21:29)}" font-size="15" text-anchor="middle" fill="#173f3a" ${TEBAL}>${w}</text>`+(lihat?`<text x="${X(j)+50}" y="${Y(i)+38}" font-size="13" text-anchor="middle" fill="#173f3a">peluang ${w}/${minum?PESAN[0][y]+PESAN[1][y]:PESAN[x][0]+PESAN[x][1]}</text>`:'')}))
    const kop=i=>a[2*i]&&2*i<=n?a[2*i]:null
    s+=teks(8,154,'sesudah tiap putaran','var(--quiet)','start')+seq(7,i=>{const q=kop(i);return kotak(8+43*i,162,40,34,q?i===Math.floor(n/2)?'#fbdcc5':MUDA:'#eef2f0','rx="4"')+(q?`<text x="${28+43*i}" y="176" font-size="12" text-anchor="middle" fill="#173f3a">${MINUM[q[0]].toLowerCase()}</text><text x="${28+43*i}" y="190" font-size="12" text-anchor="middle" fill="#173f3a">${KUDAP[q[1]]}</text>`:'')}).join('')
    const t=minum?[PESAN[0][y],PESAN[1][y]]:[PESAN[x][0],PESAN[x][1]]
    return [svg(W,200,s,`Sesudah ${n} undian pasangannya ${MINUM[x]} dan ${KUDAP[y]}`)+hint('Kotak bergaris hijau adalah pilihan yang mungkin di undian terakhir. Baris bawah mencatat pasangan awal dan pasangan sesudah setiap dua undian.')+angka(['Sekarang',`${MINUM[x]} dan ${KUDAP[y]}`],['Yang baru diundi',n?minum?'minuman':'camilan':'belum ada']),
      !n?'Belum ada undian. Undian pertama akan mengundi ulang minumannya, dan hasilnya boleh sama.':minum?`Camilannya ${KUDAP[y]}, jadi peluang kopi ${t[0]}/${sum(t)} dan peluang teh ${t[1]}/${sum(t)}. Hasilnya ${MINUM[x].toLowerCase()}.`:`Minumannya ${MINUM[x].toLowerCase()}, jadi peluang pisang ${pecah(t[0],sum(t))} dan peluang roti ${pecah(t[1],sum(t))}. Hasilnya ${KUDAP[y]}.`]
  }]
})

const TABEL=[PESAN,[[5,0],[0,5]]]
// One update of a distribution on the four pairs, in the order kopi pisang, kopi roti, teh pisang, teh roti.
const perbaruiMinum=(v,T)=>{const o=[0,0,0,0];for(let y=0;y<2;y++){const m=v[y]+v[2+y],t=T[0][y]+T[1][y];for(let x=0;x<2;x++)o[2*x+y]=m*T[x][y]/t}return o}
const perbaruiKudap=(v,T)=>{const o=[0,0,0,0];for(let x=0;x<2;x++){const m=v[2*x]+v[2*x+1],t=T[x][0]+T[x][1];for(let y=0;y<2;y++)o[2*x+y]=m*T[x][y]/t}return o}
const gibbsSebaran=(T,acak,n)=>{let v=[0,0,0,1];for(let k=1;k<=n;k++){const p=perbaruiMinum(v,T),q=perbaruiKudap(v,T);v=acak?p.map((x,i)=>(x+q[i])/2):k%2?p:q}return v}
define('putaran','12.2',6,'Sesudah n undian','Apakah semua pasangan akhirnya mendapat peluang yang benar?','Pasangan awalnya selalu teh dan roti. Batang hijau adalah peluang setiap pasangan sesudah n undian. Garis jingga adalah peluang dari tabel bersama.',[
  [{t:0,s:0,n:2},'Satu putaran berurutan','Teh dan roti masih terlalu besar, 45%, padahal targetnya 30%.','Lanjut sampai 8 undian'],
  [{t:0,s:0,n:8},'Empat putaran berurutan','Semua batang sudah dekat dengan garis jingga. Jarak terbesarnya sekitar 0,1 poin persentase.','Undi bagiannya secara acak'],
  [{t:0,s:1,n:8},'Bagiannya dipilih acak','Targetnya sama. Tapi kadang bagian yang sama terpilih berturut-turut, jadi di tabel ini perlu lebih banyak undian.','Ganti tabelnya'],
  [{t:1,s:1,n:8},'Hanya dua pasangan yang mungkin','Sekarang kopi selalu dengan pisang, dan teh selalu dengan roti. Mengganti satu bagian saja tidak mungkin, jadi peluangnya tidak pernah bergerak.']
],()=>[pick('t','Tabel pesanan',['Semua pasangan mungkin','Hanya dua pasangan'])+pick('s','Urutan undian',['Bergantian','Dipilih acak'])+range('n','Banyak undian',0,20,2),({t,s:acak,n})=>{
  const v=gibbsSebaran(TABEL[t],acak,n),q=TABEL[t].flat().map(x=>x/10),beda=Math.max(...v.map((x,i)=>Math.abs(x-q[i]))),nama=[[0,0],[0,1],[1,0],[1,1]]
  const s=deretBatang(v,{x0:8,x1:308,dasar:140,puncak:24,acuan:q,nama:nama.map(([a])=>MINUM[a]),lebar:46})+nama.map(([,b],i)=>teks(45.5+75*i,173,KUDAP[b])).join('')
  return [svg(W,180,s,`Sesudah ${n} undian, peluang empat pasangan ${v.map(x=>persen(x)).join(', ')}`)+hint(`Peluang dihitung tepat, tanpa simulasi. ${acak?'Setiap undian memilih minuman atau camilan dengan peluang 1/2.':'Undian ganjil untuk minuman, undian genap untuk camilan.'}`)+angka(['Jarak terbesar ke target',poin(beda)],['Target teh dan roti',persen(q[3],0)]),
    t?'Kalau camilannya roti, minumannya pasti teh. Kalau minumannya teh, camilannya pasti roti. Rantai ini tidak pernah sampai ke kopi dan pisang, walaupun pasangan itu punya peluang 50%.':n===0?'Belum ada undian, jadi pasangannya pasti teh dan roti.':beda<.0005?'Peluangnya sudah hampir sama dengan tabel bersama. Pasangan awalnya hampir tidak berpengaruh lagi.':'Pasangan awal masih memengaruhi peluangnya. Tambah undiannya untuk melihat jaraknya mengecil.']
}])

// The ten nodes and twelve edges of Figure 12.4, in our own coordinates.
const NAMA='ABCDEFGHIJ',LETAK=[[344,42],[442,50],[555,37],[245,81],[399,121],[496,113],[262,170],[360,204],[458,204],[237,253]].map(([x,y])=>[20+(x-237)*.868,20+(y-37)*.82])
const SISI='AB BE BF CF DE EF EG EH FI GH GJ HI'.split(' ').map(e=>[...e].map(c=>NAMA.indexOf(c))),TETANGGA=seq(10,v=>SISI.filter(e=>e.includes(v)).map(([a,b])=>a===v?b:a))
const CAT=['#ffffff','#2b3a3d','#b3bfbc','#e9955f'],KATACAT=['putih','hitam','abu-abu','jingga'],AWALCAT=[0,1,1,2,0,2,1,2,1,0]
const bolehCat=(c,v,k)=>seq(k,i=>i).filter(w=>TETANGGA[v].every(u=>c[u]!==w))
define('warna','12.2',7,'Mengecat satu titik','Warna apa saja yang boleh dipakai di titik ini?','Dua titik yang dihubungkan garis harus berbeda warna. Pilih satu titik untuk melihat warna yang boleh. Mengecat ulang berarti mengundi satu dari warna itu, dan hasilnya bisa sama dengan warna sekarang.',[
  [{v:9,k:0},'Titik J punya dua pilihan','Tetangganya hanya G yang hitam. Jadi J boleh putih atau abu-abu, masing-masing dengan peluang 1/2.','Pilih titik E'],
  [{v:4,k:0},'Titik E terkunci','Tetangganya memakai hitam dan abu-abu, jadi E hanya boleh putih. Mengecat ulang E tidak mengubah apa pun.','Tambah warna keempat'],
  [{v:4,k:1},'Dengan warna keempat','Sekarang E boleh putih atau jingga. Satu warna tambahan membuka jalan yang tadinya tertutup.']
],()=>{
  let c=AWALCAT.slice(),pilih=null
  return [pick('v','Titik',[...NAMA],9)+pick('k','Banyak warna',['3 warna','4 warna'])+button('cat','Cat ulang titik ini')+button('awal','Kembali ke warna awal','ghost'),({v,k},act)=>{
    const K=3+k;let kata=''
    if(act==='awal'||!k&&c.includes(3))c=AWALCAT.slice()
    const b=bolehCat(c,v,K)
    if(act==='cat'){const w=b[randomInt(b.length)];kata=w===c[v]?`Hasil undiannya ${KATACAT[w]} lagi, jadi pewarnaannya tetap. `:`Hasil undiannya ${KATACAT[w]}. `;c[v]=w}
    let s=SISI.map(([p,q])=>ruas(...LETAK[p],...LETAK[q],p===v||q===v?'#b04c22':'#7f958f')).join('')+LETAK.map((p,i)=>simpul(p,NAMA[i],{r:15,isi:CAT[c[i]],teks:c[i]===1?'#fff':'#173f3a',garis:i===v?'#b04c22':'#3c6f66',tebal:i===v?3.4:1.5})).join('')
    s+=teks(8,232,`boleh untuk ${NAMA[v]}`,'var(--deep)','start')+seq(K,i=>{const ok=b.includes(i),x=118+50*i;return kotak(x,214,42,26,CAT[i],`rx="5" stroke="${ok?'#3c6f66':'#ccd8d3'}" stroke-width="${ok?1.6:1}"${ok?'':' opacity=".28"'}`)+(ok?'':ruas(x+6,234,x+36,220,'#b04c22'))}).join('')
    const warnaTetangga=[...new Set(TETANGGA[v].map(u=>c[u]))].sort()
    return [svg(W,246,s,`Titik ${NAMA[v]} berwarna ${KATACAT[c[v]]}. Yang boleh ${b.map(i=>KATACAT[i]).join(' atau ')}`)+hint('Garis jingga menunjuk ke tetangga titik yang dipilih. Kotak yang dicoret adalah warna yang sudah dipakai tetangganya.')+angka(['Warna sekarang',KATACAT[c[v]]],['Peluang tiap warna yang boleh',pecah(1,b.length)]),
      kata+(b.length===1?`Tetangga ${NAMA[v]} sudah memakai ${daftarKata(warnaTetangga.map(i=>KATACAT[i]))}. Hanya ${KATACAT[b[0]]} yang tersisa.`:`Tetangga ${NAMA[v]} memakai ${daftarKata(warnaTetangga.map(i=>KATACAT[i]))}. Jadi ${NAMA[v]} boleh ${daftarKata(b.map(i=>KATACAT[i])).replace(/ dan /,' atau ')}.`)]
  }]
})

const jalanCat=(k,n,r)=>{const c=AWALCAT.slice(),h=seq(10,()=>[0,0,0,0]),z=new Set();for(let t=0;t<=n;t++){if(t){const v=Math.floor(10*r()),b=bolehCat(c,v,k);c[v]=b[Math.floor(b.length*r())]}c.forEach((w,i)=>h[i][w]++);z.add(c.join(''))}return [h.map(a=>a.map(x=>x/(n+1))),z.size]}
define('jangkau','12.2',8,'Warna yang pernah muncul','Titik mana yang warnanya tidak pernah berubah?','Mulai dari pewarnaan awal tadi, lalu setiap langkah satu titik acak dicat ulang. Setiap baris menunjukkan berapa bagian waktu titik itu memakai tiap warna.',[
  [{k:0,n:1},'Tiga warna, 10.000 langkah','Setiap baris adalah satu titik. B, E, F, G, dan H hanya punya satu warna sepanjang waktu. Kelimanya ada di dua segitiga. Titik lain berganti di antara dua warna.','Pakai empat warna'],
  [{k:1,n:1},'Empat warna, 10.000 langkah','Sekarang setiap titik pernah memakai keempat warna. Rantainya bisa sampai ke semua pewarnaan, walaupun 10.000 langkah belum cukup untuk mengunjungi semuanya.']
],()=>{
  let benih=9
  return [pick('k','Banyak warna',['3 warna','4 warna'])+pick('n','Banyak langkah',['100','10.000'],1)+button('baru','Jalan lain'),({k,n},act)=>{
    if(act)benih=benihBaru()
    const N=n?10000:100,[h,z]=jalanCat(3+k,N,acakan(benih)),total=k?27216:288
    const s=h.map((a,i)=>{const y=6+18*i;let x=34;return teks(20,y+12,NAMA[i],'var(--deep)','middle',TEBAL)+a.map((p,w)=>{const L=p*272,g=p?kotak(x,y,L,14,CAT[w],'stroke="#6f8781" stroke-width=".8"'):'';x+=L;return g}).join('')}).join('')
    const kunci=seq(3+k,i=>kotak(8+78*i,190,13,13,CAT[i],'stroke="#6f8781" stroke-width=".8" rx="2"')+teks(26+78*i,201,KATACAT[i],'var(--deep)','start')).join('')
    return [svg(W,208,s+kunci,`Dalam ${num(N)} langkah rantai mengunjungi ${num(z)} dari ${num(total)} pewarnaan`)+hint(`Panjang setiap warna adalah bagian dari ${num(N+1)} catatan, yaitu pewarnaan awal dan pewarnaan sesudah setiap langkah.`)+angka(['Pewarnaan yang dikunjungi',num(z)],['Semua yang sah',num(total),`dengan ${3+k} warna`]),
      k?'Dengan empat warna tidak ada titik yang terkunci selamanya. Rantainya irreducible, jadi distribusi stasionernya hanya satu, yaitu sama rata.':'Dua segitiganya terkunci, jadi dari awal ini rantai hanya bisa sampai ke 32 pewarnaan. Catatannya tidak boleh disebut sampel acak dari semua 288 pewarnaan.']
  }]
})

// Table 12.1. Each string is one species over seventeen islands.
const BURUNG=['00111111110111111','11111111110101100','11111111111101100','00111001010110111','11101111110101100','00000000001010000','00111111100101100','00000000000100000','00111111110100100','00111111110101100','00111011010000000','00110000000000000','11111111111111111']
const DATA=BURUNG.map(s=>[...s].reduce((m,c,i)=>m|(+c<<i),0)),bit=(t,i,j)=>t[i]>>j&1
const popcount=x=>{let n=0;while(x){x&=x-1;n++}return n}
const sahTukar=(t,i,j,a,b)=>i!==j&&a!==b&&bit(t,i,a)!==bit(t,i,b)&&bit(t,j,a)===bit(t,i,b)&&bit(t,j,b)===bit(t,i,a)
const tukar=(t,i,j,a,b)=>{const m=1<<a|1<<b;t[i]^=m;t[j]^=m}
const langkahBurung=(t,r)=>{const i=Math.floor(13*r());let j=Math.floor(12*r());if(j>=i)j++;const a=Math.floor(17*r());let b=Math.floor(16*r());if(b>=a)b++;if(sahTukar(t,i,j,a,b)&&r()<.5){tukar(t,i,j,a,b);return true}return false}
const takBertemu=t=>{let n=0;for(let i=0;i<13;i++)for(let j=0;j<i;j++)if(!(t[i]&t[j]))n++;return n}
define('burung','12.2',10,'Menukar empat kotak','Kapan empat kotak ini boleh ditukar?','Baris adalah 13 spesies dan kolom adalah 17 pulau. Kotak hijau berarti spesies itu tercatat di sana. Pilih dua baris dan dua kolom, lalu lihat empat kotak di pertemuannya.',[
  [{i:1,j:3,a:1,b:17},'Spesies 1 dan 3, pulau 1 dan 17','Lihat dua pulau ini saja. Spesies 1 tercatat di pulau 17, tapi tidak di pulau 1. Spesies 3 sebaliknya. Pola silang seperti ini boleh dibalik.','Tukar keempatnya'],
  [{i:1,j:3,a:1,b:17,act:'tukar'},'Sesudah ditukar','Kedua baris yang dipilih kehilangan satu dan mendapat satu. Kedua kolomnya juga begitu. Jadi jumlahnya tetap, misalnya spesies 1 masih tercatat di 14 pulau.','Pilih kotak yang lain'],
  [{i:5,j:13,a:1,b:4},'Spesies 5 dan 13, pulau 1 dan 4','Spesies 13 ada di kedua pulau. Kalau satu kotak diubah, jumlah baris atau kolomnya ikut berubah. Jadi tabelnya tetap.','Jalankan 1.000 langkah acak'],
  [{i:5,j:13,a:1,b:4,act:'acak'},'Sesudah 1.000 langkah acak','Kebanyakan langkah memilih empat kotak yang tidak silang, jadi tabelnya tetap. Kalau kotaknya silang, isinya ditukar dengan peluang 1/2. Jumlah di kanan dan di bawah selalu sama seperti data awal.']
],()=>{
  let t=DATA.slice(),ubah=0;const r=acakan(13)
  return [range('i','Baris pertama',1,13,1)+range('j','Baris kedua',1,13,3)+range('a','Kolom pertama',1,17,1)+range('b','Kolom kedua',1,17,17)+button('tukar','Tukar empat kotak ini')+button('acak','1.000 langkah acak')+button('awal','Kembali ke data','ghost'),({i,j,a,b},act)=>{
    i--;j--;a--;b--;let kata=''
    const sebelum=sahTukar(t,i,j,a,b)
    if(act==='awal'){t=DATA.slice();ubah=0;kata='Tabelnya kembali ke data awal. '}
    if(act==='tukar'){if(sebelum){tukar(t,i,j,a,b);ubah++;kata='Keempat kotaknya sudah ditukar. '}else kata='Tidak ada yang ditukar. '}
    if(act==='acak'){let m=0;for(let k=0;k<1000;k++)if(langkahBurung(t,r))m++;ubah+=m;kata=`Dari 1.000 langkah acak, ${m} mengubah tabelnya. `}
    const sah=sahTukar(t,i,j,a,b),x0=26,y0=20,u=15,v=14.5,pas=(p,q)=>(p===i||p===j)&&(q===a||q===b)
    let s=seq(17,q=>(q%2?'':teks(x0+u*q+u/2-.5,13,q+1,q===a||q===b?'var(--rust)':'var(--quiet)','middle',q===a||q===b?TEBAL:''))).join('')
    for(let p=0;p<13;p++){
      const y=y0+v*p;s+=teks(20,y+11.5,p+1,p===i||p===j?'var(--rust)':'var(--quiet)','end',p===i||p===j?TEBAL:'')
      for(let q=0;q<17;q++){const z=bit(t,p,q);s+=kotak(x0+u*q,y,u-1.5,v-1.5,z?HIJAU:'#e9efec',(p===i||p===j||q===a||q===b)&&!pas(p,q)?'stroke="#c9ae93" stroke-width=".8"':'')}
      s+=teks(306,y+11.5,popcount(t[p]),'var(--deep)','end')
    }
    for(const p of [i,j])for(const q of [a,b])s+=`<rect x="${P(x0+u*q-1)}" y="${P(y0+v*p-1)}" width="15.5" height="15" fill="none" stroke="#b04c22" stroke-width="2.6"/>`
    s+=seq(17,q=>q%2?'':teks(x0+u*q+u/2-.5,y0+v*13+13,sum(t.map((_,p)=>bit(t,p,q))),'var(--deep)')).join('')+teks(306,y0+v*13+13,'122','var(--deep)','end',TEBAL)
    const isi=p=>`${bit(t,p,a)} ${bit(t,p,b)}`
    return [svg(W,y0+v*13+18,s,`Empat kotak berisi ${isi(i)} dan ${isi(j)}`)+hint('Angka di kanan dan di bawah adalah jumlah baris dan kolom. Supaya muat, nomor dan jumlah kolom hanya ditulis untuk pulau ganjil.')+angka(['Empat kotaknya',`${isi(i)} / ${isi(j)}`],['Boleh ditukar',i===j||a===b?'pilih yang berbeda':sah?'ya':'tidak']),
      kata+(i===j||a===b?'Pilih dua baris yang berbeda dan dua kolom yang berbeda.':sah?'Polanya silang, jadi boleh dibalik. Di rantainya, pembalikan ini dilakukan dengan peluang 1/2.':'Polanya tidak silang. Menukar isinya akan mengubah jumlah baris atau kolom, jadi rantainya tetap di tabel ini.')]
  }]
})

const LANGKAHB=[2000,200000,2000000]
define('banding','12.2',11,'Data dan tabel acak','Berapa bagian tabel acak yang punya paling sedikit 10 pasangan seperti di data?','Untuk setiap tabel, hitung pasangan spesies yang tidak pernah tercatat di pulau yang sama. Di data ada 10 dari 78 pasangan. Rantai mulai dari data, lalu separuh langkah pertama dibuang.',[
  [{n:0},'Baru 2.000 langkah','Rantainya baru sedikit bergerak dari data, jadi histogram ini masih dipengaruhi tabel awal. Jangan dulu mengambil kesimpulan.','Jalankan 2.000.000 langkah'],
  [{n:2},'Dengan 2.000.000 langkah','Sebagian besar tabel acak punya 3 sampai 6 pasangan. Hanya sekitar 1,6% yang punya 10 pasangan atau lebih.']
],()=>{
  let benih=2
  return [pick('n','Banyak langkah',LANGKAHB.map(x=>num(x)))+button('baru','Rantai lain'),({n},act)=>{
    if(act)benih=benihBaru()
    const N=LANGKAHB[n],r=acakan(benih),t=DATA.slice(),h=seq(79,()=>0);let k0=takBertemu(t)
    for(let k=1;k<=N;k++){
      // The same move as langkahBurung, written out because it runs two million times.
      const i=13*r()|0;let j=12*r()|0;if(j>=i)j++;const a=17*r()|0;let b=16*r()|0;if(b>=a)b++
      const x=t[i],m=1<<a|1<<b
      if(((x^t[j])&m)===m&&(x&m)!==0&&(x&m)!==m&&r()<.5){t[i]^=m;t[j]^=m;k0=takBertemu(t)}
      if(k>N/2)h[k0]++
    }
    const M=N/2,p=sum(h.slice(10))/M,m=sum(h.map((x,i)=>x*i))/M,v=seq(14,i=>i<13?h[i]/M:sum(h.slice(13))/M),maks=Math.max(...v)*1.08
    let s=deretBatang(v,{x0:8,x1:308,dasar:140,puncak:20,maks,angka:false,lebar:17,nama:seq(14,i=>i<13?i:'13+'),warna:seq(14,i=>i>=10?JINGGA:HIJAU)})
    const X=8+300/14*10
    s+=ruas(X,26,X,140,'var(--rust)',PUTUS)+teks(X+5,22,'data, 10','var(--rust)','start',TEBAL)+teks(158,175,'pasangan yang tidak pernah tercatat sepulau')
    return [svg(W,182,s,`Dari ${num(M)} tabel acak, ${persen(p)} punya paling sedikit 10 pasangan yang tidak pernah tercatat di pulau yang sama`)+hint('Tinggi batang, bagian dari catatan yang dipakai. Jingga, paling sedikit 10 pasangan. Catatan yang berdekatan bisa berasal dari tabel yang sama.')+angka(['Paling sedikit 10 pasangan',persen(p),`dari ${num(M)} catatan`],['Rata-rata tabel acak',num(m,1)+' pasangan','di data ada 10']),
      n===0?'Catatannya masih sedikit dan berdekatan dengan data. Bagian yang kamu lihat bisa sangat berubah di rantai lain.':p<.05?'Dengan ukuran ini, datanya termasuk jarang di antara tabel acak dengan jumlah yang sama. Itu belum menjelaskan penyebabnya.':'Di rantai ini bagian jingganya tidak kecil. Coba lebih banyak langkah sebelum mengambil kesimpulan.']
  }]
})

const jalurTelur=(r,n,{lam=10,a=1,b=1,x=7}={})=>{const o=[[.5,14]];for(let k=1;k<=n;k++){const [p,N]=o[k-1];o.push(k%2?[undiBeta(x+a,N-x+b,r),N]:[p,x+undiPoisson(lam*(1-p),r)])}return o}
define('telur','12.2',13,'Dua undian bergantian','Apa yang diundi, dan angka mana yang dipakai?','Tujuh telur menetas. Banyak seluruh telur N dan peluang menetas p tidak diketahui. Mulai dari tebakan N = 14 dan p = 0,5, lalu undi p dan N bergantian.',[
  [{n:0},'Tebakan awal','Tujuh telur menetas, dan kita menebak ada tujuh lagi yang tidak menetas. Tebakan p = 0,5 langsung diganti di undian pertama, jadi nilainya tidak berpengaruh.','Undi p'],
  [{n:1},'p diundi memakai N yang sekarang','Dari 14 telur ada 7 yang menetas dan 7 yang tidak. Jadi p diundi dari Beta dengan a = 8 dan b = 8.','Undi N'],
  [{n:2},'N diundi memakai p yang baru','Banyak telur yang tidak menetas diundi dari Poisson dengan rata-rata 10 × (1 − p). Hasilnya ditambah 7.','Lanjut sampai 12 undian'],
  [{n:12},'Enam putaran','Angkanya terus berubah. Setiap undian memakai nilai yang paling baru dari bagian yang lain.']
],()=>{
  let a=jalurTelur(acakan(6),12)
  return [range('n','Banyak undian',0,12,0)+button('baru','Undian lain'),({n},act)=>{
    if(act)a=jalurTelur(acakan(benihBaru()),12)
    const [p,N]=a[n],baruP=n%2===1,banyak=Math.min(N,34),L=x=>40+x*260
    let s=teks(8,18,`N = ${N}`,n&&!baruP?'var(--rust)':'var(--deep)','start',TEBAL)+teks(308,18,`7 menetas, ${N-7} tidak`,'var(--quiet)','end')
    s+=seq(34,i=>`<ellipse cx="${17+17.6*(i%17)}" cy="${40+26*Math.floor(i/17)}" rx="6.6" ry="8.6" fill="${i<7?JINGGA:i<banyak?'#fff':'#f1f4f2'}" stroke="${i<banyak?'#8a6a4a':'#e3e9e6'}" stroke-width="1.3"/>`).join('')
    s+=teks(8,104,`p = ${num(p)}`,n&&baruP?'var(--rust)':'var(--deep)','start',TEBAL)+teks(308,104,'peluang satu telur menetas','var(--quiet)','end')+kotak(40,112,260,16,PUCAT,'rx="4"')+kotak(40,112,260*p,16,HIJAU,'rx="4"')+teks(32,125,'0','var(--quiet)','end')+teks(308,125,'1','var(--quiet)','middle')
    const dari=n?baruP?`Beta ${8} dan ${N-6}`:`7 + Poisson ${num(10*(1-p))}`:'tebakan'
    return [svg(W,136,s,`Sesudah ${n} undian, N ${N} dan p ${num(p)}`)+hint('Telur jingga menetas. Telur putih adalah tebakan untuk yang tidak menetas. Angka jingga adalah yang baru diundi.')+angka(['Yang baru diundi',n?baruP?'p':'N':'belum ada'],['Diundi dari',dari]),
      !n?'Undian pertama akan mengganti p, memakai N = 14.':baruP?`N masih ${N}. Dengan 7 menetas dan ${N-7} tidak, p diundi dari Beta dengan a = 8 dan b = ${N-6}. Hasilnya sekitar ${num(p)}.`:`p masih sekitar ${num(p)}. Banyak telur yang tidak menetas diundi dari Poisson dengan rata-rata sekitar ${num(10*(1-p))}. Hasilnya ${N-7}, jadi N = ${N}.`]
  }]
})

const AB=[[1,1],[2,2],[2,8]]
// Exact posterior summaries by adding over N, and by a fine grid for p.
const teoriTelur=(lam,[a,b],x)=>{const n=seq(70,i=>x+i),w=n.map(N=>N*Math.log(lam)-lnGamma(N-x+1)+lnGamma(N-x+b)-lnGamma(N+a+b)),m=Math.max(...w),q=w.map(v=>Math.exp(v-m)),Z=sum(q),pn=q.map(v=>v/Z);return {pn,ep:sum(pn.map((v,i)=>v*(x+a)/(n[i]+a+b))),en:sum(pn.map((v,i)=>v*n[i])),pdf:t=>sum(pn.map((v,i)=>v<1e-9?0:v*pdfBeta(t,x+a,i+b)))}}
define('duahist','12.2',14,'Dugaan untuk p dan N','Apa yang kita tahu tentang p dan N sesudah melihat telur yang menetas?','Setiap rantai punya 20.000 catatan, dan 10.000 yang pertama dibuang. Titik dan garis jingga adalah hitungan tanpa simulasi.',[
  [{l:10,x:7,c:0},'Tujuh telur menetas','Nilai p yang besar lebih masuk akal, dan rata-ratanya sekitar 0,68. N tidak mungkin kurang dari 7.','Ubah menjadi dua yang menetas'],
  [{l:10,x:2,c:0},'Hanya dua yang menetas','Sekarang p yang kecil lebih masuk akal. Rata-rata N menjadi sekitar 9, karena banyak telur diduga tidak menetas.','Kembali ke tujuh, ganti dugaan awal'],
  [{l:10,x:7,c:2},'Dugaan awal condong ke p kecil','Dengan a = 2 dan b = 8, dugaan awal untuk p berpusat di 0,2. Datanya menarik p ke atas, dan N menjadi lebih besar untuk menjelaskan tujuh telur yang menetas.']
],()=>{
  let benih=7
  return [range('l','Rata-rata banyak telur λ',5,20,10)+range('x','Telur yang menetas x',0,12,7)+pick('c','Dugaan awal p',AB.map(([a,b])=>`a = ${a} b = ${b}`))+button('baru','Rantai lain'),({l,x,c},act)=>{
    if(act)benih=benihBaru()
    const r=acakan(benih),[a,b]=AB[c],t=teoriTelur(l,AB[c],x),ps=[],ns=[];let N=2*x
    for(let k=0;k<20000;k++){const p=k?undiBeta(x+a,N-x+b,r):.5;if(k)N=x+undiPoisson(l*(1-p),r);if(k>=10000){ps.push(p);ns.push(N)}}
    const lo=x,hi=Math.max(x+24,...ns),cn=hitungKelas(ns,lo-.5,hi+.5,hi-lo+1)
    const s=teks(8,12,'p, peluang satu telur menetas','var(--deep)','start',TEBAL)+gambarHist(hitungKelas(ps,0,1,20),{lo:0,hi:1,tanda:kelasBeta,kurva:u=>500*t.pdf(u),puncak:28,dasar:132})+teks(8,170,'N, banyak seluruh telur','var(--deep)','start',TEBAL)+gambarHist(cn,{lo:lo-.5,hi:hi+.5,tanda:seq(Math.floor((hi-lo)/4)+1,i=>[x+4*i,x+4*i]),titikTeori:t.pn.slice(0,hi-lo+1).map(v=>10000*v),puncak:186,dasar:290,warna:BIRU})
    return [svg(W,314,s,`Rata-rata catatan p ${num(rerata(ps),3)} dan rata-rata catatan N ${num(rerata(ns))}`)+hint('Sumbu tegak, banyak catatan dari 10.000. Kelas p selebar 0,05, dan setiap batang N untuk satu bilangan bulat.')+angka(['Rata-rata catatan p',num(rerata(ps),3),'hitungan '+num(t.ep,3)],['Rata-rata catatan N',num(rerata(ns)),'hitungan '+num(t.en)]),
      `N paling kecil ${x}, karena ${x} telur sudah menetas. Selisih antara catatan dan hitungan berasal dari keacakan rantainya.`]
  }]
})

// ---------------------------------------------------------------- 12.3
const AWAL5=[-2,0,2,4,6]
define('limarantai','12.3',0,'Lima titik awal','Apakah kelima rantai memberi jawaban yang mirip?','Lima rantai mulai di −2, 0, 2, 4, dan 6. Semuanya mengejar distribusi dengan rata-rata 2,4. Setiap titik adalah rata-rata catatan satu rantai sesudah separuh pertamanya dibuang.',[
  [{d:2,n:1},'Usulan sangat kecil, d = 0,01','Hampir semua usulan diterima. Tapi setiap rantai masih di dekat titik awalnya, jadi kelima jawabannya berjauhan.','Pakai d = 1'],
  [{d:1,n:1},'Usulan sedang, d = 1','Penolakannya lebih banyak, dan kelima jawabannya berkumpul di dekat 2,4.','Pakai d = 100'],
  [{d:0,n:1},'Usulan sangat besar, d = 100','Hanya sekitar 1% usulan yang diterima. Titik awalnya tidak lagi menentukan, tapi kelima jawabannya lebih menyebar daripada dengan d = 1.']
],()=>{
  let benih=60
  return [pick('d','Simpangan baku usulan d',JARAK.map(x=>num(x)),2)+pick('n','Catatan per rantai',['1.000','10.000'],1)+button('baru','Lima rantai lain'),({d,n},act)=>{
    if(act)benih=benihBaru()
    const N=n?10000:1000,a=AWAL5.map((x,i)=>{const [o,t]=rantaiTeta(JARAK[d],N,acakan(benih+977*i),x);return [rerata(o.slice(N/2)),t/(N-1)]}),X=x=>24+(x+2.6)/9.2*284
    let s=ruas(X(2.4),8,X(2.4),152,'var(--rust)',PUTUS)
    a.forEach(([m],i)=>{const y=22+28*i;s+=ruas(24,y,308,y,'#cfdad5')+titik(X(AWAL5[i]),y,5,'#fff','stroke="#7f958f" stroke-width="1.8"')+titik(X(m),y,6,HIJAU,'stroke="#fff" stroke-width="1.2"')+teks(12,y+4.5,i+1)})
    s+=ruas(24,152,308,152,'#879b98')+[-2,0,2,4,6].map(x=>teks(X(x),170,num(x,0))).join('')
    const m=a.map(q=>q[0]),lebar=Math.max(...m)-Math.min(...m)
    return [svg(W,178,s,`Rata-rata kelima rantai ${m.map(x=>num(x)).join(', ')}`)+hint('Setiap baris satu rantai. Lingkaran kosong, titik awal. Lingkaran hijau, rata-rata catatannya. Garis putus, rata-rata yang benar.')+angka(['Usulan diterima',persen(rerata(a.map(q=>q[1])))],['Jarak jawaban terjauh',num(lebar)]),
      lebar>1?'Jawabannya masih bergantung pada titik awal. Jangan pakai rantai ini, walaupun kebanyakan usulannya diterima.':lebar>.25?'Jawabannya mulai berdekatan, tapi setiap rantai masih bisa meleset cukup jauh.':'Kelima jawabannya mirip. Hasil seperti ini mendukung rantainya, tapi belum menjadi bukti.']
  }]
})

const QDUA=(()=>{const t=[.4,.2,.1,.3],mh=seq(4,i=>{const q=[0,0,0,0];for(const j of [i^1,i^2])q[j]=.5*Math.min(1,t[j]/t[i]);q[i]=1-sum(q);return q}),g=seq(4,i=>{const v=pasti(i,4),q=perbaruiKudap(v,PESAN);return perbaruiMinum(v,PESAN).map((x,k)=>(x+q[k])/2)});return [mh,g]})()
define('duacara','12.3',1,'Dua algoritma, satu target','Apakah kedua algoritma menuju tabel yang sama?','Targetnya tabel pesanan dari §12.2, dan kedua rantai mulai dari teh dan roti. Setiap langkah memilih minuman atau camilan. Metropolis-Hastings mengusulkan nilai yang lain, lalu menerima atau menolak. Gibbs mengundi ulang bagian itu.',[
  [{n:2},'Dua langkah','Peluang kedua rantai masih berbeda dari target, dan keduanya juga berbeda satu sama lain.','Jalankan 20 langkah'],
  [{n:20},'Dua puluh langkah','Semua batang sudah dekat dengan garis jingga. Kedua algoritma sampai ke target yang sama lewat jalan yang berbeda.']
],()=>[range('n','Banyak langkah',0,30,2),({n})=>{
  const v=QDUA.map(Q=>sesudah(pasti(3,4),Q,n)),t=[.4,.2,.1,.3],beda=v.map(q=>Math.max(...q.map((x,i)=>Math.abs(x-t[i])))),Y=x=>130-x*112,nama=[[0,0],[0,1],[1,0],[1,1]]
  let s=''
  nama.forEach(([a,b],i)=>{const x=45.5+75*i;s+=kotak(x-24,Y(v[0][i]),22,130-Y(v[0][i]),BIRU,'rx="2"')+kotak(x+2,Y(v[1][i]),22,130-Y(v[1][i]),HIJAU,'rx="2"')+ruas(x-28,Y(t[i]),x+28,Y(t[i]),'var(--rust)','style="stroke-width:2.6"')+teks(x,147,MINUM[a])+teks(x,163,KUDAP[b])})
  s+=ruas(8,130,308,130,'#879b98')+keterangan([[BIRU,'Metropolis-Hastings'],[HIJAU,'Gibbs acak']],187)
  return [svg(W,194,s,`Sesudah ${n} langkah, jarak ke target ${beda.map(x=>persen(x)).join(' dan ')}`)+hint('Tinggi batang, peluang setiap pasangan. Garis jingga, target 40%, 20%, 10%, dan 30%.')+angka(['Jarak terbesar, MH',poin(beda[0])],['Jarak terbesar, Gibbs',poin(beda[1])]),
    n===0?'Keduanya mulai di tempat yang sama, yaitu teh dan roti.':Math.max(...beda)<.0005?'Keduanya sudah hampir sama dengan target.':'Kecepatannya bergantung pada target dan cara mengusulkannya. Hasil di tabel kecil ini tidak menentukan pemenang untuk soal lain.']
}])

// ---------------------------------------------------------------- 12.4
const NITER=[1000,10000,20000]
define('buang','12.4',0,'Separuh catatan dibuang','Berapa catatan yang masih dipakai?','Rantai untuk θ memakai d = 1. Pilih nilai pertamanya, banyak catatannya, dan bagian yang dibuang. Nilai pertama dihitung sebagai catatan ke-1.',[
  [{n:0,a:1,b:0},'Mulai dari 30, semuanya dipakai','Rantainya turun dari 30 ke daerah target. Perjalanan turun itu ikut dihitung, jadi rata-ratanya terlalu besar.','Buang separuh pertama'],
  [{n:0,a:1,b:1},'Buang 500 catatan pertama','Yang tersisa 500 catatan, semuanya dari sesudah perjalanan turun. Rata-ratanya sekarang dekat dengan 2,4.','Simpan 20.000 catatan'],
  [{n:2,a:0,b:1},'Mulai dari 3, dengan 20.000 catatan','Kode di halaman ini membuang 10.000 catatan pertama. Jadi tersisa tepat 10.000 catatan, seperti di histogram.']
],()=>{
  let benih=70
  return [pick('n','Banyak catatan sebelum dibuang',NITER.map(x=>num(x)))+pick('a','Nilai pertama',['3','30'],1)+pick('b','Yang dibuang',['Tidak ada','Separuh pertama'])+button('baru','Rantai lain'),({n,a,b},act)=>{
    if(act)benih=benihBaru()
    const N=NITER[n],[o]=rantaiTeta(1,N,acakan(benih),a?30:3),d=b?N/2:0,m=rerata(o.slice(d)),hi=a?31:7,lo=-2,Y=v=>136-(v-lo)/(hi-lo)*110,X=k=>36+k/(N-1)*270
    let s=(b?kotak(36,24,135,112,'#eef1ef'):'')+[a?0:-2,2.4,a?30:6].map(v=>ruas(36,Y(v),306,Y(v),v===2.4?'#cdb9ae':'#cfdad5',v===2.4?PUTUS:'')+(v===0?'':teks(30,Y(v)+4.5,num(v),'var(--quiet)','end'))).join('')+jejak(o,X,Y,36,306,HIJAU,N>5000?1:1.4)+(b?teks(103,17,'dibuang')+teks(239,17,'dipakai','var(--deep)','middle',TEBAL):teks(171,17,'dipakai','var(--deep)','middle',TEBAL))
    s+=teks(36,154,'1')+teks(171,154,num(N/2))+teks(306,154,num(N),'var(--quiet)','end')
    return [svg(W,162,s,`Tersisa ${num(N-d)} catatan dengan rata-rata ${num(m,3)}`)+hint('Sumbu datar, nomor catatan. Sumbu tegak, nilai θ. Garis putus menandai 2,4.')+angka(['Catatan yang dipakai',num(N-d),`dari ${num(N)} catatan`],['Langkah acak',num(N-1),'catatan ke-1 dipilih sendiri'],['Rata-rata catatan',num(m,3),'hitungan 2,4']),
      b?`Yang dibuang catatan ke-1 sampai ke-${num(d)}. Membuang awal rantai membantu, tapi tidak menjamin sisanya sudah mewakili target.`:a&&N===1000?'Puluhan catatan pertama masih jauh di atas daerah target. Di rantai yang pendek, pengaruhnya jelas pada rata-rata.':'Semua catatan dipakai, termasuk nilai pertama yang dipilih sendiri.']
  }]
})

define('indeks','12.4',4,'p yang baru atau yang lama','Apa bedanya memakai p[i] dan p[i-1]?','Kedua kode mengundi p dari N sebelumnya. Bedanya ada di baris N. Setiap titik adalah satu baris catatan, yaitu p[i] dan N[i], dari 10.000 catatan terakhir.',[
  [{c:0},'N memakai p yang baru','Titiknya miring ke bawah. Kalau p besar, telur yang tidak menetas biasanya sedikit, jadi N kecil. Ini hubungan yang benar.','Pakai p yang lama'],
  [{c:1},'N memakai p yang lama','Kemiringannya hilang. Rata-rata p dan N masih mirip, tapi pasangan dalam satu baris tidak lagi cocok satu sama lain.']
],()=>{
  let benih=5
  return [pick('c','Baris untuk N',['p[i], baru','p[i-1], lama'])+button('baru','Rantai lain'),({c},act)=>{
    if(act)benih=benihBaru()
    const r=acakan(benih);let p=.5,N=14;const ps=[],ns=[]
    for(let k=1;k<20000;k++){const q=undiBeta(8,N-6,r);N=7+undiPoisson(10*(1-(c?p:q)),r);p=q;if(k>=10000){ps.push(p);ns.push(N)}}
    const mp=rerata(ps),mn=rerata(ns),kor=sum(ps.map((x,i)=>(x-mp)*(ns[i]-mn)))/9999/Math.sqrt(ragam(ps)*ragam(ns)),X=x=>40+x*264,atasN=Math.max(24,...seq(600,i=>ns[16*i]+1)),Y=n=>150-(n-6)/(atasN-6)*132
    let s=[7,12,17,22,27,32].filter(v=>v<atasN).map(v=>ruas(40,Y(v),304,Y(v),'#cfdad5')+teks(33,Y(v)+4.5,v,'var(--quiet)','end')).join('')+ruas(40,150,304,150,'#879b98')+seq(600,i=>{const k=16*i;return titik(X(ps[k]),Y(ns[k]+((i*.618)%1-.5)*.6),2,BIRU,'opacity=".5"')}).join('')+[0,.2,.4,.6,.8,1].map(v=>teks(X(v),168,num(v))).join('')
    return [svg(W,176,s,`Korelasi p dan N ${num(kor)}`)+hint('Sumbu datar, p. Sumbu tegak, N. Digambar 600 pasang, dan titiknya digeser sedikit ke atas atau ke bawah supaya tidak menumpuk.')+angka(['Korelasi p dan N',Math.abs(kor)<.005?'dekat 0':num(kor),'hitungan −0,71'],['Rata-rata p',num(mp,3),'hitungan 0,684'],['Rata-rata N',num(mn),'hitungan 10,16']),
      c?'Distribusi bersamanya salah. Kedua histogramnya saja tetap bisa terlihat benar, jadi kesalahan ini mudah terlewat.':'N selalu diundi sesudah p, dengan p dari putaran yang sama. Kalau rantainya sudah lama berjalan, pasangannya mendekati distribusi bersama p dan N.']
  }]
})
}

if(typeof document!=='undefined')init()
