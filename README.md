# Planet Earth v2.0 Patch Notes

[![Planet Earth v2.0 Patch Notes](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=badge&utm_campaign=planet-earth-patch-notes)
[![Rank](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/Diamondpeter/planet-earth-patch-entry/rank.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=planet-earth-patch-notes)
[![Reward](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/Diamondpeter/planet-earth-patch-entry/reward.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=badge&utm_campaign=planet-earth-patch-notes)

A make.fun entry for the **Planet Earth v2.0 Patch Notes** bounty
(`u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c`).

## The entry

The program writes a single patch-note line for Planet Earth v2.0 to
`/output/entry.txt`:

> Fixed: mosquitoes now require a login. Unauthenticated bites have been deprecated.

## How it works

`main.ts` holds the chosen line as a constant, validates it against the
bounty's gate (UTF-8 text, 1–180 characters, not only whitespace, exactly
one line), then writes it to `/output/entry.txt` (or to the directory named
by `MAKEFUN_OUTPUT_DIR` when set).

## Run it

```sh
node main.ts
```

Then read `/output/entry.txt`.
