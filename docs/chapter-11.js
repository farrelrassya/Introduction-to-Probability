'use strict'
// Chapter 11. Markov chains. Everything stays inside this block.
{
const BIRU='#35708c',JINGGA='#e9955f',HIJAU='#48aa90',MUDA='#dcefe7',ABU='#d9e0dd',UNGU='#8a7cb8'
const W=316

// Numbers. Minus signs use the proper character and never print -0.
const num=(x,d=2)=>number(+x.toFixed(d)||0,d).replace('-','−')
const P=x=>+x.toFixed(2)
const batas=(x,a,b)=>Math.min(b,Math.max(a,x))
// A small positive share is never shown as 0, and a share below 1 is never shown as 100.
const persen=(p,d=1)=>{const x=100*p,u=10**-d;return x>1e-7&&x<u/2?'<'+num(u,d)+'%':x<100-1e-7&&x>=100-u/2?'>'+num(100-u,d)+'%':num(x,d)+'%'}
// Selisih peluang dalam poin persentase. Nol hanya ditulis kalau selisihnya memang nol.
const poin=x=>(x<1e-12?'0':100*x<.05?'kurang dari 0,1':num(100*x,1))+' poin persentase'
const angka=(...a)=>metrics(...a.map(m=>m.map(x=>String(x).replace(/<(?=\d)/g,'&lt;').replace(/>(?=\d)/g,'&gt;'))))
const fpb=(a,b)=>b?fpb(b,a%b):a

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
const sembarang=()=>acakan(randomInt(2**31))

// Chains. A row is the state we leave, a column the state we enter.
const ROBOT=[[1/3,1/3,1/3,0],[0,0,.5,.5],[0,1,0,0],[.5,0,0,.5]],S_ROBOT=[3/14,4/14,3/14,4/14]
const MUSEUM=[[0,1,0,0,0,0],[0,0,1,0,0,0],[.5,0,0,.5,0,0],[0,0,0,0,1,0],[0,0,0,0,0,1],[0,0,0,.5,0,.5]]
const LINGKARAN=seq(5,i=>seq(5,j=>j===(i+1)%5?1:0))
const SEPEDA=[[1/3,2/3],[.5,.5]]
const kali=(v,Q)=>seq(Q[0].length,j=>sum(v.map((x,i)=>x*Q[i][j])))
const sesudah=(v,Q,n)=>{for(let k=0;k<n;k++)v=kali(v,Q);return v}
const pasti=(i,n)=>seq(n,j=>i===j?1:0)
const pilihAcak=(baris,r)=>{let u=r(),i=0;while(i<baris.length-1&&(u-=baris[i])>=0)i++;while(!baris[i])i--;return i}
const perjalanan=(Q,mulai,n,r)=>{const a=[mulai];for(let k=0;k<n;k++)a.push(pilihAcak(Q[a[k]],r));return a}

// State diagrams. Curves are short straight pieces, so their position can be checked.
const R=17
const warnaPeluang=p=>{const t=Math.sqrt(batas(p,0,1)),c=(a,b)=>Math.round(a+(b-a)*t);return `rgb(${c(255,104)},${c(255,188)},${c(255,163)})`}
const simpul=([x,y],s,o={})=>`<circle class="simpul" cx="${P(x)}" cy="${P(y)}" r="${o.r||R}" fill="${o.isi||'#fff'}" stroke="${o.garis||'#3c6f66'}" stroke-width="${o.tebal||1.6}"/><text x="${P(x)}" y="${P(y+5)}" font-size="14" text-anchor="middle" fill="${o.teks||'#173f3a'}" font-weight="650">${esc(s)}</text>`
const kepala=(x,y,a,warna)=>`<path d="M${P(x)} ${P(y)}l${P(-9*Math.cos(a-.45))} ${P(-9*Math.sin(a-.45))}L${P(x-9*Math.cos(a+.45))} ${P(y-9*Math.sin(a+.45))}z" fill="${warna}"/>`
const PANAH='#5f857d'
// l bends the arrow to its right, g moves the label further to that side.
const panah=(a,b,s='',{l=0,g=11,w=PANAH,t=1.8,di=.5,r=R,ubah=[0,0]}={})=>{
  const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,c=[(a[0]+b[0])/2+2*l*nx,(a[1]+b[1])/2+2*l*ny]
  const geser=(p,d)=>{const q=Math.hypot(c[0]-p[0],c[1]-p[1]);return [p[0]+(c[0]-p[0])/q*d,p[1]+(c[1]-p[1])/q*d]}
  const p=geser(a,r),e=geser(b,r+2),f=geser(b,r+8),bez=k=>[0,1].map(i=>(1-k)**2*p[i]+2*k*(1-k)*c[i]+k*k*f[i]),m=bez(di),tanda=l<0?-1:1
  return garisTitik(l?seq(13,i=>bez(i/12)):[p,f],w,t)+kepala(e[0],e[1],Math.atan2(b[1]-c[1],b[0]-c[0]),w)+(s?teks(m[0]+nx*g*tanda+ubah[0],m[1]+ny*g*tanda+4.5+ubah[1],s,'var(--deep)'):'')
}
const putar=(a,arah,s='',w=PANAH)=>{
  const k=10,cx=a[0]+(R+6)*Math.cos(arah),cy=a[1]+(R+6)*Math.sin(arah),q=seq(15,i=>{const z=arah+Math.PI+1.05+(2*Math.PI-2.3)*i/14;return [cx+k*Math.cos(z),cy+k*Math.sin(z)]}),u=q[14],v=q[13]
  const z=Math.atan2(u[1]-v[1],u[0]-v[0])+.35
  return garisTitik(q,w)+kepala(u[0]+5*Math.cos(z),u[1]+5*Math.sin(z),z,w)+(s?teks(cx+25*Math.cos(arah),cy+19*Math.sin(arah)+4.5,s,'var(--deep)'):'')
}
// Bars with an orange tick at a reference value.
const deretBatang=(nilai,{x0=30,x1=300,dasar=140,puncak=24,maks=1,acuan=null,nama=nilai.map((_,i)=>i+1),angka=true,warna=HIJAU,lebar=34,tulis=persen}={})=>{
  const n=nilai.length,u=(x1-x0)/n,w=Math.min(lebar,u-5),Y=v=>dasar-v/maks*(dasar-puncak)
  return nilai.map((v,i)=>{
    const x=x0+u*(i+.5),naik=acuan?Y(v)-Y(acuan[i]):0,atas=acuan&&naik>-3&&naik<26?Math.min(Y(v),Y(acuan[i])):Y(v)
    return kotak(x-w/2,Y(v),w,dasar-Y(v),warna,'rx="2"')+(acuan?ruas(x-w/2-3,Y(acuan[i]),x+w/2+3,Y(acuan[i]),'var(--rust)','style="stroke-width:2.6"'):'')+(angka?teks(x,atas-7,tulis(v),'var(--deep)','middle',TEBAL):'')+teks(x,dasar+17,nama[i])
  }).join('')+ruas(x0,dasar,x1,dasar,'#879b98')
}
// Numbered cells for the states visited so far.
const catatanKotak=(a,n,y,tanda,nama=i=>i+1)=>{
  const u=Math.min(26,300/a.length)
  return a.map((s,i)=>i>n?kotak(8+u*i,y,u-2,22,'#eef2f0','rx="3"'):kotak(8+u*i,y,u-2,22,tanda(s,i)?JINGGA:MUDA,`rx="3"${i===n?' stroke="#173f3a" stroke-width="2.2"':''}`)+(u<13?'':`<text x="${P(8+u*i+(u-2)/2)}" y="${y+15.5}" font-size="12" text-anchor="middle" fill="#173f3a" ${i===n?TEBAL:''}>${nama(s)}</text>`)).join('')
}
const daftarKata=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+(a.length>2?',':'')+' dan '+a[a.length-1]

// ---------------------------------------------------------------- cover
const HARI=['Senin','Selasa','Rabu','Kamis','Jumat']
labs.minggu11=root=>{
  const c=[1,0,1,1,0]
  let terakhir=-1
  root.innerHTML='<div class="kicker">Cuaca minggu ini. Pilih satu hari untuk menggantinya</div><div class="hari11">'+HARI.map((h,i)=>`<button type="button" data-hari="${i}"><span>${h.slice(0,3)}</span><b></b></button>`).join('')+'</div><div class="sabtu11" role="status" aria-atomic="true"></div>'
  const tombol=$$('button',root)
  const pesan=(i,j)=>i<0?'Coba ganti cuaca beberapa hari. Lihat hari mana yang mengubah angkanya.':i<4?`Kamu mengganti cuaca ${HARI[i]}. Angkanya tidak berubah, karena Jumat masih ${j?'hujan':'cerah'}.`:`Sekarang Jumat ${j?'hujan':'cerah'}. Angkanya berubah menjadi ${j?'1/3':'1/2'}.`
  const semua=[pesan(-1,0),pesan(1,1),pesan(1,0),pesan(4,1),pesan(4,0)]
  function tampil(){
    tombol.forEach((b,i)=>{
      b.className=c[i]?'hujan':'cerah'
      $('b',b).textContent=c[i]?'Hujan':'Cerah'
      b.setAttribute('aria-label',`${HARI[i]} ${c[i]?'hujan':'cerah'}. Ganti cuacanya`)
    })
    const h=c[4],p=h?1/3:.5,x=12,w=292
    let s=teks(x,15,'Peluang hujan hari Sabtu','var(--deep)','start')+teks(x+w,15,h?'1/3, sekitar 33%':'1/2, atau 50%','var(--rust)','end',TEBAL)
    s+=kotak(x,26,w,20,'#f3e3b8','rx="4"')+kotak(x,26,w*p,20,BIRU,'rx="4"')+teks(x,65,'Hujan','var(--deep)','start')+teks(x+w,65,'Cerah','var(--deep)','end')
    $('.sabtu11',root).innerHTML=svg(W,72,s,`Peluang hujan hari Sabtu ${h?'1/3':'1/2'}`)+`<p class="rinci11"><span>${pesan(terakhir,h)}</span>${semua.map(v=>`<i data-t="${v}" aria-hidden="true"></i>`).join('')}</p>`
  }
  tombol.forEach((b,i)=>b.onclick=()=>{c[i]=1-c[i];terakhir=i;tampil()})
  tampil()
}

// ---------------------------------------------------------------- 11.1
const NAMA_CUACA=['hujan','cerah']
define('cuaca','11.1',0,'Cuaca lusa','Seberapa mungkin lusa hujan?','Bayangkan 36 percobaan yang semuanya mulai dari cuaca yang sama. Angka di kotak adalah banyak percobaan rata-rata. Pilih cuaca hari ini, lalu lihat besok dan lusa.',[
  [{h:0,t:0},'Hari ini hujan','Dari 36 percobaan, besoknya rata-rata hujan di 12 dan cerah di 24. Kedua angka ini berjumlah 36.','Lihat lusa'],
  [{h:0,t:1},'Dua jalan menuju hujan','Lusa hujan bisa terjadi lewat besok hujan atau lewat besok cerah. Jumlahkan 4 dan 12, jadi 16 dari 36.','Ganti hari ini jadi cerah'],
  [{h:1,t:1},'Hari ini cerah','Sekarang hasilnya 6 + 9 = 15 dari 36. Cuaca hari ini masih sedikit memengaruhi lusa.']
],()=>[pick('h','Cuaca hari ini',['Hujan','Cerah'])+pick('t','Tampilkan',['Besok','Besok dan lusa']),({h,t})=>{
  const b=SEPEDA[h].map(x=>36*x),j=b.map((x,i)=>SEPEDA[i].map(q=>x*q)),l=[j[0][0]+j[1][0],j[0][1]+j[1][1]],y=[46,122],kx=[10,122,232],kw=[74,74,76]
  const bingkai=(k,i,atas,bawah,redup)=>kotak(kx[k],y[i]-22,kw[k],44,redup?'#f3f6f4':i?'#fbeecb':'#dbe9f0','rx="8"')+teks(kx[k]+kw[k]/2,y[i]-4,i?'Cerah':'Hujan',redup?'#7d918d':'var(--deep)')+teks(kx[k]+kw[k]/2,y[i]+14,atas,redup?'#7d918d':'var(--deep)','middle',TEBAL)+(bawah?teks(kx[k]+kw[k]/2,y[i]+39,bawah):'')
  let s=teks(47,14,'Hari ini')+teks(159,14,'Besok')+teks(270,14,'Lusa')
  s+=b.map((x,i)=>ruas(84,y[h],120,y[i],i?'#c9a94c':BIRU,`style="stroke-width:${P(1+x/6)}"`)).join('')
  s+=j.map((r,i)=>r.map((x,k)=>ruas(196,y[i],230,y[k],t?(k?'#c9a94c':BIRU):'#c9d6d1',`style="stroke-width:${P(t?1+x/6:1.4)}"`)).join('')).join('')
  s+=bingkai(0,h,'36 kali')+b.map((x,i)=>bingkai(1,i,num(x)+' kali')).join('')+l.map((x,i)=>bingkai(2,i,t?num(x)+' kali':'?',t?`${num(j[0][i])} + ${num(j[1][i])}`:'',!t)).join('')
  return [svg(W,170,s,`Dari 36 percobaan yang mulai ${NAMA_CUACA[h]}, besok rata-rata ${num(b[0])} hujan dan ${num(b[1])} cerah.${t?` Lusa rata-rata ${num(l[0])} hujan dan ${num(l[1])} cerah.`:''}`)+hint('Garis yang lebih tebal dilewati lebih banyak percobaan.')+angka(['Peluang besok hujan',h?'1/2':'1/3'],['Peluang lusa hujan',t?(h?'5/12':'4/9'):'?',t?`${num(l[0])} ÷ 36`:'pilih besok dan lusa']),
    t?`Kalau hari ini ${NAMA_CUACA[h]}, peluang lusa hujan ${num(l[0])}/36, atau sekitar ${persen(l[0]/36)}. Pembaginya tetap 36 percobaan yang mulai dari hari ${NAMA_CUACA[h]}.`:`Kalau hari ini ${NAMA_CUACA[h]}, peluang besok hujan ${h?'1/2':'1/3'}. Tambahkan lusa untuk melihat langkah kedua.`]
}])

define('riwayat','11.1',3,'Peran kemarin','Apakah cuaca kemarin masih mengubah peluang besok?','Pilih aturan dan cuaca dua hari terakhir. Kartu di kiri berisi kemarin dan hari ini. Kartu di kanan berisi hari ini dan besok.',[
  [{a:0,k:0,h:0},'Aturan satu hari','Kemarin dan hari ini hujan. Peluang besok hujan 1/3, dan hanya cuaca hari ini yang dipakai.','Pakai aturan dua hari'],
  [{a:1,k:0,h:0},'Aturan dua hari','Sesudah dua hari hujan, besok pasti cerah. Jadi peluang besok hujan 0.','Ganti kemarin jadi cerah'],
  [{a:1,k:1,h:0},'Kemarin mengubah jawabannya','Hari ini tetap hujan, tapi peluang besok hujan berubah dari 0 menjadi 1/3. Karena itu kartunya harus memuat dua hari.']
],()=>[pick('a','Aturan',['Satu hari','Dua hari'])+pick('k','Kemarin',['Hujan','Cerah'])+pick('h','Hari ini',['Hujan','Cerah']),({a,k,h})=>{
  const f=q=>a&&q===h?(h?1:0):h?.5:1/3,tul=x=>x===0?'0':x===1?'1':x===.5?'1/2':x<.5?'1/3':'2/3',p=f(k),lain=f(1-k)
  const kartu=(x,y,i,j,redup)=>[i,j].map((c,z)=>kotak(x+42*z,y,42,34,redup?'#f3f6f4':c?'#fbeecb':'#dbe9f0',`stroke="${redup?'#cfdad5':'#6f938b'}" stroke-width="1.2"`)+teks(x+42*z+21,y+22,c?'C':'H',redup?'#7d918d':'var(--deep)','middle',TEBAL)).join('')
  let s=teks(54,16,'kemarin, hari ini')+teks(256,16,'hari ini, besok')+kartu(12,68,k,h)
  s+=[0,1].map(c=>{const q=c?1-p:p,y=c?112:28;return panah([92,85],[222,y+17],q?tul(q):'',{r:4,w:q?PANAH:'#c9d6d1',g:c?13:-13})+kartu(214,y,h,c,!q)}).join('')
  return [svg(W,160,s,`Kemarin ${NAMA_CUACA[k]}, hari ini ${NAMA_CUACA[h]}. Peluang besok hujan ${tul(p)}`)+hint('H berarti hujan dan C berarti cerah. Kartu abu-abu tidak mungkin terjadi.')+angka(['Peluang besok hujan',tul(p)],[`Kalau kemarin ${NAMA_CUACA[1-k]}`,tul(lain)]),
    p===lain?`Cuaca kemarin tidak mengubah peluangnya. Selama hari ini ${NAMA_CUACA[h]}, peluang besok hujan ${tul(p)}. Kartu cukup memuat cuaca hari ini.`:`Cuaca kemarin mengubah peluangnya, padahal hari ini sama-sama ${NAMA_CUACA[h]}. Dengan aturan ini, cuaca hari ini saja belum cukup. Kedua hari harus dicatat.`]
}])

const PR=[[154,26],[154,104],[46,170],[254,170]]
const gambarRobot=(v,o=()=>({}),dy=0)=>{
  const K=PR.map(([x,y])=>[x,y+dy])
  return putar(K[0],-.15,'1/3')+putar(K[3],.5,'1/2')+panah(K[0],K[1],'1/3',{g:-15,ubah:[0,6]})+panah(K[0],K[2],'1/3',{g:16})+panah(K[1],K[2],'1/2',{l:-8,g:13,ubah:[2,3]})+panah(K[2],K[1],'1',{l:-8,g:9,ubah:[14,-9]})+panah(K[1],K[3],'1/2',{g:15})+panah(K[3],K[0],'1/2',{g:16})+K.map((p,i)=>simpul(p,i+1,{isi:v?warnaPeluang(v[i]):'#fff',...o(i)})).join('')
}
define('robot','11.1',6,'Robot dari satu ruang','Di mana robot setelah beberapa langkah?','Robot mulai di satu ruang yang kamu pilih. Geser banyak langkahnya. Warna ruang yang lebih gelap dan batang yang lebih tinggi berarti peluangnya lebih besar.',[
  [{m:0,n:1},'Setelah satu langkah','Dari ruang 1 ada tiga panah. Ruang 1, 2, dan 3 masing-masing mendapat peluang 1/3. Ruang 4 belum bisa dicapai.','Jalankan sampai langkah kelima'],
  [{m:0,n:5},'Setelah lima langkah','Peluang ada di ruang 3 sekitar 21,4%. Semua jalur lima langkah dari ruang 1 ke ruang 3 sudah ikut dijumlahkan.','Mulai dari ruang 3'],
  [{m:2,n:5},'Ruang awalnya diganti','Dari ruang 3, peluang ada di ruang 4 pada langkah kelima sekitar 22,9%. Ini baris ketiga dari Q⁵.','Jalankan sampai langkah ke-20'],
  [{m:2,n:20},'Setelah 20 langkah','Peluangnya sekitar 21,4%, 28,5%, 21,5%, dan 28,6%. Angka stasionernya 21,4%, 28,6%, 21,4%, dan 28,6%, jadi bedanya tinggal sekitar 0,1 poin persentase.']
],()=>[range('n','Banyak langkah',0,20,1)+pick('m','Mulai di ruang',['1','2','3','4']),({m,n})=>{
  const v=sesudah(pasti(m,4),ROBOT,n),atas=Math.max(...v),seri=v.flatMap((x,i)=>persen(x)===persen(atas)?[i+1]:[])
  const s=gambarRobot(v)+deretBatang(v,{dasar:284,puncak:212,x0:20,x1:296,nama:seq(4,i=>'Ruang '+(i+1))})
  return [svg(W,308,s,`Mulai di ruang ${m+1}, setelah ${n} langkah. Peluang ruang 1 sampai 4 ${v.map(x=>persen(x)).join(', ')}`)+hint(`Peluang posisi robot pada langkah ke-${n}, kalau mulai di ruang ${m+1}.`),
    n===0?`Robot belum bergerak, jadi ia pasti ada di ruang ${m+1}.`:`Keempat angka ini adalah baris ke-${m+1} dari Q pangkat ${n}. Jumlahnya 100%, selain selisih kecil karena pembulatan. ${seri.length<2?`Peluang terbesar ada di ruang ${seri[0]}, yaitu ${persen(atas)}.`:`Ruang ${daftarKata(seri)} sama-sama punya peluang terbesar, sekitar ${persen(atas)}.`}`]
}])

const AWAL=[[1,0,0,0],[.25,.25,.25,.25],[.1,.1,.7,.1]],WARNA4=[BIRU,JINGGA,HIJAU,UNGU]
define('undi','11.1',7,'Ruang awal yang diundi','Dari mana robot di setiap ruang berasal?','Bayangkan 360 robot dengan aturan yang sama. Warna batang menunjukkan ruang awalnya. Pilih cara membagi ruang awal, lalu geser banyak langkahnya.',[
  [{t:1,n:0},'Dibagi sama rata','Ada 90 robot di setiap ruang, masing-masing dengan warnanya sendiri.','Jalankan satu langkah'],
  [{t:1,n:1},'Setelah satu langkah','Rata-rata 120 robot ada di ruang 2. Semua 90 robot dari ruang 3 datang ke sana, ditambah rata-rata 30 dari ruang 1.','Jalankan sampai langkah kelima'],
  [{t:1,n:5},'Setelah lima langkah','Setiap ruang sekarang berisi campuran keempat warna. Tinggi batangnya adalah peluang marginal tQ⁵ dikali 360.','Mulai semuanya dari ruang 1'],
  [{t:0,n:5},'Semua mulai di ruang 1','Hanya ada satu warna. Tinggi batangnya sekarang mengikuti baris pertama Q⁵.']
],()=>[pick('t','Ruang awal',['Semua di ruang 1','Sama rata','70% di ruang 3'])+range('n','Banyak langkah',0,10,0),({t,n})=>{
  const a=AWAL[t],b=seq(4,i=>sesudah(pasti(i,4),ROBOT,n).map(x=>360*a[i]*x)),total=seq(4,j=>sum(b.map(r=>r[j]))),Y=v=>150-v/360*124
  let s=''
  total.forEach((x,j)=>{let z=0;const cx=47+74*j;b.forEach((r,i)=>{if(r[j]<.05)return;s+=kotak(cx-22,Y(z+r[j]),44,Y(z)-Y(z+r[j])-(r[j]>8?.8:0),WARNA4[i]);z+=r[j]});s+=teks(cx,Y(x)-7,num(x,1),'var(--deep)','middle',TEBAL)+teks(cx,167,'Ruang '+(j+1))})
  s+=ruas(14,150,302,150,'#879b98')+teks(8,193,'Ruang awal','var(--quiet)','start')+WARNA4.map((w,i)=>kotak(92+54*i,183,12,12,w,'rx="2"')+teks(109+54*i,193,i+1,'var(--deep)','start')).join('')
  const j=total.indexOf(Math.max(...total))
  return [svg(W,202,s,`Dari 360 robot, rata-rata ${total.map((x,i)=>`${num(x,1)} di ruang ${i+1}`).join(', ')}`)+hint(`Banyak robot rata-rata di setiap ruang pada langkah ke-${n}.`)+angka(['Terbanyak',`Ruang ${j+1}`],['Peluangnya',persen(total[j]/360),`${num(total[j],1)} ÷ 360`]),
    (n===0?'Robotnya belum bergerak. Batang ini menunjukkan distribusi awal t.':t?'Setiap warna mengikuti baris Q pangkat n dari ruang awalnya. Tinggi totalnya menggabungkan semua warna, jadi hasilnya peluang marginal.':'Ruang awalnya sudah pasti, jadi peluang marginal dan peluang bersyaratnya sama.')]
}])

// ---------------------------------------------------------------- 11.2
const PM=[[34,146],[112,146],[112,46],[188,46],[188,146],[252,96]]
const gambarMuseum=(o,w=()=>PANAH,dy=0)=>{
  const K=PM.map(([x,y])=>[x,y+dy])
  return panah(K[0],K[1],'1',{g:11,w:w(0,1)})+panah(K[1],K[2],'1',{g:10,w:w(1,2)})+panah(K[2],K[0],'1/2',{g:-15,w:w(2,0)})+panah(K[2],K[3],'1/2',{g:-11,w:w(2,3)})+panah(K[3],K[4],'1',{g:10,w:w(3,4)})+panah(K[4],K[5],'1',{g:13,w:w(4,5)})+panah(K[5],K[3],'1/2',{g:-15,w:w(5,3)})+putar(K[5],0,'1/2',w(5,5))+K.map((p,i)=>simpul(p,i+1,o(i))).join('')
}
define('museum','11.2',0,'Satu pengunjung','Berapa kali pengunjung ini kembali ke ruang 1?','Seorang pengunjung mulai di ruang 1. Geser banyak langkahnya. Ruang dengan lingkaran tebal adalah posisinya sekarang. Kotak jingga menandai setiap kali ia kembali ke ruang 1.',[
  [{n:2},'Dua langkah pertama','Dari ruang 1 ia pasti ke ruang 2, lalu ruang 3. Di ruang 3 ada dua pilihan, ruang 1 atau ruang 4, dengan peluang yang sama.','Jalankan sampai langkah ke-6'],
  [{n:6},'Ia kembali dua kali','Ruang 1 dikunjungi lagi pada langkah ke-3 dan ke-6. Ruang awal tidak dihitung sebagai kunjungan kembali.','Jalankan sampai langkah ke-20'],
  [{n:20},'Lewat jalan satu arah','Sesudah masuk ke ruang 4, ia hanya berkeliling di ruang 4, 5, dan 6. Kadang ia menunggu di ruang 6. Pengunjung ini tidak akan kembali ke ruang 1.']
],()=>{
  let a=[0,1,2,0,1,2,0,1,2,3,4,5,5,3,4,5,3,4,5,5,5]
  return [range('n','Banyak langkah',0,20,2)+button('baru','Pengunjung lain'),({n},act)=>{
    if(act)a=perjalanan(MUSEUM,0,20,sembarang())
    const k=a.slice(1,n+1).filter(x=>!x).length,pergi=a[n]>2,sudah=k?`sudah ${k} kali kembali`:'belum pernah kembali'
    const s=gambarMuseum(i=>({isi:i===a[n]?'#fbdcc5':i<3?'#fff':'#eef5f1',garis:i===a[n]?'#b04c22':'#3c6f66',tebal:i===a[n]?3.2:1.6}),(i,j)=>n&&a[n-1]===i&&a[n]===j?'#b04c22':PANAH)+catatanKotak(a,n,184,(x,i)=>!x&&i>0)
    return [svg(W,210,s,`Setelah ${n} langkah pengunjung ada di ruang ${a[n]+1}`)+hint('Baris kotak berisi ruang yang sudah dikunjungi, dari langkah ke-0. Kotak bergaris tebal adalah posisi sekarang.')+angka(['Sekarang',`Ruang ${a[n]+1}`],['Kunjungan kembali',k?`${k} kali`:'belum pernah','ke ruang 1']),
      pergi?`Ia sudah lewat jalan satu arah. Sekarang peluangnya kembali ke ruang 1 adalah 0. ${k?`Selama perjalanan ini, ia kembali ${k} kali.`:'Ia tidak pernah kembali ke sana.'}`:a[n]===0&&n?`Ia ada di ruang 1 lagi. Peluangnya kembali sekali lagi tetap 1/2, walaupun ia sudah kembali ${k} kali.`:n?`Ia belum lewat jalan satu arah. Sejauh ini ia ${sudah} ke ruang 1.`:'Ia baru mulai di ruang 1. Ruang awal tidak dihitung sebagai kunjungan kembali.']
  }]
})

define('kembali','11.2',2,'Jumlah kunjungan kembali','Berapa kali pengunjung kembali sebelum pergi selamanya?','Setiap kali ada di ruang ini, pengunjung pergi selamanya dengan peluang p. Batang hijau adalah hasil hitungan. Titik jingga adalah hasil dari 1.000 pengunjung acak.',[
  [{p:50},'Peluang pergi 50%','Rata-rata separuh pengunjung tidak pernah kembali, dan seperempatnya kembali tepat satu kali. Kalau semua dirata-ratakan, hasilnya 1 kali per orang.','Turunkan peluang pergi'],
  [{p:20},'Jarang yang pergi','Rata-rata hitungannya naik menjadi 4 kali. Sekitar seperempat pengunjung kembali lebih dari 5 kali.','Naikkan peluang pergi'],
  [{p:80},'Hampir semua langsung pergi','Rata-rata 80% pengunjung tidak pernah kembali. Per orang, hasilnya hanya 0,25 kali.']
],()=>{
  let u=(r=>seq(1000,()=>r()))(acakan(11))
  return [range('p','Peluang pergi selamanya, p',10,90,50,'%',10)+button('baru','1.000 pengunjung lain'),({p},act)=>{
    if(act){const r=sembarang();u=seq(1000,()=>r())}
    p/=100
    const k=u.map(x=>Math.floor(Math.log(1-x)/Math.log(1-p)+1e-12)),c=seq(9,i=>k.filter(x=>i<8?x===i:x>=8).length/1000),h=seq(9,i=>i<8?p*(1-p)**i:(1-p)**8),maks=Math.max(...h,...c)*1.08,Y=v=>140-v/maks*120
    let s=h.map((v,i)=>{const x=41+31*i;return kotak(x-11,Y(v),22,140-Y(v),HIJAU,'rx="2"')+teks(x,157,i<8?i:'8+')}).join('')+ruas(25,140,305,140,'#879b98')+c.map((v,i)=>titik(41+31*i,Y(v),4.5,JINGGA,'stroke="#fff" stroke-width="1.3"')).join('')
    return [svg(W,164,s,`Peluang tidak pernah kembali ${persen(p,0)}. Rata-rata hitungan ${num((1-p)/p)} kali`)+hint('Sumbu datar, jumlah kunjungan kembali. Tinggi batang, bagian dari semua pengunjung.')+angka(['Rata-rata hitungan',num((1-p)/p)+' kali','(1 − p) ÷ p'],['Rata-rata 1.000 orang',num(sum(k)/1000)+' kali']),
      `Setiap putaran menyisakan ${persen(1-p,0)} dari pengunjung yang masih kembali. Jadi setiap batang ${persen(1-p,0)} dari batang sebelumnya, kecuali batang 8+ yang mengumpulkan semua sisanya.`]
  }]
})

const PINTU=MUSEUM.map((r,i)=>i===5?[1/3,0,0,1/3,0,1/3]:r),PULAU=[[0,1,0,0,0,0],[0,0,1,0,0,0],[1,0,0,0,0,0],[0,0,0,0,1,0],[0,0,0,0,0,1],[0,0,0,1,0,0]],TIGA=[MUSEUM,PULAU,PINTU]
const capai=(Q,a)=>{const s=new Set(),t=[a];while(t.length){const i=t.pop();Q[i].forEach((q,j)=>{if(q&&!s.has(j)){s.add(j);t.push(j)}})}return [...s].sort()}
define('panah','11.2',3,'Ruang yang bisa dicapai','Ke ruang mana saja kamu bisa sampai?','Pilih gambar dan ruang awal. Ruang hijau bisa dicapai dengan mengikuti panah, lewat satu langkah atau lebih. Panah hanya menunjukkan perpindahan yang mungkin.',[
  [{c:0,a:0},'Mulai dari ruang 1','Semua ruang bisa dicapai. Tapi ini baru satu ruang awal, jadi belum membuktikan semuanya saling terhubung.','Mulai dari ruang 4'],
  [{c:0,a:3},'Mulai dari ruang 4','Hanya ruang 4, 5, dan 6 yang bisa dicapai. Jadi museum ini reducible.','Tambah jalan pulang'],
  [{c:2,a:3},'Ada jalan dari 6 ke 1','Sekarang semua ruang bisa dicapai dari ruang 4. Rantainya menjadi irreducible.','Lihat dua jalur bus'],
  [{c:1,a:0},'Dua jalur bus','Anggap setiap angka sebuah halte. Dari halte 1 kamu hanya sampai ke halte 1, 2, dan 3. Semua halte di sini berulang, tapi rantainya tetap reducible.']
],()=>[pick('c','Gambar',['Museum','Dua jalur bus','Ada jalan pulang'])+pick('a','Mulai dari nomor',['1','2','3','4','5','6']),({c,a})=>{
  const tempat=c===1?'halte':'ruang'
  const Q=TIGA[c],z=capai(Q,a),irr=seq(6,i=>capai(Q,i).length===6).every(Boolean),K=[[38,132],[116,132],[116,32],[196,32],[196,132],[262,82]],aktif=i=>z.includes(i)||i===a,w=(i,j)=>aktif(i)?'#2f7d69':'#c3cfca'
  let s=''
  Q.forEach((r,i)=>r.forEach((q,j)=>{
    if(!q)return
    if(i===5&&j===0){s+=garisTitik([[262,100],[262,174],[38,174],[38,158]],w(5,0))+kepala(38,151,-Math.PI/2,w(5,0));return}
    if(i===j){s+=putar(K[i],0,'',w(i,i));return}
    s+=panah(K[i],K[j],'',{w:w(i,j),l:Q[j][i]?-7:0})
  }))
  s+=K.map((p,i)=>simpul(p,i+1,{isi:z.includes(i)?'#bfe3d5':'#fff',garis:i===a?'#b04c22':z.includes(i)?'#2f7d69':'#9db0aa',tebal:i===a?3.2:1.6,teks:aktif(i)?'#173f3a':'#637a75'})).join('')
  return [svg(W,184,s,`Dari ${tempat} ${a+1} bisa sampai ke ${tempat} ${daftarKata(z.map(i=>i+1))}`)+hint(`Lingkaran tebal menandai ${tempat} awal.`)+angka(['Bisa dicapai',`${z.length} dari 6`],['Seluruh rantai',irr?'irreducible':'reducible']),
    z.length<6?`Dari ${tempat} ${a+1} kamu tidak bisa sampai ke ${tempat} ${daftarKata(seq(6,i=>i).filter(i=>!z.includes(i)).map(i=>i+1)).replace(' dan ',' atau ')}. Satu pasangan seperti ini sudah cukup untuk membuat rantainya reducible.`:irr?`Dari ruang ${a+1} semua ruang bisa dicapai. Di gambar ini, ruang awal lainnya juga begitu. Jadi rantainya irreducible.`:`Dari ruang ${a+1} semua ruang bisa dicapai, tapi dari ruang 4 tidak. Semua ruang awal harus diperiksa.`]
}])

const PENJUDI=p=>seq(11,i=>seq(11,j=>i===0||i===10?+(i===j):j===i+1?p:j===i-1?1-p:0))
define('judi','11.2',5,'Satu permainan','Kapan permainan ini berakhir?','A mulai dengan 5 rupiah. Setiap ronde uangnya bertambah atau berkurang satu rupiah. Permainan berhenti di 0 atau 10. Garisnya menunjukkan satu permainan acak sampai ronde ke-79.',[
  [{p:50},'Peluang menang 50%','Garis ini satu permainan, bukan peluang. Setelah menyentuh 0 atau 10, garisnya datar karena permainannya sudah selesai.','Turunkan peluang menang jadi 40%'],
  [{p:40},'Peluang menang 40%','Peluang akhirnya berhenti di 10 turun menjadi sekitar 11,6%. Peluang masih bermain setelah 79 ronde juga lebih kecil.']
],()=>{
  let u=(r=>seq(79,()=>r()))(acakan(5))
  return [range('p','Peluang menang satu ronde',30,70,50,'%',5)+button('baru','Permainan lain'),({p},act)=>{
    if(act){const r=sembarang();u=seq(79,()=>r())}
    p/=100
    const a=[5];for(let k=0;k<79;k++)a.push(a[k]%10?a[k]+(u[k]<p?1:-1):a[k])
    const X=k=>34+k/79*270,Y=v=>140-v*11.6,v=sesudah(pasti(5,11),PENJUDI(p),79),sisa=sum(v.slice(1,10)),o=(1-p)/p,menang=p===.5?.5:(1-o**5)/(1-o**10),akhir=a.findIndex(x=>x%10===0)
    let s=[0,5,10].map(z=>ruas(34,Y(z),304,Y(z),z%10?'#cfdad5':'#879b98',z%10?PUTUS:'')+teks(27,Y(z)+4.5,z,'var(--quiet)','end')).join('')+garisTitik(a.map((z,k)=>[X(k),Y(z)]),BIRU,2)+[0,20,40,60,79].map(k=>teks(X(k)-(k===79?4:0),161,k)).join('')+titik(X(akhir<0?79:akhir),Y(a[akhir<0?79:akhir]),4.5,JINGGA,'stroke="#fff" stroke-width="1.3"')
    return [svg(W,168,s,`Satu permainan dengan peluang menang ${persen(p,0)}. ${akhir<0?'Belum selesai setelah 79 ronde':`Selesai pada ronde ke-${akhir} dengan uang ${a[akhir]} rupiah`}`)+hint('Sumbu datar, nomor ronde. Sumbu tegak, uang A dalam rupiah.')+angka(['Masih bermain setelah 79 ronde',persen(sisa,2),'hasil hitungan'],['Akhirnya berhenti di 10',persen(menang,1),'hasil hitungan']),
      (akhir<0?'Permainan ini belum selesai setelah 79 ronde.':`Permainan ini selesai pada ronde ke-${akhir} dengan uang ${a[akhir]} rupiah.`)+' Kedua angka persen adalah peluang untuk semua permainan seperti ini, bukan hasil dari satu garis.']
  }]
})

define('kupon','11.2',6,'Koleksi yang bertambah','Berapa paket sampai enam mainan lengkap?','Setiap paket berisi satu dari enam jenis mainan dengan peluang yang sama. Angka di lingkaran adalah banyak jenis yang sudah dimiliki. Geser banyak paketnya.',[
  [{n:1},'Paket pertama','Paket pertama pasti berisi jenis baru. Dari keadaan 0 kamu langsung ke keadaan 1, dan tidak pernah kembali ke 0.','Buka sampai 6 paket'],
  [{n:6},'Setelah 6 paket','Kolektor ini baru punya 4 jenis. Peluang paket berikutnya berisi jenis baru 2/6.','Buka sampai 18 paket'],
  [{n:18},'Setelah 18 paket','Koleksinya lengkap pada paket ke-15. Setelah itu rantainya tetap di keadaan 6.']
],()=>{
  let a=[2,4,2,0,5,4,0,1,5,2,4,1,0,5,3,2,3,0,4,1,1,5,2,0,3,4,2,5,0,1]
  return [range('n','Paket yang dibuka',0,30,1)+button('baru','Kolektor lain'),({n},act)=>{
    if(act){const r=sembarang();a=seq(30,()=>Math.floor(6*r()))}
    const jumlah=k=>new Set(a.slice(0,k)).size,i=jumlah(n),ada=new Set(a.slice(0,n)),lengkap=seq(31,k=>k).find(k=>jumlah(k)===6),X=k=>24+44.5*k
    let s=seq(6,k=>ruas(X(k)+15,62,X(k+1)-22,62,PANAH)+kepala(X(k+1)-15,62,0,PANAH)).join('')+seq(7,k=>simpul([X(k),62],k,{r:14,isi:k===i?'#fbdcc5':k<i?'#eef5f1':'#fff',garis:k===i?'#b04c22':'#3c6f66',tebal:k===i?3.2:1.4})).join('')
    s+=teks(8,22,'Jenis yang sudah dimiliki','var(--quiet)','start')+teks(8,112,'Mainan','var(--quiet)','start')+seq(6,k=>kotak(68+40*k,94,32,28,ada.has(k)?HIJAU:'#eef2f0','rx="6"')+teks(84+40*k,112.5,'ABCDEF'[k],ada.has(k)?'#fff':'#637a75','middle',TEBAL)).join('')
    return [svg(W,130,s,`Setelah ${n} paket kolektor punya ${i} jenis`)+angka(['Dimiliki',`${i} jenis`,`dari ${n} paket`],['Paket berikutnya jenis baru',i===6?'0':`${6-i}/6`]),
      i===6?`Koleksi ini lengkap pada paket ke-${lengkap}. Keadaan 6 menyerap, jadi paket berikutnya tidak mengubah apa pun. Rata-rata semua kolektor 14,7 paket.`:i===0?'Belum ada paket yang dibuka. Keadaannya 0.':`Peluang tetap di keadaan ${i} adalah ${i}/6, dan peluang naik ke ${i+1} adalah ${6-i}/6. Kolektor tidak bisa turun lagi.`]
  }]
})

define('periode','11.2',7,'Waktu kembali','Pada langkah ke berapa kamu bisa ada di A lagi?','Dari keadaan A ada dua putaran yang kembali ke A. Kamu boleh mengulang dan mencampur keduanya. Kotak hijau menandai langkah saat kamu mungkin ada di A, walaupun bukan untuk pertama kali. Semua bilangan sesudah 30 tidak ditampilkan.',[
  [{a:3,b:3},'Kedua putaran sama panjang','Kamu hanya bisa kembali pada kelipatan 3. Periodenya 3.','Panjangkan putaran kedua jadi 5'],
  [{a:3,b:5},'Panjangnya 3 dan 5','Waktu kembalinya 3, 5, 6, lalu semua bilangan mulai dari 8. Tidak ada bilangan lebih dari 1 yang membagi semuanya, jadi periodenya 1.','Ubah jadi 4 dan 6'],
  [{a:4,b:6},'Panjangnya 4 dan 6','Waktu kembali yang terpendek 4, tapi periodenya 2. Semua waktu kembalinya genap.']
],()=>[range('a','Panjang putaran pertama',2,6,3,' langkah')+range('b','Panjang putaran kedua',2,6,3,' langkah'),({a,b})=>{
  const bisa=seq(31,n=>{for(let i=0;i*a<=n;i++)if(n&&(n-i*a)%b===0)return true;return false}),d=fpb(a,b),t=seq(31,n=>n).filter(n=>bisa[n])
  const lingkar=(cx,n,arah)=>garisTitik(seq(25,i=>{const z=(arah>0?Math.PI:0)+.42+(2*Math.PI-.84)*i/24;return [cx+38*Math.cos(z),52+30*Math.sin(z)]}),PANAH)+teks(cx+(arah>0?4:-4),57,n+' langkah','var(--deep)')
  let s=lingkar(106,a,-1)+lingkar(210,b,1)+simpul([158,52],'A',{isi:'#fbdcc5',garis:'#b04c22',tebal:2.4})
  s+=seq(30,i=>{const n=i+1,x=9+30*(i%10),y=98+30*Math.floor(i/10);return kotak(x,y,27,26,bisa[n]?HIJAU:'#eef2f0','rx="5"')+teks(x+13.5,y+17.5,n,bisa[n]?'#fff':'#637a75','middle',bisa[n]?TEBAL:'')}).join('')
  return [svg(W,188,s,`Dari A bisa kembali pada langkah ${t.slice(0,6).join(', ')} dan seterusnya`)+hint('Setiap kotak adalah nomor langkah.')+angka(['Periode A',num(d)],['Kembali paling cepat',`langkah ke-${Math.min(a,b)}`]),
    d===1?`FPB dari ${a} dan ${b} adalah 1, jadi A aperiodik. ${a===b?'':'Waktu kembalinya tidak harus berurutan sejak awal, tapi akhirnya semua bilangan muncul.'}`:`Semua waktu kembali A adalah kelipatan ${d}. ${Math.min(a,b)===d?'':`Periodenya lebih kecil dari putaran terpendek, yaitu ${Math.min(a,b)} langkah.`}`]
}])

define('banding','11.2',8,'Robot dan museum','Ruang mana yang berulang, dan berapa periodenya?','Di atas rantai robot, di bawah rantai museum. Susunannya sama dengan Gambar 11.2 dan 11.3 buku. Pilih sifat yang ditunjukkan oleh warna.',[
  [{s:0},'Berulang atau transien','Semua ruang robot berulang. Di museum, ruang 1, 2, dan 3 transien karena dari ruang 4 tidak ada jalan pulang.','Lihat periodenya'],
  [{s:1},'Periode','Ruang yang bisa ditempati dua kali berturut-turut punya periode 1. Ruang lain yang saling terhubung dengannya ikut punya periode 1.']
],()=>[pick('s','Warna menunjukkan',['Berulang atau transien','Periode']),({s})=>{
  const lain=s?'#d9d3ec':'#fbdcc5',sama='#bfe3d5',t=(x,y,a,o)=>teks(x,y,a,'var(--deep)','start',o)
  const g=t(8,16,'Robot',TEBAL)+gambarRobot(null,()=>({isi:sama}))+t(8,222,'Museum',TEBAL)+gambarMuseum(i=>({isi:i<3?lain:sama}),()=>PANAH,200)+kotak(8,384,12,12,sama,'rx="2" stroke="#3c6f66"')+t(25,394.5,s?'periode 1':'berulang')+kotak(128,384,12,12,lain,'rx="2" stroke="#3c6f66"')+t(145,394.5,s?'periode 3':'transien')
  return [svg(W,404,g,s?'Semua ruang robot punya periode 1. Di museum, ruang 1 sampai 3 punya periode 3 dan ruang 4 sampai 6 punya periode 1':'Semua ruang robot berulang. Di museum, ruang 1 sampai 3 transien dan ruang 4 sampai 6 berulang')+hint('Angka di panah adalah peluang satu langkah.')+angka(['Robot',s?'periode 1':'semua berulang','irreducible'],['Museum',s?'periode 3 dan 1':'sebagian transien','reducible']),
    s?'Robot bisa tetap di ruang 1 atau 4, dan pengunjung museum bisa tetap di ruang 6. Dari ruang 1 museum, kembali hanya mungkin setelah 3, 6, 9 langkah, dan seterusnya.':'Museum punya jalan satu arah dari ruang 3 ke ruang 4. Semua pengunjung akhirnya lewat sana, lalu hanya berkeliling di ruang 4, 5, dan 6.']
}])

// ---------------------------------------------------------------- 11.3
define('sepeda','11.3',0,'Dua stasiun sepeda','Pembagian mana yang rata-rata tidak berubah?','Atur banyak sepeda di Utara pagi ini, lalu geser banyak hari yang lewat. Semua angka adalah rata-rata. Jumlah sepeda sebenarnya bisa sedikit berbeda.',[
  [{u:35,n:0},'Dibagi sama banyak','Dari Utara rata-rata pergi 23,3 sepeda, dan dari Selatan hanya datang 17,5. Jadi Utara akan berkurang.','Mulai dengan 30 di Utara'],
  [{u:30,n:0},'Yang datang sama dengan yang pergi','Rata-rata 20 pergi dan 20 datang. Jadi besok rata-rata ada 30 dan 40 lagi. Jumlah sebenarnya bisa sedikit berbeda.','Mulai dengan 70 di Utara'],
  [{u:70,n:1},'Satu hari kemudian','Semua sepeda mulai di Utara. Setelah satu hari rata-rata tersisa 23,3, yang sudah lebih sedikit dari 30.','Tunggu sampai lima hari'],
  [{u:70,n:5},'Lima hari kemudian','Rata-ratanya sekitar 30 di Utara dan 40 di Selatan. Pembagian awalnya hampir tidak berpengaruh lagi.']
],()=>[range('u','Sepeda di Utara pagi ini',0,70,35,' sepeda',5)+range('n','Hari yang sudah lewat',0,8,0),({u,n})=>{
  const v=sesudah([u,70-u],SEPEDA,n),pergi=v[0]*2/3,datang=v[1]/2,Y=x=>150-x*1.62,sama=Math.abs(pergi-datang)<.05
  let s=[[56,v[0],'Utara'],[260,v[1],'Selatan']].map(([x,z,nama],i)=>kotak(x-34,Y(z),68,150-Y(z),i?BIRU:HIJAU,'rx="3"')+ruas(x-38,Y(i?40:30),x+38,Y(i?40:30),'var(--rust)',PUTUS)+teks(x,168,nama,'var(--deep)')+teks(x,Math.min(Y(z),Y(i?40:30))-8,num(z,1),'var(--deep)','middle',TEBAL)).join('')+ruas(14,150,302,150,'#879b98')
  s+=ruas(104,78,203,78,HIJAU,`style="stroke-width:${P(1+pergi/6)}"`)+kepala(212,78,0,HIJAU)+teks(158,66,num(pergi,1)+' pergi','var(--deep)')+ruas(113,112,212,112,BIRU,`style="stroke-width:${P(1+datang/6)}"`)+kepala(104,112,Math.PI,BIRU)+teks(158,133,num(datang,1)+' datang','var(--deep)')
  return [svg(W,176,s,`Setelah ${n} hari rata-rata ${num(v[0],1)} sepeda di Utara dan ${num(v[1],1)} di Selatan`)+hint('Garis putus menandai 30 dan 40 sepeda. Panah menunjukkan perpindahan satu hari berikutnya, dilihat dari Utara.')+angka(['Utara berikutnya',num(v[0]-pergi+datang,1)+' sepeda'],['Perubahannya',Math.abs(pergi-datang)<1e-9?'0':sama?'kurang dari 0,05':(datang>pergi?'+':'')+num(datang-pergi,1)]),
    Math.abs(v[0]-30)<1e-9?'Yang pergi dan yang datang rata-rata sama banyak. Sepedanya tetap berpindah, tapi rata-rata di tiap stasiun tetap.':sama?'Rata-ratanya masih berubah sedikit. Sesudah dibulatkan, angkanya kelihatan sudah tetap.':datang>pergi?'Lebih banyak yang datang ke Utara daripada yang pergi. Besok rata-rata di Utara naik.':'Lebih banyak yang pergi dari Utara daripada yang datang. Besok rata-rata di Utara turun.']
}])

define('duakeadaan','11.3',3,'Dua peluang pindah','Kenapa keadaan yang jarang ditinggalkan lebih sering dikunjungi?','Atur peluang pindah dari keadaan 1 ke 2 dan sebaliknya. Batangnya adalah distribusi stasioner. Kedua panah selalu membawa arus yang sama besar.',[
  [{a:60,b:60},'Peluang pindah sama','Kedua keadaan sama sering ditinggalkan, jadi masing-masing mendapat 50%.','Buat keadaan 2 jarang ditinggalkan'],
  [{a:60,b:20},'Keadaan 2 jarang ditinggalkan','Peluang pergi dari 2 hanya sepertiga dari peluang pergi dari 1. Jadi keadaan 2 tiga kali lebih sering dikunjungi.','Kecilkan keduanya jadi seperempat'],
  [{a:15,b:5},'Keduanya jadi seperempat','Perbandingannya tetap 3 banding 1, jadi s tetap 25% dan 75%. Rantainya hanya berpindah lebih jarang.']
],()=>[range('a','Peluang pindah 1 ke 2, a',5,100,60,'%',5)+range('b','Peluang pindah 2 ke 1, b',5,100,60,'%',5),({a,b})=>{
  a/=100;b/=100
  const s1=b/(a+b),arus=a*b/(a+b),Y=x=>142-x*112
  let s=[[56,s1,1],[260,1-s1,2]].map(([x,z,i])=>kotak(x-34,Y(z),68,142-Y(z),i>1?BIRU:HIJAU,'rx="3"')+teks(x,Y(z)-8,persen(z),'var(--deep)','middle',TEBAL)+teks(x,160,'Keadaan '+i,'var(--deep)')).join('')+ruas(14,142,302,142,'#879b98')
  s+=[[70,HIJAU,1,58],[108,BIRU,-1,129]].map(([y,w,d,ty])=>ruas(d>0?104:113,y,d>0?203:212,y,w,`style="stroke-width:${P(1+16*arus)}"`)+kepala(d>0?212:104,y,d>0?0:Math.PI,w)+teks(158,ty,persen(arus),'var(--deep)')).join('')
  return [svg(W,168,s,`Distribusi stasioner ${persen(s1)} dan ${persen(1-s1)}`)+hint('Angka di panah adalah bagian dari semua langkah yang lewat ke arah itu.')+angka(['s₁',persen(s1),'b ÷ (a + b)'],['s₂',persen(1-s1),'a ÷ (a + b)']),
    `Arus dari 1 ke 2 adalah ${persen(s1)} × ${persen(a,0)}, dan arus baliknya ${persen(1-s1)} × ${persen(b,0)}. Keduanya ${Math.abs(1000*arus-Math.round(1000*arus))<1e-9?'':'sekitar '}${persen(arus)}.${a===1&&b===1?' Di sini rantainya selalu berpindah, jadi periodenya 2.':''}`]
}])

define('pita','11.3',5,'Empat ruang awal','Kapan ruang awal berhenti berpengaruh?','Setiap garis mewakili satu ruang awal robot. Tingginya adalah peluang robot ada di ruang tujuan yang kamu pilih. Garis putus menunjukkan peluang stasionernya.',[
  [{j:0,n:2},'Dua langkah pertama','Keempat garis masih jauh. Kalau mulai dari ruang 3, robot belum mungkin ada di ruang 1 pada langkah ke-2.','Jalankan sampai langkah ke-8'],
  [{j:0,n:8},'Garisnya mendekat','Jarak antara garis tertinggi dan terendah mengecil. Ruang awal makin tidak berpengaruh.','Jalankan sampai langkah ke-20'],
  [{j:0,n:20},'Hampir satu garis','Semua ruang awal memberi peluang yang sudah sangat dekat dengan 3/14, atau sekitar 21,4%. Keempat angkanya belum tepat sama.']
],()=>[pick('j','Ruang tujuan',['1','2','3','4'])+range('n','Banyak langkah',0,20,2),({j,n})=>{
  const a=seq(4,i=>seq(n+1,k=>sesudah(pasti(i,4),ROBOT,k)[j])),X=k=>44+k*12.8,Y=v=>140-v*118,akhir=a.map(r=>r[n]),hi=Math.max(...akhir),lo=Math.min(...akhir)
  let s=[0,.5,1].map(v=>ruas(44,Y(v),302,Y(v),v?'#cfdad5':'#879b98')+teks(38,Y(v)+4.5,persen(v,0),'var(--quiet)','end')).join('')+ruas(44,Y(S_ROBOT[j]),302,Y(S_ROBOT[j]),'var(--rust)',PUTUS)
  s+=a.map((r,i)=>(n?garisTitik(r.map((v,k)=>[X(k),Y(v)]),WARNA4[i],2.2):'')+titik(X(n),Y(r[n]),4,WARNA4[i],'stroke="#fff" stroke-width="1.2"')).join('')+[0,5,10,15,20].map(k=>teks(X(k),158,k)).join('')
  s+=teks(8,184,'Mulai di','var(--quiet)','start')+WARNA4.map((w,i)=>kotak(72+58*i,174,12,12,w,'rx="2"')+teks(89+58*i,184,i+1,'var(--deep)','start')).join('')
  return [svg(W,192,s,`Pada langkah ke-${n} peluang ada di ruang ${j+1} antara ${persen(lo)} dan ${persen(hi)}`)+hint('Sumbu datar, nomor langkah. Sumbu tegak, peluang ada di ruang tujuan.')+angka(['Tertinggi',persen(hi)],['Terendah',persen(lo)],['Stasioner',persen(S_ROBOT[j])]),
    hi-lo<.001?'Keempat ruang awal memberi peluang yang hampir sama. Jarak tertinggi dan terendahnya kurang dari 0,1 poin persentase.':`Jarak antara garis tertinggi dan terendah ${num(100*(hi-lo),1)} poin persentase. Jarak ini tidak pernah membesar kalau langkahnya bertambah.`]
}])

const CINCIN=seq(5,i=>[158+66*Math.sin(2*Math.PI*i/5),92-66*Math.cos(2*Math.PI*i/5)])
const gambarCincin=v=>CINCIN.map((p,i)=>panah(p,CINCIN[(i+1)%5],'',{l:-5})).join('')+CINCIN.map((p,i)=>simpul(p,i+1,{isi:warnaPeluang(v[i])})).join('')
define('tenang','11.3',6,'Robot dan lingkaran','Apakah peluang di langkah ke-n selalu menjadi tetap?','Pilih robot atau lingkaran lima ruang. Batang dan warna ruang menunjukkan peluang posisi pada satu langkah tertentu. Garis jingga adalah distribusi stasionernya.',[
  [{c:0,n:10},'Robot pada langkah ke-10','Peluangnya sudah dekat dengan garis jingga. Robot bisa tetap di tempat, jadi rantainya aperiodik.','Ganti ke lingkaran'],
  [{c:1,n:10},'Lingkaran pada langkah ke-10','Posisinya pasti ruang 1. Peluangnya 100%, jauh dari garis jingga di 20%.','Tambah satu langkah'],
  [{c:1,n:11},'Lingkaran pada langkah ke-11','Sekarang posisinya pasti ruang 2. Seluruh peluangnya hanya berpindah, dan tidak pernah menyebar.','Undi ruang awalnya'],
  [{c:2,n:11},'Ruang awal diundi sama rata','Peluangnya 20% di setiap ruang, di setiap langkah. Mulai dari distribusi stasioner membuatnya tetap, walaupun periodenya 5.']
],()=>[pick('c','Rantai',['Robot','Lingkaran','Lingkaran, awal diundi'])+range('n','Langkah ke',0,30,10),({c,n})=>{
  const Q=c?LINGKARAN:ROBOT,s0=c?seq(5,()=>.2):S_ROBOT,v=sesudah(c===2?s0:pasti(0,Q.length),Q,n),beda=Math.max(...v.map((x,i)=>Math.abs(x-s0[i])))
  const kunjungan=seq(n,k=>(k+1)%5===0).filter(Boolean).length
  return [svg(W,308,(c?gambarCincin(v):gambarRobot(v))+deretBatang(v,{acuan:s0,dasar:284,puncak:212,x0:16,x1:300,nama:v.map((_,i)=>'Ruang '+(i+1))}),`Langkah ke-${n}. Peluang posisinya ${v.map(x=>persen(x)).join(', ')}`)+hint(`Batang, peluang posisi pada langkah ke-${n}. Garis jingga, peluang stasioner.`)+angka(['Jarak terjauh dari garis',poin(beda)],c===1?[`Kunjungan ke ruang 1`,`${kunjungan} kali`,`selama langkah 1 sampai ${n}`]:['Peluang di ruang 1',persen(v[0])]),
    c===2?'Ruang awalnya sudah punya distribusi stasioner. Karena itu peluangnya sama di setiap langkah.':c?`Posisi pada langkah ke-${n} pasti ruang ${n%5+1}. ${n>=5?`Selama ${n} langkah ada ${kunjungan} kunjungan ke ruang 1, jadi bagian waktunya ${persen(kunjungan/n)}.`:'Jalankan paling sedikit lima langkah untuk kembali ke ruang 1.'}`:beda<.005?'Semua batang hampir menyentuh garis jingga. Ruang awalnya sudah hampir tidak berpengaruh.':'Peluangnya masih dipengaruhi oleh ruang awal. Tambah langkahnya untuk melihat jaraknya mengecil.']
}])

const RANTAI3=[[SEPEDA,3/7,'Utara'],[ROBOT,3/14,'ruang 1'],[LINGKARAN,.2,'ruang 1']]
define('waktu','11.3',7,'Bagian waktu','Seberapa sering keadaan pertama dikunjungi?','Satu rantai dijalankan sekali dari keadaan pertama. Garis biru adalah bagian waktu di keadaan itu sejauh ini. Garis putus adalah peluang stasionernya.',[
  [{c:0,n:20},'Satu sepeda selama 20 hari','Dari 20 hari, bagian waktunya di Utara masih mudah berubah. Peluang stasionernya sekitar 42,9%.','Ikuti sampai 2.000 hari'],
  [{c:0,n:2000},'Sepeda yang sama, 2.000 hari','Garis birunya sudah dekat dengan 42,9%. Jarak antarkunjungannya rata-rata dekat dengan 7/3 hari.','Ganti ke lingkaran'],
  [{c:2,n:2000},'Lingkaran lima ruang','Bagian waktunya 20%, walaupun peluang posisinya di satu langkah selalu 0 atau 1. Jaraknya selalu 5 langkah.']
],()=>{
  let benih=29
  return [pick('c','Rantai',['Sepeda','Robot','Lingkaran'])+range('n','Banyak langkah',20,2000,20,'',20)+button('baru','Jalankan lagi'),({c,n},act)=>{
    if(act)benih=randomInt(2**31)
    const [Q,s1,nama]=RANTAI3[c],a=perjalanan(Q,0,n,acakan(benih)),f=[];let v=0
    for(let k=1;k<=n;k++){v+=+(a[k]===0);f.push(v/k)}
    const X=k=>44+k/n*256,Y=z=>140-z*118,ambil=n>260?Math.ceil(n/260):1,garisnya=f.map((z,i)=>[X(i+1),Y(z)]).filter((_,i)=>i<30||i%ambil===0||i===n-1),akhir=a.lastIndexOf(0)
    let s=[0,.5,1].map(z=>ruas(44,Y(z),300,Y(z),z?'#cfdad5':'#879b98')+teks(38,Y(z)+4.5,persen(z,0),'var(--quiet)','end')).join('')+garisTitik(garisnya,BIRU,2)+ruas(44,Y(s1),300,Y(s1),'var(--rust)',PUTUS)+[0,.5,1].map(k=>teks(X(k*n)-(k===1?10:0),158,num(k*n))).join('')
    return [svg(W,166,s,`Setelah ${num(n)} langkah bagian waktu di ${nama} ${persen(v/n)}`)+hint('Sumbu datar, banyak langkah. Sumbu tegak, bagian waktu sampai langkah itu.')+angka(['Bagian waktu',persen(v/n),`stasioner ${persen(s1)}`],['Jarak rata-rata',v?num(akhir/v):'belum ada',`1/s = ${num(1/s1)}`]),
      `Dalam ${num(n)} langkah ada ${num(v)} kunjungan kembali ke ${nama}. ${c===2?'Jaraknya selalu 5, jadi hasil ini tidak acak.':'Hasil ini dari satu perjalanan acak, jadi bisa berubah kalau dijalankan lagi.'}`]
  }]
})

const WEB=[[0,.5,0,.5],[.5,0,.5,0],[0,0,0,1],[.25,.25,.25,.25]]
define('pagerank','11.3',10,'Skor halaman','Bagaimana lompatan acak mengubah skor?','Mulai dengan skor 25% di setiap halaman. Setiap putaran mengalikan skornya dengan matriks Google sekali. Lingkaran yang lebih besar berarti skornya lebih tinggi.',[
  [{a:85,n:0},'Sebelum dihitung','Semua halaman mulai dengan 25%. Garis jingga di batang adalah skor akhirnya.','Hitung satu putaran'],
  [{a:85,n:1},'Setelah satu putaran','Halaman 4 naik menjadi sekitar 40,9%. Pembaca di halaman 3 yang mengikuti tautan pasti ke halaman 4. Yang melompat, dan yang sedang di halaman 4, terbagi rata ke semua halaman.','Hitung sampai 10 putaran'],
  [{a:85,n:10},'Setelah 10 putaran','Skornya sudah sama dengan skor akhir sampai satu desimal. Halaman 4 mendapat sekitar 38,1%.','Kurangi α jadi 30%'],
  [{a:30,n:10},'Lebih sering melompat','Dengan α = 30%, skornya lebih dekat ke 25%. Susunan tautannya jadi kurang berpengaruh.']
],()=>[range('a','Peluang mengikuti tautan, α',0,100,85,'%',5)+range('n','Putaran hitungan',0,20,0),({a,n})=>{
  a/=100
  const G=WEB.map(r=>r.map(q=>a*q+(1-a)/4)),v=sesudah(seq(4,()=>.25),G,n),akhir=sesudah(seq(4,()=>.25),G,300),K=[[62,34],[254,34],[62,134],[254,134]],rr=v.map(x=>11+24*Math.sqrt(x)),beda=Math.max(...v.map((x,i)=>Math.abs(x-akhir[i])))
  const pr=(i,j,l=0)=>{const d=Math.atan2(K[j][1]-K[i][1],K[j][0]-K[i][0]),dari=[K[i][0]+(rr[i]-17)*Math.cos(d),K[i][1]+(rr[i]-17)*Math.sin(d)],ke=[K[j][0]-(rr[j]-17)*Math.cos(d),K[j][1]-(rr[j]-17)*Math.sin(d)];return panah(dari,ke,'',{l})}
  let s=pr(0,1,-8)+pr(1,0,-8)+pr(0,3)+pr(1,2)+pr(2,3)+K.map((p,i)=>simpul(p,i+1,{r:P(rr[i]),isi:warnaPeluang(v[i])})).join('')+teks(302,182,'halaman 4 tanpa tautan keluar','var(--quiet)','end')
  s+=deretBatang(v,{acuan:akhir,maks:.62,dasar:292,puncak:214,x0:14,x1:302,nama:seq(4,i=>'Halaman '+(i+1))})
  return [svg(W,316,s,`Skor setelah ${n} putaran ${v.map(x=>persen(x)).join(', ')}`)+hint('Garis jingga, skor akhir untuk α ini.')+angka(['Skor halaman 4',persen(v[3])],['Jarak terjauh ke skor akhir',(a===0?'0':beda<5e-5?'kurang dari 0,01':num(100*beda,2))+' poin persentase']),
    a===0?'Pembaca selalu melompat, jadi semua halaman mendapat 25%. Tautannya tidak dipakai sama sekali.':a===1?'Pembaca selalu mengikuti tautan kalau ada. Di halaman 4 tidak ada tautan, jadi ia tetap mengundi dari keempat halaman. Di contoh ini skornya tetap tunggal, yaitu 20%, 20%, 20%, dan 40%. Untuk jaringan lain belum tentu.':`Di setiap putaran, pembaca mengikuti tautan dengan peluang ${persen(a,0)} dan melompat dengan peluang ${persen(1-a,0)}. ${v.every((x,i)=>persen(x)===persen(akhir[i]))?'Skornya sudah sama dengan skor akhir sampai satu desimal.':'Tambah putarannya supaya lebih dekat ke skor akhir.'}`]
}])

// ---------------------------------------------------------------- 11.4
const PETAK=seq(16,i=>[i%4,Math.floor(i/4)]),KUDA=PETAK.map(([x,y])=>PETAK.map(([u,v])=>Math.abs((x-u)*(y-v))===2?1:0)),DERAJAT=KUDA.map(r=>sum(r)),TUJUAN=KUDA.map(r=>r.flatMap((q,j)=>q?[j]:[])),namaPetak=i=>'ABCD'[i%4]+(Math.floor(i/4)+1)
const LANGKAH_KUDA=[0,1,10,1000,48000]
define('kuda','11.4',0,'Kuda di papan 4 × 4','Satu petak mana yang paling sering disinggahi?','Kuda mulai di A1. Pilih banyak langkahnya. Warna jingga yang lebih gelap berarti petaknya lebih sering disinggahi. Angka di petak adalah persen dari semua langkah.',[
  [{n:1},'Langkah pertama','Kuda baru sekali singgah, di C2. Petak awal tidak dihitung. Satu dari empat petak tengah mendapat 100%, tiga lainnya 0%. Rata-ratanya 25% per petak tengah.','Jalankan 1.000 langkah'],
  [{n:3},'Setelah 1.000 langkah','Petak tengah mulai terlihat lebih gelap. Angka setiap petak masih bisa berbeda dari hitungannya.','Jalankan 48.000 langkah'],
  [{n:4},'Setelah 48.000 langkah','Satu petak tengah mendapat sekitar 8,3%, satu petak tepi sekitar 6,3%, dan satu pojok sekitar 4,2%. Perbandingannya 4, 3, dan 2. Ini angka per petak, belum dijumlahkan dengan petak sejenis.']
],()=>{
  const buat=r=>{const a=[0];for(let k=0;k<48000;k++){const t=TUJUAN[a[k]];a.push(t[Math.floor(r()*t.length)])}return a}
  let a=buat(acakan(8))
  return [pick('n','Banyak langkah',LANGKAH_KUDA.map(x=>num(x)),1)+button('baru','Kuda lain'),({n},act)=>{
    if(act)a=buat(sembarang())
    const N=LANGKAH_KUDA[n],c=seq(16,()=>0);for(let k=1;k<=N;k++)c[a[k]]++
    const rata=d=>sum(c.filter((_,i)=>DERAJAT[i]===d))/Math.max(1,N)/DERAJAT.filter(x=>x===d).length,maks=Math.max(1/12,...c.map(x=>x/Math.max(1,N))),u=42,x0=80,y0=6
    const warna=p=>{const t=batas(p/maks,0,1),m=(p,q)=>Math.round(p+(q-p)*t);return `rgb(${m(251,233)},${m(246,149)},${m(238,95)})`}
    let s=PETAK.map(([x,y],i)=>{const px=x0+x*u,py=y0+(3-y)*u,ini=a[N]===i;return kotak(px,py,u-2,u-2,warna(c[i]/Math.max(1,N)),`rx="4" stroke="${ini?'#8a3512':(x+y)%2?'#e4d5c5':'#c9ae93'}" stroke-width="${ini?3:1}"`)+`<text x="${px+u/2-1}" y="${py+u/2+4}" font-size="13" text-anchor="middle" fill="#3b2314" ${ini?TEBAL:''}>${N?num(100*c[i]/N,1):ini?'mulai':''}</text>`}).join('')
    s+=seq(4,i=>teks(x0-12,y0+(3-i)*u+u/2+4,i+1)+teks(x0+i*u+u/2-1,y0+4*u+14,'ABCD'[i])).join('')
    const tul=d=>N?persen(rata(d)):'belum ada'
    return [svg(W,194,s,`Setelah ${num(N)} langkah kuda ada di ${namaPetak(a[N])}`)+hint('Angka dalam persen. Garis tebal menandai posisi kuda sekarang.')+angka(['Rata-rata per petak tengah',tul(4),'hitungan 8,3%'],['Rata-rata per petak tepi',tul(3),'hitungan 6,3%'],['Rata-rata per petak pojok',tul(2),'hitungan 4,2%']),
      N===0?'Kuda masih di A1. Pilih banyak langkahnya untuk mulai.':N<1000?`Baru ada ${N} singgahan, jadi persennya masih kasar. Angka besar adalah rata-rata semua petak sejenis, termasuk petak yang masih 0%. Sekarang kuda ada di ${namaPetak(a[N])}.`:`Setiap angka besar adalah rata-rata dari petak sejenis, dari satu perjalanan dengan ${num(N)} langkah. Kuda lain bisa memberi angka yang berbeda.`]
  }]
})

define('kios','11.4',2,'Tiga kios','Apakah arus di setiap jalan sama besar di kedua arah?','Ada 300 pengunjung, 100 di tiap kios. Atur peluang berjalan searah jarum jam. Tebal panah mengikuti banyak orang yang lewat.',[
  [{p:90},'Hampir semua searah','Dari kios 1 ke 2 lewat rata-rata 90 orang, dan sebaliknya hanya 10. Arah balik tetap mungkin, hanya lebih jarang. Setiap kios tetap berisi rata-rata 100 orang.','Ubah peluangnya jadi 50%'],
  [{p:50},'Kedua arah sama','Sekarang 50 orang lewat ke setiap arah. Rantainya reversibel.','Ubah peluangnya jadi 100%'],
  [{p:100},'Semua berputar searah','Tidak ada yang berjalan balik. Distribusi sama rata masih stasioner, tapi arusnya sama sekali tidak seimbang.']
],()=>[range('p','Peluang searah jarum jam',0,100,90,'%',5),({p})=>{
  p/=100
  const K=[[158,26],[262,176],[54,176]],ke=100*p,balik=100-ke,tebal=x=>1+x/16
  let s=''
  ;[[0,1],[1,2],[2,0]].forEach(([i,j],z)=>{const g=[[14,-4],[0,0],[-14,-4]][z];if(ke)s+=panah(K[i],K[j],'',{l:-9,t:tebal(ke),w:HIJAU});if(balik)s+=panah(K[j],K[i],'',{l:-9,t:tebal(balik),w:JINGGA});const dx=K[j][0]-K[i][0],dy=K[j][1]-K[i][1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,mx=(K[i][0]+K[j][0])/2,my=(K[i][1]+K[j][1])/2;s+=teks(mx-nx*28,my-ny*27+4.5,num(ke),'var(--green)','middle',TEBAL)+teks(mx+nx*31,my+ny*(z===1?27:31)+4.5,num(balik),'var(--rust)','middle',TEBAL)})
  s+=K.map((q,i)=>simpul(q,i+1,{r:19,isi:'#eef5f1'})).join('')
  return [svg(W,218,s,`Searah ${num(ke)} orang dan balik ${num(balik)} orang di setiap jalan`)+hint('Hijau, banyak orang yang searah jarum jam. Jingga, banyak orang yang berlawanan arah.')+angka(['Isi setiap kios besok','100 orang','rata-rata'],['Arus dua arah',ke===balik?'seimbang':'tidak seimbang']),
    ke===balik?'Di setiap jalan, arus kedua arahnya sama. Kalau filmnya diputar mundur, kamu tidak bisa menebak arahnya.':`Setiap kios rata-rata menerima ${num(ke)} orang dari satu sisi dan ${num(balik)} dari sisi lain, jadi isinya tetap rata-rata 100. Tapi di setiap jalan, selisih kedua arahnya ${num(Math.abs(ke-balik))} orang.`]
}])

const KOTA=[[190,96],[80,150],[212,178],[62,68],[150,34]],JALAN=[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[3,4]]
define('jaringan','11.4',4,'Jalan antar kota','Apa yang terjadi kalau satu jalan ditambah atau ditutup?','Setiap hari pedagang memilih satu jalan dari kotanya dengan peluang yang sama. Angka di dekat kota adalah banyak jalannya. Pilih perubahan di jaringannya.',[
  [{e:0},'Jaringan awal','Kota 1 punya 4 jalan dari jumlah derajat 14. Jadi peluang stasionernya 4/14, yang paling besar.','Tambah jalan antara 3 dan 5'],
  [{e:1},'Satu jalan baru','Derajat kota 3 dan 5 naik satu. Totalnya menjadi 16, jadi peluang kota lain ikut turun walaupun jalannya tetap.','Kembali ke awal, lalu tutup 1 ke 2'],
  [{e:2},'Satu jalan ditutup','Ini jaringan awal tanpa jalan antara 1 dan 2. Derajat kota 1 dan 2 turun satu, dan totalnya menjadi 12. Kota 1 dan kota 4 sekarang sama sering dikunjungi.']
],()=>[pick('e','Perubahan',['Tidak ada','Tambah 3 ke 5','Tutup 1 ke 2']),({e})=>{
  const J=e===1?[...JALAN,[2,4]]:e===2?JALAN.slice(1):JALAN,d=seq(5,i=>J.filter(x=>x.includes(i)).length),D=sum(d)
  const lengkung=seq(17,i=>{const k=i/16;return [(1-k)**2*212+2*k*(1-k)*312+k*k*150,(1-k)**2*178+2*k*(1-k)*74+k*k*34]})
  let s=J.map(([i,j])=>i===2&&j===4?garisTitik(lengkung,'#b04c22',2.2):ruas(...KOTA[i],...KOTA[j],PANAH,'style="stroke-width:2.2"')).join('')+(e===2?ruas(...KOTA[0],...KOTA[1],'#c3cfca',PUTUS):'')
  s+=KOTA.map((p,i)=>simpul(p,i+1,{isi:warnaPeluang(d[i]/D*1.6)})).join('')+[[161,142],[60,182],[256,190],[44,42],[104,22]].map(([x,y],i)=>teks(x,y,d[i]+' jalan','var(--deep)')).join('')
  s+=deretBatang(d.map(x=>x/D),{maks:.34,dasar:292,puncak:232,x0:14,x1:302,nama:seq(5,i=>'Kota '+(i+1))})
  return [svg(W,316,s,`Derajat kota 1 sampai 5 adalah ${d.join(', ')}`)+hint('Batang, bagian waktu di setiap kota dalam jangka panjang.')+angka(['Jumlah derajat',num(D),`2 × ${J.length} jalan`],['Setiap jalan, per arah',`1/${D}`,'dari semua langkah']),
    `Kota 1 punya ${d[0]} jalan, jadi peluang stasionernya ${d[0]}/${D}. Dari sana setiap jalan dipilih dengan peluang 1/${d[0]}. Hasil kalinya 1/${D}, sama untuk semua jalan di kedua arah.`]
}])

define('antre','11.4',6,'Antrean di loket','Seberapa sering antreannya kosong atau penuh?','Atur peluang antrean bertambah dan berkurang setiap menit. Batangnya adalah bagian waktu untuk setiap panjang antrean. Angka di antara batang adalah arus di batas itu.',[
  [{p:30,q:60},'Lebih sering berkurang','Setiap batang separuh dari batang sebelumnya. Loketnya kosong sekitar 51,6% dari waktu.','Samakan kedua peluang'],
  [{p:30,q:30},'Peluangnya sama','Semua panjang antrean sama sering, yaitu 20%.','Buat lebih sering bertambah'],
  [{p:40,q:20},'Lebih sering bertambah','Sekarang setiap batang dua kali batang sebelumnya. Antreannya penuh sekitar 51,6% dari waktu.']
],()=>[range('p','Peluang bertambah satu',5,40,30,'%',5)+range('q','Peluang berkurang satu',5,60,60,'%',5),({p,q})=>{
  const r=p/q,b=seq(5,i=>r**i),T=sum(b),v=b.map(x=>x/T),arus=seq(4,i=>v[i]*p/100)
  let s=deretBatang(v,{maks:.93,dasar:132,puncak:24,x0:14,x1:302,nama:seq(5,i=>i)})+arus.map((x,i)=>teks(14+57.6*(i+1),170,persen(x),'var(--rust)')+ruas(14+57.6*(i+1),152,14+57.6*(i+1),138,'var(--rust)')).join('')
  return [svg(W,178,s,`Bagian waktu untuk antrean 0 sampai 4 orang ${v.map(x=>persen(x)).join(', ')}`)+hint('Di bawah batang, panjang antrean. Jingga, bagian menit dengan antrean naik lewat batas itu. Arus turunnya sama.')+angka(['Kosong',persen(v[0])],['Penuh, 4 orang',persen(v[4])]),
    p===q?'Semua batang sama tinggi, karena peluang bertambah sama dengan peluang berkurang. Arus naik dan turun di setiap batas juga sama.':`Setiap batang ${num(r)} kali batang sebelumnya, karena peluang bertambah dibagi peluang berkurang ${Math.abs(r-+r.toFixed(2))<1e-9?'sama dengan':'sekitar'} ${num(r)}. Arus naik dan turun di setiap batas selalu sama.`]
}])

const EHR=m=>seq(m+1,i=>seq(m+1,j=>j===i+1?(m-i)/m:j===i-1?i/m:0))
define('ehrenfest','11.4',7,'Partikel di dua wadah','Apakah isi wadah kiri akhirnya menjadi tetap?','Wadah kiri mulai kosong. Setiap langkah satu partikel acak pindah wadah. Pilih peluang pada satu langkah atau rata-rata semua langkah sejauh ini. Garis jingga adalah distribusi Binomial.',[
  [{m:4,n:10,c:0},'Langkah ke-10','Isinya pasti genap. Peluang untuk 0, 2, dan 4 sekitar dua kali garis jingga. Peluang untuk 1 dan 3 adalah 0.','Tambah satu langkah'],
  [{m:4,n:11,c:0},'Langkah ke-11','Sekarang isinya pasti ganjil. Peluang setiap isi berganti antara 0 dan bukan 0, jadi tidak menuju satu angka.','Rata-ratakan 40 langkah'],
  [{m:4,n:40,c:1},'Rata-rata 40 langkah','Setelah dirata-ratakan, angkanya dekat dengan garis jingga. Ini rata-rata bagian waktu untuk banyak percobaan.']
],()=>[range('m','Banyak partikel',2,10,4)+range('n','Langkah ke',1,60,10)+pick('c','Yang ditampilkan',['Satu langkah itu','Rata-rata sampai langkah itu']),({m,n,c})=>{
  const Q=EHR(m);let v=pasti(0,m+1),t=seq(m+1,()=>0);for(let k=0;k<n;k++){v=kali(v,Q);t=t.map((x,i)=>x+v[i])}
  const a=c?t.map(x=>x/n):v,b=seq(m+1,i=>C(m,i)/2**m),maks=Math.max(...a,...b)*1.05,beda=Math.max(...a.map((x,i)=>Math.abs(x-b[i])))
  return [svg(W,172,deretBatang(a,{acuan:b,maks,dasar:144,puncak:30,x0:12,x1:304,nama:seq(m+1,i=>i),angka:m<7}),`Langkah ke-${n} dengan ${m} partikel`)+hint(c?`Batang, rata-rata peluang dari langkah ke-1 sampai ke-${n}. Di bawah, banyak partikel di kiri.`:`Batang, peluang pada langkah ke-${n}. Di bawah, banyak partikel di kiri.`)+angka([`Kiri kosong`,persen(a[0]),`Binomial ${persen(b[0])}`],['Jarak terjauh dari garis',poin(beda)]),
    c?n===1?'Baru ada satu langkah, jadi langkah genap dan ganjil belum digabungkan.':`Rata-rata ini menggabungkan langkah genap dan ganjil. Dalam jangka panjang angkanya mendekati garis jingga, walaupun tidak harus lebih dekat di setiap langkah.`:`Pada langkah ke-${n}, wadah kiri pasti berisi bilangan ${n%2?'ganjil':'genap'}. Isi ${n%2?'genap':'ganjil'} peluangnya 0.${n<m-1?' Isi yang lebih besar dari '+n+' juga belum bisa dicapai.':''}`]
}])

// ---------------------------------------------------------------- 11.5
const bawah=n=>String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d])
define('alur','11.5',1,'Dua alur','Apa bedanya mulai dari ruang 1 dan mulai dari s?','Robot X, di kolom hijau, pasti mulai di ruang 1. Ruang awal robot Y, di kolom biru, diundi dari distribusi stasioner s. Pilih langkah ke-n dan ruang yang ditanyakan, lalu baca kotaknya dari atas ke bawah.',[
  [{n:0,i:0},'Sebelum bergerak','Peluang X ada di ruang 1 adalah 100%. Untuk Y sekitar 21,4%, karena ruang awalnya diundi dari s.','Maju ke langkah ke-2'],
  [{n:2,i:0},'Langkah ke-2','Untuk X, peluangnya turun menjadi 11,1%. Untuk Y tetap 21,4%.','Maju ke langkah ke-10'],
  [{n:10,i:0},'Langkah ke-10','Kedua peluang sudah hampir sama. Alur X mendekati s karena rantai robot irreducible dan aperiodik. Alur Y tidak butuh kedua syarat itu.']
],()=>[range('n','Langkah ke',0,15,0)+pick('i','Ruang yang ditanyakan',['1','2','3','4']),({n,i})=>{
  const p=sesudah(pasti(0,4),ROBOT,n)[i],q=S_ROBOT[i],y=k=>8+66*k
  const kolom=(x,warna,a)=>a.map(([u,v],k)=>kotak(x,y(k),142,44,warna,'rx="8"')+teks(x+71,y(k)+18,u)+teks(x+71,y(k)+36,v,'var(--deep)','middle',TEBAL)+(k<4?ruas(x+71,y(k)+45,x+71,y(k)+57,PANAH)+kepala(x+71,y(k)+65,Math.PI/2,PANAH):'')).join('')
  const s=kolom(8,'#e4f2ec',[['Distribusi awal t','pasti ruang 1'],['Lintasan','X₀, X₁, X₂, …'],['Kejadian',`X${bawah(n)} = ${i+1}`],['Peluangnya',persen(p)],['Kalau n membesar','mendekati '+persen(q)]])+kolom(166,'#dbe9f0',[['Distribusi awal s','diundi dari s'],['Lintasan','Y₀, Y₁, Y₂, …'],['Kejadian',`Y${bawah(n)} = ${i+1}`],['Peluangnya',persen(q)],['Untuk setiap n','tetap '+persen(q)]])
  return [svg(W,324,s,`Pada langkah ke-${n}, peluang robot X ada di ruang ${i+1} ${persen(p)}, dan peluang robot Y ${persen(q)}`)+hint('Kedua lintasan memakai matriks Q yang sama. Yang berbeda hanya cara memilih ruang awalnya.')+angka(['X di ruang '+(i+1),persen(p),`komponen ke-${i+1} dari t × Q pangkat ${n}`],['Y di ruang '+(i+1),persen(q),`komponen ke-${i+1} dari s`]),
    persen(p)===persen(q)?'Setelah dibulatkan, kedua peluang sama. Nilai lengkapnya masih bisa berbeda sedikit.':Math.abs(p-q)<5e-4?'Selisih kedua peluang kurang dari 0,1 poin persentase. Angkanya terlihat berbeda hanya karena pembulatan.':`Kedua peluang masih berbeda ${poin(Math.abs(p-q))}. ${n<15?'Tambah langkahnya untuk melihat alur X mendekati s.':''}`.trim()]
}])

