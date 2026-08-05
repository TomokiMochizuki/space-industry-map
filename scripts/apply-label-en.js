#!/usr/bin/env node
/**
 * 関係線の labelEn（英訳）を js/data.js の既存行へ差し込む。
 *
 *   node scripts/apply-label-en.js <labels-out1.json> [<labels-out2.json> ...]
 *   node scripts/apply-label-en.js --dry-run <labels-out1.json>
 *
 * 入力は「日本語ラベル -> 英訳」のフラットなオブジェクト。
 * links 配列の各行 `{ ..., label: '<日本語>', ... }` の label 直後に labelEn を挿入する。
 * 既に labelEn を持つ行は触らない。nodes 配列と attachUrls() には触れない。
 */

const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '..', 'js', 'data.js');

function q(s) {
  return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, ' ') + "'";
}

/** data.js の links 配列部分だけを切り出す */
function sliceLinks(src) {
  const eol = src.includes('\r\n') ? '\r\n' : '\n';
  const start = src.indexOf(eol + '  links: [');
  if (start < 0) throw new Error('links 配列が見つかりません');
  const end = src.indexOf(`${eol}  ],${eol}};`, start);
  if (end < 0) throw new Error('links 配列の閉じ括弧が見つかりません');
  return { eol, start, end };
}

function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const files = args.filter((a) => !a.startsWith('--'));

  if (!files.length) {
    console.error('使い方: node scripts/apply-label-en.js [--dry-run] <labels-out.json> ...');
    process.exit(2);
  }

  const dict = {};
  let dupes = 0;
  for (const file of files) {
    const part = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const [ja, en] of Object.entries(part)) {
      if (dict[ja] && dict[ja] !== en) dupes += 1;
      dict[ja] = en;
    }
  }
  console.log(`翻訳辞書 ${Object.keys(dict).length}件（訳ゆれ ${dupes}件は後勝ち）`);

  const src = fs.readFileSync(DATA_PATH, 'utf8');
  const { eol, start, end } = sliceLinks(src);
  const head = src.slice(0, start);
  const body = src.slice(start, end);
  const tail = src.slice(end);

  let applied = 0;
  let skipped = 0;
  const missing = new Set();

  const lines = body.split(eol).map((line) => {
    if (!/^\s*\{ source:/.test(line)) return line;
    if (/\blabelEn:/.test(line)) { skipped += 1; return line; }

    // label: '...'（エスケープを考慮）を取り出す
    const m = line.match(/\blabel: '((?:[^'\\]|\\.)*)'/);
    if (!m) return line;

    const raw = m[1].replace(/\\'/g, "'").replace(/\\\\/g, '\\');
    const en = dict[raw];
    if (!en) { missing.add(raw); return line; }

    applied += 1;
    const cut = m.index + m[0].length;
    return line.slice(0, cut) + `, labelEn: ${q(en)}` + line.slice(cut);
  });

  const out = head + lines.join(eol) + tail;

  if (!dryRun && applied) fs.writeFileSync(DATA_PATH, out);

  console.log(`${dryRun ? '[dry-run] ' : ''}labelEn を付与 ${applied}件 / 既にあり ${skipped}件`);
  if (missing.size) {
    console.log(`\n訳が見つからないラベル ${missing.size}件:`);
    [...missing].slice(0, 30).forEach((m) => console.log(`  ? ${m}`));
    if (missing.size > 30) console.log(`  ...ほか ${missing.size - 30}件`);
  }
}

main();
