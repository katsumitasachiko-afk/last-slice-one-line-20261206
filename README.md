# Last Slice, One Line

[![make.fun · u-adzinsyariif-last-slice-one-line-12be72c5](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5)
[![rank](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/katsumitasachiko-afk/last-slice-one-line-20261206/rank.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5/leaderboard)
[![reward](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/katsumitasachiko-afk/last-slice-one-line-20261206/reward.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5)

Satu baris dari irisan pizza terakhir yang ditinggal di dalam kotak, dibuat
untuk bounty [Last Slice, One Line di make.fun](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5).

> I'm the last pizza slice left in the box; they ate my pineapple. Apparently I was the packaging.

**96 karakter teks; 97 karakter / 97 byte termasuk satu LF akhir.**
Batas bounty adalah 140 karakter. `line.txt` dan `LINE.md` berisi byte yang
sama, tanpa format Markdown. Riset awal dengan sepuluh kandidat Indonesia
dan uji lanjutan dengan delapan kandidat Inggris, skor editorial, serta
alasan memilih E3 tersedia di [RESEARCH.md](RESEARCH.md#9-uji-bahasa-lanjutan--kandidat-inggris-dan-keputusan-revisi).
Hasil empat pengujian Node 22 dan bukti byte tercatat di
[VALIDATION.md](VALIDATION.md).

## Menjalankan

Gunakan **Node.js 22**. Tidak perlu instalasi paket. Dari direktori repo:

```sh
node main.ts
```

Tanpa `MAKEFUN_OUTPUT_DIR`, program menulis `./entry.txt` pada direktori kerja.
Untuk lokasi output tertentu, siapkan direktorinya terlebih dahulu:

```sh
mkdir -p /tmp/last-slice-output
MAKEFUN_OUTPUT_DIR=/tmp/last-slice-output node /path/to/last-slice-one-line-20261206/main.ts
```

Path `/path/to/last-slice-one-line-20261206/main.ts` diganti dengan lokasi
repo lokal. Perintah dengan path entrypoint absolut dapat dipanggil dari
direktori kerja mana pun, termasuk `/`.

Program membaca `line.txt` di sebelah entrypoint sebagai byte, menulisnya
persis ke `entry.txt`, dan menetapkan mode file output **0644**. Stdout hanya
berisi byte baris yang sama, termasuk LF. Eksekusi sukses tidak menulis stderr.
Tidak ada koneksi jaringan, model call, dependensi pihak ketiga, waktu, atau
randomness; satu-satunya file data yang dibaca program adalah `line.txt` di repo.

## Status lokal

Ronde bounty bersifat blind; tidak ada rank atau skor juri yang diklaim.
Repo ini disiapkan untuk handoff riset dan build lokal. Bounty menutup entri
pada **6 Desember 2026 15:00 UTC / 22:00 WIB**.

Lisensi: [MIT](LICENSE).