define('duaawal','11.5',0,'Dua robot','Robot mana yang peluang posisinya berubah?','Robot A mulai di ruang 1. Ruang awal robot B diundi dari distribusi stasioner. Aturan keduanya sama. Geser banyak langkahnya.',[
  [{n:0},'Sebelum bergerak','Robot A pasti di ruang 1. Peluang posisi robot B sudah mengikuti distribusi stasioner.','Jalankan dua langkah'],
  [{n:2},'Setelah dua langkah','Peluang robot A berubah banyak. Peluang robot B tetap sama.','Jalankan sepuluh langkah'],
  [{n:10},'Setelah sepuluh langkah','Peluang robot A sudah dekat dengan robot B. Kedua robot tetap berpindah. Yang mendekat adalah peluang posisinya.']
],()=>[range('n','Banyak langkah',0,15,0),({n})=>{
  const a=sesudah(pasti(0,4),ROBOT,n),beda=Math.max(...a.map((x,i)=>Math.abs(x-S_ROBOT[i])))
  const s=teks(12,16,'Robot A, mulai di ruang 1','var(--deep)','start',TEBAL)+deretBatang(a,{maks:1,dasar:124,puncak:44,x0:14,x1:302,nama:seq(4,i=>'Ruang '+(i+1))})+teks(12,172,'Robot B, ruang awal diundi dari s','var(--deep)','start',TEBAL)+deretBatang(S_ROBOT,{maks:1,dasar:252,puncak:172,x0:14,x1:302,nama:seq(4,i=>'Ruang '+(i+1)),warna:BIRU})
  return [svg(W,276,s,`Langkah ke-${n}. Robot A ${a.map(x=>persen(x)).join(', ')}. Robot B ${S_ROBOT.map(x=>persen(x)).join(', ')}`)+hint(`Tinggi batang, peluang posisi pada langkah ke-${n}.`)+angka(['Jarak terjauh A dan B',poin(beda)],['Perubahan robot B','0']),
    beda<.005?'Peluang posisi kedua robot hampir sama. Dari satu catatan pada langkah ini, kamu sulit menebak robot mana yang mulai di ruang 1.':'Peluang posisi robot A masih dipengaruhi ruang awalnya. Peluang robot B tidak berubah, karena awalnya sudah stasioner.']
}])

