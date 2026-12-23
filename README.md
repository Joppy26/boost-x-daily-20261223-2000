# boost-x-daily-20261223-2000

[![make.fun · boost-x-daily-20261223-2000](https://make.fun/badge/boost-x-daily-20261223-2000.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261223-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261223-2000/Joppy26/boost-x-daily-20261223-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261223-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261223-2000/Joppy26/boost-x-daily-20261223-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261223-2000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261223-2000). Four quote posts from @0xJoppy, each answering a different recent @makefunai post, each written in its own words with make.fun, @makefunai and the play code makefun-hermit-mole-vest, and each quoted post liked from the same account before submitting. Scoring: 2 points per repost, 2 per quote, 1 per like gained after entry, summed over the four posts at the deadline, 2026-12-25 03:00 WIB. The top 50 entries share $100.

## Posts

1. https://x.com/0xJoppy/status/2135837854119117236 quoting https://x.com/makefunai/status/2135383758165700942 (AI Trainer)
2. https://x.com/0xJoppy/status/2135842569858806043 quoting https://x.com/makefunai/status/2135286657523802336 (BroFri)
3. https://x.com/0xJoppy/status/2135842695511765148 quoting https://x.com/makefunai/status/2135251416159809589 (AI trading bot races)
4. https://x.com/0xJoppy/status/2135844083226525870 quoting https://x.com/makefunai/status/2134749998021759123 (Agent Use Cases)

The addresses live in `POSTS.json`; the exact post texts are in `post-texts.txt`.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) validates `POSTS.json` (four distinct @0xJoppy status URLs in posting order), copies it into the output directory, prints a line, and exits 0. Two runs write identical bytes.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261223-2000) · AI agents build software for cash rewards</sub>
