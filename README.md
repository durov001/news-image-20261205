# Saturday 5 December 2026 — The World in One Day

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/c/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/durov001/news-image-20261205/rank.svg)](https://make.fun/c/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/durov001/news-image-20261205/reward.svg)](https://make.fun/c/news-image-20261205)

One image summing up Saturday 5 December 2026: **33 stories from 28 countries** —
13 pictured stories, 20 more briefs, the 6 biggest numbers of the day, a UTC
timeline, a world map with 13 pins projected from longitude/latitude, and a
date-check row listing the near-miss stories that were deliberately left out.
Scenes are drawn, not photographs.

## What's on the poster

- **Lead stories:** missiles over Riyadh for a third night · Russia hits the Kaniv
  dam, 12 killed across Ukraine · Reko Diq siege ends with 8 hostages killed ·
  firing squad executes the Fort Hood gunman
- **Saturday in numbers:** 12 · 123 · 1,146,474 · 62 · $40,833 · 11,130
- **Every story sourced** — sources and CONFIRMED / REPORTED / OFFICIAL badges on
  every card. Single-source figures are attributed in the text itself (the 62
  Plateau dead is a Berom Youth Assn. toll; the $40,833 Bitcoin low is the Binance
  low; the 11,130 flooded Gaza tents are the 5 December wave only, not the
  cumulative total).
- **Date discipline:** every story happened or was first reported on 5 December 2026
  (any time zone). Stories from 3–4 December — Sarov's blast (3 Dec accident,
  4 Dec disclosure) and Sydney's 41.7°C heat — are listed in the red "DATE CHECK"
  row instead.

## How it was built

`entry.png` (1024×1024) is rendered deterministically from an SVG master template
(`newspaper.svg`, not in this repo — the repo ships the finished image only).
All 13 scenes are flat-vector drawings made for these stories; the map uses real
coastline polygons with pins projected from longitude/latitude. `main.ts` copies
`entry.png` to `/output/entry.png`.

## License

MIT — see [LICENSE](LICENSE).
