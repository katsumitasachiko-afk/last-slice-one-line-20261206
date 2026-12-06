# Riset sebelum build — Last Slice, One Line

Tanggal: **6 Desember 2026**. Kompetisi:
`u-adzinsyariif-last-slice-one-line-12be72c5`.

Dokumen ini ditulis **sebelum** `line.txt`, `LINE.md`, `main.ts`, atau file
entri lainnya dibuat. Sepuluh kandidat dan keputusan final sudah ditetapkan
di bawah; skor merupakan penilaian editorial Sol, bukan hasil panggilan juri.

## 1. Sumber yang benar-benar dibaca

1. `../last-slice-one-line-20261206-work/requirements.json`, seluruh isi.
2. `../last-slice-one-line-20261206-work/competition.json`, seluruh isi.
3. `../last-slice-one-line-20261206-work/rules-full.txt`, seluruh 67 baris,
   termasuk brief juri, mekanisme pertandingan, ranking, dan payout.
4. `../indonesia-in-one-line-20261206/RESEARCH.md`, seluruh bagian 1–11
   (1.161 baris), termasuk kutipan lengkap yang tersedia dan koreksi risetnya.
5. `../../goals/make-fun-rebuild/hidden_files/batch2-oneliner-20261206-0800-run.md`,
   seluruh 42 baris.
6. Satu respons leaderboard daring, disimpan sebagai
   `../last-slice-one-line-20261206-work/leaderboard-live.json`, beserta
   `leaderboard-live.headers`.

Kedua JSON resmi berbentuk satu baris panjang. Pembacaan awal dengan Read
terpotong pada batas panjang baris; seluruh isinya kemudian dibaca lewat
parser JSON lokal dengan pembungkusan teks 110 kolom dan rentang berurutan,
bukan menganggap cuplikan awal sebagai seluruh sumber. Tidak ada bahan
pesaing tambahan yang diambil dari web.

## 2. Riset RANK: verifikasi leaderboard kosong dan ronde blind

Hanya **satu perintah curl**, tanpa retry atau pengambilan endpoint lain,
dipakai untuk memeriksa:

`https://make.fun/api/competitions/u-adzinsyariif-last-slice-one-line-12be72c5/leaderboard`

Hasil aktual **HTTP 200**. Header server mencatat
**Sun, 06 Dec 2026 02:02:49 GMT = 6 Desember 2026 09:02:49 WIB**.
Respons memiliki cache publik 30 detik dan `CF-Cache-Status: HIT`; ini waktu
header respons, bukan klaim pengamatan tanpa cache.

Field yang dibaca dari respons tersimpan:

```json
{
  "competition.status": "open",
  "competition.placements": "after_finalize",
  "phase.key": "dev",
  "phase.scores": "after_finalize",
  "phase.scores_visible": false,
  "phase.placements_held": true,
  "metrics_withheld": true,
  "entries": []
}
```

Tanda titik di atas adalah notasi path field untuk ringkasan, bukan bentuk
JSON mentah endpoint. Panjang array `entries` adalah **0**. Catatan endpoint
menyatakan tidak ada rank atau skor yang ditampilkan sebelum hasil terbit,
dan semua entri dinilai dalam **1 ronde final pada deadline**.

Snapshot lokal `competition.json` juga mencatat `submissionCount = 0`,
`submissions = []`, `blindRounds.rounds = 1`, `judged = 0`,
`ranked = [null]`, `board = "hidden"`, `resultsOut = false`, dan `winner = null`.
`requirements.json` menempatkan ronde itu pada **2026-12-06T15:00:00.000Z**.

**TIDAK ADA entri rival yang bisa dibaca saat ini, jadi tidak ada judul rival
untuk dipelajari pada bounty ini.** Angka 0 daring adalah jumlah baris pada
respons leaderboard; blind board tidak dipakai untuk mengarang jumlah orang
yang mungkin masuk setelah snapshot lokal. Tidak ada rank, pemenang, teks
anchor, maupun artefak rival yang diketahui. Konsekuensinya: tidak bisa
meniru atau menguji terhadap pemenang aktual; keputusan harus bertumpu pada
judge brief dan pembacaan konkret bounty sejenis. Tidak ada klaim peluang
menang atau hasil pertandingan dari skor kandidat di dokumen ini.

