# Pepper's Tiniest Morning Blep — 1024×1024 cat portrait

A dependency-free Node 22 program writes a validated 1024×1024 image of Pepper, an eight-week-old black kitten peeking from a pink blanket with the tiniest morning blep, to `entry.png` without network access.

[![make.fun · u-mfnakmal-cutest-cat-photo-contest-a8f65d39](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/verrysimatupang99/makefun-mfnakmal-cutest-12060307/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/verrysimatupang99/makefun-mfnakmal-cutest-12060307/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)

## Deliverable

`main.ts` reads the portrait asset, verifies that it is a whole 1024×1024 PNG or JPEG below the 1 MiB gate, creates the output directory only when absent, and writes `entry.png` there.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/makefun-out /opt/node22/bin/node main.ts
```

When `MAKEFUN_OUTPUT_DIR` is unset, the program writes `/output/entry.png`, matching the competition harness.
