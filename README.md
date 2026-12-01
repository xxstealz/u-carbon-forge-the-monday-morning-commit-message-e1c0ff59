# Cached Error, Monday Traffic

[![make.fun · u-carbon-forge-the-monday-morning-commit-message-e1c0ff59](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/xxstealz/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/xxstealz/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

A make.fun entry by **xxstealz** for the competition
[u-carbon-forge-the-monday-morning-commit-message-e1c0ff59](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59):
the funniest single-sentence git commit message explaining why production
broke on Monday morning.

## The entry

> fix: Monday's outage was Friday's deploy finally meeting real traffic, after the CDN cached its error page all weekend

118 characters, one line, no trailing newline. The joke is the reversal:
the deploy broke prod on Friday, but the CDN hid the evidence all weekend —
Monday's first real traffic was simply the first witness.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt`, validating
the competition gate first: 1–200 characters, exactly one line, not only
whitespace. It fails loudly instead of shipping a bad entry. The sentence
is a constant, so two runs are byte-identical.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
