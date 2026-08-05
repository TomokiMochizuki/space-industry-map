#!/usr/bin/env node
/**
 * ノードの hqEn（本拠地の英語表記）を js/data.js の既存行へ差し込む。
 *
 *   node scripts/apply-hq-en.js <hq-out1.json> [<hq-out2.json> ...]
 *   node scripts/apply-hq-en.js --dry-run <hq-out1.json>
 *
 * 入力は「日本語hq -> 英語hq」のフラットなオブジェクト。
 * nodes 配列の各行 `{ ..., hq: '<日本語>', ... }` の hq 直後に hqEn を挿入する。
 * hq がASCIIのみ（既に英語）の行と、既に hqEn を持つ行は触らない。
 * links 配列と attachUrls() には触れない。
 */

const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '..', 'js', 'data.js');

function q(s) {
  return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, ' ') + "'";
}

/** data.js の nodes 配列部分だけを切り出す */
function sliceNodes(src) {
  const eol = src.includes('\r\n') ? '\r\n' : '\n';
  const start = src.indexOf(eol + '  nodes: [');
  if (start < 0) throw new Error('nodes 配列が見つかりません');
  const end = src.indexOf(eol + '  links: [', start);
  if (end < 0) throw new Error('links 配列が見つかりません');
  return { eol, start, end };
}

function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const files = args.filter((a) => !a.startsWith('--'));

  if (!files.length) {
    console.error('使い方: node scripts/apply-hq-en.js [--dry-run] <hq-out.json> ...');
    process.exit(2);
  }

  const dict = {};
  for (const file of files) {
    Object.assign(dict, JSON.parse(fs.readFileSync(file, 'utf8')));
  }
  console.log(`翻訳辞書 ${Object.keys(dict).length}件`);

  const src = fs.readFileSync(DATA_PATH, 'utf8');
  const { eol, start, end } = sliceNodes(src);
  const head = src.slice(0, start);
  const body = src.slice(start, end);
  const tail = src.slice(end);

  let applied = 0;
  let skipped = 0;
  const missing = new Set();

  const lines = body.split(eol).map((line) => {
    if (!/^\s*\{ id:/.test(line)) return line;
    if (/\bhqEn:/.test(line)) { skipped += 1; return line; }

    const m = line.match(/\bhq: '((?:[^'\\]|\\.)*)'/);
    if (!m) return line;

    const raw = m[1].replace(/\\'/g, "'").replace(/\\\\/g, '\\');
    if (!/[^\x00-\x7F]/.test(raw)) return line; // 既に英語表記

    const en = dict[raw];
    if (!en) { missing.add(raw); return line; }

    applied += 1;
    const cut = m.index + m[0].length;
    return line.slice(0, cut) + `, hqEn: ${q(en)}` + line.slice(cut);
  });

  const out = head + lines.join(eol) + tail;

  if (!dryRun && applied) fs.writeFileSync(DATA_PATH, out);

  console.log(`${dryRun ? '[dry-run] ' : ''}hqEn を付与 ${applied}件 / 既にあり ${skipped}件`);
  if (missing.size) {
    console.log(`\n訳が見つからない hq ${missing.size}件:`);
    [...missing].slice(0, 30).forEach((v) => console.log(`  ? ${v}`));
    if (missing.size > 30) console.log(`  ...ほか ${missing.size - 30}件`);
  }
}

main();
