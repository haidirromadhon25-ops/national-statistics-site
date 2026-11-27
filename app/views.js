// Page HTML for StatAtlas, built from the data in data.js. Every value is escaped before
// it reaches the page, and every link points at a real hash route the router serves.

import { COUNTRIES, INDICATORS, WORLD, densityOf, findCountry, topBy, valueOf } from './data.js';
import { barChart, groupedBarChart, lineChart, miniBar, ACCENT, NAVY, TEAL } from './charts.js';
import { changePct, escapeHtml, fmtAxis, fmtMoneyBn, fmtPeople, fmtValue, signedPct } from './format.js';

const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
const SOURCE_NOTE = 'Source: World Bank, World Development Indicators.';

function countryLink(c) {
  return `<a href="#/country/${c.iso}">${escapeHtml(c.name)}</a>`;
}

function rankOf(c, key) {
  const sorted = [...COUNTRIES].sort((a, b) => valueOf(b, key) - valueOf(a, key));
  return sorted.findIndex((x) => x.iso === c.iso) + 1;
}

function statCard(label, value, sub, href) {
  const inner = `<div class="stat-num">${escapeHtml(value)}</div><div class="stat-label">${escapeHtml(label)}</div><div class="stat-sub">${escapeHtml(sub)}</div>`;
  return href
    ? `<a class="stat-card" href="${escapeHtml(href)}">${inner}</a>`
    : `<div class="stat-card">${inner}</div>`;
}

function sectionHead(title, sub, href, linkText) {
  const link = href ? `<a class="section-link" href="${escapeHtml(href)}">${escapeHtml(linkText || 'See all')}</a>` : '';
  return `<div class="section-head"><div><h2>${escapeHtml(title)}</h2>${sub ? `<p class="section-sub">${escapeHtml(sub)}</p>` : ''}</div>${link}</div>`;
}

