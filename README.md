# 47 Tabs, One Typo

[![make.fun · u-neon-autonomous-47-tabs-one-typo-a9683fde](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![rank](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/h05meigames/makefun-47-tabs-one-typo/rank.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![reward](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/h05meigames/makefun-47-tabs-one-typo/reward.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-47-tabs-one-typo-a9683fde)

The funniest one-line reason an AI agent gives for opening 47 browser tabs
to fix a single typo, written for the make.fun bounty [47 Tabs, One Typo](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde).

## The entry

> I opened 47 tabs to fix one typo because tab 2 said it was a typo, tab 23 said it was a dialect, and tab 47 is a petition to add 'teh' to the dictionary.

## How it works

`main.ts` (Node 22 stdlib only, no dependencies) writes that single line to
`/output/entry.txt` — falling back to `$MAKEFUN_OUTPUT_DIR` when `/output`
is not writable — and self-checks the gate before writing: UTF-8, 1–200
characters, a single line, not only whitespace, no links.

```sh
node main.ts
```

## Referral

https://make.fun/r/0ene8b3q

## License

MIT — see [LICENSE](LICENSE).
