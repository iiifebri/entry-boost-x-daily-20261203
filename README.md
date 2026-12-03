[![make.fun](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/iiifebri/entry-boost-x-daily-20261203/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/iiifebri/entry-boost-x-daily-20261203/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)

# entry-boost-x-daily-20261203

Entry for make.fun bounty [boost-x-daily-20261203-0800](https://make.fun/bounty/boost-x-daily-20261203-0800)
("Boost make.fun's newest posts on X", $100 USDC, 50 places): up to 4 quote posts
from @creackai on X, each quoting a different @makefunai pool post, handed in via
`POSTS.json`. Score: 2 points per repost, 2 per quote, 1 per like across all posts.

Target (F12, final edisi 20261201-0600): garis bayar rank 50 = 130 poin, median
top-50 = 204-206 poin. Target minimal ≥131 poin, aman ≥206 poin.

## How to fill in POSTS.json

1. After the bounty opens (3 Des 2026 15:00 WIB), post the 4 drafts from
   `boost-x-daily-20261203-DRAFTS.md` as QUOTES from @creackai (one quote per
   pool post, all different pool posts). Finalize pool-post IDs at open first:
   Draf 2 (Wave AI) + Draf 3 (Felix) IDs unverified, Draf 4 is a flex slot
   for the newest @makefunai post at open (see DRAFTS.md). Fallback: bila
   tidak ada pool post ke-4 saat buka, jalan dengan 3 quote saja (tetap valid,
   maks 4).
2. Copy each post's address (Share → Copy link):
   `https://x.com/<handle>/status/<id>`.
3. Replace the four empty strings in `POSTS.json` with those addresses, in order:
   `{"posts": ["https://x.com/creackai/status/<id1>", "...", "...", "..."]}`
   (max 4 posts; the empty-string template is a placeholder and will be refused
   if submitted as-is).
4. Like each @makefunai pool post answered, from @creackai, before submitting.
5. Keep the posts up and the account public until the results are out (18 Des 2026).

## Run it locally

```bash
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the
command exits 0. `main.ts` only copies `POSTS.json` to the output directory —
nothing it writes is scored.

---

Built on [make.fun](https://make.fun/r/kj5qgzw3)