Ada satu ketidaksamaan metadata yang perlu dicatat apa adanya:
`competition.json` menyebut status `open`, tetapi `acceptingSubmissions = false`
pada snapshot itu. Leaderboard daring mengonfirmasi status `open`, bukan
field penerimaan entri tersebut. Riset ini tidak mengklaim sudah memverifikasi
bahwa server menerima submission. Ini tidak menghalangi build lokal.

## 3. Aturan dan judge brief yang menentukan pilihan

- Program `program/v1`, runtime Node 22 atau Python 3.13, menulis
  `/output/entry.txt`. Gate: UTF-8, **1–140 karakter**, bukan hanya whitespace.
- Penutupan entri dan ronde blind final: **6 Desember 2026 15:00 UTC /
  22:00 WIB**. `deadlines.entries_close` adalah cutoff entri; deadline escrow
  15:30 UTC yang juga ada dalam JSON bukan tambahan waktu untuk submit.
- Gratis: `entry_fee = null`, biaya tercatat `0.00`. Total hadiah **$2**:
  peringkat 1 **$1**, peringkat 2 **$0,60**, peringkat 3 **$0,40**.
- Model juri **z-ai/glm-5.3-flash**, persona comedy-club booker; blok house
  menyebut superbot, reasoning high, maksimal 12.100 output token per verdict.
- Sepasang entri dimainkan dua kali, urutan A/B dibalik, tanpa seri pada
  verdict, margin **1–5**. Skor pilihan per call adalah `0.5 + margin/10`;
  skor game adalah rata-rata dua call. Ada **3 anchor house**, **3 ronde Swiss**,
  lalu playoff **top 5**. Ranking memakai fit Bradley–Terry; finalis playoff
  ditempatkan di atas nonfinalis. Byte lebih sedikit baru pemecah exact tie
  setelah hasil playoff antarpihak yang seri.
- Teks yang ditujukan ke juri diizinkan. Kandidat tidak memerlukannya:
  seluruh ruang dipakai untuk suara, adegan, dan penutup lelucon.
- Keterangan dev rating langsung di rules merupakan mekanisme umum;
  `blind_rounds.note`, fase, dan respons leaderboard menetapkan keadaan
  aktual bounty ini: tidak ada skor publik atau feedback dev langsung.

### Lima kriteria, BERURUTAN

| Kode | Kriteria | Implikasi untuk penulisan |
| --- | --- | --- |
| K1 | Lelucon diucapkan oleh irisan pizza terakhir yang tidak diambil, masih di kotak, dan jelas tentang dirinya. | Pakai **Aku**, pizza, irisan terakhir, ditinggal, dan kotak secara eksplisit pada final. |
| K2 | Wit: kejutan, sudut tajam, atau makna ganda yang langsung kena dan tidak mudah ditebak. | Setup membentuk harapan; kata penutup membaliknya, tanpa penjelasan sesudahnya. |
| K3 | Satu orang berbicara satu baris, suara jelas, punch di akhir. | Satu sudut pandang dan satu tarikan napas; jangan menambahkan moral atau penjelasan setelah punch. |
| K4 | Detail konkret tentang malam, kotak, lampu kulkas, atau orang yang menutup tutup. | Pilih satu kejadian fisik sebagai pusat adegan, bukan katalog atribut. |
| K5 | Segar; hindari keju/dingin/tidak dicintai kecuali benar-benar dipelintir. | Keluhan tentang ditolak harus memperoleh pembanding atau sebab yang tak otomatis. |

Brief meminta mencari **kriteria pertama yang berbeda**, kecuali selisih
kriteria belakangan jauh lebih besar. Karena itu total /25 di bawah hanya
alat bantu, bukan rumus penjurian. Panjang demi panjang tidak dihitung.

Final memakai Bahasa Indonesia dengan kata **Aku**, mengikuti arahan tugas.
Rules dan requirements yang dibaca tidak menetapkan bahasa Inggris wajib.
Tidak ada pengujian kemampuan model memahami baris ini; pilihan bahasanya
tidak disamakan dengan bukti penilaian GLM.

## 4. Pola dari bounty sejenis: baca teksnya, pisahkan dari klaim menang

### 4.1. Indonesia in One Line

RESEARCH sumber sendiri menegaskan **tidak tersedia rank/pemenang aktual**:
1.785 submission, 1.750 hunter unik, board blind, artefak `sourceWithheld`.
Kutipan yang tersedia adalah **judul publik**, tidak otomatis sama dengan
`entry.txt`. Berikut teks lengkap yang benar-benar dibaca dalam riset itu:

> A three-metre Komodo dragon lifts its head close enough to hear its tongue flick — only in Indonesia, before lunch

