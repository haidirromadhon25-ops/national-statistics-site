// Number formatting for StatAtlas: short, human-readable figures for tables and charts.

export function fmtInt(n) {
  return Math.round(n).toLocaleString('en-US');
}

export function fmtPeople(n) {
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)} billion`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)} million`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)} thousand`;
  return fmtInt(n);
}

export function fmtShortPeople(n) {
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  return fmtInt(n);
}

export function fmtMoneyBn(n) {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)} trillion`;
  return `$${n.toLocaleString('en-US', { maximumFractionDigits: 1 })}B`;
}

export function fmtMoney(n) {
  return `$${fmtInt(n)}`;
}

export function fmtOne(n) {
  return n.toLocaleString('en-US', { maximumFractionDigits: 1 });
}

export function fmtKm2(n) {
  return `${fmtInt(n)} km²`;
}

export function fmtPct(n) {
  return `${fmtOne(n)}%`;
}

// Format a raw indicator value for display in tables and stat cards.
export function fmtValue(key, v) {
  if (key === 'pop') return fmtPeople(v);
  if (key === 'gdp') return fmtMoneyBn(v);
  if (key === 'gdppc') return fmtMoney(v);
  if (key === 'life') return `${fmtOne(v)} years`;
  if (key === 'land') return fmtKm2(v);
  if (key === 'density') return `${fmtOne(v)} / km²`;
  if (key === 'co2') return `${fmtOne(v)} t`;
  if (key === 'urban') return fmtPct(v);
  return String(v);
}

// Short axis label for a value on a chart.
export function fmtAxis(key, v) {
  if (key === 'pop') return fmtShortPeople(v);
  if (key === 'popM') return `${fmtOne(v)}M`;
  if (key === 'gdp') return `$${fmtOne(v)}B`;
  if (key === 'gdppc') return `$${fmtInt(v / 1000)}k`;
  if (key === 'land') return `${fmtOne(v / 1e6)}M km²`;
  if (key === 'density') return fmtOne(v);
  if (key === 'co2') return `${fmtOne(v)} t`;
  if (key === 'urban') return `${fmtOne(v)}%`;
  if (key === 'life') return fmtOne(v);
  return String(v);
}

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

// Change between the first and last year of a 10-year series, in percent.
export function changePct(series) {
  const first = series[0];
  const last = series[series.length - 1];
  if (!first) return 0;
  return ((last - first) / first) * 100;
}

export function signedPct(p) {
  return `${p >= 0 ? '+' : ''}${p.toFixed(1)}%`;
}
