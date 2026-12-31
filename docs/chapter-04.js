'use strict'
// Each experiment starts from a reproducible example. Simulations use fresh draws.
function balance4(v,p){
  const x=u=>26+254*(u-Math.min(...v))/(Math.max(...v)-Math.min(...v)),avg=sum(v.map((z,i)=>z*p[i]))
  let body=`<path d="M16 109H296" stroke="var(--deep)" stroke-width="3"/><path d="M${x(avg)} 110l-10 18h20z" fill="var(--rust)"/>`
  v.forEach((k,i)=>{
    const h=p[i]*75
    body+=`<rect x="${x(k)-14}" y="${107-h}" width="28" height="${h}" rx="3" fill="var(--green)"/><text text-anchor="middle" x="${x(k)}" y="${100-h}" font-size="13">${v.length>2?"1/6":pct(p[i])}</text><text text-anchor="middle" x="${x(k)}" y="148" font-size="14">${k}</text>`
  })
  return svg(306,154,body,'Titik seimbang di '+number(avg)) + hint('Segitiga jingga menandai rata-rata.')
}
define('timbang','4.1',0,'Titik seimbang','Di mana letak rata-ratanya?','Mulai dari dadu seimbang. Lalu bandingkan dengan permainan yang hanya bisa memberi 0 atau 6 poin.',[
  [{p:50,act:'die',resetOnFree:true},'Enam sisi dadu','Keenam hasil sama mungkin. Perhatikan segitiga di tengah, tepat di antara 3 dan 4.','Coba dua hasil saja'],
  [{p:50},'Dua hasil sama mungkin','Sekarang hanya ada dua hasil, 0 dan 6 poin. Kalau keduanya sama mungkin, di mana titik tengahnya?','Lebih sering dapat 6'],
  [{p:75},'Titik seimbang bergeser','Bagian untuk 6 sekarang tiga kali bagian untuk 0. Amati segitiganya.','Pastikan dapat 6'],
  [{p:100},'Tidak ada lagi ketidakpastian','Saat hasilnya selalu 6, nilai harapan dan nilai yang kita lihat pasti sama.']
],()=>[range('p','Peluang 6 poin',0,100,50,'%',5),({p},act)=>act==='die'?[balance4([1,2,3,4,5,6],Array(6).fill(1/6))+metric('Nilai harapan','3,5'), 'Tiap sisi punya peluang 1/6. Jumlahkan keenam nilainya lalu bagi enam. Hasilnya (1 + 2 + 3 + 4 + 5 + 6) / 6 = 3,5.']:[balance4([0,6],[1-p/100,p/100])+metric('Nilai harapan',number(6*p/100)+' poin'),`Beri bobot pada tiap nilai. Hasilnya 0 × ${number(1-p/100)} + 6 × ${number(p/100)} = ${number(6*p/100)}. ${p>0&&p<100?'Angka rata-rata ini tidak mungkin muncul dalam satu permainan.':'Hanya satu hasil yang mungkin.'}`]])
define('sarapan','4.2',0,'Kopi dan roti','Apa yang berubah saat harga dipasangkan ulang?','Geser urutan harga roti. Periksa total per hari dan rata-rata selama lima pagi. Semua harga dalam ribuan rupiah.',[
  [{s:0},'Lima kali sarapan','Angka dalam ribuan rupiah. Saat kopi mahal, roti juga cenderung mahal. Hitung rata-rata di baris terakhir.','Geser harga roti'],
  [{s:1},'Pindahkan satu harga','Roti seharga 5 ribu sekarang dicatat pada pagi terakhir. Bandingkan kolom total.','Geser lagi'],
  [{s:3},'Pasangan baru, total tetap','Harga roti hanya bertukar tempat. Jumlah yang dibayar selama lima pagi tetap sama.']
],()=>[range('s','Geser urutan roti',0,4,0,' hari'),({s})=>{
  const x=[10,10,15,15,20],y=seq(5,i=>[5,8,10,12,15][(i+s)%5]),z=x.map((v,i)=>v+y[i])
  return [grid(['Pagi','Kopi','Roti','Total'],[...x.map((v,i)=>[i+1,v,y[i],z[i]]),['Rata-rata',sum(x)/5,sum(y)/5,sum(z)/5]],5)+hint('Dalam ribuan rupiah'),`Pada pagi pertama, totalnya ${z[0]} ribu. Selama lima hari, kopi menghabiskan 70 ribu dan roti 50 ribu. Rata-rata per hari (70 + 50) / 5 = 24 ribu.`]
}])
define('tunggu','4.3',0,'Lempar bola','Yang kita hitung kegagalan atau semua lemparan?','Pilih target dan peluang masuk. Lempar sampai target tercapai. Setiap putaran baru memakai angka acak.',[
  [{r:1,p:50,act:'example'},'Dua kali meleset, baru masuk','Ini contoh urutan yang sudah dipilih. Tanda silang berarti meleset. Huruf M berarti masuk.','Tunggu tiga kali masuk'],
  [{r:3,p:50,act:'example'},'Kapan bisa berhenti?','Urutan contoh berhenti tepat saat bola ketiga masuk. Hitung berapa kali pemain meleset sebelumnya.','Coba acak'],
  [{r:3,p:50,act:'roll'},'Sekarang coba lemparan acak','Peluang masuk tetap 50%. Bandingkan hasil putaran ini dengan rata-rata menurut model.']
],()=>[range('r','Target masuk',1,5,1)+range('p','Peluang masuk',10,90,50,'%',5)+button('roll','Lempar lagi'),({p,r},action)=>{
  let v=[]
  if(action==='example')v=r===1?[0,0,1]:[0,0,1,0,1,1]
  else for(let i=0;i<r;){const b=+(Math.random()<p/100);i+=b;v.push(b)}
  const b=v.length-r,show=v.length>35?v.slice(-35):v
  return [hint((action==='example'?'Contoh pilihan':'Urutan acak')+(v.length>35?' · 35 lemparan terakhir':''))+'<div class="pillsV">'+show.map(x=>x?'<b>M</b>':'<span>×</span>').join('')+'</div>'+metrics(['Meleset',b],['Semua lemparan',v.length]),`${b} kali meleset + ${r} kali masuk = ${v.length} lemparan. ${r===1?'Geometric menghitung yang meleset. First Success ikut menghitung lemparan yang masuk.':'Negative Binomial menghitung yang meleset sebelum keberhasilan ke-'+r+'.'} Rata-rata meleset menurut model adalah ${number(r*(100-p)/p,3)} kali.`]
}])
define('koleksi','4.3',4,'Koleksi','Mengapa mainan terakhir terasa lama sekali?','Setiap kotak berisi satu dari n jenis mainan yang sama mungkin. Geser jumlah jenis lalu lihat rata-rata kotak untuk mendapat satu jenis baru.',[
  [{n:3},'Mulai dari tiga jenis','Kotak pertama pasti berisi mainan baru. Saat sudah punya dua jenis, tinggal satu dari tiga yang kita cari.','Tambah jadi enam'],
  [{n:6},'Lihat batang terakhir','Setelah punya lima jenis, kesempatan menemukan jenis terakhir hanya satu dari enam.','Coba sepuluh'],
  [{n:10},'Berapa banyak kotak seluruhnya?','Tinggi tiap batang adalah rata-rata lama menunggu satu jenis baru. Jumlahkan semua batang.']
],()=>[range('n','Jenis mainan',2,12,3),({n})=>{
  const a=seq(n,i=>n/(n-i))
  return [hist(a,{precision:2,active:n-1,labels:seq(n,i=>i+1),title:'Rata-rata kotak untuk jenis baru ke-…'})+metrics(['Jenis terakhir',n+' kotak'],['Seluruh koleksi',number(sum(a),2)+' kotak']),`Saat tinggal satu jenis, peluangnya 1/${n}. Untuk mendapatkannya rata-rata kita perlu ${n} kotak lagi, termasuk kotak yang berisi jenis itu.`]
}])
define('hadiah','4.3',5,'Hadiah','Apa yang disumbangkan oleh hasil yang sangat jarang?','Geser banyak suku yang dijumlahkan. Setiap suku menunjukkan satu kemungkinan waktu munculnya gambar pertama.',[
  [{n:1},'Berhenti pada lemparan pertama','Hadiah 2 dengan peluang ½ memberi sumbangan 1 ke rata-rata.','Sertakan lemparan kedua'],
  [{n:2},'Hadiah dua kali lipat','Peluang pertama kali melihat gambar di lemparan kedua hanya ¼. Hadiahnya 4.','Jumlahkan sepuluh suku'],
  [{n:10},'Setiap suku menambah satu','Peluangnya terus mengecil, tetapi hadiah meningkat dengan faktor yang tepat untuk mengimbanginya.']
],()=>[range('n','Jumlah suku',1,16,1),({n})=>[grid(['Suku','Hadiah','Peluang','Hasil kali'],seq(Math.min(3,n),i=>{let k=n-Math.min(n,3)+1+i;return [k,number(2**k),'1/'+number(2**k),1]}))+hint('Menampilkan hingga tiga suku terakhir.')+metric('Jumlah sementara',n),`Baru ${n} suku yang dihitung. Setiap suku berikutnya menambah satu lagi. Kalau kita terus menambahkan suku, jumlahnya membesar tanpa batas.`]])
function shuffled4(n){
  const a=seq(n,i=>i+1)
  for(let i=n-1;i>0;i--){let j=randomInt(i+1);[a[i],a[j]]=[a[j],a[i]]}
  return a
}
define('cocok','4.4',0,'Kartu','Satu tanda untuk setiap kartu yang cocok','Pilih banyak kartu. Kocok dan hitung berapa nomor yang sama dengan posisinya, dimulai dari posisi 1.',[
  [{n:5,act:'example'},'Setelah satu kali kocok','Di susunan contoh ini, baca nomor dari kiri ke kanan. Bandingkan setiap kartu dengan posisi di bawahnya.','Kocok acak'],
  [{n:5,act:'random'},'Susunan acak','Tiap kartu yang cocok memberi satu tambahan. Hasil sekali kocok bisa saja nol atau lebih dari satu.','Coba delapan kartu'],
  [{n:8,act:'random'},'Lebih banyak kartu','Kesempatan setiap kartu cocok makin kecil, tetapi jumlah kartu yang bisa cocok bertambah.']
],()=>{
  let deck=0,draws=0,total=0
  return [range('n','Jumlah kartu',3,9,5)+button('random','Kocok lagi'),({n},a)=>{
    if(deck!==n||a==='example'){deck=n;draws=0;total=0}
    const v=a==='example'?[1,4,3,5,2]:shuffled4(n),m=v.filter((x,i)=>x===i+1).length
    if(a!=='example'){draws++;total+=m}
    const cards=`<div class="pillsV cards4">${v.map((x,i)=>{let t=x===i+1?'b':'span';return `<${t}>${x}<small class="cardPos">${i+1}</small></${t}>`}).join('')}</div>`
    const label=draws?'Rata-rata dari '+number(draws)+' kocokan acak = '+number(total/draws,2)+'.':'Susunan contoh ini belum ikut dihitung dalam rata-rata.'
    return [hint((a==='example'?'Contoh':'Kocokan acak')+' · nomor kartu di atas, urutan di bawah')+cards+metrics(['Kartu cocok',m],['Rata-rata model','1'])+hint(label),`Ada ${m} kartu yang cocok kali ini. Setiap kartu punya peluang 1/${n} untuk cocok. Kalau dijumlahkan, ${n} × 1/${n} = 1.${draws?' Saat jumlah kartu diganti, hitungan kocokan dimulai dari awal.':''}`]
  }]
})
function dates4(n){return -365*Math.expm1(n*Math.log1p(-1/365))}
define('kalender','4.4',3,'Kalender','Tanggal berbeda dan pasangan yang cocok','Geser ukuran kelas. Kita anggap setiap tanggal sama mungkin dan ulang tahun setiap orang saling bebas.',[
  [{n:2},'Mulai dengan dua orang','Kalau tanggalnya sama, ada satu tanggal berbeda dan satu pasangan yang cocok. Kalau tidak, ada dua tanggal dan nol pasangan cocok.','Isi kelas 20 orang'],
  [{n:20},'Berapa tanggal ditandai?','Untuk tiap tanggal, kita hanya menandai apakah ada yang lahir hari itu. Kita juga bisa menghitung pasangan orang.','Tambah jadi 50'],
  [{n:50},'Jika tiga orang lahir bersamaan','Mereka memakai satu tempat di kalender, tapi membentuk tiga pasangan. Karena itu dua angka di sini tidak harus berjumlah 50.']
],()=>[range('n','Jumlah orang',2,100,2),({n})=>[hint('Rata-rata menurut model 365 hari')+metrics(['Tanggal berbeda',number(dates4(n),3)],['Pasangan cocok',number(C(n,2)/365,3)]),`Ada ${number(C(n,2))} pasangan. Setiap pasangan cocok dengan peluang 1/365. Untuk satu tanggal, peluang tidak terpakai adalah (364/365)<sup>${n}</sup>.`]])
define('parkir','4.5',0,'Tarif parkir','Kalikan ongkos dengan frekuensinya','Ubah tarif tiga jam dalam ribuan rupiah. Peluang tiap lama parkir tetap.',[
  [{fee:25},'Mulai dari seratus hari','Bayangkan 50 hari parkir satu jam, 30 hari dua jam, dan 20 hari tiga jam. Angka uang di tabel dalam ribuan rupiah.','Turunkan tarif'],
  [{fee:20},'Lebih murah lima ribu','Hanya hari dengan parkir tiga jam yang berubah. Perhatikan penurunan rata-ratanya.','Samakan dua tarif'],
  [{fee:12},'Dua waktu, satu harga','Dua dan tiga jam kini sama-sama seharga 12 ribu. Kita tetap bisa menghitung rata-ratanya langsung.']
],()=>[range('fee','Tarif 3 jam',12,40,25,' ribu'),({fee})=>{
 const v=[5,12,fee],days=[50,30,20],cost=sum(v.map((u,i)=>u*days[i]))
 return [grid(['Jam','Hari','Tarif','Total'],v.map((x,i)=>[i+1,days[i],x,x*days[i]]))+hint('Tarif dan total dalam ribuan rupiah.')+metric('Rata-rata per hari','Rp'+number(cost*10)),`Total 100 hari = Rp${number(cost*1000)}. Setiap kenaikan Rp1.000 pada tarif tiga jam menambah Rp200 ke rata-rata karena berlaku pada 20 dari 100 hari.`]
}])
define('kurir','4.6',0,'Waktu tunggu','Bagaimana mengukur sebaran waktu?','Geser jarak waktu kedatangan dari 30 menit. Kedua kemungkinan sama sering terjadi.',[
  [{d:1},'Ayu paling cepat 29 menit','Ia juga bisa tiba dalam 31 menit. Simbol di tengah menunjukkan rata-rata.','Bandingkan dengan Bima'],
  [{d:20},'Bima bisa tiba jauh lebih awal','Ia butuh 10 atau 50 menit. Rata-ratanya sama, tetapi seberapa jauh kedua waktu dari 30 menit?','Samakan waktunya'],
  [{d:0},'Tepat 30 menit setiap kali','Ketika waktunya tidak pernah berubah, selisih dari rata-rata selalu nol.']
],()=>[range('d','Jarak ke rata-rata',0,25,1,' menit'),({d})=>[
  svg(310,90,`<path d="M20 48H290" stroke="var(--line)" stroke-width="4"/><path d="M155 20v47" stroke="var(--rust)" stroke-width="2"/><text x="155" y="83" font-size="13" text-anchor="middle">30 menit</text>${(d?[-d,d]:[0]).map(x=>`<circle cx="${155+4.5*x}" cy="48" r="7" fill="var(--green)"/><text x="${155+(x?Math.sign(x)*Math.max(18,4.5*d):0)}" y="16" text-anchor="middle" font-size="15">${30+x}</text>`).join('')}`,'Kemungkinan waktu '+(30-d)+' dan '+(30+d)+' menit')+metrics(['Varians',d*d+' menit²'],['Simpangan baku',d+' menit']),`Kedua waktu berjarak ${d} menit dari rata-rata. Setelah dikuadratkan, masing-masing menjadi ${d*d}. Akar dari ${d*d} mengembalikan satuannya ke menit.`]])