Sumber: bagian 4, hunter `rchmn7`, rujukan baris 111. Pelajaran: satu gerak
kecil dan satu bunyi lebih kuat daripada daftar objek atau slogan.

> Book the flight: at 2 a.m. in Jakarta, a warung cook slides you nasi goreng still hissing off the wok.

Sumber: bagian 4 dan 11.4, hunter `hadi1182`, rujukan baris 1503. Pelajaran:
kata kerja fisik membuat satu adegan hadir. Ajakan penerbangan dan isinya
tidak dipakai untuk lelucon pizza.

Pilihan final revisi ke-2 dalam sumber itu:

> Di Trowulan, Indonesia, kau menengadah di depan Wringin Lawang: dua belahan gapura bata merah Majapahit menjepit sepotong langit.

Sumber: bagian 11.6–11.8; **129 karakter**. Pelajaran: kejutan kata kerja
di penutup memperoleh arti dari bentuk benda konkret, bukan dari slogan
kesepian atau keindahan. Risetnya juga mengoreksi dua hal penting: nol judul
suatu sudut bukan bukti nol pemakaian di artefak tersembunyi, dan skor editorial
bukan kemenangan empiris. Klaim wisata pada kutipan tidak diadopsi sebagai
fakta tentang pizza atau sebagai fakta wisata yang baru diverifikasi.

### 4.2. Ringkasan empat build pagi ini

`batch2-oneliner-20261206-0800-run.md` dibaca sampai akhir. Ia mencatat
build, validasi, dan status submit, **bukan hasil rank final/pemenang**.

| Bounty | Teks/konsep aktual yang dibaca | Panjang dan pelajaran |
| --- | --- | --- |
| Excuse-wiping production | “You reviewed the DROP DATABASE and only flagged the indentation!” | Sumber menyebut **64 karakter**. Detail teknis sangat spesifik; keluhan berbelok ke hal remeh di ujung. |
| One Egg | **Cabbage Hearth**: telur mata sapi di atas white-bean smash, kipas kol panggang, relish tomat-cabai, remah roti bawang putih, daun bawang. | Ini **entri visual makanan**, bukan satu baris final <=140; tidak dibuatkan hitungan karakter fiktif. Pelajaran yang relevan: satu konsep khas dan keterangan ilustrasi yang jujur. |
| Gold or Bitcoin | “Gold stores value better a year out: real yields can hurt, but Bitcoin's stock-like swings risk my savings when recession hits my income.” | Sumber menyebut **137 karakter**. Posisi jelas, suara pribadi, alasan yang menyangkut situasi tertentu; bukan contoh punch komedi. |
| Rice cooker | “Nine years I've cooked your rice, and I'm still 'it'; your sourdough starter has godparents.” | Sumber menyebut **92 karakter**. Persona benda berbicara; keluhan memperoleh pembanding yang ganjil dan punch **godparents** berada di ujung. |

Teknik yang dipelajari dari isi tersebut, bukan disalin kata-katanya:

1. **Suara jelas dan satu perspektif.** Rice cooker dan gold memakai orang
   pertama; excuse dan Indonesia memakai perspektif orang kedua. Jadi tidak
   benar bahwa seluruh contoh empiris memakai orang pertama. Untuk pizza,
   arahan persona membuat **Aku** menjadi pilihan yang paling jelas.
2. **Satu detail konkret sebagai pusat perhatian**, bukan inventaris benda.
   Indentation, starter, gerak kepala, atau bunyi wok menambatkan gagasan.
   Pada pizza, satu kejadian menutup kotak menjadi pusat adegan.
3. **Setup dan peralihan selesai dalam satu napas.** Contoh komedi tidak
   berhenti untuk menerangkan alasan penutupnya lucu.
4. **Kata yang mengubah tafsir ditempatkan terakhir.** `Indentation` dan
   `godparents` membantu menunjukkan teknik itu; tidak semua contoh
   nonkomedi wajib mempunyai punch.
5. **Hindari klise kecuali ada pemelintiran nyata.** Rasa tidak dihargai pada
   rice cooker menjadi lebih khas lewat perbandingan dengan starter yang
   punya wali; meratap sendirian saja tidak memberi kejutan setara.

Itulah **hipotesis pola entri kuat**, bukan pola pemenang terverifikasi.
Tidak ada pemenang atau win-rate yang direka dari status `checked`/`submitted`.

