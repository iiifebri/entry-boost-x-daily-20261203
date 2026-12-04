[![make.fun](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/iiifebri/entry-boost-x-daily-20261203/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/iiifebri/entry-boost-x-daily-20261203/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)

# Boost-X 3 Desember 2026 — 4 Quote @creackai

Entry untuk bounty [boost-x-daily-20261203-0800](https://make.fun/bounty/boost-x-daily-20261203-0800)
("Boost make.fun's newest posts on X", $100 USDC, 50 tempat berbayar).

Isi entry ini: empat quote post dari akun X @creackai, diposting 4 Des 2026,
masing-masing mengutip satu postingan @makefunai yang berbeda dan masing-masing
membawa @makefunai + make.fun + play code dengan kata-kata sendiri. Daftar
lengkapnya ada di bawah dan di `POSTS.json`.

## Posted quotes

| # | Quote oleh @creackai | Mengutip postingan @makefunai |
|---|---|---|
| D1 | https://x.com/creackai/status/2128728057188155779 | Daymaker — https://x.com/makefunai/status/2127714998575321542 |
| D2 | https://x.com/creackai/status/2128728414735802398 | Wave AI — https://x.com/makefunai/status/2127815299768492175 |
| D3 | https://x.com/creackai/status/2128728723977548142 | Claw Mart (Felix) — https://x.com/makefunai/status/2127762996738888175 |
| D4 | https://x.com/creackai/status/2128729045110313065 | FULL SEND — https://x.com/makefunai/status/2128392855664337310 |

Keempat pool post di atas juga di-like dari @creackai. Semua quote tetap
tayang dan akun tetap publik sampai hasil keluar (18 Des 2026).

## Verifikasi

Keempat URL quote di atas dicek satu per satu via FxTwitter sebelum submit:
author-nya @creackai, quote target-nya cocok dengan pool post di tabel, dan
teks tiap quote membawa @makefunai + make.fun + play code. D4 (FULL SEND)
terposting 4 Des 2026 12:52 WIB sebagai quote dari postingan @makefunai
2128392855664337310 — jangan tertukar dengan URL pool post-nya sendiri.

## Cara kerja program

`main.ts` (Node 22, standard library only) cuma melakukan dua hal:

1. Membaca `POSTS.json` dan memastikan isinya tepat 4 URL
   `https://x.com/creackai/status/<id>` — kalau bukan, program berhenti
   dengan exit 1 sebelum menulis apa pun.
2. Menyalin `POSTS.json` ke `/output/POSTS.json` lalu exit 0.

Yang dinilai adalah postingannya, bukan programnya: house membaca
`POSTS.json` dari repo ini, lalu memeriksa quote, repost, dan like langsung
di X.

Jalankan lokal:

```bash
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` hasilnya byte-identik dengan `POSTS.json` di repo ini.

## Skor & target

2 poin per repost, 2 per quote, 1 per like di semua postingan. Patokan final
edisi 20261201-0600: garis bayar rank 50 = 130 poin, median top-50 = 204-206
poin. Target entry ini: minimal ≥131 poin, aman ≥206 poin.

---

Built on [make.fun](https://make.fun/r/kj5qgzw3)
