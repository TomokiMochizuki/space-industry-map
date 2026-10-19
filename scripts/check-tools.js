const assert = require('node:assert/strict');
const {shortestPath, comparisonIds, freshness} = require('../js/graph-utils');
const nodes = ['a','b','c','d'].map(id => ({id}));
const links = [
  {source:'a',target:'b',type:'investment'},
  {source:'b',target:'c',type:'partnership'},
  {source:'c',target:'a',type:'customer'},
  {source:'missing',target:'d',type:'investment'}
];
assert.deepEqual(shortestPath(nodes,links,'a','c').nodes,['a','c']);
assert.deepEqual(shortestPath(nodes,links,'b','a','investment').nodes,['b','a']);
assert.equal(shortestPath(nodes,links,'a','c','investment'),null);
assert.equal(shortestPath(nodes,links,'a','d'),null);
assert.equal(shortestPath(nodes,links,'a','missing'),null);
assert.deepEqual(shortestPath(nodes,links,'a','a'),{nodes:['a'],links:[]});
assert.deepEqual(comparisonIds(['a','a','missing','b','c','d'],new Set(['a','b','c','d']),3),['a','b','c']);
assert.equal(freshness(undefined,'2026-10-19'),'unknown');
assert.equal(freshness('2026-02-31','2026-10-19'),'unknown');
assert.equal(freshness('2026-10-20','2026-10-19'),'unknown');
assert.equal(freshness('2026-10-19','2026-10-19'),'recent');
assert.equal(freshness('2026-01-01','2026-10-19'),'stale');
console.log('Graph queries: shortest paths, reverse traversal, cycles, filters, missing IDs, comparison limits and freshness passed.');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const w = {};
for (const file of ['data.js', 'update-history.js']) new Function('window', fs.readFileSync(path.join(root, 'js', file), 'utf8'))(w);
const recordedIds = new Set(w.GRAPH_DATA.nodes.map(n => n.id));
for (const row of w.UPDATE_HISTORY) {
  for (const id of [row.id, row.source, row.target].filter(Boolean)) assert(recordedIds.has(id), `History reference: ${id}`);
  if (row.kind === 'node-update') assert(row.before && row.after, 'Missing history snapshots');
}
for (const file of fs.readdirSync(path.join(root, 'js')).filter(f => f.endsWith('.js'))) new vm.Script(fs.readFileSync(path.join(root, 'js', file), 'utf8'), {filename: file});
for (const file of fs.readdirSync(root).filter(f => f.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  for (const match of html.matchAll(/(?:src|href)="([^"#?:]+\.(?:js|css|html))"/g)) assert(fs.existsSync(path.join(root, match[1])), `${file} -> ${match[1]}`);
}
console.log('History references and snapshots, JavaScript syntax, HTML assets and navigation passed.');