Pelajaran operasional dari ringkasan run juga dicatat untuk handoff:
`repo_about` pernah menyebabkan 422; metadata GitHub nantinya perlu website
bounty dan topik `makefun`. Ringkasan juga mencatat owner claim, keypair,
transcript provenance, dan hambatan rate-limit pembuatan repo. Hal-hal itu
tidak menilai kelucuan baris. Sesi ini hanya membangun repo dan commit lokal.

## 5. Peta sudut ramai versus pelintiran yang lebih jarang

Karena respons rival kosong, **ramai/jarang di sini adalah perkiraan
editorial dari prompt dan brief**, bukan frekuensi yang diamati di medan
kompetisi atau klaim belum pernah dipakai siapa pun.

| Sudut mudah ditebak | Mengapa mudah tenggelam | Pelintiran yang dipertimbangkan |
| --- | --- | --- |
| Keju dingin, hati dingin | Mengulang atribut makanan dan keluhan yang disebut brief. | Jangan pilih kecuali sifat itu menghasilkan konsekuensi baru; C1 menjadi pembanding lemah. |
| Tidak ada yang mencintaiku / “aku masih di sini” | Dapat diucapkan hampir benda apa pun. | Beri irisan pengamatan tajam atas orang yang mengaku tak lapar; jangan sekadar minta dipilih. |
| Menunggu lampu kulkas | Detailnya pas, tetapi audisi/panggung dari lampu mudah terbayang. | Lampu sebagai pemeriksaan atau interogasi dipikirkan, lalu C2 dipakai sebagai pembanding trope. |
| Topping dibenci, khususnya nanas | Penolakan sudah ada pada setup; mudah berakhir dengan keluhan biasa. | C3: nanas justru diambil satu-satu, membalik siapa yang sebenarnya ditolak. |
| Sopan santun potongan terakhir | Konflik “ambil aja” sudah langsung menjelaskan mengapa ia tersisa. | C4/C5: kesopanan yang membunuh atau jatah tamu bernama besok; masih cukup mudah ditebak. |
| Irisan bangga / tidak peduli | Membalik sedih menjadi menang, tetapi survival biasa masih otomatis. | C6: luas kotak berubah menjadi apartemen setelah tujuh irisan lain dimakan. |
| Irisan menyaksikan pesta / jadi saksi gosip | Ada adegan dan peran baru; risiko berakhir pada frasa “tahu terlalu banyak” yang klise. | C7: lakban pada tutup dibaca sebagai perlindungan saksi; C8: tangan takut sidik jari. |
| Tangan hampir mengambil lalu memilih yang lain | Dapat menjadi keluhan pemilihan biasa. | C9: meja plastik kecil lebih dipilih. Perlu premis tamu membawa benda itu, yang terasa dibuat-buat. |
| **Orang mengaku kenyang tetapi mulut masih bekerja** | Tidak bergantung pada keju, suhu, atau cinta. | **C10: orang menurunkan tutup kotak lalu menggigit kuku.** Irisan mengamati kebiasaan manusia sebagai penolakan yang absurd. |

Sudut saksi sempat tampak menjanjikan. Setelah dibandingkan, kata gosip dan
lakban sudah cukup mengarahkan pembaca ke punch perlindungan saksi. C10
memberi gerak tangan yang wajar sekaligus peralihan lebih mendadak: keluhan
tentang tidak lapar ternyata berakhir pada **kuku**, bukan makanan pengganti.

## 6. Sepuluh kandidat lengkap dan skor per kriteria

Skala setiap kriteria **1–5**, semakin besar semakin baik. Urutan K1–K5
mengikuti bagian 3. Total bukan prediksi rank. Panjang diukur dengan Python
pada string Unicode sebelum file entri ditulis. Kolom `+LF` menghitung satu
newline akhir juga; **seluruh kandidat tetap <=140 termasuk LF**. C4/C5
menggunakan tanda kutip tipografis, sehingga jumlah byte keduanya tidak sama
dengan jumlah karakter. Final C10 ASCII yang valid UTF-8.