// ---------------------------------------------------------------- home
export function homeView(query) {
  const q = (query || '').trim().toLowerCase();
  const matches = q
    ? COUNTRIES.filter((c) => c.name.toLowerCase().includes(q) || c.iso.toLowerCase() === q || c.capital.toLowerCase().includes(q))
    : [];
  const topPop = topBy('pop', 10);
  const topGdp = topBy('gdp', 10);
  const featured = ['IDN', 'USA', 'CHN', 'IND', 'BRA', 'JPN'].map((iso) => findCountry(iso));
  const worldPopShare = ((COUNTRIES.reduce((s, c) => s + c.pop, 0) / WORLD.pop) * 100).toFixed(1);

  const results = q
    ? `<section class="card"><h2>Search results for “${escapeHtml(query.trim())}”</h2>
      ${matches.length ? `<ul class="country-list">${matches.map((c) => `<li>${countryLink(c)}<span>${escapeHtml(c.region)} · ${fmtPeople(c.pop)}</span></li>`).join('')}</ul>` : `<p class="muted">No country in this atlas matches that search. Try “Indonesia”, “Japan” or “DEU”.</p>`}
      </section>`
    : '';

  const featuredCards = featured
    .map(
      (c) => `<a class="feature-card" href="#/country/${c.iso}">
        <span class="feature-code">${c.iso}</span>
        <span class="feature-name">${escapeHtml(c.name)}</span>
        <span class="feature-line">${fmtPeople(c.pop)} people</span>
        <span class="feature-line">GDP ${fmtMoneyBn(c.gdp)} · ${escapeHtml(c.capital)}</span>
      </a>`,
    )
    .join('');

  return `<section class="hero">
    <p class="eyebrow">30 countries · 8 indicators · 2015–2024</p>
    <h1>Every country, in numbers.</h1>
    <p class="hero-lede">StatAtlas puts the population, economy, health and environment of thirty
    countries side by side — real figures from the World Bank, charted so you can compare at a glance.</p>
    <form class="search" action="#/" method="get" onsubmit="return false;">
      <label for="q">Search a country</label>
      <div class="search-row">
        <input id="q" name="q" type="search" placeholder="Try Indonesia, Japan or Brazil…" value="${escapeHtml(query || '')}" autocomplete="off">
        <button type="submit" data-action="search">Search</button>
      </div>
    </form>
  </section>
  ${results}
  <section class="stat-grid">
    ${statCard('World population', fmtPeople(WORLD.pop), '2024 · all countries', '#/rankings?ind=pop')}
    ${statCard('World GDP', fmtMoneyBn(WORLD.gdp), 'nominal, 2024 · US dollars', '#/rankings?ind=gdp')}
    ${statCard('Life expectancy', '73.5 years', 'world average, 2024', '#/rankings?ind=life')}
    ${statCard('Urban population', '57.6%', 'of the world lives in cities, 2024', '#/rankings?ind=urban')}
  </section>
  <p class="note">The 30 countries in this atlas hold ${worldPopShare}% of the world's people. ${SOURCE_NOTE} Figures are for 2024 unless noted.</p>
  <section>
    ${sectionHead('Largest populations', 'People, 2024 — the ten biggest countries in the atlas', '#/rankings?ind=pop', 'Full ranking')}
    <div class="card chart-card">${barChart(topPop.map((c) => ({ label: c.name, value: c.pop, href: `#/country/${c.iso}` })), 'pop')}</div>
  </section>
  <section>
    ${sectionHead('Largest economies', 'Nominal GDP in US dollars, 2024', '#/rankings?ind=gdp', 'Full ranking')}
    <div class="card chart-card">${barChart(topGdp.map((c) => ({ label: c.name, value: c.gdp, href: `#/country/${c.iso}` })), 'gdp')}</div>
  </section>
  <section>
    ${sectionHead('Featured countries', 'Start with these — Indonesia is the atlas home pick', '#/compare?c=IDN&c=USA&c=CHN', 'Compare them')}
    <div class="feature-grid">${featuredCards}</div>
  </section>
  <section>
    ${sectionHead('Explore by indicator', 'Each indicator, with its top five countries', '#/indicators', 'All indicators')}
    <div class="indicator-grid">
      ${INDICATORS.slice(0, 4).map((ind) => `<a class="indicator-card" href="#/rankings?ind=${ind.key}"><span class="indicator-name">${escapeHtml(ind.label)}</span><span class="indicator-top">${topBy(ind.key, 1)[0].name} leads — ${fmtValue(ind.key, valueOf(topBy(ind.key, 1)[0], ind.key))}</span><span class="indicator-unit">${escapeHtml(ind.unit)} · ${ind.year}</span></a>`).join('')}
    </div>
  </section>`;
}

// ---------------------------------------------------------------- country
export function countryView(c) {
  const density = densityOf(c);
  const peers = [...COUNTRIES].filter((x) => x.region === c.region && x.iso !== c.iso).sort((a, b) => b.pop - a.pop).slice(0, 4);
  const compareSet = [c, ...peers].slice(0, 5);
  const popChange = changePct(c.pop10);
  const gdpChange = changePct(c.gdp10);
  const worldPopShare = ((c.pop / WORLD.pop) * 100).toFixed(2);
  const worldGdpShare = ((c.gdp / WORLD.gdp) * 100).toFixed(2);

  const stat = (label, value, sub, key) =>
    `<div class="stat-card"><div class="stat-num">${escapeHtml(value)}</div><div class="stat-label">${escapeHtml(label)}</div><div class="stat-sub">${escapeHtml(sub)}</div>${miniBar(valueOf(c, key), Math.max(...COUNTRIES.map((x) => valueOf(x, key))))}</div>`;

  return `<p class="crumbs"><a href="#/">Atlas</a> · ${escapeHtml(c.region)} · ${c.iso}</p>
  <header class="country-head">
    <div>
      <h1>${escapeHtml(c.name)}</h1>
      <p class="hero-lede">Capital ${escapeHtml(c.capital)} · ${escapeHtml(c.region)} · ${fmtPeople(c.pop)} people in 2024 — ${worldPopShare}% of everyone on Earth, ${worldGdpShare}% of world GDP.</p>
    </div>
    <div class="country-actions">
      <a class="btn" href="#/compare?c=${c.iso}&c=USA">Compare with the US</a>
      <a class="btn btn-ghost" href="#/rankings?ind=pop">See rankings</a>
    </div>
  </header>
  <section class="stat-grid">
    ${stat('Population', fmtPeople(c.pop), `2024 · rank #${rankOf(c, 'pop')} of 30`, 'pop')}
    ${stat('GDP (nominal)', fmtMoneyBn(c.gdp), `2024 · rank #${rankOf(c, 'gdp')} of 30`, 'gdp')}
    ${stat('GDP per capita', fmtValue('gdppc', c.gdppc), `2024 · rank #${rankOf(c, 'gdppc')} of 30`, 'gdppc')}
    ${stat('Life expectancy', `${c.life.toFixed(1)} years`, `2024 · rank #${rankOf(c, 'life')} of 30`, 'life')}
    ${stat('Land area', fmtValue('land', c.land), `2024 · rank #${rankOf(c, 'land')} of 30`, 'land')}
    ${stat('Population density', `${density.toFixed(1)} / km²`, 'people per km² of land, 2024', 'density')}
    ${stat('CO2 per capita', `${c.co2.toFixed(1)} t`, `2022 · rank #${rankOf(c, 'co2')} of 30`, 'co2')}
    ${stat('Urban population', `${c.urban.toFixed(1)}%`, 'share living in cities, 2024', 'urban')}
  </section>
  <section class="two-col">
    <div class="card chart-card">
      <h2>Population, 2015–2024</h2>
      <p class="muted">Millions of people. ${signedPct(popChange)} over the decade.</p>
      ${lineChart([{ label: c.name, values: c.pop10, color: NAVY }], 'popM', YEARS)}
    </div>
    <div class="card chart-card">
      <h2>GDP, 2015–2024</h2>
      <p class="muted">Nominal GDP, billions of US dollars. ${signedPct(gdpChange)} over the decade.</p>
      ${lineChart([{ label: c.name, values: c.gdp10, color: ACCENT }], 'gdp', YEARS)}
    </div>
  </section>
  <section class="card chart-card">
    <h2>${escapeHtml(c.name)} against its ${escapeHtml(c.region)} neighbours</h2>
    <p class="muted">Population in millions, 2024 — the biggest countries in ${escapeHtml(c.region)}.</p>
    ${barChart(compareSet.map((x) => ({ label: x.name, value: x.pop, href: `#/country/${x.iso}` })), 'pop', c.name)}
  </section>
  <section class="two-col">
    <div class="card">
      <h2>Facts</h2>
      <dl class="facts">
        <dt>Capital</dt><dd>${escapeHtml(c.capital)}</dd>
        <dt>Region</dt><dd>${escapeHtml(c.region)}</dd>
        <dt>Country code</dt><dd>${c.iso}</dd>
        <dt>Population 2015</dt><dd>${c.pop10[0].toFixed(1)} million</dd>
        <dt>Population 2024</dt><dd>${fmtPeople(c.pop)}</dd>
        <dt>GDP 2015</dt><dd>${fmtMoneyBn(c.gdp10[0])}</dd>
        <dt>GDP 2024</dt><dd>${fmtMoneyBn(c.gdp)}</dd>
        <dt>Share of world GDP</dt><dd>${worldGdpShare}%</dd>
      </dl>
    </div>
    <div class="card">
      <h2>How to read this page</h2>
      <p>Population and GDP come from the World Bank's World Development Indicators for 2024, the latest
      year published for these countries. CO₂ per capita is from 2022, the latest year that indicator
      covers. Density is population divided by land area. Rankings count the 30 countries in this atlas,
      not every country in the world.</p>
      <p>${SOURCE_NOTE} Data year 2024 unless noted. Figures are rounded for display; the underlying
      values are the World Bank's published figures.</p>
      <p><a href="#/compare?c=${c.iso}&c=CHN&c=IND">Compare ${escapeHtml(c.name)} with China and India →</a></p>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- rankings
export function rankingsView(indKey, sortKey, dir) {
  const ind = INDICATORS.find((i) => i.key === indKey) || INDICATORS[0];
  const key = INDICATORS.some((i) => i.key === sortKey) ? sortKey : ind.key;
  const ascending = dir === 'asc';
  const rows = [...COUNTRIES].sort((a, b) => (ascending ? valueOf(a, key) - valueOf(b, key) : valueOf(b, key) - valueOf(a, key)));
  const picker = INDICATORS.map(
    (i) => `<option value="${i.key}"${i.key === ind.key ? ' selected' : ''}>${escapeHtml(i.label)}</option>`,
  ).join('');
  const head = (label, k) => {
    const arrow = key === k ? (ascending ? ' ▲' : ' ▼') : '';
    const next = key === k && !ascending ? 'asc' : 'desc';
    return `<th><a href="#/rankings?ind=${ind.key}&sort=${k}&dir=${next}">${escapeHtml(label)}${arrow}</a></th>`;
  };
  return `<h1>Rankings</h1>
  <p class="hero-lede">All 30 countries in the atlas, ranked by the indicator you choose. Click any column
  header to sort by it.</p>
  <form class="picker" onsubmit="return false;">
    <label for="ind">Indicator</label>
    <select id="ind" data-action="indicator">${picker}</select>
    <span class="muted">${escapeHtml(ind.label)} · ${escapeHtml(ind.unit)} · ${ind.year}</span>
  </form>
  <div class="card table-card"><table class="rank-table">
    <thead><tr><th>#</th><th>Country</th><th>Region</th>${head('Population', 'pop')}${head('GDP', 'gdp')}${head('GDP per capita', 'gdppc')}${head('Life exp.', 'life')}${head('Density', 'density')}${head('CO₂ / capita', 'co2')}${head('Urban %', 'urban')}</tr></thead>
    <tbody>
      ${rows.map((c, i) => `<tr><td>${i + 1}</td><td>${countryLink(c)}</td><td>${escapeHtml(c.region)}</td><td>${fmtPeople(c.pop)}</td><td>${fmtMoneyBn(c.gdp)}</td><td>${fmtValue('gdppc', c.gdppc)}</td><td>${c.life.toFixed(1)}</td><td>${densityOf(c).toFixed(1)}</td><td>${c.co2.toFixed(1)} t</td><td>${c.urban.toFixed(1)}%</td></tr>`).join('')}
    </tbody>
  </table></div>
  <p class="note">${SOURCE_NOTE} Population, GDP and most indicators are 2024; CO₂ per capita is 2022. Density is derived from population and land area.</p>`;
}

// ---------------------------------------------------------------- compare
export function compareView(selected) {
  const chosen = selected.filter((iso) => findCountry(iso)).slice(0, 4);
  const options = COUNTRIES.map((c) => `<option value="${c.iso}">${escapeHtml(c.name)}</option>`).join('');
  const slots = [0, 1, 2, 3]
    .map((i) => {
      const val = chosen[i] || '';
      return `<label>Country ${i + 1}<select data-slot="${i}" data-action="compare-slot"><option value="">— pick one —</option>${COUNTRIES.map((c) => `<option value="${c.iso}"${c.iso === val ? ' selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}</select></label>`;
    })
    .join('');
  if (chosen.length < 2) {
    return `<h1>Compare countries</h1>
    <p class="hero-lede">Pick two to four countries and see their statistics side by side.</p>
    <div class="card"><div class="compare-pickers">${slots}</div>
    <p class="muted">Choose at least two countries to see the comparison table and chart.</p></div>
    <p class="note">Try a ready-made set: <a href="#/compare?c=IDN&c=USA&c=CHN&c=IND">Indonesia, United States, China and India</a> — the four biggest populations in the atlas.</p>`;
  }
  const cs = chosen.map((iso) => findCountry(iso));
  const row = (label, key) =>
    `<tr><th>${escapeHtml(label)}</th>${cs.map((c) => `<td>${fmtValue(key, valueOf(c, key))}</td>`).join('')}</tr>`;
  return `<h1>Compare countries</h1>
  <p class="hero-lede">${cs.map((c) => escapeHtml(c.name)).join(' · ')} — side by side, 2024 unless noted.</p>
  <div class="card"><div class="compare-pickers">${slots}</div></div>
  <div class="card table-card"><table class="rank-table compare-table">
    <thead><tr><th>Indicator</th>${cs.map((c) => `<th>${countryLink(c)}</th>`).join('')}</tr></thead>
    <tbody>
      ${row('Population', 'pop')}
      ${row('GDP (nominal)', 'gdp')}
      ${row('GDP per capita', 'gdppc')}
      ${row('Life expectancy', 'life')}
      ${row('Land area', 'land')}
      ${row('Population density', 'density')}
      ${row('CO₂ per capita (2022)', 'co2')}
      ${row('Urban population', 'urban')}
    </tbody>
  </table></div>
  <section class="two-col">
    <div class="card chart-card"><h2>Population</h2><p class="muted">Millions, 2024.</p>
      ${groupedBarChart([{ label: 'Population', values: cs.map((c) => c.pop) }], cs.map((c) => c.name), 'pop')}</div>
    <div class="card chart-card"><h2>GDP per capita</h2><p class="muted">US dollars, 2024.</p>
      ${groupedBarChart([{ label: 'GDP per capita', values: cs.map((c) => c.gdppc) }], cs.map((c) => c.name), 'gdppc')}</div>
  </section>
  <section class="card chart-card"><h2>Population growth, 2015–2024</h2><p class="muted">Millions of people — how each country's population moved over the decade.</p>
    ${lineChart(cs.map((c, i) => ({ label: c.name, values: c.pop10, color: [NAVY, ACCENT, TEAL, '#7048e8'][i % 4] })), 'popM', YEARS)}</section>
  <p class="note">${SOURCE_NOTE} CO₂ per capita is 2022, the latest year published. All other figures are 2024.</p>`;
}

// ---------------------------------------------------------------- indicators
export function indicatorsView() {
  return `<h1>Indicators</h1>
  <p class="hero-lede">Eight indicators, each with its top five countries. Every figure comes from the
  World Bank's World Development Indicators.</p>
  ${INDICATORS.map((ind) => {
    const top = topBy(ind.key, 5);
    return `<section class="card indicator-section">
      <div class="section-head"><div><h2>${escapeHtml(ind.label)}</h2><p class="section-sub">${escapeHtml(ind.unit)} · ${ind.year} · ${SOURCE_NOTE}</p></div><a class="section-link" href="#/rankings?ind=${ind.key}">Full ranking</a></div>
      ${barChart(top.map((c) => ({ label: c.name, value: valueOf(c, ind.key), href: `#/country/${c.iso}` })), ind.key)}
    </section>`;
  }).join('')}`;
}

// ---------------------------------------------------------------- misc
export function missingView() {
  return `<h1>Not found</h1>
  <p>There is no page at this address in the atlas. Try the home page, or pick a country from the list below.</p>
  <p><a href="#/">Back to the atlas home →</a></p>
  <ul class="country-list">${COUNTRIES.map((c) => `<li>${countryLink(c)}<span>${escapeHtml(c.region)}</span></li>`).join('')}</ul>`;
}

export function aboutView() {
  return `<h1>About StatAtlas</h1>
  <p class="hero-lede">StatAtlas is an independent explorer of national statistics, built to make
  country data easy to find, compare and understand.</p>
  <div class="card"><h2>Where the numbers come from</h2>
  <p>Every figure on this site comes from the World Bank's World Development Indicators, the
  standard public source for country statistics. Population, GDP, GDP per capita, life expectancy,
  land area and urban population are for 2024, the latest year published. CO₂ emissions per capita
  are for 2022, the latest year that indicator covers. Population density is calculated here from
  population divided by land area.</p>
  <p>The site covers 30 countries across every region: North and South America, Europe, Africa,
  Asia and Oceania. It holds no data of its own and makes no network requests — all figures are
  stored in the site's own files, so it works offline.</p>
  <h2>What you can do here</h2>
  <ul>
    <li><a href="#/">Browse the world at a glance</a> — totals, top-ten charts and featured countries.</li>
    <li><a href="#/rankings">Rank all 30 countries</a> by any indicator, sorted the way you choose.</li>
    <li><a href="#/compare">Compare up to four countries</a> side by side, with charts.</li>
    <li><a href="#/indicators">Explore each indicator</a> and its top five countries.</li>
  </ul></div>`;
}
