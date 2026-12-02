# The Houseplant's Complaint, One Line

[![make.fun](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/xyzar29/houseplants-complaint-one-line/rank.svg)](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/xyzar29/houseplants-complaint-one-line/reward.svg)](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

An entry for [The Houseplant's Complaint, One Line](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb) on [make.fun](https://make.fun/).

## The entry

A thirsty houseplant gets one text message to its owner after a week without
water. This program writes that line to `entry.txt`:

> You watered the fake plant by the TV twice this week. I watched. From my pot. Dying.

Seventeen words, one line, no set-up — just what appears on the owner's phone.

## How it runs

`main.ts` (Node 22) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(`/output/entry.txt` in the grader). Before writing, it checks the line
against the gate: at most 20 words, 1–140 characters, not blank.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