const SIFAT=[
  ['Robot','ya','1','tepat satu','ya','tidak','Dari ruang 1 robot bisa ke ruang 2, tapi tidak langsung kembali. Jadi arus dua arahnya tidak sama.'],
  ['Museum','tidak','3 atau 1','tepat satu','ya','tidak','Peluang stasioner ruang 1, 2, dan 3 adalah 0. Ruang 4, 5, dan 6 mendapat 1/4, 1/4, dan 1/2. Semua perjalanan akhirnya masuk ke ruang 4, 5, dan 6. Kelompok itu irreducible dan aperiodik, jadi limitnya ada walaupun ruang 1 punya periode 3.'],
  ['Lingkaran','ya','5','tepat satu','tidak','tidak','Peluang di satu langkah selalu 0 atau 1 kalau ruang awalnya pasti. Bagian waktunya tetap menuju 1/5.'],
  ['Kuda','ya','2','tepat satu','tidak','ya','Warna petaknya bergantian. Peluang stasionernya sebanding dengan banyak langkah keluar.'],
  ['Penjudi','tidak','2 atau 1','banyak','ya','ya','Limitnya bergantung pada uang awal. Setiap distribusi stasionernya hanya berisi 0 dan N. Dari sana uangnya tidak berpindah, jadi arus di antara dua keadaan berbeda selalu 0 di kedua arah.'],
  ['Partikel','ya','2','tepat satu','tidak','ya','Banyak partikel di kiri berganti genap dan ganjil. Distribusi stasionernya Binomial.']
]
define('sifat','11.5',2,'Bandingkan enam rantai','Sifat apa saja yang dimiliki rantai ini?','Pilih satu rantai dari bab ini. Coba tebak dulu jawabannya sebelum membaca tabelnya.',[
  [{r:0},'Robot di empat ruangan','Semua ruang saling terhubung dan ada ruang yang bisa ditempati dua kali berturut-turut. Peluang di langkah ke-n menuju s.','Lihat lingkaran'],
  [{r:2},'Lingkaran lima ruang','Distribusi stasionernya tetap ada dan hanya satu. Periodenya 5, jadi peluang di langkah ke-n tidak menuju s.','Lihat kuda'],
  [{r:3},'Kuda di papan 4 × 4','Kuda punya periode 2 dan reversibel. Kedua sifat itu tidak saling meniadakan.']
],()=>[pick('r','Rantai',SIFAT.map(r=>r[0])),({r})=>{
  const [nama,irr,d,s,lim,rev,ket]=SIFAT[r]
  return [grid(['Pertanyaan','Jawaban'],[['Irreducible?',irr],['Periode keadaannya',d],['Distribusi stasioner',s],['Dari satu awal yang tetap, peluang di langkah ke-n punya limit?',lim],['Reversibel?',rev]])+hint(`Rantai yang dipilih, ${nama.toLowerCase()}.`),ket]
}])

