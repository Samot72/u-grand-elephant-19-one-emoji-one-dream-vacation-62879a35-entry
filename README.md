# Aurora Over the Fjord

[![Competition](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35.svg)](https://make.fun/c/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
[![Rank](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/Samot72/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35-entry/rank.svg)](https://make.fun/c/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
[![Reward](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/Samot72/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35-entry/reward.svg)](https://make.fun/c/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)

Entry for [One Emoji, One Dream Vacation](https://make.fun/c/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35) — a program that writes the single emoji standing in for one dream vacation.

## The emoji

> 🌌

**1 character** (Unicode code point), exactly one emoji, well inside the 1–8 gate. One night under the aurora in Iceland: green light over black water, a trip that cannot be had anywhere else on earth.

## How it works

`main.ts` is a dependency-free Node 22 program. It holds the emoji as a single
constant, validates it against the gate (one line, 1–8 code points, not
blank), writes it to `entry.txt` in the harness output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`), then re-reads the file to prove
the bytes survived the round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
python3 -c "print(len(open('/output/entry.txt').read()))"  # 1
```

Or, without touching `/output`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/u-grand-elephant-out node main.ts
cat /tmp/u-grand-elephant-out/entry.txt
```
