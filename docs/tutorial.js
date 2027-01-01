'use strict'
// Each example drives the same inputs and model as the full experiment.
// A null takeaway keeps the live explanation (for example, a random sample).
const walkthroughs={
  weather:[
    [{p:30,days:10},'Kira-kira berapa hari hujan?','Peluang hujan tiap hari 30%. Dari 10 hari, kira-kira berapa hari yang bakal hujan?','Undi 10 hari','Rata-ratanya 3 hari, karena 30% dari 10 adalah 3. Tiga payung di gambar menunjukkan rata-rata itu. Cuacanya belum diundi.'],
    [{p:30,days:10,act:'test'},'Hasil 10 hari pertama','Hitung payung yang muncul. Cuaca tiap hari diundi terpisah, jadi hari hujannya bisa lebih atau kurang dari tiga.','Tambah 10 hari'],
    [{p:30,days:10,act:'test'},'Totalnya jadi 20 hari','Sepuluh hari baru ditambahkan ke sepuluh hari tadi. Gambar cuma menampilkan 10 hari terakhir. Angka “Hujan sejauh ini” menghitung semua 20 hari.','Tambah 100 hari'],
    [{p:30,days:100,act:'test'},'Totalnya jadi 120 hari','Seratus hari baru masuk ke catatan yang sama. Bandingkan “Hujan sejauh ini” dengan 30%. Makin banyak hari yang diundi, biasanya hasilnya makin dekat ke 30%. Sesekali, tambahan hari justru membuatnya menjauh.']
  ],
  pebbles:[
    [{set:0},'Kerikil di kelompok A','Ada sembilan kerikil dengan peluang terambil yang sama. Kelompok A adalah lima kerikil hijau di dalam garis utuh.','Lihat kelompok B','Nomor 5 ada di pojok kanan bawah kelompok A. Ingat tempatnya, karena nomor ini muncul lagi di kelompok B.'],
    [{set:1},'Kerikil di kelompok B','Di dalam garis putus-putus ada nomor 5, 6, 8, dan 9. Nomor mana yang tadi juga ada di kelompok A?','Cari yang masuk keduanya','Jawabannya nomor 5. Letaknya di dalam kedua garis, jadi nomor 5 anggota A sekaligus anggota B.'],
    [{set:3},'Masuk A dan B','Kita cari kerikil yang ada di kelompok A dan juga di kelompok B. Bagian ini disebut irisan dan ditulis A ∩ B.','Gabungkan A dan B','Dari sembilan kerikil, cuma nomor 5 yang ada di kedua kelompok. Peluangnya 1/9.'],
    [{set:2},'Masuk A atau B','Gabungan ditulis A ∪ B. Isinya semua kerikil yang masuk A, masuk B, atau masuk keduanya.','','A punya 5 kerikil dan B punya 4. Jumlahnya 9, tapi nomor 5 terhitung dua kali. Kurangi satu, hasilnya 8 dari 9 kerikil. Yang ada di luar cuma nomor 7.']
  ],
  coins:[
    [{act:'tails'},'Mulai dari sepuluh T','H dan T adalah dua sisi koin. Kita susun dulu hasilnya tanpa melempar, supaya polanya gampang dilihat. Koinnya boleh kamu ketuk untuk membaliknya.','Balik koin pertama','Semua koin di contoh ini T, jadi belum ada pasangan HH.'],
    [{act:'f0'},'Mulai dari satu H','Contoh ini dimulai dengan H di posisi 1 saja. Apakah satu H bisa membentuk pasangan HH?','Balik koin kedua','Belum bisa. Pasangan HH butuh dua H yang bersebelahan, sedangkan koin di posisi 2 masih T.'],
    [{act:'f1'},'Mulai dari dua H bersebelahan','Contoh ini dimulai dengan H di posisi 1 dan 2, jadi ada satu pasangan HH. Kalau koin di posisi 3 juga jadi H, ada berapa pasangan?','Balik koin ketiga','Koin di posisi 2 boleh dihitung lagi bersama koin di posisi 3. Coba tebak jumlahnya sebelum lanjut.'],
    [{act:'f2'},'Mulai dari tiga H, dua pasangan','Contoh ini dimulai dengan H di posisi 1, 2, dan 3. Pasangan pertama ada di posisi 1 dan 2. Pasangan kedua ada di posisi 2 dan 3.','','Kedua pasangan memakai koin di posisi 2. Coba ketuk koin itu supaya jadi T lagi. Kedua pasangan HH akan hilang.']
  ],
  dice:[
    [{s:12},'Kapan jumlahnya 12?','Tiap kotak adalah satu hasil lemparan dua dadu, dan angkanya adalah jumlah kedua dadu. Kotak hijau menandai jumlah 12.','Cari jumlah 11','Jumlah 12 cuma muncul dari 6 dan 6. Itu satu dari 36 kotak, jadi peluangnya 1/36.'],
    [{s:11},'Dua cara mendapat 11','Baris menunjukkan dadu hijau, kolom menunjukkan dadu jingga. Cari baris 5 kolom 6, lalu baris 6 kolom 5.','Cari jumlah 7','Hijau 5 dan jingga 6 adalah satu hasil. Hijau 6 dan jingga 5 adalah hasil lain. Dua dari 36 kotak berjumlah 11, jadi peluangnya 2/36.'],
    [{s:7},'Enam cara mendapat 7','Ikuti enam kotak hijau dari kiri bawah ke kanan atas. Untuk tiap angka dadu hijau, ada satu angka dadu jingga yang membuat jumlahnya 7.','','Enam kotak berjumlah 7 dan satu kotak berjumlah 12. Tiap kotak punya peluang yang sama, jadi peluang mendapat 7 enam kali peluang mendapat 12.']
  ],
  tree:[
    [{swap:0,block:0},'Pilih cone dulu','Cone adalah corong renyah tempat es krim. Pilihannya Cake atau Waffle. Ikuti satu garis sampai ujung kanan, misalnya Cake lalu vanila. Satu ujung berarti satu pesanan.','Pilih rasa dulu','Ada 2 jenis cone, dan tiap cone punya 3 pilihan rasa. Banyak pesanannya 2 × 3 = 6.'],
    [{swap:1,block:0},'Pilih rasa dulu','Cari lagi pesanan vanila dengan cone Cake. Apakah isinya berubah kalau rasanya dipilih duluan?','Hapus waffle cokelat','Isinya sama. Ada 3 rasa dan tiap rasa punya 2 pilihan cone, jadi 3 × 2 juga menghasilkan 6 pesanan.'],
    [{swap:1,block:1},'Waffle cokelat habis','Toko kehabisan Waffle cokelat. Cokelat masih bisa dipesan dengan Cake, dan Waffle masih bisa dipesan dengan vanila atau stroberi.','','Cokelat tinggal punya 1 pilihan cone, sedangkan vanila dan stroberi masih punya 2. Jumlahkan pilihan tiap rasa, 1 + 2 + 2 = 5 pesanan.']
  ],
  orders:[
    [{n:3,k:2,repeat:1},'Ambil tiket, lalu kembalikan','Di kantong ada tiket A, B, dan C. Ambil satu tiket, catat hurufnya, kembalikan, lalu ambil sekali lagi. Huruf pertama ditulis di kiri.','Jangan kembalikan tiket','Tiket pertama sudah kembali ke kantong, jadi AA bisa terjadi. Tiap pengambilan punya 3 pilihan, sehingga ada 3 × 3 = 9 urutan.'],
    [{n:3,k:2,repeat:0},'Tiket pertama disimpan','Tiket pertama tidak masuk kantong lagi. Coba cari AA, BB, dan CC di daftar. Kenapa ketiganya hilang?','Ambil tiga kali','Huruf yang sama tidak bisa keluar dua kali. Kalau A keluar duluan, di kantong tinggal B dan C. Pilihannya 3 lalu 2, jadi ada 3 × 2 = 6 urutan.'],
    [{n:3,k:3,repeat:0},'Ambil sampai habis','Setelah dua kali ambil, di kantong tinggal satu tiket. Berapa pilihan untuk pengambilan ketiga?','','Pilihannya cuma 1, jadi pengambilan ketiga tidak menambah urutan. Hasilnya tetap 3 × 2 × 1 = 6 urutan.']
  ],
  count:[
    [{n:3,k:2,order:1,repeat:0},'Pilih ketua dan wakil','Calonnya Ana (A), Bima (B), dan Cici (C). AB berarti Ana jadi ketua dan Bima jadi wakil. BA berarti Bima jadi ketua dan Ana jadi wakil.','Hapus jabatan','Ada 3 calon ketua. Setelah ketua terpilih, ada 2 calon wakil. Jabatannya bisa dibagi dengan 3 × 2 = 6 cara.'],
    [{n:3,k:2,order:0,repeat:0},'Pilih dua utusan','Kedua utusan punya tugas yang sama, tanpa ketua atau wakil. Tim AB dan tim BA berisi orang yang sama, jadi dihitung sebagai satu tim.','Boleh pilih yang sama','Tiap tim terhitung dua kali dalam 6 urutan tadi. Bagi 6 dengan 2, hasilnya 3 tim, yaitu AB, AC, dan BC.'],
    [{n:3,k:2,order:0,repeat:1},'Pilih dua bola es krim','A, B, dan C di sini adalah rasa es krim. Dua bola boleh punya rasa yang sama, misalnya AA. Berapa urutan yang menghasilkan AA?','Bandingkan dengan AB','Cuma satu urutan, yaitu A lalu A. Kalau rasa tiap bola diundi dengan peluang yang sama, ada 3 × 3 = 9 urutan. Peluang AA adalah 1/9.'],
    [{n:3,k:2,order:0,repeat:1,act:'pickAB'},'AB punya dua urutan','Kamu bisa mendapat A dulu lalu B, atau B dulu lalu A. Isi mangkuknya sama.','','Dari 9 urutan, 2 menghasilkan AB dan 1 menghasilkan AA. Peluang AB adalah 2/9, dua kali peluang AA. Enam campuran di daftar ini tidak semuanya punya peluang yang sama.']
  ],
  letters:[
    [{word:'ABC'},'Tiga huruf berbeda','Huruf A, B, dan C bisa disusun jadi ABC, ACB, BAC, BCA, CAB, dan CBA.','Ganti C dengan A','Huruf pertama punya 3 pilihan, huruf kedua 2, dan huruf ketiga 1. Ada 3 × 2 × 1 = 6 susunan. Perkalian ini ditulis 3! dan dibaca “tiga faktorial”.'],
    [{word:'ABA'},'Ada dua huruf A','Kedua huruf A terlihat sama persis. Kalau tempatnya ditukar, kata yang kamu baca tidak berubah.','Coba AAA','Kalau kedua A diberi nomor, ada enam susunan seperti tadi. Tanpa nomor, tiap kata muncul dua kali karena kedua A bisa bertukar tempat. Bagi 6 dengan 2, hasilnya 3 kata, yaitu AAB, ABA, dan BAA.'],
    [{word:'AAA'},'Ketiga hurufnya sama','Coba tukar dua huruf mana pun. Kata yang kamu baca tetap AAA.','','Kalau ketiga A diberi nomor, ada enam susunan, dan semuanya terbaca AAA. Bagi 6 dengan 6, hasilnya 1 kata.']
  ],
  pepys:[
    [{six:10},'Tiga permainan dengan dadu biasa','Tiap batang adalah peluang menang satu permainan. Di permainan pertama, kamu butuh minimal 1 angka enam dari 6 dadu. Di permainan kedua minimal 2 dari 12 dadu, dan di permainan ketiga minimal 3 dari 18 dadu.','Naikkan peluang angka 6','Peluang satu dadu menunjukkan 6 adalah 10 dari 60, sama dengan 1/6. Permainan pertama punya peluang menang terbesar, sekitar 67%. Permainan kedua sekitar 62% dan permainan ketiga sekitar 60%.'],
    [{six:30},'Peluang angka 6 naik ke 50%','Semua dadu dibuat berat sebelah. Peluang tiap dadu menunjukkan 6 naik dari 1/6 ke 30/60, sama dengan 50%.','','Permainan ketiga sekarang punya peluang menang terbesar. Dari 18 dadu rata-rata muncul 9 angka enam, jauh di atas syarat 3. Peluang kalahnya di bawah 0,1%, sedangkan peluang kalah di permainan pertama sekitar 1,6%.']
  ],
  stars:[
    [{n:2,k:3,act:'reset'},'Mulai dengan tiga permen di kiri','Ada tiga permen yang sama dan dua kotak. Pada baris bintang, satu bintang mewakili satu permen. Garis tegak memisahkan isi kotak kiri dan kotak kanan.','Geser satu ke kanan','Di awal contoh, ketiga bintang ada di kiri garis. Kotak kiri berisi 3 permen dan kotak kanan kosong.'],
    [{act:'r0'},'Mulai dengan dua di kiri, satu di kanan','Contoh ini dimulai setelah satu permen pindah ke kotak kanan. Lihat letak garis di antara bintang.','Geser satu lagi','Dua bintang ada di kiri garis dan satu di kanan. Garisnya bergeser satu tempat, dan jumlah permennya tetap tiga.'],
    [{act:'r0'},'Mulai dengan satu di kiri, dua di kanan','Garis bisa ditaruh sebelum bintang pertama, di antara dua bintang, atau setelah bintang terakhir. Coba hitung semua tempatnya.','','Garis punya 4 tempat, dan tiap tempat memberi satu cara membagi permen. Isi kotak kiri dan kanannya bisa (3, 0), (2, 1), (1, 2), atau (0, 3).']
  ],
  captain:[
    [{n:3,k:2},'Pilih dua dari tiga orang','Kita pakai contoh yang lebih kecil dulu. A dan B masuk tim, sedangkan C tidak ikut. Bintang menandai kapten, dan di awal contoh kaptennya A. Berapa pilihan kapten untuk tim ini?','Jadikan B kapten','Ada 2 pilihan, yaitu A atau B. Siapa pun kaptennya, anggota timnya tetap A dan B.'],
    [{n:3,k:2,act:'c1'},'Timnya sama, kaptennya beda','Di awal contoh ini kaptennya B. Tim AB dengan kapten B berbeda dari tim AB dengan kapten A. Selain AB, tim yang mungkin adalah AC dan BC.','Tambah satu calon','Kalau tim dipilih dulu, ada 3 tim dan tiap tim punya 2 calon kapten. Kalau kapten dipilih dulu, ada 3 calon kapten dan tiap kapten punya 2 calon teman. Hasilnya sama-sama 6.'],
    [{n:4,k:2,act:'c1'},'Empat calon, tetap berdua','Kalau kapten dipilih dulu, ada 4 calon kapten dan 3 calon teman. Kalau tim dipilih dulu, ada 6 pasangan dan tiap pasangan punya 2 calon kapten.','','Hasil 4 × 3 dan 6 × 2 sama-sama 12. Kedua cara menghitung tim berdua yang punya satu kapten.']
  ],
  vander:[
    [{m:2,n:1,k:2},'Pilih dua dari tiga siswa','A dan B dari kelas 11, C dari kelas 12. Baris 1 + 1 berarti satu siswa kelas 11 dan satu siswa kelas 12. Baca baris lain dengan cara yang sama.','Tambah siswa kelas 12','Panitia campuran bisa AC atau BC. Panitia yang semuanya kelas 11 cuma AB. Panitia yang semuanya kelas 12 belum mungkin, karena siswanya baru C. Totalnya 3 panitia.'],
    [{m:2,n:2,k:2},'D ikut dari kelas 12','Tiap kelas punya dua siswa setelah D bergabung. Lihat baris 1 + 1. Kenapa ada 4 panitia campuran?','','Ada 2 pilihan siswa kelas 11 dan 2 pilihan siswa kelas 12, jadi panitia campurannya 2 × 2 = 4. Tambahkan panitia AB dan CD, totalnya 6. Tiap panitia masuk ke tepat satu baris, sehingga tidak ada yang terhitung dua kali.']
  ],
  mass:[
    [{w:1,set:0},'Awalnya nomor 5 punya satu tiket','Sebagai pembanding, semua nomor dulu punya satu tiket, termasuk nomor 5. Kamu mengambil satu tiket. Nomor 1 sampai 5 masuk kelompok A. Berapa tiket yang membuat A terjadi?','Tambah tiket nomor 5','Kelompok A punya 5 dari 9 tiket. Semua tiket punya peluang terambil yang sama, jadi peluang A adalah 5/9.'],
    [{w:2,set:0},'Sekarang nomor 5 punya dua tiket','Ini undian di pertanyaan awal. Nomornya tetap sembilan, tapi tiketnya jadi sepuluh. Tiket tambahan itu milik nomor 5, yang termasuk kelompok A.','Lihat irisan A dan B','Tiket milik A bertambah dari 5 jadi 6, dan total tiket bertambah dari 9 jadi 10. Peluang A naik dari 5/9 ke 6/10.'],
    [{w:2,set:3},'Masuk A dan B sekaligus','Cuma nomor 5 yang masuk kelompok A dan kelompok B. Berapa peluang tiket nomor 5 yang terambil?','','Nomor 5 punya 2 dari 10 tiket, jadi peluangnya 20%. Waktu tiketnya cuma satu, peluangnya 1/9 atau sekitar 11%.']
  ],
  overlap:[
    [{both:10},'Suka teh atau kopi?','Dari 100 siswa, 60 suka teh (A) dan 50 suka kopi (B). Sepuluh siswa suka keduanya. Berapa siswa yang suka minimal satu minuman?','Coba 20 suka keduanya','Kalau 60 dan 50 dijumlahkan, hasilnya 110 karena 10 siswa terhitung dua kali. Kurangi 10, hasilnya 100. Semua siswa suka minimal satu minuman.'],
    [{both:20},'Dua puluh siswa suka keduanya','Siswa yang suka keduanya bertambah dari 10 jadi 20. Penggemar teh tetap 60 dan penggemar kopi tetap 50.','Coba 50 suka keduanya','Ada 20 siswa yang terhitung dua kali, jadi yang suka minimal satu minuman adalah 60 + 50 − 20 = 90 siswa. Sepuluh siswa lain tidak suka teh maupun kopi.'],
    [{both:50},'Semua penggemar kopi suka teh','Semua 50 penggemar kopi juga suka teh, jadi kelompok “Kopi saja” kosong.','','Mereka sudah terhitung sebagai penggemar teh. Hasilnya 60 + 50 − 50 = 60 dari 100 siswa.']
  ],
  matching:[
    [{size:3,n:100},'Cocokkan kartu dengan tempatnya','Satu dek berisi tiga kartu yang sudah dikocok. Angka di bawah kartu adalah nomor tempatnya. Kamu menang kalau minimal satu kartu angkanya sama dengan nomor tempatnya.','Buka ketiga kartu','Satu kartu yang cocok sudah membuat kamu menang. Misalnya pada urutan 3, 2, 1, kartu 2 ada di tempat nomor 2.'],
    [{act:'open'},'Hasil satu dek','Bandingkan angka tiap kartu dengan nomor tempat di bawahnya. Kartu yang cocok berwarna hijau.','Uji 100 dek lain'],
    [{act:'sim'},'Bandingkan dengan 100 dek','Kartu di layar masih dari dek tadi. Angka “Dek yang menang” menghitung 100 dek lain yang dikocok terpisah.','','Tiga kartu punya 6 urutan, dan 4 di antaranya punya minimal satu kartu yang cocok. Peluang menangnya 4/6 atau 66,67%. Hasil dari 100 dek bisa meleset dari angka itu karena kocokannya acak.']
  ],
  birthdays:[
    [{k:23,t:2,n:1000,heavy:0},'Satu kelas berisi 23 orang','Kita cari kelas yang punya minimal dua orang dengan tanggal lahir sama, siapa pun orangnya. Kelas dengan beberapa pasangan yang cocok tetap dihitung satu kali.','Undi 1.000 kelas','Dari 23 orang ada 253 pasangan, dan tiap pasangan bisa saja punya tanggal lahir yang sama. Pasangan sebanyak itu membuat peluang ada yang cocok sekitar 51%.'],
    [{act:'run'},'Hasil 1.000 kelas','Bandingkan batang “Hasil simulasi” dengan “Peluang dari rumus”. Tanggal lahirnya diundi secara acak, jadi keduanya bisa sedikit berbeda.','Cari tiga yang sama'],
    [{t:3,act:'run'},'Tiga orang, satu tanggal lahir','Isi kelasnya tetap 23 orang, tapi minimal tiga orang harus punya tanggal lahir yang sama.','Ubah jadi 88 orang','Setelah dua orang cocok, masih perlu orang ketiga yang lahir di tanggal itu. Kejadian ini jauh lebih jarang, jadi peluangnya turun dari sekitar 51% ke sekitar 1,3%.'],
    [{k:88,act:'run'},'Satu kelas berisi 88 orang','Kita masih mencari minimal tiga orang dengan tanggal lahir sama. Bandingkan peluangnya dengan kelas berisi 23 orang.','','Makin banyak orang, makin banyak kelompok tiga orang yang bisa cocok. Peluangnya naik ke sekitar 51%. Kalau 365 tanggal punya peluang yang sama, 88 adalah jumlah orang terkecil yang membuat peluangnya mencapai 50%.']
  ],
  vector:[
    [{mode:0},'Ambil satu angka','Baris paling atas adalah data yang diberi nama x. Di bawahnya ada perintah Python dan hasilnya.','Tambah 2 ke tiap angka','Python menghitung posisi mulai dari 0. Angka pertama adalah x[0], jadi x[1] mengambil angka kedua, yaitu 3.'],
    [{mode:4},'Tambah 2 ke tiap angka','Perintah x + 2 menambahkan 2 ke tiap angka. Angka 1 jadi 3, angka 3 jadi 5, dan seterusnya.','Jumlahkan data awal','Datanya berisi lima angka, jadi hasilnya juga lima angka, yaitu 3, 5, 7, 9, dan 11.'],
    [{mode:5},'Jumlahkan semua angka','Perintah x.sum() menjumlahkan data awal, yaitu 1, 3, 5, 7, dan 9. Tambahan 2 dari contoh sebelumnya tidak ikut dihitung.','','Kelima angka itu dijumlahkan jadi satu hasil, yaitu 1 + 3 + 5 + 7 + 9 = 25.']
  ],
  sampling:[
    [{repeat:1,weighted:0},'Ambil tiket, lalu kembalikan','Di kantong ada tiket A, B, dan C. Kamu mengambil dua kali, dan tiket pertama dikembalikan sebelum pengambilan kedua.','Ambil dua tiket','Misalnya tiket pertama A. Pengambilan kedua bisa A, B, atau C, dan cuma A yang mengulang huruf pertama. Peluang huruf pertama terulang adalah 1/3.'],
    [{act:'draw'},'Hasil dua kali ambil','Dua huruf di layar adalah satu contoh hasil acak. Tiket pertama sudah dikembalikan, jadi hurufnya bisa sama atau berbeda.','Jangan kembalikan tiket'],
    [{repeat:0,act:'draw'},'Tiket pertama disimpan','Tiket pertama tidak dikembalikan. Kalau A keluar duluan, pengambilan kedua tinggal memilih B atau C.','','Tiket pertama sudah tidak ada di kantong, jadi kedua hurufnya pasti berbeda. Peluang mendapat huruf yang sama pada kedua undian turun dari ⅓ ke nol.']
  ],
  sky:[
    [{sky:0},'Catatan cuaca 100 hari','Satu kotak mewakili satu hari, dan kotak hijau berarti hari itu hujan. Anggap kamu baru bangun dan belum melihat langit.','Pilih pagi mendung','Cuaca pagi belum diketahui. Kita menghitung semua hari. Dari 100 hari, 20 di antaranya hujan, jadi peluang hujannya 20%.'],
    [{sky:1},'Ternyata paginya mendung','Kamu membuka tirai dan melihat langit mendung. Kita pakai 30 pagi yang mendung di tiga baris teratas. Kotak hari lain jadi abu-abu.','Coba pagi tanpa mendung','Dari 30 hari yang paginya mendung, 18 hari turun hujan. Kita membagi 18 dengan 30, karena kita hanya membandingkan pagi ini dengan 30 pagi yang sama-sama mendung. Hasilnya 60%, naik dari 20%. Kalau dibagi 20, yang terjawab adalah seberapa sering hari hujan diawali mendung.'],
    [{sky:2},'Kalau paginya tidak mendung','Kita pakai 70 pagi yang tidak mendung di tujuh baris bawah. Coba cari kotak hijaunya.','','Dari 70 pagi yang tidak mendung, 2 berakhir hujan. Peluangnya sekitar 3%. Peluang yang dihitung hanya dari hari yang cocok dengan petunjuk disebut peluang bersyarat.']
  ],
  family:[
    [{family:0},'Kakaknya perempuan','P berarti perempuan dan L berarti laki-laki. Huruf kiri adalah kakak, huruf kanan adalah adik. PL berarti kakaknya perempuan dan adiknya laki-laki.','Minimal satu P','Keluarga dengan kakak perempuan adalah PP dan PL. Dari dua keluarga itu, cuma PP yang kedua anaknya perempuan. Peluangnya 1/2.'],
    [{family:1},'Minimal ada satu perempuan','Kamu cuma tahu ada anak perempuan di keluarga itu. Anak itu bisa kakaknya atau adiknya, jadi keluarga LP ikut dihitung.','Undi satu anak','Keluarga yang cocok ada tiga, yaitu PP, PL, dan LP. Cuma PP yang kedua anaknya perempuan, jadi peluangnya turun dari 1/2 ke 1/3.'],
    [{family:2},'Anak yang kamu temui perempuan','Tadi kita menyaring keluarga yang punya anak perempuan. Sekarang caranya lain. Kita pilih satu keluarga secara acak, lalu undi satu anak untuk ditemui. Ternyata anak itu perempuan.','','Di PP ada 2 cara bertemu anak perempuan, lewat kakaknya atau adiknya. Di PL dan LP masing-masing ada 1 cara. Dari 4 cara itu, 2 berasal dari PP, jadi peluangnya kembali ke 1/2.']
  ],
  cards:[
    [{cards:0,replace:0},'Kartu pertama hati','Dari 52 kartu, 26 berwarna merah, yaitu 13 hati dan 13 wajik. Kartu pertama ternyata hati dan tidak dikembalikan. Berapa kartu merah yang tersisa?','Balik pertanyaannya','Tersisa 25 kartu merah di antara 51 kartu. Peluang kartu kedua merah adalah 25/51, sekitar 49%.'],
    [{cards:1,replace:0},'Kartu kedua merah','Kamu tahu kartu kedua merah, tapi belum tahu kartu pertamanya. Berapa peluang kartu pertama hati?','Kembalikan kartu pertama','Kartu kedua bisa hati atau wajik dengan peluang yang sama. Kalau hati, ada 12 hati di antara 51 kartu lain. Kalau wajik, ada 13 hati di antara 51 kartu lain. Rata-rata 12/51 dan 13/51 adalah 25/102, sekitar 24,5%.'],
    [{cards:1,replace:1},'Kartu pertama dikembalikan','Kartu pertama dikembalikan, lalu semua kartu dikocok ulang. Kamu tetap cuma tahu kartu kedua merah.','','Kartu kedua diambil dari 52 kartu lengkap, jadi warnanya tidak bergantung pada kartu pertama. Peluang kartu pertama hati tetap 13/52 = 1/4.']
  ],
  pebble2:[
    [{given:0,weight:1},'Sebelum ada petunjuk','Kamu mengambil satu dari sembilan kerikil. Kerikil hijau adalah kelompok A, yaitu nomor 1 sampai 5. Garis putus-putus menandai kelompok B.','Pilih yang masuk B','Tiap kerikil punya peluang terambil yang sama. Lima dari sembilan kerikil masuk A, jadi peluang A adalah 5/9.'],
    [{given:1,weight:1},'Kerikil yang terambil masuk B','Kamu diberi tahu bahwa kerikil yang terambil masuk kelompok B. Pilihannya tinggal nomor 5, 6, 8, dan 9. Nomor mana yang juga masuk A?','Tambah tiket nomor 5','Dari empat kerikil di B, cuma nomor 5 yang masuk A. Setelah tahu B terjadi, peluang A turun dari 5/9 ke 1/4.'],
    [{given:1,weight:2},'Nomor 5 punya dua tiket','Kerikil dipilih lewat undian tiket. Nomor 5 punya dua tiket, sedangkan nomor 6, 8, dan 9 masing-masing punya satu.','','Empat kerikil di B punya 2 + 1 + 1 + 1 = 5 tiket. Dua tiket milik nomor 5, jadi peluang A setelah tahu B terjadi naik dari 1/4 ke 2/5.']
  ],
  screen:[
    [{prior:1,sens:95,spec:95},'Hanya 100 orang punya kondisi D','D adalah kondisi yang dicari lewat tes. Dari 10.000 orang, 100 punya D dan 9.900 tidak. Lihat kolom Positif untuk kedua kelompok.','Ubah jadi 10% punya D','Dari 100 orang dengan D, 95 positif. Itulah 95/100 atau 95%. Dari 9.900 orang tanpa D, 495 juga positif dan disebut positif palsu. Totalnya 590 orang positif. Fred salah satu dari 590 orang itu, jadi peluang dia punya D adalah 95/590, sekitar 16%.'],
    [{prior:10},'Orang dengan D jadi 1.000','Orang yang punya D bertambah dari 100 jadi 1.000. Ketepatan tesnya tetap sama.','Hilangkan positif palsu','Dari 1.400 orang yang positif, 950 punya D dan 450 positif palsu. Peluang punya D naik dari sekitar 16% ke sekitar 68%, karena orang dengan D sepuluh kali lebih banyak.'],
    [{spec:100},'Tidak ada lagi positif palsu','Semua orang tanpa D sekarang mendapat hasil negatif. Lihat angka nol di baris “Tanpa D”, kolom Positif.','','Semua 950 orang yang positif punya D, jadi peluangnya 100%. Tes ini masih melewatkan 50 orang dengan D yang hasilnya negatif.']
  ],
  mystery:[
    [{prior:50,h:0},'Ambil satu dari dua koin','Ada satu koin biasa dan satu koin berat sebelah. Peluang H pada koin biasa 50%, sedangkan pada koin berat sebelah 75%.','Lihat satu H','Kamu mengambil satu koin secara acak tanpa tahu jenisnya. Koin itu belum dilempar, jadi peluang kamu memegang koin biasa masih 50%.'],
    [{h:1},'Lemparan pertama keluar H','Kalau tiap koin dilempar 100 kali, koin biasa memberi sekitar 50 H dan koin berat sebelah memberi sekitar 75 H.','Lihat tiga H beruntun','Dari 125 H itu, 50 berasal dari koin biasa. Setelah melihat satu H, peluang koin biasa turun dari 50% ke 50/125 = 40%.'],
    [{h:3},'Tiga H berturut-turut','Koin yang sama dilempar tiga kali dan hasilnya HHH. Kedua batang menunjukkan peluang HHH pada tiap jenis koin.','','Misalkan tiga lemparan itu diulang 64 kali untuk tiap koin. Rata-rata HHH muncul 8 kali pada koin biasa dan 27 kali pada koin berat sebelah. Dari 35 HHH, 8 berasal dari koin biasa, jadi peluangnya sekitar 23%.']
  ],
  unique:[
    [{suspects:2,inn:1,guilty:80},'Dua tersangka, satu pelaku','Salah satu tersangka punya ciri yang disebut saksi. Batang pertama hanya memakai petunjuk itu. Batang kedua memakai satu petunjuk lagi, yaitu tersangka lain sudah diperiksa dan tidak punya ciri tersebut.','Ubah jadi 101 orang','Tiap batang menunjukkan peluang orang yang cocok adalah pelakunya. Keduanya di atas 98%, karena tersangka lain cuma satu dan peluang orang tak bersalah punya ciri ini cuma 1%.'],
    [{suspects:101},'Tersangkanya jadi 101 orang','Selain orang yang cocok, ada 100 tersangka lain. Peluang pelaku punya ciri ini 80%, sedangkan peluang orang tak bersalah punya ciri ini 1%.','','Dari 100 orang tak bersalah, rata-rata satu orang punya ciri ini secara kebetulan. Karena itu batang pertama turun ke sekitar 44%. Kalau semua tersangka lain sudah diperiksa dan tidak ada yang cocok, peluangnya sekitar 80%.']
  ],
  predict:[
    [{h:0,t:0},'Tebak koin dan lemparan berikutnya','Satu koin diambil secara acak. Peluang H pada koin biasa 50%, sedangkan pada koin berat sebelah 75%. Kita mau menebak jenis koinnya dan hasil lemparan berikutnya.','Lihat H tiga kali','Kedua koin punya peluang terambil yang sama, jadi peluang koin biasa 50%. Peluang H berikutnya adalah rata-rata 50% dan 75%, yaitu 62,5%.'],
    [{h:3},'Setelah keluar HHH','HHH lebih sering muncul pada koin berat sebelah. Apakah peluang H di lemparan berikutnya ikut naik?','Tambah satu T','Ya. Peluang koin biasa turun ke sekitar 23%, sehingga koinnya lebih mungkin berat sebelah. Peluang H berikutnya naik dari 62,5% ke sekitar 69%.'],
    [{t:1},'Setelah itu keluar T','Koin yang sama sudah memberi tiga H dan satu T. Peluang T pada koin biasa 50%, sedangkan pada koin berat sebelah 25%.','','T lebih sering muncul pada koin biasa, jadi peluang koin biasa naik dari sekitar 23% ke 37%. Peluang H berikutnya turun dari sekitar 69% ke 66%.']
  ],
  panel:[
    [{judges:3,error:0},'Tiga penilai sepakat','Tiga penilai semuanya memilih “bersalah”, dan masing-masing memutuskan tanpa terpengaruh yang lain. Sebelum ada suara, peluang terdakwa bersalah 50%.','Tambah gangguan 5%','Peluang satu penilai memilih “bersalah” adalah 80% kalau terdakwa bersalah dan 20% kalau tidak. Tiga penilai jarang keliru bersamaan, jadi peluang terdakwa bersalah naik dari 50% ke sekitar 98%.'],
    [{error:5},'Satu gangguan memengaruhi semua','Dalam 5 dari 100 kasus, satu gangguan membuat semua penilai memilih “bersalah”, termasuk untuk terdakwa yang tidak bersalah.','Ubah jadi 40 penilai','Tiga suara yang sama bisa berasal dari satu gangguan. Kemungkinan ini menurunkan peluang terdakwa bersalah dari sekitar 98% ke sekitar 90%.'],
    [{judges:40},'Empat puluh suara bulat','Cari titik untuk 40 penilai di sisi kanan grafik. Bandingkan tingginya dengan garis 50%.','','Tanpa gangguan, 40 penilai hampir mustahil sepakat semua. Suara bulat ini hampir pasti datang dari gangguan, yang bisa terjadi pada terdakwa bersalah maupun tidak. Peluang terdakwa bersalah kembali ke sekitar 50%.']
  ],
  pairs:[
    [{events:0},'Dua lemparan koin','H dan T adalah dua sisi koin. A berarti lemparan pertama H. B berarti lemparan kedua H. C berarti kedua lemparan hasilnya sama.','Bandingkan A dan C','Dari empat urutan, cuma HH yang membuat A dan B sama-sama terjadi. Peluangnya 1/4, sama dengan peluang A kali peluang B, yaitu 1/2 × 1/2. Karena keduanya sama, A dan B saling bebas.'],
    [{events:1},'Kalau lemparan pertama H','Di pembuka, petunjuk “hasilnya sama” membuat kita tahu lemparan kedua juga H. Sekarang arahnya dibalik. Kita baru tahu lemparan pertama H, lalu bertanya berapa peluang kedua hasilnya sama.','Pakai ketiga syarat','Urutannya tinggal HH atau HT, dan cuma HH yang hasilnya sama. Peluang C setelah tahu A adalah 1/2. Sebelum tahu A, peluang C juga 1/2, dari HH dan TT. Jadi A dan C saling bebas, begitu juga B dan C.'],
    [{events:3},'Kalau A dan B sama-sama terjadi','Kalau A dan B terjadi, urutannya pasti HH. Kedua lemparan hasilnya sama, jadi C pasti ikut terjadi.','','Peluang A, B, dan C terjadi bersama adalah peluang HH, yaitu 1/4. Kalau ketiganya saling bebas, peluangnya harus 1/2 × 1/2 × 1/2 = 1/8. Tiap pasangan saling bebas, tapi ketiganya bersama tidak.']
  ],
  hidden:[
    [{coin:1},'Kamu tahu ini koin biasa','Bandingkan peluang H di lemparan kedua sebelum dan sesudah kamu melihat H di lemparan pertama.','Sembunyikan jenis koin','Keduanya 50%. Kamu sudah tahu jenis koinnya, jadi H di lemparan pertama tidak mengubah peluang H di lemparan kedua.'],
    [{coin:0},'Jenis koinnya belum diketahui','Satu koin diambil secara acak, lalu dilempar dua kali. Peluang H pada koin biasa 50%, sedangkan pada koin berat sebelah 75%.','','Setelah H pertama, peluang koin berat sebelah naik dari 50% ke 60%. Koin yang sama dilempar lagi, jadi peluang H di lemparan kedua naik dari 62,5% ke 65%.']
  ],
  cry:[
    [{h:50,t:50},'Kenapa bayinya menangis?','Bayi menangis kalau lapar, lelah, atau keduanya. Lapar dan lelah saling bebas dengan peluang masing-masing 50%, jadi ada empat keadaan yang peluangnya sama. Bayi menangis di tiga keadaan.','Buat lapar lebih jarang','Dari tiga keadaan menangis, satu adalah lapar sekaligus lelah, jadi peluangnya 1/3. Bayi lelah di dua dari tiga keadaan itu. Kalau kamu tahu bayinya lapar, peluang lelah turun dari 2/3 ke 1/2, karena lapar sudah menjelaskan tangisnya.'],
    [{h:10},'Peluang lapar turun ke 10%','Dari 100 bayi, sekitar 10 lapar dan 50 lelah. Lima bayi lapar sekaligus lelah, jadi mereka terhitung di kedua kelompok.','','Sekitar 10 + 50 − 5 = 55 bayi menangis. Lima di antaranya lapar sekaligus lelah, jadi peluangnya 5/55 atau sekitar 9%. Pembaginya 55 karena kita cuma melihat bayi yang menangis.']
  ],
  reports:[
    [{r:100,negative:0},'Laporan kedua hanya salinan','Satu dari 100 orang punya kondisi D. Tes pertama hasilnya positif. Petugas lalu mengirim foto hasil itu sebagai laporan kedua. Berapa kali tes dilakukan?','Lakukan tes baru','Tesnya baru satu kali. Dari 10.000 orang, 95 orang dengan D dan 495 orang tanpa D mendapat hasil positif. Peluang punya D setelah satu hasil positif adalah 95/590, sekitar 16%. Foto dari hasil yang sama tidak membawa informasi baru, jadi peluangnya tetap.'],
    [{r:0,negative:0},'Tes baru juga positif','Petugas melakukan tes baru dan hasilnya positif. Di kelompok dengan D maupun tanpa D, hasil tes pertama tidak memengaruhi tes kedua.','Ganti jadi negatif','Dari 590 orang yang positif di tes pertama, 95 punya D dan 495 tidak. Yang positif lagi di tes kedua sekitar 90 orang dengan D dan 25 orang tanpa D. Peluang punya D naik dari sekitar 16% ke 90/115, sekitar 78%.'],
    [{negative:1},'Positif, lalu negatif','Tes kedua hasilnya negatif. Tes ini keliru pada 5% orang dengan D dan 5% orang tanpa D.','','Tingkat kesalahannya sama di kedua kelompok, jadi satu hasil negatif membatalkan pengaruh satu hasil positif. Peluang punya D kembali ke 1%, sama seperti sebelum tes.']
  ],
  host:[
    [{b:50,observed:0},'Monty membuka pintu 2','Kamu memilih pintu 1. Monty selalu membuka pintu lain yang berisi kambing. Kalau mobil di pintu 1, Monty mengundi pintu 2 atau 3. Kalau mobil di pintu 3, Monty harus membuka pintu 2.','Monty selalu pilih 2','Kalau mobil di pintu 1, peluang Monty membuka pintu 2 adalah 50%. Kalau mobil di pintu 3, peluangnya 100%. Mobil dua kali lebih mungkin ada di pintu 3, jadi peluang menang kalau pindah 2/3 dan kalau bertahan 1/3.'],
    [{b:100},'Monty lebih suka pintu 2','Kalau mobil di pintu 1, Monty sekarang selalu memilih pintu 2. Di putaran ini, pintu 2 yang terbuka.','Kalau pintu 3 dibuka?','Monty pasti membuka pintu 2, baik mobil di pintu 1 maupun di pintu 3. Mobil punya peluang yang sama di kedua pintu itu, jadi pindah atau bertahan sama-sama menang 50%. Angka ini khusus untuk putaran saat pintu 2 dibuka.'],
    [{observed:1},'Monty membuka pintu 3','Monty selalu memilih pintu 2 kalau pintu itu berisi kambing. Kenapa di putaran ini pintu 3 yang dibuka?','','Mobil pasti ada di pintu 2, jadi pindah pasti menang. Ini terjadi di 1/3 putaran. Di 2/3 putaran lain, pintu 2 yang dibuka dan pindah menang separuhnya. Dari semua putaran, pindah menang 1/3 + 1/3 = 2/3.']
  ],
  extinct:[
    [{t:1},'Satu menit pertama','Bobo adalah seekor ameba. Dalam satu menit, Bobo bisa mati, tetap satu, atau membelah jadi dua. Peluang masing-masing 1/3.','Maju ke menit 2','Keluarga Bobo punah di menit ke-1 kalau Bobo langsung mati, jadi peluangnya 1/3. Kedua angka di layar sama karena baru satu menit yang lewat.'],
    [{t:2},'Setelah dua menit','Angka pertama adalah peluang keluarga Bobo sudah punah sampai menit ke-2. Angka kedua adalah peluang punah tepat di menit ke-2.','Lompat ke menit 100','Peluang punah di menit ke-1 sekitar 33%, dan peluang punah tepat di menit ke-2 sekitar 15%. Jumlahnya sekitar 48%, yaitu peluang sudah punah sampai menit ke-2.'],
    [{t:100},'Setelah 100 menit','Lihat titik di ujung kanan grafik. Garisnya tidak pernah turun, karena keluarga yang sudah punah tidak bisa hidup lagi.','','Peluang keluarga Bobo sudah punah sampai menit ke-100 sekitar 97%. Peluang punah tepat di menit ke-100 cuma sekitar 0,03%, karena keluarga yang punah biasanya sudah punah di menit-menit awal.']
  ],
  walk:[
    [{tokens:100,win:50},'A dan B sama kuat','A dan B masing-masing mulai dengan 100 token. Tiap ronde, yang kalah memberi satu token ke pemenang. Permainan selesai saat satu pemain punya semua 200 token.','Ubah peluang jadi 49%','Token awal A dan B sama, dan peluang menang tiap rondenya juga sama. Peluang A memenangi seluruh permainan 50%.'],
    [{win:49},'Peluang A turun ke 49%','Peluang A menang satu ronde turun dari 50% ke 49%. Token awalnya tetap 100 lawan 100.','Naikkan jadi 51%','Peluang A memenangi seluruh permainan turun dari 50% ke sekitar 1,8%. Permainan ini bisa berlangsung ribuan ronde, dan di setiap ronde peluang A menang sedikit lebih kecil dari peluangnya kalah. Selisih itu berpengaruh besar setelah banyak ronde.'],
    [{win:51},'Peluang A naik ke 51%','Giliran A yang sedikit lebih unggul di tiap ronde. Token awalnya tetap 100 lawan 100.','','Peluang A memenangi seluruh permainan naik ke sekitar 98,2%. Keunggulan kecil di tiap ronde juga menumpuk selama ribuan ronde.']
  ],
  reverse:[
    [{good:90},'Sembilan barang, dua pembagi','Ada 90 barang yang lolos pemeriksaan. Sembilan di antaranya berstiker. Ada satu barang berstiker lain yang tidak lolos, jadi barang berstiker seluruhnya 10.','Tambah 810 tanpa stiker','Dari 90 barang yang lolos, 9 berstiker. Itu 10%. Dari 10 barang berstiker, 9 lolos. Itu 90%. Sembilan barangnya sama, pembaginya berbeda.'],
    [{good:900},'Barang yang lolos jadi 900','Kita menambah 810 barang lolos tanpa stiker. Barang berstiker tetap 10, dan 9 di antaranya lolos.','','Dari 900 barang yang lolos, 9 berstiker, jadi peluangnya turun dari 10% ke 1%. Dari 10 barang berstiker, 9 lolos, jadi peluangnya tetap 90%.']
  ],
  omission:[
    [{subset:0},'Semua 100 kasus','Di contoh rekaan ini, semua kasus adalah pembunuhan istri (M). G berarti suami pelakunya. A berarti suami pernah melakukan kekerasan terhadap istrinya.','Pilih yang ada riwayat','Dari 100 kasus, 20 pelakunya suami (G), jadi peluangnya 20%. Dua baris berikutnya memisahkan kasus dengan riwayat kekerasan (A) dan kasus tanpa riwayat itu.'],
    [{subset:1},'Kasus dengan riwayat kekerasan','Kita lihat 18 kasus pembunuhan yang punya riwayat kekerasan (A). Berapa kasus yang pelakunya suami (G)?','Pilih yang tanpa riwayat','Dari 18 kasus itu, 10 pelakunya suami. Peluangnya naik dari 20% ke sekitar 56%, karena riwayat kekerasan lebih sering ada pada kasus yang pelakunya suami.'],
    [{subset:2},'Kasus tanpa riwayat kekerasan','Kita lihat 82 kasus pembunuhan tanpa riwayat kekerasan. Kasus yang pelakunya suami (G) juga ada 10.','','Dari 82 kasus itu, 10 pelakunya suami, jadi peluangnya sekitar 12%. Kalau kamu tahu ada atau tidaknya riwayat kekerasan, hitung peluangnya dari kasus yang cocok dengan informasi itu.']
  ],
  simpson:[
    [{mix:0,heart:50},'Siapa yang lebih sering berhasil?','Hibbert dan Nick masing-masing menangani 100 pasien. Hibbert mengerjakan 90 operasi jantung, sedangkan Nick 10. Pasien lainnya datang untuk melepas plester.','Samakan porsi jadi 50%','Dari semua pasien, Nick berhasil 83% dan Hibbert 80%. Operasi jantung lebih sulit daripada melepas plester, dan Hibbert mengerjakan jauh lebih banyak operasi jantung.'],
    [{mix:1},'Porsi kasusnya disamakan','Misalkan separuh pasien tiap dokter menjalani operasi jantung dan separuhnya melepas plester. Tingkat keberhasilan tiap dokter untuk tiap tindakan tetap.','Lihat jantung saja','Hibbert unggul, sekitar 89% lawan 55%. Porsi kasus plester Hibbert naik dari 10% ke 50%, sedangkan porsi kasus plester Nick turun dari 90% ke 50%.'],
    [{heart:100},'Hanya operasi jantung','Lihat dua titik di ujung kanan grafik. Di sana semua pasien menjalani operasi jantung.','','Untuk operasi jantung, Hibbert berhasil sekitar 78% dan Nick 20%. Untuk melepas plester, Hibbert berhasil 100% dan Nick 90%. Nick unggul di data gabungan karena 90 dari 100 pasiennya melepas plester, tindakan yang lebih mudah.']
  ],
  days:[
    [{day:0},'Hari Senin keluar HHH','Satu koin diambil secara acak. Peluang H 50% pada koin biasa dan 75% pada koin berat sebelah. Hari Senin, koin itu dilempar tiga kali dan hasilnya HHH.','Selasa keluar H','HHH lebih sering muncul pada koin berat sebelah, jadi peluang koin biasa turun dari 50% ke sekitar 23%. Hari Selasa, koin yang sama dilempar sekali lagi.'],
    [{day:1},'Hari Selasa keluar H lagi','Lemparan hari Selasa menghasilkan H, jadi sudah ada empat H berturut-turut dari koin yang sama.','Coba Selasa keluar T','H lebih sering muncul pada koin berat sebelah, jadi peluang koin biasa turun lagi dari sekitar 23% ke sekitar 16%. Di contoh berikutnya, kita ganti hasil hari Selasa dengan T.'],
    [{day:2},'Kalau hari Selasa keluar T','Hasil hari Senin tetap HHH, tapi lemparan hari Selasa menghasilkan T. Totalnya tetap empat lemparan.','','Peluang T pada koin biasa 50%, sedangkan pada koin berat sebelah 25%. T lebih sering muncul pada koin biasa, jadi peluang koin biasa naik dari sekitar 23% ke 37%.']
  ],
  'family-sim':[
    [{n:100},'Undi 100 keluarga','PP berarti kedua anaknya perempuan. Di kolom “PP / lolos”, angka setelah garis miring adalah jumlah keluarga yang memenuhi syarat di baris itu. Dengan 100 keluarga, hasilnya bisa jauh dari teori.','Ulangi dengan 10.000'],
    [{n:10000},'Undi 10.000 keluarga','Jumlah keluarga PP di kedua baris sama. Jumlah keluarga yang memenuhi syaratnya berbeda.','','Kalau kakaknya harus perempuan, sekitar separuh keluarga yang lolos adalah PP. Kalau syaratnya minimal satu perempuan, keluarga LP ikut lolos, sehingga bagian PP turun ke sekitar sepertiga.']
  ],
  'monty-sim':[
    [{games:100},'Dua strategi di putaran yang sama','Kita main 100 putaran. Di awal tiap putaran kita mengundi lagi letak mobil, lalu strategi bertahan dan pindah dicoba pada letak yang sama. Di tiap putaran, tepat satu strategi menang.','Main 10.000 putaran','Bertahan menang kalau pilihan pertama benar. Pindah menang kalau pilihan pertama salah. Jumlah kemenangan kedua strategi selalu 100.'],
    [{games:10000},'Hasil 10.000 putaran','Bandingkan panjang kedua batang. Seberapa dekat hasil strategi pindah dengan dua dari tiga putaran?','','Pilihan pertama benar di sekitar 1 dari 3 putaran dan salah di sekitar 2 dari 3 putaran. Karena itu pindah menang sekitar dua kali lebih sering daripada bertahan. Jumlah kemenangannya bisa berubah tiap kali kamu mengundi.']
  ]
}
