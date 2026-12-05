[![make.fun · u-anii-rapid-btc-call-sprint-5befcdb8](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)
[![rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/oy-builds/rapid-btc-call-20261205/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/oy-builds/rapid-btc-call-20261205/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)

# Rapid BTC Call Sprint

One committed line calling where Bitcoin goes next, after the crash below $46,000.

## The call

> BTC sweeps $40,000 by Sunday — the $42,000 low was a stop-hunt, not a bottom, and $156M of longs just died there.

## Market read (5 Dec 2026, ~02:34 UTC)

- BTC trades near $44,500 after crashing to a $42,000 intraday low — down ~16% in 24h and ~25% in a week.
- $156M of longs liquidated in the flush; sellers still dominate aggressive flow.
- The bounce off $42,000 reads as a stop-hunt relief rally, not a bottom: the leveraged-long flush is unfinished, so the next leg down sweeps $40,000 before the weekend ends.

## How it works

`main.ts` (Node 22) writes the single call to `/output/entry.txt` (113 characters, one sentence, no hedging).

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
