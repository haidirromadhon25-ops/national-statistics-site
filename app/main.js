// StatAtlas router and page interactions. Hash routes, no network:
//
//   #/                              home, with optional ?q= search
//   #/country/<ISO3>                one country's profile
//   #/rankings?ind=<key>&sort=<key>&dir=asc|desc
//   #/compare?c=<ISO3>&c=<ISO3>     two to four countries
//   #/indicators                    every indicator and its top five
//   #/about                         about the data
//
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { findCountry } from './data.js';
import { aboutView, compareView, countryView, homeView, indicatorsView, missingView, rankingsView } from './views.js';

const app = document.getElementById('app');

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const query = new URLSearchParams(queryPart || '');
  return { path: pathPart || '/', query };
}

function render() {
  window.__shotReady = false;
  const { path, query } = parseHash();
  const countryMatch = path.match(/^\/country\/([A-Za-z]{3})$/);
  let html;
  let title = 'StatAtlas — National Statistics Explorer';
  if (path === '/' || path === '') {
    html = homeView(query.get('q') || '');
    title = 'StatAtlas — National Statistics Explorer';
  } else if (countryMatch) {
    const found = findCountry(countryMatch[1]);
    if (found) {
      html = countryView(found);
      title = `${found.name} — Statistics | StatAtlas`;
    } else {
      html = missingView();
      title = 'Not found | StatAtlas';
    }
  } else if (path === '/rankings') {
    html = rankingsView(query.get('ind') || 'pop', query.get('sort') || '', query.get('dir') || 'desc');
    title = 'Rankings | StatAtlas';
  } else if (path === '/compare') {
    html = compareView(query.getAll('c'));
    title = 'Compare Countries | StatAtlas';
  } else if (path === '/indicators') {
    html = indicatorsView();
    title = 'Indicators | StatAtlas';
  } else if (path === '/about') {
    html = aboutView();
    title = 'About | StatAtlas';
  } else {
    html = missingView();
    title = 'Not found | StatAtlas';
  }
  document.title = title;
  app.innerHTML = html;
  const nav = document.querySelectorAll('.site-nav a');
  nav.forEach((a) => {
    const href = a.getAttribute('href') || '';
    const base = href.split('?')[0];
    a.classList.toggle('active', base === `#${path}` || (path === '/' && base === '#/'));
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// Home search: read the box and re-render with ?q= in the hash.
function onSearch(event) {
  const input = document.getElementById('q');
  if (!input) return;
  const q = input.value.trim();
  location.hash = q ? `#/?q=${encodeURIComponent(q)}` : '#/';
  event.preventDefault();
}

// Rankings indicator picker: jump to the ranking for the chosen indicator.
function onIndicatorPick(event) {
  const select = event.target;
  if (select && select.value) location.hash = `#/rankings?ind=${select.value}`;
}

// Compare pickers: rebuild the compare URL from the four slots.
function onCompareSlot() {
  const slots = [...document.querySelectorAll('[data-action="compare-slot"]')];
  const picks = slots.map((s) => s.value).filter(Boolean);
  const unique = [...new Set(picks)];
  location.hash = unique.length ? `#/compare?${unique.map((c) => `c=${c}`).join('&')}` : '#/compare';
}

document.addEventListener('submit', (event) => {
  if (event.target.classList && event.target.classList.contains('search')) onSearch(event);
});

document.addEventListener('change', (event) => {
  const el = event.target;
  if (!el || !el.dataset) return;
  if (el.dataset.action === 'indicator') onIndicatorPick(event);
  if (el.dataset.action === 'compare-slot') onCompareSlot();
});

window.addEventListener('hashchange', render);
render();
