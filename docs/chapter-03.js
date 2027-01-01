'use strict'
// Mapping an outcome and counting its probability.
const outcomes3=['GG','GA','AG','AA']
const row3=(labels,values,mark)=>'<div class="axisV">'+labels.map((s,i)=>`<div class="${mark(i)?'hotV':''}"><b>${s}</b>${values[i]}</div>`).join('')+'</div>'
function dice3(fn,k){
  return '<div class="cellsV" aria-hidden="true">'+seq(49,i=>{let x=Math.floor(i/7),y=i%7
    if(!x||!y)return `<span class="sideDie">${x||y||''}</span>`
    const z=fn(x,y)
    return `<span class="${z===k?'spotV':''}" title="${x} dan ${y}">${z}</span>`
  }).join('')+'</div>'
}
define('peta','3.1',0,'Dua koin','Dari urutan ke bilangan','Pilih urutan koin dan cara mencatatnya. Kotak berbingkai menunjukkan hasil pilihanmu.',[
  [{i:1,j:0},'Gambar lalu angka','G berarti gambar dan A berarti angka. Kita catat berapa kali gambar muncul. Pada GA ada satu gambar, jadi lihat bilangan 1 di bawah GA.','Balik jadi AG'],
  [{i:2,j:0},'Catatannya tetap 1','Urutan berubah, jumlah gambar tetap sama. Bagaimana kalau kita hanya peduli pada lemparan pertama?','Cek yang pertama'],
  [{i:2,j:2},'Apakah yang pertama G?','Pada AG, yang pertama adalah A. Kita catat 0 untuk tidak dan 1 untuk ya.','Bandingkan dengan GA'],
  [{i:1,j:2},'Sekarang yang pertama G','Dua urutan yang tadi sama-sama memberi satu gambar sekarang punya nilai berbeda.']
],()=>[pick('i','Urutan',outcomes3,1)+pick('j','Yang dicatat',['Banyak G','Banyak A','G di awal?']),({i,j})=>{
  const v=[[2,1,1,0],[0,1,1,2],[1,1,0,0]][j],s=['Jumlah gambar','Jumlah angka','Gambar di awal'][j]
  return [hint('G = gambar · A = angka')+row3(outcomes3,v,k=>i===k)+metric(s,v[i]),j<2?`Pada ${outcomes3[i]}, sisi ${j?'angka':'gambar'} muncul ${v[i]} kali. ${v[i]===1?'GA dan AG mendapat nilai yang sama.':'Kedua lemparan memberi sisi yang sama.'}`:`Huruf pertama ${outcomes3[i][0]}. Jadi jawabannya ${v[i]?'ya, kita tulis 1':'tidak, kita tulis 0'}. Huruf kedua tidak memengaruhi catatan ini.`]
}])
define('jumlah','3.2',0,'Jumlah dadu','Dari 36 kotak ke 11 batang','Pilih jumlah mata dadu. Cocokkan banyak kotak jingga dengan tinggi batangnya.',[
  [{k:2},'Hanya 1 dan 1 yang jumlahnya 2','Baris menunjukkan dadu pertama, kolom menunjukkan dadu kedua. Kotak kiri atas berarti (1, 1).','Cari jumlah 4'],
  [{k:4},'Satu jumlah, tiga pasangan','Ikuti garis miring dari atas ke bawah. Pasangan (1, 3) dan (3, 1) menempati kotak berbeda.','Cari jumlah 7'],
  [{k:7},'Enam pasangan masuk satu batang','Setiap baris sekarang punya tepat satu pasangan yang cocok. Lihat batang di tengah.']
],()=>[range('k','Jumlah',2,12,2),({k})=>{
  const b=seq(11,i=>6-Math.abs(5-i))
  return [dice3((x,y)=>x+y,k)+hist(b.map(x=>x/36),{active:k-2,labels:seq(11,i=>i+2),title:'Peluang tiap jumlah'})+metrics(['Jumlah '+k,b[k-2]+' / 36'],['Peluang',pct(b[k-2]/36)]),`Ada ${b[k-2]} pasangan yang jumlahnya ${k}. Setiap pasangan punya peluang 1/36. Tinggi batang jingga adalah jumlah peluang pasangan itu.`]
}])
define('cekpmf','3.2',3,'Cek PMF','Apakah daftar peluang ini masuk akal?','Ubah peluang nilai tengah. Peluang di kedua ujung tetap 25%.',[
  [{m:25},'Periksa jumlahnya','Nilai 0, 1, dan 2 masing-masing diberi peluang 25%. Kalau tidak ada nilai lain, jumlah ketiganya harus 100%. Apakah sudah?','Naikkan ke 60%'],
  [{m:60},'Sekarang kelebihan','Tinggi setiap batang masih di bawah 100%. Coba jumlahkan ketiganya.','Coba 50%'],
  [{m:50},'Semua hasil terhitung','Bandingkan dengan jumlah gambar dari dua lemparan koin seimbang. Ada dua urutan untuk nilai 1.']
],()=>[range('m','Bobot di 1',0,100,25,'%',5),({m})=>[hist([.25,m/100,.25],{active:1,limit:1,title:'Bobot untuk 0, 1, dan 2'})+metric('Jumlah bobot',(50+m)+'%'),m===50?'Ketiganya tidak negatif dan jumlahnya 100%. Ini PMF yang sah.':`25% + ${m}% + 25% = ${m+50}%. ${m<50?'Masih kurang':'Kelebihan'} ${Math.abs(50-m)} poin persentase.`]])
define('ring','3.3',0,'Lemparan','Berapa kali bola masuk?','Atur banyak lemparan, peluang masuk dan target. Batang jingga menunjukkan peluang tepat sebanyak target.',[
  [{n:4,p:50,k:4},'Mulai dari empat kali masuk','Kita mencari peluang tepat dua bola masuk, tapi mulai dari kasus yang lebih mudah. M berarti masuk. Supaya keempatnya masuk, urutannya hanya MMMM.','Cari tepat dua'],
  [{n:4,p:50,k:2},'Tepat dua dari empat','Peluang satu lemparan masuk 50%. Peluang tepat dua dari empat masuk adalah 37,5%, gabungan enam urutan. Setiap urutan punya dua M dan dua tanda silang.','Jadikan peluang masuk 80%'],
  [{n:4,p:80,k:2},'Peluang satu lemparan jadi 80%','Peluang tepat dua dari empat justru turun. Tiga atau empat bola masuk kini lebih sering terjadi.']
],()=>{
  return [range('n','Banyak lemparan',1,12,4)+range('p','Peluang masuk',1,99,50,'%')+range('k','Target masuk',0,12,4),({n,p,k})=>{
    const v=seq(n+1,i=>bin(n,p/100,i))
    let list=''
    if(n<=5&&k<=n)list='<div class="pillsV">'+seq(2**n,i=>i.toString(2).padStart(n,'0')).filter(x=>x.split('1').length-1===k).map(x=>'<b>'+x.replaceAll('1','M').replaceAll('0','×')+'</b>').join('')+'</div>'+hint('M = masuk · × = meleset')
    return [list+hist(v,{active:k,title:'Banyak bola masuk'})+metrics(['Urutan cocok',number(C(n,k))],['Tepat '+k,pct(v[k]||0,3)]),k>n?`Target ${k} melebihi ${n} lemparan yang tersedia. Turunkan targetnya.`:`Satu urutan punya peluang ${pct((p/100)**k*(1-p/100)**(n-k),4)}. Kalikan dengan ${C(n,k)} urutan yang cocok untuk memperoleh peluang tepat ${k} bola masuk.`]
  }]
})
define('wadah','3.4',0,'Wadah bola','Lihat isi wadah setelah satu bola keluar','Pilih bola pertama dan tentukan apakah bola itu dikembalikan. Bandingkan peluang putih pada pengambilan berikutnya.',[
  [{c:0,back:0},'Sebelum mengambil','Ada 10 bola. Enam berwarna putih. Berapa bagian yang putih?','Simpan satu putih'],
  [{c:1,back:0},'Satu putih di luar','Bola redup sudah diambil. Hitung bola putih yang masih di dalam wadah.','Kembalikan bola'],
  [{c:1,back:1},'Isi wadah kembali lengkap','Bola putih tadi masuk lagi. Peluang pada pengambilan berikutnya kembali seperti semula.']
],()=>[pick('c','Bola pertama',['Belum diambil','Putih','Hitam'])+pick('back','Setelah diambil',['Simpan di luar','Kembalikan']),({c,back})=>{
  let out=c&&!back,n=10-Number(out),w=6-Number(c===1&&!back)
  return ['<div class="nodesV">'+seq(10,i=>{let k=i<6?'b':'span';return `<${k} class="${out&&i===(c===1?0:6)?'missingV':''}">${i<6?'P':'H'}</${k}>`}).join('')+'</div>'+hint('P = putih · H = hitam')+metrics(['Putih tersisa',w+' / '+n],['Peluang putih',pct(w/n)]),`${out?'Satu bola '+(c===1?'putih':'hitam')+' disimpan di luar.':c?'Bola sudah dikembalikan.':'Semua bola masih di dalam.'} Peluang putih pada pengambilan berikutnya ${w}/${n}.`]
}])
define('sampel','3.4',2,'Kelompok sampel','Berapa kelompok yang cocok?','Pilih isi populasi dan target jumlah benda yang ditandai. Setiap sampel berisi lima benda berbeda.',[
  [{s:0,k:3},'Tiga putih, dua hitam','Jumlah cara memilih 3 dari 6 bola putih dikalikan jumlah cara memilih 2 dari 4 bola hitam. Hasilnya dibagi jumlah seluruh kelompok lima bola.','Coba nol putih'],
  [{s:0,k:0},'Hitamnya tidak cukup','Nol putih berarti harus ada lima hitam. Kita hanya punya empat.','Ganti dengan kartu'],
  [{s:1,k:3},'Tiga as di tangan','Sekarang kelompok pertama berisi empat as. Kelompok kedua berisi 48 kartu lain.']
],()=>[pick('s','Populasi',['6 putih, 4 hitam','4 as, 48 lainnya'])+range('k','Target putih atau as',0,5,3),({s,k})=>{
  const [w,b]=s?[4,48]:[6,4],a=C(w,k),c=C(b,5-k),p=hg(w,b,5,k)
  return [hist(seq(6,i=>hg(w,b,5,i)),{active:k,title:s?'Banyak as':'Banyak bola putih'})+metric('Kelompok yang cocok',number(a*c)+' / '+number(C(w+b,5)),pct(p,4)),a*c?`Ada ${number(a)} cara memilih ${k} ${s?'as':'bola putih'} dan ${number(c)} cara memilih ${5-k} sisanya. Kalikan kedua hitungan itu.`:`Target ini mustahil. Jumlah yang tersedia hanya ${w} ${s?'as':'putih'} dan ${b} ${s?'kartu lain':'hitam'}.`]
}])
define('kertas','3.5',0,'Undian','Mencari nomor 100','Geser jumlah kertas yang diambil. Kedua cara memakai topi dengan isi awal yang sama.',[
  [{n:1},'Satu pengambilan','Persentase di layar adalah peluang nomor 100 keluar minimal sekali. Dengan satu pengambilan, kedua cara memberi peluang yang sama.','Jadi lima pengambilan'],
  [{n:5},'Total lima pengambilan','Saat kertas dikembalikan, mungkin kita mengambil kertas yang sama lagi. Cek selisih persentasenya.','Jadi seratus pengambilan'],
  [{n:100},'Total seratus pengambilan','Kalau kertas disimpan di luar, kita sudah melihat seluruh isi topi. Bagaimana dengan cara satunya?']
],()=>[range('n','Banyak pengambilan',1,100,1),({n})=>[hint('Peluang mendapat nomor 100 setidaknya sekali')+meter('Dikembalikan',1-.99**n)+meter('Tidak dikembalikan',n/100,true),n===1?'Hanya satu dari 100 kertas yang bertuliskan 100. Peluang mendapatkannya dalam sekali ambil adalah 1%.':`Tanpa pengembalian, kita pasti melihat ${n} nomor berbeda, jadi peluangnya ${n}%. Kalau kertas dikembalikan, nomor bisa berulang. Peluang melewatkan nomor 100 setiap kali adalah 99%. Dalam ${n} kali pengambilan, peluang selalu luput adalah 0,99<sup>${n}</sup> = ${pct(.99**n)}. Sisanya ${pct(1-.99**n)}.`]])
function stair3(a){
  // The two figures share the same origin, vertical unit and tick positions.
  const counts=[1,4,6,4,1], x=i=>64+40*i,y=n=>127-5.6*n
  const start=name=>`<text x="7" y="16" font-size="14">${name}</text><path d="M24 127H304 M24 37.4H304" stroke="#b5cec2" stroke-dasharray="3 3"/><text x="6" y="42" font-size="12">1</text><text x="6" y="130" font-size="12">0</text>`+seq(7,j=>`<text x="${x(j-1)}" y="146" font-size="13" text-anchor="middle">${j===0?'−1':j-1}</text>`).join('')
  let top=start('PMF · peluang tepat di satu nilai'),low=start('CDF · jumlah peluang sampai batas')
  low+=`<path d="M${x(-1)} 127H${x(0)}" stroke="var(--green)" stroke-width="2.5"/><path d="M${x(a)} 28V128" stroke="var(--rust)" stroke-width="1.5"/>`
  let f=0
  counts.forEach((v,i)=>{
    let prev=f
    f+=v
    top+=`<rect x="${x(i)-12}" width="24" rx="2" y="${y(v)}" height="${127-y(v)}" fill="${i<=a?'var(--rust)':'#449887'}"/><text x="${x(i)}" y="${y(v)-6}" font-size="13" text-anchor="middle">${v}/16</text>`
    low+=`<path d="M${x(i)} ${y(prev)}V${y(f)}" stroke="${i===a?'var(--rust)':'#83aa9e'}" stroke-dasharray="3 3"/><path d="M${x(i)} ${y(f)}H${x(i+1)}" stroke="var(--green)" stroke-width="2.5"/><circle cx="${x(i)}" cy="${y(prev)}" r="3.2" fill="white" stroke="var(--green)" stroke-width="1.5"/><circle cx="${x(i)}" cy="${y(f)}" r="3.2" fill="var(--green)"/>`
  })
  const m=sum(counts.filter((_,i)=>i<=a))
  low+=`<circle cx="${x(a)}" cy="${y(m)}" r="5" fill="var(--rust)"/>`
  return '<div class="pairPlot">'+svg(312,152,top,'Peluang 0, 1, 2, 3, 4 gambar berturut-turut 1, 4, 6, 4, 1 dari 16')+svg(312,152,low,'Peluang sampai '+number(a)+' gambar adalah '+m+' dari 16')+'</div>'+hint('Skala kedua grafik sama. Tiap batang di atas setinggi lompatan tepat di bawahnya.')
}
define('tangga','3.6',0,'PMF dan CDF','Geser batas di antara dua bilangan','Pilih batas. Batang jingga ikut dijumlahkan. Titik jingga menandai hasil penjumlahan pada grafik bawah.',[
  [{a:1},'Sampai satu gambar','Kita menghitung peluang paling banyak 1 gambar. Dua batang jingga mewakili 0 dan 1 gambar. Ada 1 + 4 urutan dari total 16.','Geser ke 1,5'],
  [{a:1.5},'Tetap lima urutan','Angka 1,5 hanya batas, karena gambar tidak bisa muncul 1,5 kali. Yang dijumlahkan tetap batang 0 dan 1. Ikuti titik jingga di garis datar.','Geser ke 2'],
  [{a:2},'Enam urutan ikut masuk','Batas sampai di 2, jadi batang untuk dua gambar ikut dijumlahkan. Titik di grafik bawah naik setinggi batang itu. Coba cocokkan kedua angka.']
],()=>[range('a','Batas',-1,5,1,'',.5),({a})=>{
  let b=[1,4,6,4,1],m=sum(b.filter((_,i)=>i<=a)),k=number(a)
  return [stair3(a)+metrics([`Tepat ${k}`,(b[a]||0)+' / 16'],[`Sampai ${k}`,m+' / 16']),`${a<0?'Jumlah gambar tidak mungkin negatif.':a>4?'Jumlah gambar tidak bisa melebihi empat, jadi semua hasil sudah ikut dihitung.':Number.isInteger(a)?'Pada '+k+' gambar, ada tambahan '+b[a]+' urutan.':'Tepat '+k+' gambar mustahil. Peluang kumulatifnya sama seperti di '+Math.floor(a)+'.'} Total sampai batas ini ${m}/16 = ${pct(m/16)}.`]
}])

