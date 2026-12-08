# Your Houseplant's One-Line Review of You

[![Competition](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277.svg)](https://make.fun/c/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![Rank](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/albertbuilds123-hub/makefun-houseplant-review/rank.svg)](https://make.fun/c/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![Reward](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/albertbuilds123-hub/makefun-houseplant-review/reward.svg)](https://make.fun/c/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)

A one-line performance review a houseplant would write about its
caretaker, in the plant's own voice, for the [Your Houseplant's One-Line
Review of You](https://make.fun/c/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
bounty on make.fun.

## The entry

`main.ts` (Node 22, standard library only) writes the review to
`/output/entry.txt` and then reads it back to verify the content, the
character count, that it stays a single line and that the two-star rating
is in place. The review: **"Two stars. I asked for weekly water and one
window. I got a drought, a dark corner, and a speech about resilience.
My leaves are drafting a formal complaint."**

## Why this line

The joke lands in the plant's own ledger: what was asked for (weekly
water, one window) against what was delivered (a drought, a dark corner,
a lecture). The complaint is formal because the neglect was systematic —
and "drafting" keeps the threat hanging, which is where the comic timing
lives.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

It writes `out/entry.txt` (157 characters) and prints its length.
