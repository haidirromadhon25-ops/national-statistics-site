// Hand-rolled SVG charts for StatAtlas: horizontal bars, a line chart and a grouped bar chart.
// No libraries, no network — every chart is a string of inline SVG built from the data.

import { escapeHtml, fmtAxis } from './format.js';

const NAVY = '#12355b';
const ACCENT = '#e8590c';
const TEAL = '#0b7285';
const GOLD = '#e9a13b';
const GRID = '#e3e8ef';
const MUTED = '#5b6b7f';

// Horizontal bar chart: rows of label + bar + value. `rows` is [{label, value, href?}].
// `key` picks the axis formatter. `highlight` is a label drawn in the accent colour.
export function barChart(rows, key, highlight) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  const width = 640;
  const rowH = 34;
  const height = rows.length * rowH + 8;
  const labelW = 118;
  const valueW = 74;
  const barW = width - labelW - valueW - 16;
  const body = rows
    .map((r, i) => {
      const y = 8 + i * rowH;
      const w = Math.max(3, (r.value / max) * barW);
      const hot = highlight && r.label === highlight;
      const fill = hot ? ACCENT : NAVY;
      const label = r.href
        ? `<a href="${escapeHtml(r.href)}"><text x="0" y="${y + 15}" class="chart-label" fill="${hot ? ACCENT : NAVY}">${escapeHtml(r.label)}</text></a>`
        : `<text x="0" y="${y + 15}" class="chart-label" fill="${hot ? ACCENT : NAVY}">${escapeHtml(r.label)}</text>`;
      return `<g>${label}<rect x="${labelW}" y="${y + 3}" width="${w.toFixed(1)}" height="18" rx="3" fill="${fill}"/><text x="${labelW + w + 8}" y="${y + 17}" class="chart-value">${escapeHtml(fmtAxis(key, r.value))}</text></g>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Bar chart">${body}</svg>`;
}

// Line chart over 2015-2024. `series` is [{label, values, color}]; values are in the units of `key`.
export function lineChart(series, key, years) {
  const width = 640;
  const height = 260;
  const padL = 58;
  const padR = 14;
  const padT = 14;
  const padB = 30;
  const all = series.flatMap((s) => s.values);
  let lo = Math.min(...all);
  let hi = Math.max(...all);
  if (hi === lo) hi = lo + 1;
  const span = hi - lo;
  lo -= span * 0.08;
  hi += span * 0.08;
  const x = (i) => padL + (i / (years.length - 1)) * (width - padL - padR);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (height - padT - padB);
  const gridLines = [0, 0.5, 1]
    .map((f) => {
      const v = lo + f * (hi - lo);
      const yy = y(v);
      return `<line x1="${padL}" y1="${yy}" x2="${width - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 8}" y="${yy + 4}" text-anchor="end" class="chart-tick">${escapeHtml(fmtAxis(key, v))}</text>`;
    })
    .join('');
  const xLabels = years
    .map((yr, i) => `<text x="${x(i)}" y="${height - 8}" text-anchor="middle" class="chart-tick">${yr}</text>`)
    .join('');
  const paths = series
    .map((s) => {
      const pts = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
      const dots = s.values
        .map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.2" fill="${s.color}"/>`)
        .join('');
      return `<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}`;
    })
    .join('');
  const legend = series
    .map((s, i) => `<span class="legend-item"><span class="legend-dot" style="background:${s.color}"></span>${escapeHtml(s.label)}</span>`)
    .join('');
  return `<div class="chart-wrap"><svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Line chart 2015 to 2024">${gridLines}${paths}${xLabels}</svg><div class="legend">${legend}</div></div>`;
}

// Grouped bar chart: several countries side by side for one indicator.
// `groups` is [{label, values: [v1, v2, ...]}]; `seriesLabels` names each bar in a group.
export function groupedBarChart(groups, seriesLabels, key) {
  const colors = [NAVY, ACCENT, TEAL, GOLD];
  const width = 640;
  const groupW = 96;
  const height = 300;
  const padL = 58;
  const padB = 46;
  const padT = 16;
  const max = Math.max(...groups.flatMap((g) => g.values), 1);
  const barW = Math.min(22, (groupW - 24) / seriesLabels.length);
  const gridLines = [0, 0.5, 1]
    .map((f) => {
      const v = max * f;
      const yy = padT + (1 - f) * (height - padT - padB);
      return `<line x1="${padL}" y1="${yy}" x2="${width - 14}" y2="${yy}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 8}" y="${yy + 4}" text-anchor="end" class="chart-tick">${escapeHtml(fmtAxis(key, v))}</text>`;
    })
    .join('');
  const bars = groups
    .map((g, gi) => {
      const gx = padL + 10 + gi * groupW;
      const rects = g.values
        .map((v, si) => {
          const h = Math.max(2, (v / max) * (height - padT - padB));
          const bx = gx + si * (barW + 3);
          return `<rect x="${bx.toFixed(1)}" y="${(height - padB - h).toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="2" fill="${colors[si % colors.length]}"><title>${escapeHtml(g.label)} — ${escapeHtml(seriesLabels[si])}: ${escapeHtml(fmtAxis(key, v))}</title></rect>`;
        })
        .join('');
      return `<g>${rects}<text x="${(gx + (g.values.length * (barW + 3)) / 2).toFixed(1)}" y="${height - 26}" text-anchor="middle" class="chart-label">${escapeHtml(g.label)}</text></g>`;
    })
    .join('');
  const legend = seriesLabels
    .map((s, i) => `<span class="legend-item"><span class="legend-dot" style="background:${colors[i % colors.length]}"></span>${escapeHtml(s)}</span>`)
    .join('');
  return `<div class="chart-wrap"><svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Grouped bar chart">${gridLines}${bars}</svg><div class="legend">${legend}</div></div>`;
}

// A small inline "sparkline" bar used inside stat cards: a single value against the world max.
export function miniBar(value, max) {
  const pct = Math.max(2, Math.min(100, (value / max) * 100));
  return `<span class="mini-bar"><span style="width:${pct.toFixed(1)}%"></span></span>`;
}

export { NAVY, ACCENT, TEAL, GOLD, MUTED };