// ---------------------------------------------------------------- 11.6
const BANYAK=[20,200,2000,10000]
define('catatan','11.6',0,'Catatan satu robot','Seberapa dekat bagian waktunya dengan 3/14?','Satu robot dijalankan sekali. Pilih banyak catatannya dan bagian yang dibuang. Batangnya adalah bagian waktu di setiap ruang. Garis jingga adalah peluang stasionernya.',[
  [{n:0,b:1},'Baru 20 catatan','Setelah separuh dibuang, hanya ada 10 catatan. Satu catatan saja mengubah batangnya 10 poin persentase.','Ambil 10.000 catatan'],
  [{n:3,b:1},'Pakai 5.000 catatan terakhir','Batangnya sekarang dekat dengan garis jingga. Selisih kecilnya wajar, karena ini satu hasil acak.','Pakai semua catatan'],
  [{n:3,b:0},'Tanpa membuang apa pun','Di rantai ini hasilnya tidak jauh berbeda, karena pengaruh ruang awalnya cepat mengecil.']
],()=>{
  let benih=63
  return [pick('n','Banyak catatan',BANYAK.map(x=>num(x)),3)+pick('b','Yang dibuang',['Tidak ada','Separuh pertama'],1)+button('baru','Robot lain'),({n,b},act)=>{
    if(act)benih=randomInt(2**31)
    const N=BANYAK[n],r=acakan(benih),a=perjalanan(ROBOT,Math.floor(4*r()),N-1,r).slice(b?N/2:0),c=seq(4,i=>a.filter(x=>x===i).length),v=c.map(x=>x/a.length),beda=Math.max(...v.map((x,i)=>Math.abs(x-S_ROBOT[i])))
    return [svg(W,174,deretBatang(v,{acuan:S_ROBOT,maks:Math.max(.5,...v)*1.04,dasar:144,puncak:28,x0:14,x1:302,nama:seq(4,i=>'Ruang '+(i+1))}),`Dari ${num(a.length)} catatan, bagian waktu ${v.map(x=>persen(x)).join(', ')}`)+hint(`Dihitung dari ${num(a.length)} catatan robot yang sama.`)+angka(['Ruang 1',persen(v[0]),`${num(c[0])} ÷ ${num(a.length)}`],['Jarak terjauh dari garis',poin(beda)]),
      beda<.02?'Semua batangnya dekat dengan garis jingga. Satu hasil yang dekat belum menjamin simulasi berikutnya sama dekatnya.':'Masih ada selisih yang jelas. Tambah catatannya, atau jalankan robot lain untuk melihat seberapa jauh hasilnya berubah.']
  }]
})

