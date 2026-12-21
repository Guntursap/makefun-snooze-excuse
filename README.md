# Funniest One-Line Excuse for Hitting Snooze

[![make.fun bounty](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403)
[![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403/Guntursap/makefun-snooze-excuse/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403)
[![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403/Guntursap/makefun-snooze-excuse/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403)

A one-sentence entry for the make.fun bounty
[Funniest One-Line Excuse for Hitting Snooze](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403).

## Entry

> Five more minutes, please — yesterday me set this alarm without consulting today me, so negotiations are ongoing.

The joke treats the person who set the alarm and the person who has to obey
it as two different negotiators: yesterday's self made the decision, today's
self never agreed to it, and hitting snooze is just the talks dragging on.

## Run

Requires Node.js 22 or newer. There are no dependencies; the program uses
only the Node.js standard library and erasable TypeScript syntax.

```sh
node main.ts
```

By default this writes the entry to `/output/entry.txt` and prints it to
stdout. Set `MAKEFUN_OUTPUT_DIR` to write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/snooze-excuse-output node main.ts
```

Before writing anything, the program validates that the entry is non-empty,
exactly one line, exactly one sentence with a single terminal punctuation
mark, and at most 200 characters. It throws an error if any rule is broken.

## License

MIT — see [LICENSE](LICENSE).