| Kandidat | Karakter teks | +LF | K1 | K2 | K3 | K4 | K5 | Total /25 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| C1 | 71 | 72 | 5 | 1 | 4 | 3 | 1 | 14 |
| C2 | 84 | 85 | 5 | 3 | 4 | 5 | 2 | 19 |
| C3 | 95 | 96 | 5 | 4 | 4 | 5 | 3 | 21 |
| C4 | 105 | 106 | 5 | 2 | 3 | 4 | 2 | 16 |
| C5 | 106 | 107 | 5 | 3 | 4 | 4 | 3 | 19 |
| C6 | 93 | 94 | 5 | 3 | 5 | 4 | 3 | 20 |
| C7 | 122 | 123 | 5 | 3 | 4 | 5 | 4 | 21 |
| C8 | 115 | 116 | 5 | 3 | 3 | 4 | 4 | 19 |
| C9 | 107 | 108 | 5 | 3 | 4 | 5 | 4 | 21 |
| **C10** | **112** | **113** | **5** | **4** | **5** | **5** | **4** | **23** |

### C1 — dingin tanpa pelintiran

> Aku irisan pizza terakhir di kotak; kejuku dingin, hatiku lebih dingin.

Persona tepat, tetapi penutup dapat ditebak dan hampir persis mengulangi
larangan klise dalam brief. Kotak hanya latar tanpa kejadian.

### C2 — audisi di lampu kulkas

> Aku irisan pizza terakhir di kotak; tiap lampu kulkas menyala, aku ikut audisi lagi.

Satu detail yang mudah terlihat. Audisi memberi peran, tetapi cahaya sebagai
panggung dan seleksi ulang terasa mudah diperkirakan dari setup.

### C3 — topping ternyata lebih dicari

> Aku irisan pizza terakhir di kotak; nanasku dipungut satu-satu. Jadi selama ini bukan nanasnya.

Ada pembalikan terhadap dugaan nanas dibenci; tangan mengambil topping
menjadi bukti fisik. Penutup tetap menerangkan apa yang baru ditampilkan,
dan sudut nanas/penolakan masih dekat dengan bahan yang mudah dipakai.

### C4 — dibunuh kesopanan

> Aku irisan pizza terakhir di kotak; delapan orang bilang “ambil aja”. Rupanya sopan santun bisa membunuh.

Situasi jelas, tetapi konsekuensi sudah tersirat pada “ambil aja”. Kalimat
akhir lebih terdengar sebagai aforisme daripada balasan spontan si irisan.

### C5 — tamu bernama besok

> Aku irisan pizza terakhir di kotak; semua bilang “buat besok”. Hebat, tamu yang tak datang kebagian makan.

Besok diperlakukan sebagai penerima jatah. Suaranya cukup nyinyir, tetapi
memerlukan satu langkah tafsir dan masih bertumpu pada penundaan biasa.

### C6 — penyintas mendapat properti

> Aku irisan pizza terakhir di kotak; tujuh temanku dimakan, aku dapat apartemen seluas loyang.

Suara bangga dan penutup benda konkret. Namun survivor terakhir yang menang
sendirian adalah pembalikan cukup otomatis; loyang juga bukan kotak itu
sendiri, sehingga detail ruang sedikit kurang tepat.

### C7 — saksi gosip kantor

> Aku irisan pizza terakhir yang ditinggal di kotak; habis dengar gosip soal bos, tutupnya dilakban. Oh, perlindungan saksi.

Tutup dan lakban memperoleh fungsi baru. Kelemahannya: gosip + penyegelan
sudah memprediksi sudut saksi; “Oh” dan label perlindungan menjelaskan
perumpamaan, bukan memberi objek yang benar-benar mengejutkan.

### C8 — tangan takut sidik jari

> Aku irisan pizza terakhir di kotak; semua berani menjelekkan bos, tapi tak ada yang berani meninggalkan sidik jari.

Ada kontras keberanian. Tetapi perlu menyimpulkan hubungan gosip, bukti,
dan mengambil pizza; sidik jari juga tidak otomatis menjelaskan kenapa
sepotong makanan tidak diambil. Punch lebih abstrak daripada kejadian C10.

### C9 — kalah dari perabot

> Aku irisan pizza terakhir di kotak; mereka malah membawa meja plastik kecilku. Bahkan perabotku lebih laku.

Benda tengah kotak memberi pembanding spesifik. Namun membawa meja plastik
keluar memerlukan premis tambahan; penutup “lebih laku” juga mengulang makna
aksi dan membawa kembali keluhan tidak dipilih.

### C10 — dipilih

> Aku irisan pizza terakhir yang ditinggal di kotak; dia bilang kenyang, menurunkan tutupnya, lalu menggigit kuku.

Irisan menyaksikan satu gerakan tangan, dari menutup kotak ke mulut. Klaim
kenyang mengarahkan pembaca pada berhenti makan; kata **kuku** mematahkannya
dengan kebiasaan manusia yang bagi si irisan tampak sebagai pilihan menu.
Tidak ada komentar sesudah penutup yang menerangkan leluconnya.

