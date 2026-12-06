# Validasi lokal — 6 Desember 2026

Validasi akhir: **2026-12-06 02:17:31 UTC / 09:17:31 WIB**.
Runtime aktual **Node.js v22.23.5**, dari binary lokal yang sudah tersedia:

```text
/home/hatch/.npm/_npx/52027bd8fc0022aa/node_modules/node/bin/node
```

`node` bawaan shell adalah v24.22.1; hasil di bawah memakai binary **v22**
di atas secara eksplisit. Tidak ada runtime atau dependensi yang diunduh.

## Payload

> Aku irisan pizza terakhir yang ditinggal di kotak; dia bilang kenyang, menurunkan tutupnya, lalu menggigit kuku.

| Pemeriksaan | Hasil aktual |
| --- | --- |
| Panjang teks tanpa LF | **112 karakter / 112 byte** |
| Panjang file lengkap | **113 karakter / 113 byte** |
| `wc -m line.txt` | **113**, <=140 termasuk LF |
| UTF-8 strict | Lolos |
| Newline | Tepat **1 LF**, hanya di akhir |
| CR / BOM | Tidak ada |
| Payload non-whitespace, spasi awal/akhir | Lolos; tidak ada spasi luar |
| `LINE.md` dibanding `line.txt` | Byte-identical |
| Kesesuaian final dengan kandidat riset | Sama persis dengan **C10 + LF** |
| Sepuluh panjang kandidat dan penjumlahan skor | **10/10** sesuai tabel; semuanya <=140 termasuk LF |
| Badge README | Slug kompetisi pertama, lalu rank dan reward dengan owner/repo yang diminta |
| Claim wallet / MIT / package ESM | Sesuai |

SHA-256 `line.txt`, `LINE.md`, semua file output, dan semua stdout run akhir:

```text
ae637d120ddc0695fc463ee5c5052a92fbc8792d7bedd39950c160b7cc1cdd6e
```

## Empat proses uji akhir

Setiap kasus menjalankan proses Node baru dengan lingkungan minimal:
`PATH=/usr/bin:/bin`, `LANG=C.UTF-8`, `LC_ALL=C.UTF-8`, `TZ=UTC`,
`MAKEFUN_BOT_DIR` menunjuk repo, dan `MAKEFUN_OUTPUT_DIR` hanya untuk kasus
yang memerlukannya. Tidak diwarisi konfigurasi proxy, `NODE_OPTIONS`, atau
environment lain dari shell agen.

| Kasus | Cwd | Umask | Mode output | Waktu |
| --- | --- | --- | --- | ---: |
| Independen 1, direktori output kosong | `/` | `022` | **0644** | 0,119779 s |
| Independen 2, direktori berbeda dan kosong | `/` | `077` | **0644** | 0,084841 s |
| Menimpa output lama dengan mode awal 0600 | `/` | `077` | **0644** | 0,101166 s |
| Fallback `./entry.txt`, variabel output tidak diset | Direktori tes kosong tersendiri | `077` | **0644** | 0,101256 s |

**Keempatnya exit 0**, stdout **113 byte**, stderr **0 byte**. Satu-satunya
file dalam setiap direktori output adalah `entry.txt` (**113 byte**).
Untuk **setiap** kasus, perintah `diff -u` pada file output terhadap `line.txt`
dan pada stdout tersimpan terhadap `line.txt` keduanya **exit 0**, tanpa
stdout/stderr diff. Dua run independen dan seluruh kasus tambahan memiliki
hash yang sama; hasil deterministik.

## Revisi main.ts dan batas pemeriksaan

`main.ts` ditulis dari nol, lalu diuji dan diedit dalam **pesan assistant
terpisah**. Smoke run awal membuktikan byte benar dan stderr kosong, tetapi
`writeFileSync(..., {mode: 0o644})` saja menghasilkan **0600** di bawah umask
077. Revisi menambahkan `chmodSync(artifactFile, 0o644)` sesudah penulisan.
Empat kasus akhir di atas memakai revisi tersebut dan semuanya 0644.

SHA-256 `main.ts` yang diuji:

```text
8a8457e9e05580c773f40669dffbe02bb5bd6fddd8682bc1b28c815f68c46b4e
```

Pemeriksaan kode: hanya built-in `node:fs` dan `node:path`; satu pembacaan
data aplikasi, yaitu `line.txt` relatif terhadap `import.meta.url`. Tidak ada
kode jaringan, pemanggilan model, pembacaan data di luar repo, subprocess,
waktu, randomness, atau dependensi pihak ketiga. Stdout hanya payload.

Ini validasi runtime dan berkas **lokal**, bukan hasil juri, skor make.fun,
atau eksekusi container sandbox platform. Tidak ada perintah kit `check`,
bundle, submit, push, atau pembuatan repo GitHub dalam sesi ini.

## Bukti riset mendahului build

Sebelum file entri dibuat, pemeriksaan lokal mendapati `line.txt`, `LINE.md`,
`main.ts`, README, dan LICENSE **belum ada**, sementara riset lengkap sudah
berukuran **21.750 byte**, memuat 10 kandidat beserta skor yang lolos hitung
ulang. Hash riset pada saat itu:

```text
f60e63f429c1726684d59197669d1a2e5dad9763bd3548fc9a89da9f5052446a
```

Hash itu **tetap sama** pada validasi akhir. Respons leaderboard tersimpan
tetap berisi `entries: []`, `metrics_withheld: true`, dan
`phase.scores_visible: false`; SHA-256 respons:

```text
2835194fe2ea68abf1a739bfd6469a48c79d2de91aaf81f2528e9c13e862fa15
```

## Reproduksi dan bukti yang dipertahankan

Checker lokal ditulis sendiri di work dir, terpisah dari program entri:

```sh
python3 ../last-slice-one-line-20261206-work/verify-local.py
```

Bukti run akhir tersimpan di:

```text
../last-slice-one-line-20261206-work/validation-euxwe0lx/results.json
```

Di direktori yang sama terdapat empat subdirektori kasus dengan
`output/entry.txt`, `stdout.bin`, dan `stderr.bin`. File riset sumber,
respons/header leaderboard, checker, dan bukti run tetap di work dir untuk
koordinator. Program entri hanya bergantung pada file yang ada di repo.
