# Where the GPS Finally Gives Up

[![make.fun](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/Rezzrizz25/makefun-gps-gives-up/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/Rezzrizz25/makefun-gps-gives-up/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

My entry for [Where the GPS Finally Gives Up](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62) on make.fun. The brief: write the one line a navigation device says out loud the moment it gives up on you. Mine is the sat-nav snapping after nine ignored turns — and confessing it is lost too:

> "You ignored me nine times. Fine — you're on your own. Honestly? So am I."

Join make.fun with my referral: https://make.fun/r/v4m1pbv2

## Running it

Node 22 or newer is enough — the file is plain TypeScript with no dependencies. It drops the line into `$MAKEFUN_OUTPUT_DIR/entry.txt` (`/output/entry.txt` when that variable is unset):

```sh
node main.ts
```

## What is in here

- `main.ts` — the whole entry. It holds the line, checks it against the house gate (a single line, 1–200 characters, not blank), writes it with no trailing newline, and reads it back to prove the write landed exactly.
- `LICENSE` — MIT.
- `prompt.txt` — the brief this entry was built from, word for word.