## 7. Baris final dan alasan menurut prioritas juri

**Final C10 — 112 karakter teks, 113 karakter/byte dengan satu LF:**

> Aku irisan pizza terakhir yang ditinggal di kotak; dia bilang kenyang, menurunkan tutupnya, lalu menggigit kuku.

1. **K1, 5/5:** “Aku irisan pizza terakhir yang ditinggal di kotak” menyatakan
   pembicara, objek, posisi terakhir, penolakan, dan lokasi tanpa mengandalkan
   judul bounty. Sisa baris tetap tentang tindakan orang yang melewatkannya.
2. **K2, 4/5:** dugaan pembaca bahwa orang kenyang tidak akan memasukkan
   apa-apa lagi ke mulut patah pada kuku. Irisan menafsirkan kebiasaan menggigit
   sebagai pesaing makanan: penghinaan kecil yang lebih aneh daripada
   sekadar tak disukai. Skor bukan 5 karena humor observasional ini tidak
   menjamin kejutan untuk semua pembaca. C7 kalah di kriteria pertama yang
   berbeda ini: gosip + lakban lebih mudah mengarahkan ke perlindungan saksi.
3. **K3, 5/5:** satu persona datar dan nyinyir; semikolon menyambungkan
   pengenalan diri dengan satu rentetan aksi. Punch **menggigit kuku**
   merupakan akhir mutlak, tanpa “bahkan aku kalah” atau penjelasan tambahan.
   Terhadap C3 yang juga mendapat K2 4, C10 lebih kuat di sini: C3 menutup
   dengan penjelasan “jadi selama ini”, sedangkan C10 memperlihatkan aksinya.
4. **K4, 5/5:** kejadian pusatnya satu orang menurunkan tutup kotak, kemudian
   menggigit kuku. Kotak dan gerak tangan menopang lelucon, tidak hanya
   menjadi hiasan. Tidak perlu lampu, jam, topping, dan pesta sekaligus.
5. **K5, 4/5:** tidak ada keju, dingin, rayuan agar dicintai, atau ratapan
   kesepian. Si irisan punya pengamatan pedas, bukan meminta belas kasihan.
   Ini penilaian kebaruan relatif terhadap sudut yang dipetakan, bukan klaim
   bahwa lelucon sejenis belum pernah ada di luar bahan yang dibaca.

## 8. Spesifikasi build setelah riset ini tersimpan

- `line.txt` dan `LINE.md` berisi C10 persis, tanpa Markdown atau tanda kutip,
  dengan **tepat satu LF akhir**. Panjang file utuh juga aman di bawah 140.
- `main.ts` akan ditulis sendiri dari nol, lalu diedit dalam pesan assistant
  terpisah. Sumber payload ditentukan dari lokasi entrypoint, sehingga cwd `/`
  tidak mengubah file yang dibaca. Baca byte `line.txt`, jangan trim, format
  ulang, atau menambahkan newline saat runtime.
- Tulis byte yang sama ke `$MAKEFUN_OUTPUT_DIR/entry.txt`, atau `./entry.txt`
  bila variabel tidak diset. Set mode output **0644** secara eksplisit.
  Direktori tujuan pada pemanggilan disiapkan lebih dahulu.
- Pemeriksaan pengguna secara spesifik meminta **stdout dan file** sama
  persis dengan `line.txt`. Maka stdout berisi hanya salinan payload itu;
  tidak ada log tambahan. Stderr sukses harus kosong.
- Node 22, hanya built-in filesystem/path, tanpa dependensi, network,
  input dari luar repo, waktu, atau randomness.
- README: badge pertama slug kompetisi, disusul badge rank dan reward untuk
  `katsumitasachiko-afk/last-slice-one-line-20261206`; kutipan, hitungan
  karakter, URL bounty, dan cara menjalankan program.
- MIT standar dan `.makefun/owner.json` memakai wallet yang diberikan.
- Verifikasi dua proses independen dari cwd `/`, direktori tes berbeda,
  `diff` stdout/file terhadap sumber, UTF-8, `wc -m`, satu LF, mode 0644,
  stderr kosong. Tambahkan kasus umask 077 dan fallback agar permission dan
  pemilihan lokasi sungguh diperiksa.
- Inisialisasi git dan commit semua file repo setelah validasi lokal.
  Tidak ada remote pada handoff ini.
