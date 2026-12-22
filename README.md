# Byte Golf: Sort TSV Rows by Column Two

[![make.fun · u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/aangerk/tsv-sort-golf-20261222/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/aangerk/tsv-sort-golf-20261222/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)

Node 22 program (`main.ts`, 211 bytes) reading TSV rows from stdin and
writing them to stdout sorted ascending by the second column,
numeric-aware: digit runs are zero-padded to a fixed width so they
compare by value, other text compares lexicographically. Stable for
ties; a missing second column sorts as empty; empty input prints
nothing. Bounty:
https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259

Run: `node main.ts < rows.tsv`

License: MIT — see LICENSE.
