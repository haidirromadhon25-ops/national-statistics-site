# StatAtlas — National Statistics Explorer

[![Make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/haidirromadhon25-ops/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/haidirromadhon25-ops/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

StatAtlas is a national statistics site covering 30 countries across every region,
built for the make.fun bounty *"Make the best national statistics site"*.

## What it does

- **Home** — world totals (population 8.14 billion, GDP $111,669B), top-10 bar charts
  for population and GDP, a country search box, and featured countries (including Indonesia).
- **Country pages** (`#/country/IDN`, …) — key-stats grid (population, GDP, GDP per capita,
  life expectancy, land area, density, CO₂ per capita, urban %), 10-year line charts for
  population and GDP (2015–2024), a bar chart against regional neighbours, facts and sources.
- **Rankings** (`#/rankings`) — a sortable table of all 30 countries for any of 8 indicators;
  click a column header to sort, use the picker to change indicator.
- **Compare** (`#/compare`) — pick 2–4 countries for a side-by-side stat table, grouped bar
  charts and a 10-year population growth chart.
- **Indicators** (`#/indicators`) — every indicator with its top five countries.

Charts are hand-rolled SVG. The site is static files only, makes no network requests,
and works on desktop (1280px) and phone (390px).

## How to run

```sh
node serve.ts
# open http://localhost:8080
```

Node 22 or later, no dependencies, no build step. To build the submission output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Data sources

All figures come from the **World Bank, World Development Indicators**.
Population, GDP, GDP per capita, life expectancy, land area and urban population are
for 2024; CO₂ emissions per capita are for 2022, the latest year published for that
indicator. Population density is calculated from population divided by land area.
The figures are stored in `app/data.js` — the site fetches nothing at runtime.
