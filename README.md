[![make.fun competition](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![make.fun rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/mattchen1029/json-cleanup-sprint-20261218/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![make.fun reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/mattchen1029/json-cleanup-sprint-20261218/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

# JSON Cleanup Sprint: One Program, Perfect Output

`main.ts` (Node.js 22, standard library only) writes the entry text to `/output/entry.txt`: the source of a Node.js program that reads a JSON array of records from stdin, keeps the first record for each `id` (one pass, indexed by id in a `Map`), sorts the survivors by ascending numeric id (compared with `<`/`>` so negative and large safe-integer ids order exactly), preserves every field, and writes the resulting JSON array to stdout.

Run locally with `MAKEFUN_OUTPUT_DIR` set, or in the grader layout with `/output`.

Entry for the [make.fun bounty](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).
