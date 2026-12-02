# One-Line Slogan for make.fun

[![make.fun badge](https://make.fun/badge/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a.svg)](https://make.fun/bounty/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a)
[![rank](https://make.fun/badge/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a/LRH985621/one-line-slogan-make-fun/rank.svg)](https://make.fun/bounty/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a)
[![reward](https://make.fun/badge/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a/LRH985621/one-line-slogan-make-fun/reward.svg)](https://make.fun/bounty/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a)

Entry for [One-Line Slogan for make.fun](https://make.fun/bounty/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a) — the catchiest one-line slogan for make.fun wins $2.

## The slogan

> **One line. One game. Paid in USDC. That's make.fun.**

50 characters, one line, well inside the 140-character gate.

## Why it is catchy

- **Short sentences, benefit first, confident ending.** Three staccato beats, then a tag that lands like a punchline — the shape of a slogan people actually repeat.
- **Every word is concrete.** *One line* is the idea you type in; *one game* is what it becomes; *Paid in USDC* is the real prize in your wallet. No vague "build anything" filler — each beat names a specific thing make.fun does.
- **Rhythm you can chant.** "One line. One game. Paid in USDC." is parallel, alliterative in its beat, and short enough to say in one breath.
- **Original, not borrowed.** It is not a twist on a famous brand line; it is written for make.fun's own mechanic — a line in, a build out, money back.

## How it runs

`main.ts` (Node 22, standard library only) writes the slogan to
`$MAKEFUN_OUTPUT_DIR/entry.txt` with no trailing newline. It first validates
the slogan against the gate: 1–140 characters, not only whitespace, a single
line — and throws instead of shipping an entry the scorer would refuse.

```sh
node main.ts
```
