// Run: node breakout-distance.mjs [path/to/moon-trend-202601-202611-v1.csv]
// Node 20+, no packages or API key. Source and event construction:
// https://moon.holdings/guides/crypto-breakout-distance-study/
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
const url = 'https://moon.holdings/static/moon-site/resources/moon-trend-202601-202611-v1.csv';
const csv = process.argv[2] ? await readFile(process.argv[2], 'utf8') : await (await fetch(url)).text();
if (createHash('sha256').update(csv).digest('hex') !== 'c3ed1e8a863eaf60ebbef6fe4e6f7fa47c9ad65b9c33d4b97c5a7e63dc825108') {
  throw Error('Check the v1 CSV against the published methods file (SHA-256 mismatch).');
}
const rows = csv.trim().split('\n').slice(1).map(line => {
  const [utc, symbol, side, close, boundary, , , , , later, , touched] = line.split(',');
  const continued = (Number(later) - Number(close)) * (side === 'up' ? 1 : -1) > 0;
  return { symbol, month: Number(utc.slice(5, 7)), gap: Math.abs(close / boundary - 1), continued, touched: Number(touched) };
});
const samples = {
  All: rows, BTC: rows.filter(r => r.symbol === 'BTCUSDT'), ETH: rows.filter(r => r.symbol === 'ETHUSDT'),
  SOL: rows.filter(r => r.symbol === 'SOLUSDT'), 'Jan-Aug': rows.filter(r => r.month <= 8),
  'Sep-Nov': rows.filter(r => r.month >= 9),
};
const rate = (n, size) => n + '/' + size + ' (' + (100*n/size).toFixed(1) + '%)';
for (const [sample, events] of Object.entries(samples)) {
  for (const threshold of sample === 'All' ? [0.25, 0.5] : [0.25]) {
    for (const larger of [false, true]) {
      const group = events.filter(r => (r.gap >= threshold / 100) === larger);
      console.log(sample, (larger ? '>= ' : '< ') + threshold + '%',
        'Hit ±1%:', rate(group.filter(r => r.touched).length, group.length),
        'Continued:', rate(group.filter(r => r.continued).length, group.length));
    }
  }
}