define('langkah','3.7',0,'Posisi dan jarak','Satu perjalanan, dua cara mencatat','Pilih banyak langkah dan jarak. Bandingkan peluang posisi di kanan dengan peluang jarak yang sama di kedua arah.',[
  [{n:4,k:2},'Empat langkah, berhenti di jarak 2','Dua posisi bertanda jingga punya jarak dua dari titik awal. Di posisi mana saja itu?','Cari jarak 0'],
  [{n:4,k:0},'Empat langkah, kembali ke titik awal','Kiri dan kanan bertemu di nol. Jangan menghitung batang di tengah dua kali.','Tambah satu langkah'],
  [{n:5,k:0},'Lima langkah','Setelah jumlah langkah ganjil, kita tidak bisa kembali ke nol. Coba cari jarak yang mungkin.']
],()=>[range('n','Jumlah langkah',1,10,4)+range('k','Jarak ke nol',0,10,2),({n,k})=>{
  const pos=seq(n+1,j=>2*j-n),weights=pos.map((_,i)=>C(n,i)),a=pos.map((x,i)=>Math.abs(x)===k?i:-1).filter(i=>i>=0),ways=sum(a.map(i=>weights[i]))
  return [hist(weights,{labels:pos.map(v=>String(v).replace('-','−')),title:'Banyak lintasan ke tiap posisi',active:a})+metrics(['Posisi '+k,(weights[(n+k)/2]||0)+' / '+2**n],['Jarak '+k,ways+' / '+2**n]),ways? k?`Ada ${ways/2} lintasan ke −${k} dan ${ways/2} ke +${k}. Peluang jarak ${k} adalah ${pct(ways/2**n)}.`:`Ada ${ways} lintasan dengan jumlah langkah kiri dan kanan sama. Kita menghitungnya sekali.`:k>n?'Jarak tidak bisa melebihi banyak langkah.':'Jumlah langkah dan jarak harus sama-sama genap atau sama-sama ganjil.']
}])
define('maksimum','3.7',4,'Nilai terbesar','Berapa peluang tiap nilai terbesar dari sepasang dadu?','Pilih nilai terbesar yang dicari. Setiap kotak adalah satu pasangan dadu. Isinya angka yang lebih besar, atau angka yang sama kalau kedua dadu sama.',[
  [{k:2},'Nilai terbesarnya 2','Lihat sudut kiri atas. Angka terbesar 2 muncul di (1, 2), (2, 1), dan (2, 2).','Cari nilai terbesar 5'],
  [{k:5},'Baris dan kolom bertemu','Ikuti deretan angka 5. Pojok tempat keduanya bertemu hanya dihitung sekali.','Naikkan ke 6'],
  [{k:6},'Tepi luar','Di semua kotak jingga, setidaknya satu dadu menunjukkan 6.']
],()=>[range('k','Nilai terbesar',1,6,2),({k})=>[dice3(Math.max,k)+metrics(['Maksimum '+k,(2*k-1)+' / 36'],['Peluang',pct((2*k-1)/36)]),`Ada ${k*k} pasangan dengan kedua angka paling tinggi ${k}. Keluarkan ${(k-1)**2} pasangan yang keduanya lebih kecil. Tersisa ${2*k-1} pasangan.`]])
define('bebas','3.8',0,'Dua dadu','Apa yang bisa kita tebak dari angka pertama?','Ubah hasil pertama atau sumber angka kedua. Grafik menunjukkan peluang untuk angka kedua setelah angka pertama diketahui.',[
  [{x:2,m:0},'Atas dan bawah','Dadu memperlihatkan 2. Jumlah sisi yang berlawanan selalu 7. Berapa angka di bawah?','Pakai dadu lain'],
  [{x:2,m:1},'Dua dadu terpisah','Keduanya seimbang dan dilempar secara bebas. Perhatikan enam batang yang sama tinggi.','Ganti angka pertama'],
  [{x:6,m:1},'Dadu pertama berubah','Meskipun dadu pertama menunjukkan 6, peluang tiap angka di dadu kedua tetap sama.']
],()=>[range('x','Angka pertama',1,6,2)+pick('m','Angka kedua',['Sisi bawah','Dadu lain']),({x,m})=>[hint('Angka pertama = '+x+' · '+(m?'Dadu lain':'Sisi bawah dadu yang sama'))+hist(seq(6,i=>m?1/6:Number(i===6-x)),{labels:[1,2,3,4,5,6],title:'Peluang angka kedua',limit:1})+metric('Nilai yang masih mungkin',m?'1 sampai 6':7-x),m?'Hasil pertama tidak mengubah peluang angka kedua. Tiap sisi tetap punya peluang 1/6.':`Angka di bawah pasti 7 − ${x} = ${7-x}. Sebelum tahu angka pertama, keenam nilai sama mungkin.`]])
define('pasangan','3.8',4,'Dua koin','Apakah kedua koin masih saling bebas setelah ada petunjuk?','Pilih informasi tentang kedua koin. Periksa peluang G di koin kedua sebelum dan sesudah kita tahu koin pertama G.',[
  [{z:0},'Tidak ada petunjuk','Di antara GG dan GA, berapa kali huruf kedua G? Bandingkan dengan keempat urutan.','Hasilnya sama'],
  [{z:1},'Kita tahu keduanya sama','Tinggal GG dan AA. Kalau koin pertama G, urutan mana yang tersisa?','Hasilnya berbeda'],
  [{z:2},'Sekarang harus berbeda','Cek lagi peluang G di koin kedua jika koin pertama G.']
],()=>[pick('z','Petunjuk',['Semua hasil','Keduanya sama','Keduanya beda']),({z})=>{
  const s=outcomes3.filter(t=>!z||(t[0]===t[1])===(z===1)),b=s.filter(t=>t[0]==='G'),p=b.filter(t=>t[1]==='G').length/b.length
  return [hint('Urutan yang masih mungkin')+'<div class="pillsV">'+s.map(t=>t[0]==='G'?`<b>${t}</b>`:`<span>${t}</span>`).join('')+'</div>'+hint('Hijau menandai G pada koin pertama.')+meter('G kedua',.5)+meter('G kedua jika pertama G',p,true),`Setelah tahu koin pertama G, tersisa ${b.join(' dan ')}. ${z?'Petunjuk tentang pasangan membuat kedua hasil saling bergantung.':'Koin kedua masih punya peluang ½ untuk menunjukkan G.'}`]
}])
define('fisher','3.9',0,'Dua kelas','Dari kelas mana empat siswa itu?','Total dari kedua kelas ada empat siswa yang menjawab benar. Pilih berapa di antaranya yang dari kelas A. Banyak siswa di tiap kelas tetap.',[
  [{k:3},'Tiga dari A, satu dari B','Lihat baris Benar. Totalnya empat dari dua kelas. Kalau tiga dari A, sisanya satu dari B.','Coba dua dan dua'],
  [{k:2},'Dua dari A, dua dari B','Tidak ada siswa yang pindah kelas. Kita melihat kemungkinan lain untuk empat nama yang benar. Peluangnya berubah karena banyak pilihan namanya berubah.','Coba empat dari A'],
  [{k:4},'Empat dari A, nol dari B','Masih mungkin, tetapi hanya sedikit daftar nama yang cocok.']
],()=>[range('k','Benar di A',0,4,3),({k})=>{
  const v=seq(5,i=>hg(6,4,4,i))
  return [grid(['Hasil','A','B','Total'],[['Benar',k,4-k,4],['Keliru',6-k,k,6],['Total',6,4,10]],0)+hist(v,{active:k,title:'Jumlah yang benar di A'})+metric('Peluang tepat '+k+' di A',pct(v[k])),`Kita bisa memilih ${k} siswa A dengan ${C(6,k)} cara dan ${4-k} siswa B dengan ${C(4,4-k)} cara. Ada ${C(6,k)*C(4,4-k)} daftar yang cocok dari 210.`]
}])
define('limit','3.9',2,'Perbesar wadah','Ambil lima bola dari wadah yang makin besar','Pilih ukuran wadah dan target bola putih. Proporsi putih selalu 60%.',[
  [{n:10,k:3},'Sepuluh bola','Ambil lima bola. Bandingkan peluang tepat tiga putih kalau bola disimpan di luar dengan peluangnya kalau bola selalu dikembalikan.','Perbesar 10 kali'],
  [{n:100,k:3},'Seratus bola','Kita masih mengambil lima. Perubahan komposisi wadah sekarang lebih kecil.','Coba seribu'],
  [{n:1000,k:3},'Seribu bola','Kedua hasil mendekat. Masih ada selisih kecil karena lima bola tetap diambil.']
],()=>[choose('n','Isi wadah',[[10,'10'],[100,'100'],[1000,'1.000']],10)+range('k','Target putih',0,5,3),({n,k})=>{
  const p=hg(.6*n,.4*n,5,k),q=bin(5,.6,k)
  return [meter('Tanpa pengembalian',p)+meter('Dengan pengembalian',q,true)+metric('Selisih',number(100*Math.abs(p-q),4),'poin persentase'),`Dari ${number(n)} bola, ${n*.6} berwarna putih. Jika satu putih disimpan di luar, peluang putih berikutnya menjadi ${n*.6-1}/${n-1}. Bandingkan dengan 60%.`]
}])
define('pilih','3.10',0,'Pilih model','Satu undian, empat pertanyaan','Ganti pertanyaan. Perhatikan satuan yang dicatat dan apakah kertas dikembalikan.',[
  [{q:0},'Satu nomor','Ambil satu kertas dari seratus kertas bernomor. Kita membaca angkanya.','Ubah jadi ya atau tidak'],
  [{q:1},'Apakah minimal 80?','Dari lembar yang sama, catat 1 jika ya dan 0 jika tidak. Ada 21 nomor yang cocok.','Ulangi lima kali'],
  [{q:2},'Kembalikan setiap kali','Hitung berapa dari lima nomor yang minimal 80. Kembalikan kertas dan aduk tiap kali.','Simpan di luar'],
  [{q:3},'Ambil lima yang berbeda','Kita masih menghitung berapa nomor yang minimal 80. Kali ini setiap kertas hanya boleh muncul satu kali.']
],()=>[pick('q','Yang dicatat',['Satu nomor','Minimal 80?','Hitung, kembalikan','Hitung, simpan']),({q})=>{
  const v=[[84],[84],[84,16,84,31,99],[84,16,47,31,99]][q]
  return [hint('Contoh hasil undian')+'<div class="pillsV">'+v.map(x=>q&&x>=80?`<b>${x}</b>`:`<span>${x}</span>`).join('')+'</div>'+metric('Catatan kita',[84,1,3,2][q])+metric('Model',['DUnif(1, …, 100)','Bern(0,21)','Bin(5, 0,21)','HGeom(21, 79, 5)'][q]),['Tiap nomor dari 1 sampai 100 punya peluang 1/100.','Nomor 84 memenuhi syarat, jadi indikatornya 1.','Nomor 84 bisa muncul lagi. Kelima percobaan saling bebas.','Yang lolos adalah 84 dan 99. Sekali satu nomor diambil, nomor itu tidak bisa muncul lagi.'][q]]
}])
define('fungsi','3.11',0,'PMF atau CDF','Satu angka, dua pertanyaan','Ubah batas dan pilihan tepat atau paling banyak. Peluang masuk 20% pada setiap lemparan.',[
  [{k:3,c:0},'Tepat tiga','Ada lima lemparan. dbinom memberi tinggi satu batang saja, yaitu peluang tepat tiga masuk.','Hitung sampai tiga'],
  [{k:3,c:1},'Paling banyak tiga','pbinom menjumlahkan tinggi empat batang, yaitu untuk nol, satu, dua, dan tiga bola masuk.','Turun ke dua'],
  [{k:2,c:1},'Sampai dua','Batang di angka tiga sekarang tidak ikut dihitung. Berapa besar penurunannya?']
],()=>[range('k','Batas',0,5,3)+pick('c','Pertanyaan',['Tepat','Paling banyak']),({k,c})=>{
  const v=seq(6,i=>bin(5,.2,i)),a=c?seq(k+1,i=>i):[k],p=sum(a.map(i=>v[i]))
  return [hist(v,{active:a,title:'Banyak lemparan yang masuk'})+hint(`<code>${c?'p':'d'}binom(${k}, 5, 0.2)</code>`)+metric('Peluang',number(p,6),pct(p,4)),`Kita menghitung ${a.length} batang. ${c?'Semua jumlah dari 0 sampai '+k+' ikut dihitung.':'Hanya nilai '+k+' yang ikut dihitung.'}`]
}])
define('bobot','3.11',2,'Undian berbobot','Seberapa dekat frekuensi dengan peluang?','Undian ini memberi 0, 1, 5, atau 10 poin dengan peluang yang sudah ditentukan di kolom Model. Tombol “Undi lagi” membuat sampel baru. Bandingkan persentase di sampel dengan peluang di Model.',[
  [{n:10},'Sepuluh undian acak','Bandingkan kolom model dan hasil sampel. Nilai 1 punya peluang paling besar.','Undi 100 kali'],
  [{n:100},'Seratus undian baru','Setiap nilai boleh muncul berulang kali. Perhatikan seberapa sering nilai 10 muncul.','Undi 10.000 kali'],
  [{n:10000},'Sampel yang lebih besar','Frekuensi relatif biasanya makin dekat dengan peluangnya, meski tidak harus tepat sama.']
],()=>[choose('n','Banyak undian',[[10,'10'],[100,'100'],[10000,'10.000']],10)+button('again','Undi lagi'),({n})=>{
  const v=[0,0,0,0]
  for(let i=0;i<n;i++){const u=Math.random();v[u<.25?0:u<.75?1:u<.85?2:3]++}
  return [grid(['Poin','Model','Muncul','Persentase'],[0,1,5,10].map((x,i)=>[x,[25,50,10,15][i]+'%',number(v[i]),pct(v[i]/n)])),`Nilai 5 atau 10 muncul ${number(v[2]+v[3])} kali dari ${number(n)} undian. Dalam model, peluang gabungannya 25%.`]
}])


if(typeof document!=='undefined')init()
