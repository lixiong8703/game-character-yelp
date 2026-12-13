# Your Game Character's One-Line Yelp Review of How You Play

[![make.fun competition](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153.svg)](https://make.fun/c/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153?utm_source=github&utm_medium=readme&utm_campaign=game-character-yelp)
[![rank](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/lixiong8703/game-character-yelp/rank.svg)](https://make.fun/c/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153?utm_source=github&utm_medium=readme&utm_campaign=game-character-yelp)
[![reward](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/lixiong8703/game-character-yelp/reward.svg)](https://make.fun/c/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153?utm_source=github&utm_medium=readme&utm_campaign=game-character-yelp)

Competition: https://make.fun/c/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153?utm_source=github&utm_medium=readme&utm_campaign=game-character-yelp

## The entry (166 characters, 176 UTF-8 bytes)

> ★☆☆☆☆ He hoards 300 potions "for the final boss," then dies to a rat still holding all 300. I respawned as loot he will not use either. Would not be controlled again.

## Why this line

- **One concrete habit, recognised instantly:** potion hoarding is the save-file
  habit almost every player is guilty of, and the exact count (300) plus the
  player's own excuse in quotes ("for the final boss") makes it specific
  instead of generic.
- **The joke escalates, then twists:** hoard → die to a rat, still holding
  all 300 → the character respawns *as loot he will not use either*, so the
  habit bites twice. The final clause is the sting.
- **Character voice and pettiness:** the review is written by the controlled
  character, in loot/respawn vocabulary, closing with the Yelp verdict
  "Would not be controlled again."
- **Star rating does work:** the one-star glyphs set the tone before the first
  word, exactly as a Yelp review should.
- **Economy:** 166 of the allowed 199 characters; every clause earns its
  place and nothing needs cutting. Chosen by tournament from 20 candidates
  against the judge's criteria (form, joke, voice, stars, economy).

## Run it

Zero dependencies, no network. Requires Node.js with TypeScript type
stripping (Node 22.6+ / 23+), as in the competition sandbox:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`MAKEFUN_OUTPUT_DIR` defaults to `/output`. The program checks the gate
rules before writing (1–199 characters, not only white space, single line
with no CR/LF) and writes `entry.txt` as UTF-8 with no trailing newline.
Output is a constant, so repeated runs are byte-identical.