const angka4=x=>x.toLocaleString('id-ID',{minimumFractionDigits:4,maximumFractionDigits:4})
define('pangkat','11.6',2,'Isi matriks pangkat n','Kapan keempat barisnya terlihat sama?','Geser pangkatnya. Baris adalah ruang awal dan kolom adalah ruang tujuan. Angkanya dibulatkan ke empat desimal.',[
  [{n:1},'Matriks awal','Ini matriks Q sendiri. Setiap barisnya berjumlah 1, selain selisih kecil karena pembulatan.','Naikkan pangkatnya jadi 5'],
  [{n:5},'Pangkat lima','Baris 3 dan kolom 4 berisi 0,2292, yaitu 11/48. Baris-barisnya masih berbeda.','Naikkan pangkatnya jadi 42'],
  [{n:42},'Pangkat 42','Keempat barisnya sama sampai empat desimal. Setiap baris adalah distribusi stasioner yang dibulatkan.']
],()=>[range('n','Pangkat n',0,42,1),({n})=>{
  const A=seq(4,i=>sesudah(pasti(i,4),ROBOT,n)),beda=Math.max(...seq(4,j=>Math.max(...A.map(r=>r[j]))-Math.min(...A.map(r=>r[j]))))
  return [grid(['Dari','Ke 1','Ke 2','Ke 3','Ke 4'],A.map((r,i)=>['Ruang '+(i+1),...r.map(angka4)]))+hint('Setiap baris adalah peluang posisi robot untuk satu ruang awal.')+angka(['Dari 3 ke 4',angka4(A[2][3])],['Beda terbesar antarbaris',beda<.00005?'kurang dari 0,0001':angka4(beda)]),
    n===0?'Pangkat 0 adalah matriks identitas. Robot belum bergerak, jadi peluang masih di ruang awal adalah 1.':beda<.00005?'Ruang awalnya sudah tidak terlihat di angka yang dibulatkan ini. Nilai lengkapnya masih berbeda sangat sedikit.':`Setelah ${n} langkah, ruang awal masih terlihat. Di kolom yang sama, peluangnya bisa berbeda sampai ${angka4(beda)}.`]
}])

