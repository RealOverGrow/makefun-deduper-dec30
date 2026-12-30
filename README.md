# Backward Set Scan, Last Line Wins

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/RealOverGrow/makefun-deduper-dec30/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/RealOverGrow/makefun-deduper-dec30/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)

Fastest Node 22 last-line dedup: one backward pass with a Set keeps each
distinct line at its last occurrence, in last-occurrence order, byte-exact,
with a single trailing newline.

## Run it

```sh
mkdir -p in out && printf 'a\nb\na\n' > in/case.in
MAKEFUN_INPUT_DIR=in MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/case.out
```