define('email','4.7',0,'Jumlah email','Rata-rata per jam dan peluang tepat tiga','Geser rata-rata per jam dan pilih jumlah email. Batang jingga menandai nilai pilihanmu.',[
  [{l:2,k:3},'Rata-rata dua per jam','Kita ingin tepat tiga email. Cari batang jingga di atas angka 3. Bandingkan tingginya dengan batang di atas angka 2.','Naikkan ke lima'],
  [{l:5,k:3},'Jam yang lebih ramai','Pertanyaannya masih tentang tiga email. Sekarang ada lebih banyak peluang di sebelah kanan.','Cari peluang nol'],
  [{l:5,k:0},'Bagaimana kalau kotak masuk sepi?','Dalam model Poisson, nol email masih mungkin walau rata-ratanya lima per jam.']
],()=>[range('l','Rata-rata per jam',.5,6,2,'',.5)+range('k','Email yang dicari',0,12,3),({l,k})=>{
  const v=seq(13,i=>pois(l,i))
  return [hist(v,{active:k,title:'Jumlah email dalam satu jam'})+metrics(['Tepat '+k,pct(v[k],3)],['Sampai '+k,pct(sum(v.slice(0,k+1)),3)]),`Dengan rata-rata ${number(l)} email per jam, peluang menerima tepat ${k} email adalah ${pct(v[k],3)}. ${k?'Untuk menghitung peluang paling banyak '+k+' email, jumlahkan semua batang dari 0 sampai '+k+'.':'Tepat nol dan paling banyak nol artinya sama. Kotak masuk tetap kosong.'}${k===12?' Masih ada peluang menerima lebih dari 12 email, sebesar '+pct(1-sum(v),4).replace('&lt;','kurang dari ')+'.':''}`]
}])
define('ultah','4.7',5,'Pasangan','Dua cara menghitung peluang ulang tahun yang sama','Bandingkan peluang setidaknya satu pasangan dengan tanggal lahir sama. Model memakai 365 tanggal seragam dan saling bebas.',[
  [{m:10},'Sepuluh orang','Setiap pasangan punya peluang cocok 1/365. Bandingkan hitungan persis dengan pendekatan Poisson.','Coba 23 orang'],
  [{m:23},'Ada 253 pasangan','Poisson memberi perkiraan yang hampir tepat 50%. Lihat selisih dengan nilai persisnya.','Coba 50 orang'],
  [{m:50},'Kelas lebih besar','Ada 1.225 pasangan yang perlu dibandingkan, walaupun jumlah orang hanya 50.']
],()=>[range('m','Jumlah orang',2,60,10),({m})=>{
  const l=C(m,2)/365,x=1-seq(m,j=>1-j/365).reduce((a,x)=>a*x,1)
  return [meter('Hitungan persis',x)+meter('Perkiraan Poisson',-Math.expm1(-l),true)+metric('Rata-rata pasangan cocok',number(l,4)),`Angka ${number(l,4)} adalah rata-rata banyaknya pasangan, sehingga boleh lebih dari satu. Untuk menaksir peluang ada pasangan, kurangi peluang nol pasangan dari satu.`]
}])
define('pesanan','4.8',0,'Dua aplikasi','Dari mana datangnya pesanan?','Pilih rata-rata tiap aplikasi dan total yang sudah tercatat. Anggap hitungan kedua aplikasi mengikuti Poisson yang saling bebas.',[
  [{a:2,b:3,n:10},'Sepuluh pesanan sudah masuk','A biasanya menerima dua pesanan per jam dan B tiga. Dari sepuluh pesanan, berapa bagian yang kita harapkan berasal dari A?','Samakan keduanya'],
  [{a:3,b:3,n:10},'Sama ramai','Proporsi A sekarang setengah. Lihat ke mana puncak grafik berpindah.','Kecilkan total'],
  [{a:3,b:3,n:4},'Hanya empat pesanan','Proporsinya masih sama. Total yang kita bagi sekarang lebih kecil.']
],()=>[range('a','Rata-rata A',1,8,2)+range('b','Rata-rata B',1,8,3)+range('n','Total teramati',1,12,10),({a,b,n})=>{
  const p=a/(a+b)
  return [hist(seq(n+1,i=>bin(n,p,i)),{title:'Pesanan dari A jika totalnya '+n})+metrics(['Porsi A',pct(p)],['Rata-rata dari A',number(n*p,3)]),`Porsi A adalah ${a}/${a+b}. Setelah kita tahu totalnya ${n}, jumlah dari A mengikuti Binomial dengan ${n} kesempatan dan peluang ${pct(p)} per kesempatan.`]
}])
define('situs','4.8',3,'Pengunjung','Berapa peluang mendapat tiga pengunjung atau lebih?','Pilih banyak calon pengunjung. Rata-rata selalu dua kunjungan per hari. Amati peluang tiga kunjungan atau lebih.',[
  [{n:5},'Lima calon pengunjung','Setiap orang memutuskan sendiri apakah akan datang. Agar rata-ratanya dua, masing-masing datang dengan peluang 2/5.','Naikkan jadi 100'],
  [{n:100},'Kini peluangnya 2%','Peluang per orang mengecil. Bandingkan lagi kedua hasil.','Coba sejuta'],
  [{n:1000000},'Sejuta kesempatan','Rata-ratanya tetap dua. Pada skala ini, cek selisihnya di bawah kedua batang.']
],()=>[choose('n','Calon pengunjung',[[5,'5'],[100,'100'],[1000,'1.000'],[1000000,'1 juta']],5),({n})=>{
  const p=2/n,a=1-sum(seq(3,i=>bin(n,p,i))),b=1-5*Math.exp(-2)
  return [meter('Binomial',a)+meter('Poisson',b,true)+metric('Selisih',Math.abs(a-b)*100<1e-8?'Kurang dari 0,00000001':number(Math.abs(a-b)*100,Math.abs(a-b)*100<.001?8:3),'poin persentase'),`Peluang per orang = 2 / ${number(n)} = ${pct(p,5)}. Untuk peluang minimal tiga pengunjung, kurangi peluang 0, 1, dan 2 pengunjung dari satu.`]
}])
define('komite','4.9',0,'Komite','Berapa orang yang sama-sama menjadi anggota dua komite?','Ada 100 anggota dan 15 komite. Ubah jumlah komite yang diikuti tiap orang. Hitung rata-rata irisan untuk semua pasangan komite.',[
  [{r:3},'Satu orang, tiga pasangan','Misalkan Ana ikut komite A, B, dan C. Namanya masuk tiga daftar anggota bersama, yaitu AB, AC, dan BC. Lakukan itu untuk semua 100 orang.','Kalau hanya ikut dua?'],
  [{r:2},'Setiap orang ikut dua komite','Sekarang Ana hanya ikut A dan B. Namanya hanya tercatat sekali, di daftar AB. Kalau semua orang seperti Ana, kita punya 100 catatan.','Ikut empat komite'],
  [{r:4},'Setidaknya satu pasangan','Masing-masing orang muncul pada enam pasangan. Adakah pasangan yang berbagi paling sedikit enam anggota?']
],()=>[range('r','Komite per anggota',2,6,2),({r})=>{
 const m=100*C(r,2),v=m/C(15,2),lo=Math.ceil(v)
 return [hint('Tiap kotak menunjukkan dua komite yang diikuti orang yang sama.')+'<div class="pillsV">'+seq(r,i=>seq(i,j=>'<b>'+'ABCDEF'[j]+'ABCDEF'[i]+'</b>').join('')).join('')+'</div>'+metrics(['Rata-rata per pasangan',number(v,3)],['Minimal satu pasangan',lo+' orang atau lebih']),`Ada 15 × 14 ÷ 2 = 105 pasangan komite. Nama setiap orang muncul di ${C(r,2)} daftar, jadi ada ${number(m)} catatan. ${r===2?'Pasti ada pasangan yang punya anggota bersama. Kita belum bisa memastikan ada yang punya tiga.':'Kalau tiap daftar memuat paling banyak '+(lo-1)+' nama, semuanya hanya bisa menampung '+number(105*(lo-1))+' catatan. Jadi setidaknya satu daftar harus memuat '+lo+' nama atau lebih.'}`]
}])
define('kirim','4.9.1',0,'Kirim pesan','Kirim angka 1 sebanyak tiga kali','Pilih berapa bit yang terbalik dalam contoh, lalu ubah peluang gangguan per bit untuk melihat seberapa sering mayoritas keliru.',[
  [{k:0,p:10},'Pesan 1 dikirim sebagai 111','Penerima memilih angka yang lebih sering muncul. Pada contoh pertama, semua angka sampai dengan benar.','Balik satu bit'],
  [{k:1,p:10},'Satu bit berubah','Lihat tiga angka yang diterima. Masih ada dua suara untuk 1.','Balik dua bit'],
  [{k:2,p:10},'Mayoritas sekarang keliru','Penerima menebak 0. Untuk menghitung peluang salah, sertakan juga keadaan ketika ketiga bit berubah.']
],()=>[range('k','Bit terbalik pada contoh',0,3,0)+range('p','Gangguan per bit',1,50,10,'%'),({k,p})=>{
 const u=p/100
 return [hint('Contoh pesan diterima')+'<div class="pillsV">'+seq(3,i=>i<k?'<b class="spotV">0</b>':'<b>1</b>').join('')+'</div>'+metric('Keputusan',k>=2?'0 · salah':'1 · benar')+meter('Salah tanpa pengulangan',u)+meter('Salah jika dikirim tiga kali',3*u*u*(1-u)+u**3,true),`Gambar menunjukkan satu kemungkinan. Kedua batang menghitung semua kemungkinan pada peluang gangguan ${p}%. Dengan tiga kiriman, laju menjadi satu bit pesan untuk tiap tiga bit yang dikirim.`]
}])
define('cara','4.10',0,'Pilih hitungan','Satu koin, tiga pertanyaan','Pilih aturan berhenti dan peluang muncul gambar. Periksa apakah lemparan terakhir ikut dihitung.',[
  [{j:1,p:50},'Tiga kali melempar','Hasilnya angka, angka, lalu gambar. Kalau kita menghitung semua lemparan sampai gambar pertama, ketiganya ikut terhitung.','Hitung yang gagal'],
  [{j:2,p:50},'Dua kali gagal','Urutannya sama. Kali ini kita hanya menghitung sisi angka yang muncul sebelum gambar pertama.','Lempar sepuluh kali'],
  [{j:0,p:50},'Sepuluh lemparan','Sekarang kita terus melempar sampai sepuluh kali. Hitung berapa kali gambar muncul di seluruh urutan.']
],()=>[pick('j','Yang dicatat',['G dari 10','Sampai G','Gagal sebelum G'])+range('p','Peluang gambar',10,90,50,'%',5),({p,j})=>{
 const u=p/100
 return [hint('G = gambar · A = angka. Contoh urutan tetap sama meski peluang gambar berubah.')+'<div class="pillsV">'+[...(j?'AAG':'AAGGAGGAGA')].map(x=>(j===0?x==='G':j===1||x==='A')?`<b>${x}</b>`:`<span>${x}</span>`).join('')+'</div>'+metrics(['Hasil contoh',[5,3,2][j]],['Rata-rata model',number([10*u,1/u,(1-u)/u][j],4)]),['Binomial menghitung gambar dari sepuluh lemparan. Rata-ratanya 10 × p.','First Success menghitung sampai dan termasuk gambar pertama. Rata-ratanya 1/p.','Geometric menghitung semua A sebelum G pertama. Rata-ratanya (1 − p)/p.'][j]]
}])
define('ulang','4.11',0,'Simulasi','Bandingkan percobaan dengan rumus','Pilih percobaan dan jumlah ulangan. Tekan tombol untuk menjalankan satu kumpulan percobaan baru.',[
  [{m:0,n:10},'Sepuluh kali mengocok dek','Satu dek berisi seratus kartu bernomor. Tiap kali dikocok, catat berapa nomor yang cocok dengan posisinya.','Kocok 10.000 kali'],
  [{m:0,n:10000},'Sampel lebih besar','Rata-rata percobaan biasanya dekat dengan satu. Angka setiap kocokan tetap bisa berbeda.','Ganti ke ulang tahun'],
  [{m:1,n:10000},'Sepuluh ribu kelas','Tiap kelas berisi 20 orang. Kita menghitung tanggal berbeda di setiap kelas, lalu mengambil rata-ratanya.']
],()=>[pick('m','Percobaan',['100 kartu','20 ulang tahun'])+choose('n','Banyak ulangan',[[10,'10'],[100,'100'],[1000,'1.000'],[10000,'10.000']],10)+button('sample','Ulangi simulasi'),({m,n})=>{
  const v=seq(n,()=>m?new Set(seq(20,()=>randomInt(365))).size:shuffled4(100).filter((x,i)=>i+1===x).length)
  return [hint('Delapan hasil pertama')+`<div class="pillsV">${v.slice(0,8).map(x=>`<span>${x}</span>`).join('')}</div>`+metrics(['Rata-rata simulasi',number(sum(v)/n,4)],['Rumus',number(m?dates4(20):1,4)]),`Total ${number(sum(v))} ${m?'tanggal yang dihitung di semua kelas':'kartu cocok'} dibagi ${number(n)} ulangan. Pada percobaan acak, selisih dengan rumus bisa bertambah atau berkurang.`]
}])


if(typeof document!=='undefined')init()