const PINDAH=[10,100,1000,10000]
define('gedung','11.6',5,'Dua gedung yang jarang terhubung','Apakah membuang separuh catatan sudah cukup?','Robot dicatat 10.000 kali dan mulai di gedung A. Kedua gedung sama-sama punya peluang stasioner 50%. Atur seberapa jarang robot pindah gedung. Robot pertama sengaja dipilih supaya perbedaannya jelas.',[
  [{k:0},'Sering pindah','Dengan peluang pindah 1/10, robot ini pindah 1.000 kali. Separuh catatan terakhir memberi angka yang dekat dengan 50%.','Buat pindahnya sangat jarang'],
  [{k:3},'Hampir tidak pernah pindah','Dengan peluang pindah 1/10.000, robot ini tidak pernah pindah. Separuh catatan terakhir tetap 100% di gedung A.','Coba peluang 1/1.000'],
  [{k:2},'Di antara keduanya','Robot ini hanya pindah 7 kali. Bagian waktunya di gedung A sekitar 17,1%, jauh dari 50%. Hasil robot lain bisa sangat berbeda.']
],()=>{
  let benih=17
  return [pick('k','Peluang pindah setiap langkah',PINDAH.map(x=>'1/'+num(x)))+button('baru','Robot lain'),({k},act)=>{
    if(act)benih=randomInt(2**31)
    const r=acakan(benih),q=1/PINDAH[k],a=[0];for(let i=1;i<10000;i++)a.push(r()<q?1-a[i-1]:a[i-1])
    const b=a.slice(5000),p=b.filter(x=>!x).length/5000,pindah=sum(a.map((x,i)=>i&&x!==a[i-1]?1:0)),X=i=>12+i/10000*292
    let s='',m=0
    if(pindah>400)s=seq(292,i=>{const z=a[Math.floor(i/292*10000)];return kotak(12+i,34,1.05,34,z?JINGGA:BIRU)}).join('')
    else for(let i=1;i<=10000;i++)if(i===10000||a[i]!==a[m]){s+=kotak(X(m),34,X(i)-X(m)+.05,34,a[m]?JINGGA:BIRU);m=i}
    s+=ruas(X(5000),26,X(5000),76,'#173f3a')+teks(85,20,'dibuang')+teks(231,20,'dipakai','var(--deep)','middle',TEBAL)+teks(12,92,'1','var(--quiet)','start')+teks(158,92,'5.000')+teks(304,92,'10.000','var(--quiet)','end')
    s+=kotak(12,108,12,12,BIRU,'rx="2"')+teks(29,118.5,'Gedung A','var(--deep)','start')+kotak(112,108,12,12,JINGGA,'rx="2"')+teks(129,118.5,'Gedung B','var(--deep)','start')
    return [svg(W,126,s,`Robot pindah ${num(pindah)} kali. Dari 5.000 catatan terakhir, ${persen(p)} di gedung A`)+hint(pindah>400?'Dari kiri ke kanan, 10.000 catatan satu robot. Gambarnya hanya memuat sebagian catatan, sedangkan persennya dihitung dari semuanya.':'Dari kiri ke kanan, 10.000 catatan satu robot. Warnanya menunjukkan gedung.')+angka(['Gedung A, separuh terakhir',persen(p),'stasioner 50%'],['Banyak pindah',num(pindah)+' kali']),
      pindah===0?'Robot ini tidak pernah keluar dari gedung A. Membuang separuh catatan tidak membantu, karena catatan yang tersisa juga hanya dari gedung A.':pindah<100?`Robot hanya pindah ${num(pindah)} kali. Bagian waktunya sangat bergantung pada kapan perpindahan itu terjadi${Math.abs(p-.5)<.05?', jadi hasil yang dekat dengan 50% ini bisa kebetulan':''}.`:Math.abs(p-.5)<.05?'Robot sering pindah, dan bagian waktunya dekat dengan 50%.':'Robot pindah setidaknya 100 kali, tapi bagian waktunya masih bisa meleset beberapa poin persentase.']
  }]
})
}

if(typeof document!=='undefined')init()
