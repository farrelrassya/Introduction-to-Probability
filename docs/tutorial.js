'use strict'
// Each example drives the same inputs and model as the full experiment.
// A null takeaway keeps the live explanation (for example, a random sample).
const walkthroughs={
  weather:[
    [{p:30,days:10},'Dari 10 hari','Kalau tiap hari punya peluang hujan 30%, kira-kira berapa payung yang lo lihat?','Undi 10 hari','Tiga payung ini contoh rata-rata. Belum ada hari yang diundi.'],
    [{p:30,days:10,act:'test'},'Sepuluh hari pertama','Hitung ikon payung. Hasil acak boleh lebih atau kurang dari tiga.','Tambah 10 hari'],
    [{p:30,days:10,act:'test'},'Gabungkan dua putaran','Gambar hanya menunjukkan 10 hari terakhir. Persentasenya memakai semua 20 hari.','Tambah 100 hari'],
    [{p:30,days:100,act:'test'},'Sekarang 120 hari','Bandingkan hasil total dengan 30%. Sampel besar biasanya lebih stabil, tapi tiap tambahan belum tentu mendekat.']
  ],
  pebbles:[
    [{set:0},'Lihat kelompok A','Setiap kerikil sama mungkin terambil. Lima kerikil di dalam garis utuh berwarna hijau.','Lihat kelompok B','Angka 5 ada di pojok kanan bawah kelompok A. Ingat letaknya.'],
    [{set:1},'Ikuti garis putus-putus','Sekarang yang menyala adalah 5, 6, 8, dan 9. Nomor mana yang tadi juga menyala?','Cari yang masuk keduanya','Nomor 5 berada di dalam kedua garis. Ia anggota A sekaligus B.'],
    [{set:3},'Di A dan di B','Hanya nomor 5 yang lolos kedua syarat. Tulisan A ∩ B berarti irisan.','Gabungkan A dan B','Satu dari 9 kerikil berada di irisan. Peluangnya 1/9.'],
    [{set:2},'Di A atau di B','Gabungan A ∪ B menerima anggota salah satu kelompok atau keduanya.','', '5 + 4 memberi 9, tetapi nomor 5 terhitung dua kali. Coret satu salinan. Tersisa 8 dari 9, hanya nomor 7 di luar.']
  ],
  coins:[
    [{act:'tails'},'Mulai dengan sepuluh T','H dan T adalah dua sisi koin. Kita susun hasilnya dulu, tanpa mengundi.','Balik koin pertama','Tidak ada H, jadi belum ada pasangan HH.'],
    [{act:'f0'},'Satu H saja','Ada satu H di posisi 1. Bisakah satu H membentuk pasangan?','Balik koin kedua','Untuk mendapat HH, dua H harus berdampingan.'],
    [{act:'f1'},'Dua H bersebelahan','Pasangan pertama memakai posisi 1 dan 2. Kalau posisi 3 juga H, ada berapa pasangan?','Balik koin ketiga','Posisi 2 boleh dipakai lagi untuk memulai pasangan berikutnya.'],
    [{act:'f2'},'Tiga H, dua pasangan','Lihat posisi 1–2 dan 2–3. Keduanya memakai koin tengah.','','Pasangan boleh tumpang tindih. Coba sentuh H di tengah supaya keduanya hilang.']
  ],
  dice:[
    [{s:12},'Cari jumlah 12','Setiap kotak adalah satu lemparan dua dadu. Kotak hijau menunjukkan jumlah yang kita cari.','Ganti target jadi 11','Hanya 6 + 6 yang cocok. Satu dari 36 kotak memberi jumlah 12.'],
    [{s:11},'Dua cara dapat 11','Coba baca baris 5 kolom 6, lalu baris 6 kolom 5.','Cari jumlah 7','Dadu hijau dan jingga berbeda. Tukar angkanya, lo mendapat hasil lain dengan jumlah yang sama.'],
    [{s:7},'Enam cara dapat 7','Ikuti enam kotak hijau dari kiri bawah ke kanan atas.','','Ada 6 cara mendapat 7 dan cuma 1 cara mendapat 12. Jadi 7 enam kali lebih mungkin.']
  ],
  tree:[
    [{swap:0,block:0},'Cone dulu','Ikuti satu garis sampai ujung. Cake lalu vanila adalah satu dari enam pesanan.','Pilih rasa dulu','Ada 2 jenis cone. Masing-masing punya 3 pilihan rasa, jadi 2 × 3 = 6.'],
    [{swap:1,block:0},'Rasa dulu','Cari lagi vanila dengan cone cake. Apakah pesanannya berubah?','Hapus waffle cokelat','Pesanannya sama. Urutan pertanyaan berbeda, tapi 3 × 2 tetap 6.'],
    [{swap:1,block:1},'Satu kombinasi habis','Cokelat masih ada untuk cake. Waffle masih ada untuk rasa lain.','','Cokelat tinggal 1 opsi. Vanila dan stroberi punya 2 masing-masing. Sekarang ada 1 + 2 + 2 = 5 pesanan.']
  ],
  orders:[
    [{n:3,k:2,repeat:1},'Tiga tiket A, B, C','Ambil dua kali. Tulis huruf pertama di kiri. Kembalikan tiket sebelum undian kedua.','Simpan tiket pertama','AA boleh. Ada 3 pilihan lalu 3 pilihan lagi, sehingga ada 9 urutan.'],
    [{n:3,k:2,repeat:0},'Tanpa pengembalian','Cari AA, BB, dan CC. Kenapa ketiganya hilang?','Ambil tiga kali','Setelah mengambil A, tinggal B atau C. Dari 3 pilihan awal masing-masing tersisa 2, jadi ada 6 urutan.'],
    [{n:3,k:3,repeat:0},'Ambil semuanya','Sesudah dua undian, hanya satu tiket tersisa.','','Pilihan terakhir sudah pasti. Karena itu 3 × 2 × 1 tetap 6.']
  ],
  count:[
    [{n:3,k:2,order:1,repeat:0},'Pilih ketua dan wakil','Ada Ana, Bima, dan Cici. AB berarti Ana ketua, Bima wakil. BA berarti sebaliknya.','Hapus jabatan','Ada 3 calon ketua dan 2 pilihan wakil. Keenam urutan memberi pembagian tugas yang berbeda.'],
    [{n:3,k:2,order:0,repeat:0},'Pilih dua utusan','Sekarang kedua utusan setara. Perhatikan AB dan BA yang masuk dalam satu pilihan.','Boleh pilih dua kali','Enam urutan berpasangan dua-dua. Tersisa 3 tim, yaitu AB, AC, BC.'],
    [{n:3,k:2,order:0,repeat:1},'Pilih dua rasa es krim','Sekarang A, B, C adalah rasa. Boleh dua rasa sama. Lihat berapa cara mendapat AA.','Bandingkan dengan AB','Hanya satu urutan yang menghasilkan AA. Peluangnya 1/9 bila tiap rasa diundi merata.'],
    [{n:3,k:2,order:0,repeat:1,act:'pickAB'},'AB punya dua urutan','AB dan BA memberi campuran yang sama. Dua urutan itu sama-sama mungkin.','','AB punya 2 peluang dari 9, AA hanya 1 dari 9. Enam campuran di daftar ini punya peluang berbeda.']
  ],
  letters:[
    [{word:'ABC'},'Tiga huruf berbeda','ABC, ACB, BAC, BCA, CAB, dan CBA. Ada enam susunan.','Ganti C dengan A','Pilih huruf pertama dalam 3 cara, lalu 2, lalu 1. Tanda 3! berarti 3 × 2 × 1.'],
    [{word:'ABA'},'Dua huruf A','Kedua A terlihat sama. Tukar tempatnya, kata yang terbaca tetap sama.','Coba AAA','Enam susunan tadi dihitung dua kali per kata. Yang berbeda tinggal AAB, ABA, BAA.'],
    [{word:'AAA'},'Semua sama','Tukar dua huruf mana pun. Lo akan selalu membaca AAA.','','Keenam urutan memberi satu kata yang sama. Kita bagi 6 dengan 6.']
  ],
  pepys:[
    [{six:10},'Dadu biasa','Tiga baris berarti tiga permainan. Baris pertama menang jika ada minimal satu angka 6 dari enam dadu.','Bikin 6 lebih sering','Peluang satu dadu menunjukkan 6 adalah 10 dari 60, sama dengan 1/6. Batang terpanjang menunjukkan permainan yang paling sering menang.'],
    [{six:30},'Setengah lemparan jadi 6','Sekarang setiap dadu punya peluang 30 dari 60, yaitu 50%, untuk memberi angka 6.','','Permainan ketiga sekarang unggul. Dari 18 dadu kita rata-rata dapat 9 angka enam, padahal untuk menang cukup 3.']
  ],
  stars:[
    [{n:2,k:3,act:'reset'},'Tiga permen, dua kotak','Ketiga permen masuk kotak kiri. Satu garis tegak memisahkan isi dua kotak.','Pindah satu ke kanan','Tiga bintang di kiri garis berarti 3 di kiri dan 0 di kanan.'],
    [{act:'r0'},'Dua di kiri, satu di kanan','Perhatikan garis di antara bintang. Pindahkan satu permen lagi.','Pindah satu lagi','Garisnya bergeser satu tempat. Jumlah permen tetap tiga.'],
    [{act:'r0'},'Sekarang satu dan dua','Ada empat posisi untuk satu garis di sela atau di ujung tiga bintang.','','Empat pembagian yang mungkin adalah (3,0), (2,1), (1,2), dan (0,3). Angka 4 menghitung semua pola.']
  ],
  captain:[
    [{n:3,k:2},'Dua dari tiga orang','Untuk contoh tim AB, A jadi kapten. Nama C di luar tim. Berapa pilihan kapten untuk AB?','Jadikan B kapten','Tim tetap AB. Ada dua kemungkinan kapten, A atau B.'],
    [{n:3,k:2,act:'c1'},'Tim sama, tugas berbeda','Bintang pindah ke B. Tim lain yang mungkin adalah AC dan BC.','Tambahkan satu calon','Ada 3 tim dan masing-masing punya 2 pilihan kapten. Kalau kapten dipilih dulu, dia punya 2 calon teman. Dua cara hitung, 6 hasil.'],
    [{n:4,k:2,act:'c1'},'Empat calon, tetap berdua','Kapten dulu memberi 4 pilihan kapten dan 3 pilihan teman. Tim dulu memberi 6 pasangan.','','Tiap pasangan punya 2 pilihan kapten. Jadi 4 × 3 dan 6 × 2 sama-sama menghitung 12 hasil.']
  ],
  vander:[
    [{m:2,n:1,k:2},'Dua kursi untuk tiga siswa','A dan B dari kelas 11, C dari kelas 12. Baca tiap baris sebagai banyak siswa dari kelas 11 lalu kelas 12.','Tambah satu siswa kelas 12','CC tidak boleh. Tim campuran bisa AC atau BC, tim satu angkatan hanya AB. Total 3 tim.'],
    [{m:2,n:2,k:2},'D ikut dari kelas 12','Sekarang ada dua orang di tiap angkatan. Lihat baris 1 + 1.','','Ada 2 × 2 = 4 tim campuran. Tambah AB dan CD, totalnya 6. Setiap tim masuk ke tepat satu baris.']
  ],
  mass:[
    [{w:1,set:0},'Satu tiket per kerikil','Nomor 1 sampai 5 masuk A. Kalau lo mengundi satu dari sembilan tiket, berapa yang membuat A menang?','Tambah tiket nomor 5','Ada 5 tiket yang cocok dari total 9. Semua nomor punya kesempatan yang sama.'],
    [{w:2,set:0},'Kerikil sama, tiket bertambah','Nomor 5 kini punya dua tiket. Ia tetap satu kerikil, tetapi dua tiketnya sama-sama menguntungkan A.','Lihat peluang irisan','Peluang A naik dari 5/9 ke 6/10. Hitung tiket yang bisa menang dan semua tiket yang ikut undian.'],
    [{w:2,set:3},'Satu kerikil di dua kelompok','Nomor 5 satu-satunya yang masuk A dan B sekaligus.','','Dua tiket dari 10 menunjuk nomor 5. Peluang mengenai irisan adalah 20%.']
  ],
  overlap:[
    [{both:10},'Ada 100 siswa','60 suka teh (A) dan 50 suka kopi (B). Sepuluh orang suka keduanya. Hitung yang suka minimal satu.','Buat 20 suka keduanya','Kalau dijumlahkan, 10 orang terhitung dua kali. Kurangi mereka satu kali. Semua 100 orang suka setidaknya satu minuman.'],
    [{both:20},'Selera lebih tumpang tindih','Jumlah penggemar tiap minuman tetap. Sekarang 20 orang masuk dua daftar.','Buat 50 suka keduanya','60 + 50 − 20 = 90 orang suka minimal satu. Sepuluh orang di luar kedua kelompok.'],
    [{both:50},'Semua peminum kopi suka teh','Sekarang tak ada orang yang hanya suka kopi.','','Kelompok kopi seluruhnya ada di dalam kelompok teh. Gabungan tinggal 60 dari 100.']
  ],
  matching:[
    [{size:3,n:100},'Posisi 1, 2, 3','Angka di bawah kartu adalah nomor tempatnya. Lo menang kalau minimal satu kartu sama dengan tempatnya.','Buka ketiga kartu','Cukup satu kecocokan. Misalnya di urutan 3, 2, 1, kartu 2 cocok dengan tempat kedua.'],
    [{act:'open'},'Hasil satu dek','Bandingkan angka di muka tiap kartu dengan angka di bawahnya. Cocok ditandai hijau.','Uji 100 dek lain'],
    [{act:'sim'},'Satu dek dan banyak dek','Kartu di layar tetap milik permainan tadi. Persentase hasil memakai 100 dek baru yang dikocok sendiri-sendiri.','', 'Untuk tiga kartu, 4 dari 6 susunan punya minimal satu kecocokan. Angka dari 100 dek boleh meleset dari 66,67%.']
  ],
  birthdays:[
    [{k:23,t:2,n:1000,heavy:0},'Kelas berisi 23 orang','Kita mencari dua orang atau lebih yang berbagi tanggal lahir. Satu kelas hanya dihitung sekali.','Undi 1.000 kelas','Dengan 23 orang ada 253 pasangan yang bisa cocok. Teori memprediksi sekitar separuh kelas punya kecocokan.'],
    [{act:'run'},'Hasil 1.000 kelas','Bandingkan batang hasil undian dengan peluang dari rumus. Keduanya boleh berselisih sedikit.','Cari tiga yang sama'],
    [{t:3,act:'run'},'Syarat lebih ketat','Tetap 23 orang per kelas, tapi sekarang perlu tiga orang berbagi tanggal.','Naikkan jadi 88 orang','Dua ulang tahun yang sama saja kini belum cukup. Karena itu peluangnya turun tajam.'],
    [{k:88,act:'run'},'Kelas lebih besar','Sekarang setiap kelas berisi 88 orang. Bandingkan dengan saat isinya 23 orang.','','Dengan tiga orang sebagai syarat, 88 adalah ukuran kelas pertama yang memberi peluang teori minimal 50% dalam model 365 tanggal merata.']
  ],
  vector:[
    [{mode:0},'Kenali lima angka','Baris atas adalah data. Tulisan di tengah adalah perintah Python, dan di bawahnya hasil perintah itu.','Tambah 2 ke tiap angka','Python menghitung dari posisi 0. Jadi x[1] mengambil angka kedua, yaitu 3.'],
    [{mode:4},'Lima jawaban','1 menjadi 3, 3 menjadi 5, dan begitu seterusnya.','Jumlahkan data awal','Menambah 2 ke tiap angka tetap menghasilkan lima angka.'],
    [{mode:5},'Satu total','Kita pakai lagi baris asli, yaitu 1, 3, 5, 7, 9.','','Kali ini 1 + 3 + 5 + 7 + 9 menjadi 25. Hasilnya satu angka.']
  ],
  sampling:[
    [{repeat:1,weighted:0},'Tiga tiket A, B, C','Undi dua kali. Tiket pertama dimasukkan lagi sebelum lo mengambil yang kedua.','Ambil dua tiket','Misalnya tiket pertama A. Undian kedua bisa A, B, atau C. Satu dari tiga pilihan mengulang huruf pertama.'],
    [{act:'draw'},'Tiket pertama kembali','Dua huruf di layar adalah satu contoh. Hurufnya boleh sama atau berbeda.','Undi tanpa mengembalikan'],
    [{repeat:0,act:'draw'},'Tiket pertama disimpan','Sekarang hanya tersisa dua pilihan untuk undian kedua. Lihat peluang huruf pertama setelah diambil.','', 'Dua huruf pasti berbeda. Peluang mendapat huruf yang sama dua kali sekarang nol.']
  ],
  sky:[
    [{sky:0},'Semua 100 hari','Satu kotak untuk satu hari. Ada 20 hari hujan. Sekarang lo membuka tirai dan melihat langit mendung.','Pilih pagi mendung','Sebelum tahu cuaca pagi, semua hari bisa dipakai. Bagian yang hujan adalah 20 dari 100, atau 20%.'],
    [{sky:1},'Tinggal 30 hari','Lihat tiga baris teratas. Sisihkan 70 hari lain karena paginya tidak mendung.','Coba pagi tanpa mendung','Dari 30 hari yang cocok, 18 berakhir hujan. Peluang naik dari 20% ke 60% walau jumlah hari hujan yang kita hitung turun.'],
    [{sky:2},'Ganti petunjuknya','Sekarang baca tujuh baris bawah. Hanya dua petak hujan yang tersisa.','','Peluangnya 2 dari 70, sekitar 3%. Baca peluang bersyarat dengan bertanya “dari hari yang cocok, berapa yang hujan?”']
  ],
  family:[
    [{family:0},'Kakak perempuan','P berarti perempuan, L berarti laki-laki. Baca dari kakak ke adik. PL berarti kakak perempuan dan adik laki-laki.','Cukup ada satu P','Dari PP dan PL, hanya PP yang keduanya perempuan. Peluangnya 1 dari 2.'],
    [{family:1},'Ada anak perempuan','Lo belum tahu apakah yang perempuan kakak atau adik. Keluarga LP jadi ikut dihitung.','Temui satu anak acak','PP masih satu, tapi sekarang ada tiga keluarga yang cocok. Peluangnya turun dari 1/2 ke 1/3.'],
    [{family:2},'Yang lo temui perempuan','Pilih keluarga secara acak, lalu undi salah satu anaknya. Di PP, kakak maupun adik bisa memberi petunjuk itu.','','Ada 4 cara bertemu anak perempuan. Dua dari PP, satu dari PL, dan satu dari LP. Peluang kembali ke 2/4 = 1/2.']
  ],
  cards:[
    [{cards:0,replace:0},'Kartu pertama hati','Dalam 52 kartu ada 26 merah, termasuk 13 hati. Simpan kartu pertama. Berapa kartu merah tersisa?','Balik pertanyaannya','Tersisa 25 kartu merah dari 51. Itulah peluang kartu kedua merah setelah yang pertama hati.'],
    [{cards:1,replace:0},'Kartu kedua merah','Sekarang yang lo ketahui hanya warna kartu kedua. Berapa peluang kartu pertama hati?','Kembalikan kartu pertama','Ada 26 pilihan untuk kartu kedua yang merah. Kalau tadi hati, kartu pertama cuma punya 12 pilihan hati. Kalau wajik, ada 13. Rata-ratanya (12 + 13)/(2 × 51) = 25/102.'],
    [{cards:1,replace:1},'Kocok ulang dek lengkap','Setelah dikembalikan, kartu pertama tidak lagi memengaruhi hasil kedua.','','Informasi merah pada kartu kedua tak membantu menebak yang pertama. Peluang hati tetap 13/52 = 1/4.']
  ],
  pebble2:[
    [{given:0,weight:1},'Undi satu dari sembilan','Hijau menunjukkan kelompok A, yaitu nomor 1 sampai 5. Garis putus-putus menandai kelompok B.','Saring yang masuk B','Sebelum tahu apa pun, 5 dari 9 pilihan masuk A.'],
    [{given:1,weight:1},'Tinggal 5, 6, 8, dan 9','Lo diberi tahu bahwa nomor yang keluar masuk B. Nomor mana yang juga masuk A?','Beri 5 satu tiket lagi','Nomor 5 satu-satunya yang memenuhi kedua syarat. Jadi peluang A setelah tahu B adalah 1/4.'],
    [{given:1,weight:2},'Hitung tiket yang lolos','Nomor 5 punya dua tiket. Nomor 6, 8, dan 9 masing-masing satu.','','Masih ada empat nomor, tapi sekarang ada lima tiket. Dua tiket menunjuk 5. Peluangnya jadi 2/5.']
  ],
  screen:[
    [{prior:1,sens:95,spec:95},'Hanya 100 punya kondisi D','Baca kolom positif. Dari 100 orang dengan D, ada 95 yang positif. Dari 9.900 orang tanpa D, ada 495 yang positif juga.','Naikkan jadi 10% punya D','Bersama-sama ada 95 + 495 = 590 hasil positif. Yang benar punya D hanya 95 dari 590, sekitar 16%.'],
    [{prior:10},'Kini 1.000 punya D','Ketepatan tes tetap sama. Kali ini ada 950 positif benar dan 450 positif palsu.','Hilangkan positif palsu','Dari 1.400 orang yang positif, 950 punya D. Peluangnya naik ke sekitar 68% karena kondisi D lebih umum.'],
    [{spec:100},'Semua yang tanpa D negatif','Lihat angka nol di kolom positif untuk kelompok tanpa D.','','Dari 950 hasil positif, semuanya punya D. Ada 50 orang dengan D yang tetap mendapat hasil negatif. Hati-hati memilih kelompok yang dihitung.']
  ],
  mystery:[
    [{prior:50,h:0},'Pilih satu dari dua koin','Koin biasa menghasilkan sisi H separuh waktu. Koin berat sebelah menghasilkan H tiga perempat waktu.','Lihat satu H','Kita sama mungkin mendapat koin mana pun. Belum ada lemparan, jadi peluang koin biasa 50%.'],
    [{h:1},'H lebih sering di koin kedua','Bayangkan tiap koin dilempar 100 kali. Kira-kira 50 H datang dari koin biasa dan 75 H dari koin lain.','Lihat tiga H beruntun','Dari sekitar 125 H, hanya 50 dari koin biasa. Jadi setelah satu H, peluang koin biasa tinggal 40%.'],
    [{h:3},'Tiga kali dengan koin sama','Batang menunjukkan seberapa sering HHH muncul jika kita tahu jenis koinnya.','','Per 64 percobaan tiap koin, rata-rata ada 8 HHH dari koin biasa dan 27 dari koin lain. Bagian koin biasa tinggal 8 dari 35.']
  ],
  unique:[
    [{suspects:2,inn:1,guilty:80},'Dua orang, satu pelaku','Anggap satu orang punya ciri yang disebut saksi. Baris kedua juga memakai kabar bahwa semua orang lain sudah diperiksa dan tidak cocok.','Ubah jadi 101 orang','Dengan satu pesaing saja, kecil peluang dia punya ciri yang sama secara kebetulan.'],
    [{suspects:101},'Sekarang ada 100 pesaing','Jika ciri muncul pada 1 dari 100 orang tak bersalah, masuk akal kalau ada orang lain yang kebetulan cocok.','','Mengetahui satu orang cocok memberi sekitar 44%. Memastikan dia satu-satunya yang cocok menaikkannya ke sekitar 80% dalam cerita ini.']
  ],
  predict:[
    [{h:0,t:0},'Dua pertanyaan berbeda','Pilih koin biasa atau koin berat sebelah dengan peluang sama. Peluang sisi H masing-masing 50% dan 75%.','Lihat H tiga kali','Peluang mendapat koin biasa 50%. Peluang lemparan berikutnya H adalah rata-rata 50% dan 75%, yaitu 62,5%.'],
    [{h:3},'Sesudah HHH','Tiga H membuat koin berat sebelah lebih masuk akal. Apakah peluang H selanjutnya ikut naik?','Tambahkan satu T','Ya. Peluang koin biasa turun ke sekitar 23%, sedangkan peluang H berikutnya naik ke sekitar 69%.'],
    [{t:1},'T berbeda dari H','Sisi T lebih sering keluar pada koin biasa. Sekarang kita punya HHH lalu T.','','Peluang koin biasa naik lagi. Karena itu, prediksi H turun kembali mendekati 50%.']
  ],
  panel:[
    [{judges:3,error:0},'Tiga penilai sepakat','Tanpa gangguan, tiap penilai memutuskan sendiri setelah status kasus ditetapkan. Suara yang sama memberi petunjuk kuat.','Tambahkan gangguan 5%','Dalam model ini setiap orang menghukum 80% dari yang bersalah dan 20% dari yang tak bersalah. Tiga suara bulat mendorong peluang dari 50% ke sekitar 98%.'],
    [{error:5},'Satu gangguan, semua ikut','Dalam 5 dari 100 kasus, satu kesalahan bersama bisa membuat semua orang menghukum siapa pun terdakwanya.','Naikkan jadi 40 penilai','Tiga suara yang sama bisa datang dari satu penyebab bersama. Keyakinan kita turun ke sekitar 90%.'],
    [{judges:40},'Empat puluh suara bulat','Lihat titik di kanan. Bandingkan tingginya dengan garis 50%.','','Hampir mustahil 40 orang sepakat sendiri-sendiri dalam model ini. Kesepakatan bulat kini lebih mungkin akibat gangguan, jadi peluangnya kembali mendekati 50%.']
  ],
  pairs:[
    [{events:0},'Dua lemparan koin','H dan T adalah kedua sisi koin. A berarti lemparan pertama H, B berarti yang kedua H. C berarti kedua sisi sama.','Bandingkan A dan C','HH satu dari empat urutan. Peluang dua H adalah 1/4, tepat 1/2 × 1/2.'],
    [{events:1},'Pertama H dan hasil sama','Jika yang pertama H, pilihan tinggal HH atau HT. C benar pada satu dari dua pilihan.','Pakai ketiga syarat','Mengetahui A saja membuat peluang C tetap 1/2. Begitu juga kalau lo hanya mengetahui B.'],
    [{events:3},'Dua petunjuk sekaligus','Saat A dan B benar, hasilnya pasti HH. C otomatis benar juga.','','Urutan HH masih punya peluang 1/4. Mengalikan tiga angka 1/2 akan memberi 1/8. Bebas berpasangan saja belum cukup.']
  ],
  hidden:[
    [{coin:1},'Koin biasa sudah diketahui','Bandingkan peluang H kedua sebelum dan sesudah tahu yang pertama H.','Sembunyikan jenis koin','Keduanya 50%. Lemparan pertama tidak mengubah kesempatan lemparan kedua.'],
    [{coin:0},'Jenis koin belum diketahui','Satu koin dipilih acak dan dipakai dua kali. Koin biasa memberi H 50%, yang berat sebelah 75%.','','Satu H membuat koin berat sebelah lebih mungkin terpilih. Prediksi H kedua naik dari 62,5% ke 65%.']
  ],
  cry:[
    [{h:50,t:50},'Empat kemungkinan setara','Bayi bisa lapar saja, lelah saja, keduanya, atau tidak keduanya. Pada tiga kemungkinan pertama bayi menangis.','Buat lapar lebih jarang','Di antara tiga kasus menangis, satu memenuhi keduanya. Jika lo sudah tahu dia lapar, lelah tak lagi diperlukan untuk menjelaskan tangisnya.'],
    [{h:10},'Lapar lebih jarang','Sekarang bayangkan 100 bayi. Sekitar 10 lapar, 50 lelah, dan 5 mengalami keduanya.','','Ada sekitar 10 + 50 − 5 = 55 bayi menangis. Lima di antaranya mengalami keduanya. Bagi 5 dengan 55, bukan dengan 100.']
  ],
  reports:[
    [{r:100,negative:0},'Foto hasil kemarin','Hasil pertama positif. Bayangkan petugas mengirim lagi foto yang sama. Berapa banyak tes yang sebenarnya dilakukan?','Lakukan tes baru','Baru satu tes. Peluang D sesudah positif pertama sekitar 16%. Foto kedua membawa informasi yang sama, jadi angkanya tetap.'],
    [{r:0,negative:0},'Positif lagi, dari tes baru','Kali ini dua tes dilakukan terpisah. Dalam tiap kelompok, hasil tes pertama tidak memengaruhi tes kedua.','Ganti hasil kedua jadi negatif','Dua hasil positif yang terpisah lebih sulit muncul secara kebetulan pada orang tanpa D. Peluang D naik dari sekitar 16% ke 78%.'],
    [{negative:1},'Positif lalu negatif','Kedua tes punya tingkat kesalahan yang simetris. Hasil kedua sekarang menentang hasil pertama.','','Dalam contoh ini, bukti negatif menetralkan bukti positif. Peluang kembali ke 1%, sama seperti sebelum ada tes.']
  ],
  host:[
    [{b:50,observed:0},'Monty membuka pintu 2','Lo pilih pintu 1. Jika mobil di 1, Monty mengundi di antara dua kambing. Jika mobil di 3, dia terpaksa membuka 2.','Buat Monty selalu pilih 2 jika bisa','Melihat pintu 2 dibuka dua kali lebih mungkin saat mobil di 3. Dari tiga bagian peluang yang tersisa, dua mengarah ke pintu 3.'],
    [{b:100},'Pintu 2 jadi favorit','Sekarang kalau bisa, Monty pasti membuka pintu 2. Pintu yang lo lihat terbuka masih 2.','Bagaimana jika 3 dibuka?','Monty pasti membuka 2 baik saat mobil di 1 maupun di 3. Kedua kemungkinan sama kuat, jadi pindah dan bertahan masing-masing 50%.'],
    [{observed:1},'Dia terpaksa membuka 3','Kalau Monty bebas memilih, dia pasti buka 2. Kenapa kali ini dia justru buka 3?','','Pintu 2 pasti berisi mobil. Khusus setelah melihat 3 dibuka, pindah pasti menang. Jika semua putaran dihitung, pindah tetap menang 2/3.']
  ],
  extinct:[
    [{t:1},'Satu menit berlalu','Bobo bisa mati, tetap satu, atau membelah jadi dua. Masing-masing punya peluang satu dari tiga.','Maju ke menit 2','Baru satu menit, jadi punah tepat sekarang dan sudah punah sampai sekarang sama-sama berarti Bobo langsung mati.'],
    [{t:2},'Sampai menit kedua','Bedakan yang sudah punah dari awal dan yang baru punah di menit kedua.','Lompat ke menit 100','Sekitar 33% punah di menit pertama. Sekitar 15% lagi punah tepat di menit kedua. Bersama-sama sekitar 48% sudah punah.'],
    [{t:100},'Batas waktu lebih panjang','Baca tinggi titik di ujung kanan. Setiap menit, peluang sudah punah hanya bisa bertambah atau tetap.','','Sekitar 97% sudah punah meski yang baru punah tepat pada menit ke-100 sedikit sekali. Dua angka itu menjawab pertanyaan berbeda.']
  ],
  walk:[
    [{tokens:100,win:50},'Mulai sama kuat','A dan B masing-masing punya 100 token. Tiap ronde, yang kalah memberi satu token ke pemenang. Siapa yang lebih mungkin mengumpulkan 200?','Turunkan peluang per ronde ke 49%','Permainannya simetris. Dengan peluang 50% tiap ronde dan posisi awal sama, A menang seluruh permainan dengan peluang 50%.'],
    [{win:49},'Sedikit kalah tiap ronde','Posisi awal tetap sama. A kini punya peluang 49% memenangi satu ronde. Lihat peluang untuk seluruh permainan.','Naikkan ke 51%','Titiknya hampir menyentuh bawah. A hanya punya peluang sekitar 1,8% meraih semua token. Selisih kecil bekerja berulang kali.'],
    [{win:51},'Keunggulan berbalik','Sekarang A sedikit diunggulkan setiap ronde. Posisi awal masih 100 lawan 100.','','Peluang akhir A sekitar 98,2%. Satu ronde dan seluruh permainan punya peluang yang sangat berbeda.']
  ],
  reverse:[
    [{good:90},'Satu tanda, dua pertanyaan','Dari 90 barang bagus, 9 bertanda. Ada juga 1 barang cacat bertanda. Mana yang dibagi 90, mana yang dibagi 10?','Tambah 810 barang bagus tanpa tanda','Di antara yang bagus, 9/90 bertanda. Di antara yang bertanda, 9/10 bagus. Perhatikan kelompok setelah kata “di antara”.'],
    [{good:900},'Kelompok bertanda tetap','Masih ada 10 barang bertanda. Jumlah barang bagus sudah menjadi 900.','','Peluang bertanda di antara barang bagus turun dari 10% ke 1%. Peluang bagus di antara barang bertanda tetap 90%.']
  ],
  omission:[
    [{subset:0},'Semua 100 kasus','Di contoh rekaan ini, M menandai kasus pembunuhan, G berarti suami pelakunya, dan A berarti ada riwayat kekerasan.','Ambil kasus dengan riwayat A','Lihat baris Semua. Dari 100 kasus M, 20 memenuhi G. Dua baris berikutnya memecah 100 kasus tersebut.'],
    [{subset:1},'Tersisa 18 kasus','Lihat baris dengan riwayat A. Kita masih memakai kasus pembunuhan saja.','Ambil kasus tanpa A','10 dari 18 kasus ini memenuhi G. Menambahkan riwayat A mengubah penyebut dari 100 menjadi 18.'],
    [{subset:2},'Sekarang 82 kasus lain','Jumlah G di baris ini juga 10. Bandingkan 10 dari 82 dengan 10 dari 18.','','Peluangnya turun ke sekitar 12%. Pertahankan semua informasi yang diketahui saat memilih kelompok pembanding.']
  ],
  simpson:[
    [{mix:0,heart:50},'Gabungkan pasien asli','Dari 100 pasien, Hibbert menangani 90 operasi jantung dan Nick hanya 10. Siapa yang lebih sering berhasil secara keseluruhan?','Samakan porsi jadi 50%','Nick unggul 83% lawan 80%. Tapi operasi jantung lebih sulit, dan Hibbert jauh lebih sering mengerjakannya.'],
    [{mix:1},'Beban keduanya sama','Bayangkan tiap dokter mendapat separuh operasi jantung dan separuh kasus melepas plester. Tingkat keberhasilan tiap tindakan tetap.','Bandingkan operasi jantung saja','Sekarang Hibbert unggul sekitar 89% lawan 55%. Yang berubah hanya bagian tiap jenis kasus.'],
    [{heart:100},'Hanya operasi jantung','Dua titik di ujung kanan grafik membandingkan jenis tindakan yang sama.','','Hibbert unggul pada operasi jantung dan juga pada pelepasan plester. Perbedaan campuran kasus menjelaskan pembalikan pada data asli.']
  ],
  days:[
    [{day:0},'Senin terlihat HHH','Pilih acak satu koin biasa atau satu koin yang lebih sering memberi H. HHH lebih mudah keluar pada koin kedua.','Selasa muncul H','Peluang koin biasa turun dari 50% ke sekitar 23%. Kita pakai koin yang sama pada hari Selasa.'],
    [{day:1},'Selasa juga H','Satu H lagi makin mendukung dugaan bahwa koinnya berat sebelah.','Coba Selasa T sebagai gantinya','Peluang koin biasa kini sekitar 16%. Bayangkan mengulang hari Selasa dari kondisi Senin yang sama.'],
    [{day:2},'Selasa versi lain','Kali ini T menggantikan H keempat. Ini dua cerita alternatif, masing-masing hanya empat lemparan.','','T lebih sering muncul pada koin biasa. Peluang koin biasa naik dari sekitar 23% ke 37%.']
  ],
  'family-sim':[
    [{n:100},'Undi 100 keluarga','PP berarti kedua anak perempuan. Baca angka sesudah garis miring. Itu jumlah keluarga yang memenuhi petunjuk masing-masing.','Ulangi dengan 10.000 keluarga'],
    [{n:10000},'Satu sampel yang lebih besar','Pembilang dua baris selalu sama. Yang berbeda adalah berapa keluarga yang lolos.','', 'Kalau kakak harus perempuan, kira-kira separuh keluarga yang lolos adalah PP. Kalau cukup ada satu perempuan, bagian PP sekitar sepertiga.']
  ],
  'monty-sim':[
    [{games:100},'Satu undian, dua strategi','Coba bertahan dan pindah pada 100 lokasi mobil yang sama. Di setiap putaran, tepat satu strategi menang.','Mainkan 10.000 putaran','Bertahan menang jika pilihan pertama tepat. Pindah menang setiap kali pilihan pertama meleset. Kedua jumlah kemenangan harus berjumlah 100.'],
    [{games:10000},'Ulangi lebih banyak','Bandingkan panjang dua batang. Seberapa dekat hasil pindah ke dua dari tiga putaran?','','Pindah biasanya menang hampir dua kali sesering bertahan. Jumlah persisnya berubah tiap kali lo mengundi.']
  ]
}
