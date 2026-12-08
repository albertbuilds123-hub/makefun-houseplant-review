# Your Houseplant's One-Line Review of You

[![Competition](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![Rank](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/albertbuilds123-hub/makefun-houseplant-review/rank.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![Reward](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/albertbuilds123-hub/makefun-houseplant-review/reward.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)

An entry for the [Your Houseplant's One-Line Review of You](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 10 paid places.

`main.ts` (Node 22, standard library only) writes one houseplant review to `/output/entry.txt`, in 124 characters:

> Two stars: waters me like he’s defusing a bomb, talks to me like I pay rent, and still wonders why I lean toward the window.

It is the plant judging its human in the plant's own voice, it skips the familiar "you forgot to water me" joke, and it lands in three beats — the bomb-defusal watering, the rent-paying small talk, the lean toward the window — with every word earning its place.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 199 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
