#!/usr/bin/env node
/**
 * js/data.js の整合性チェック。
 *
 *   node scripts/validate-data.js
 *
 * エラーが1件でもあれば exit 1。警告は exit code に影響しない。
 * 併せて孤立ノード（関係線ゼロ）の数を進捗指標としてレポートする。
 */

const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '..', 'js', 'data.js');

const KINDS = ['startup', 'corporation', 'agency', 'government', 'university', 'vc'];
const SECTORS = ['launch', 'satellite', 'earth-observation', 'debris', 'exploration',
  'manufacturing', 'ground', 'services'];
const REGIONS = ['japan', 'usa', 'europe', 'china', 'africa', 'other'];
const LINK_TYPES = ['acquisition', 'investment', 'partnership', 'customer',
  'launch-contract', 'grant', 'spinoff'];

const errors = [];
const warnings = [];

function loadData() {
  const src = fs.readFileSync(DATA_PATH, 'utf8');
  const win = {};
  // data.js は `window.GRAPH_DATA = {...}` を代入するだけのプレーンなスクリプト
  new Function('window', src)(win);
  if (!win.GRAPH_DATA) {
    throw new Error('window.GRAPH_DATA が定義されていません');
  }
  return win.GRAPH_DATA;
}

function checkNodes(nodes) {
  const seen = new Map();

  nodes.forEach((n, i) => {
    const at = `nodes[${i}] (${n.id || '<id未設定>'})`;

    if (!n.id) {
      errors.push(`${at}: id がありません`);
      return;
    }
    if (seen.has(n.id)) {
      errors.push(`${at}: id が重複しています（既出: nodes[${seen.get(n.id)}]）`);
    } else {
      seen.set(n.id, i);
    }

    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(n.id)) {
      warnings.push(`${at}: id が kebab-case ではありません`);
    }
    if (!n.name) errors.push(`${at}: name がありません`);
    if (!n.nameEn) warnings.push(`${at}: nameEn がありません`);

    if (!KINDS.includes(n.kind)) {
      errors.push(`${at}: 未知の kind "${n.kind}"`);
    }
    if (n.sector != null && !SECTORS.includes(n.sector)) {
      errors.push(`${at}: 未知の sector "${n.sector}"`);
    }
    if (!REGIONS.includes(n.region)) {
      errors.push(`${at}: 未知の region "${n.region}"`);
    }
    // 大学ノードがあるため下限は中世まで許容する（例: University of Pittsburgh 1787）
    if (n.founded != null && !(Number.isInteger(n.founded) && n.founded >= 1000 && n.founded <= 2100)) {
      errors.push(`${at}: founded が不正 "${n.founded}"（1000-2100の整数年）`);
    }
    if (n.url != null && !/^https?:\/\//.test(n.url)) {
      errors.push(`${at}: url が不正 "${n.url}"`);
    }
    if (n.aliases != null && !Array.isArray(n.aliases)) {
      errors.push(`${at}: aliases は配列である必要があります`);
    }
    if (n.verifiedAt != null) {
      const parsed = new Date(n.verifiedAt);
      if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== n.verifiedAt) errors.push(`${at}: verifiedAt が不正`);
      if (!Array.isArray(n.sourceUrls) || !n.sourceUrls.length || n.sourceUrls.some(url => typeof url !== 'string' || !/^https:\/\//.test(url))) errors.push(`${at}: 確認済みの組織にはHTTPSの出典が必要です`);
    }

    if (!n.description) warnings.push(`${at}: description がありません`);
    if (!n.descriptionEn) warnings.push(`${at}: descriptionEn がありません`);
  });

  return seen;
}

function checkLinks(links, nodeIds) {
  const seen = new Map();

  links.forEach((l, i) => {
    const at = `links[${i}] (${l.source} -> ${l.target})`;

    if (!nodeIds.has(l.source)) {
      errors.push(`${at}: source "${l.source}" に対応するノードがありません`);
    }
    if (!nodeIds.has(l.target)) {
      errors.push(`${at}: target "${l.target}" に対応するノードがありません`);
    }
    if (l.source === l.target) {
      errors.push(`${at}: source と target が同一です`);
    }

    if (!LINK_TYPES.includes(l.type)) {
      errors.push(`${at}: 未知の type "${l.type}"`);
    }

    // 同一ペア・同一種別・同一ラベルは完全な重複。向きの違いも重複として検出する
    const pair = [l.source, l.target].sort().join('|') + '|' + l.type;
    const exact = pair + '|' + (l.label || '');
    if (seen.has(exact)) {
      errors.push(`${at}: 関係が完全に重複しています（既出: links[${seen.get(exact)}]）`);
    } else if (seen.has(pair)) {
      // ラベルが違えば別事象（例: 同じ発注者からの別契約）。
      // ただし線が重なって描画されるため警告に留める
      warnings.push(`${at}: 同じペア・同じ種別の関係が複数あります（既出: links[${seen.get(pair)}]）。線が重なって描画されます`);
    }
    if (!seen.has(exact)) seen.set(exact, i);
    if (!seen.has(pair)) seen.set(pair, i);

    if (!l.label) errors.push(`${at}: label がありません`);
    if (!l.labelEn) warnings.push(`${at}: labelEn がありません（英語モードで日本語が出ます）`);

    if (l.year != null && !(Number.isInteger(l.year) && l.year >= 1900 && l.year <= 2100)) {
      errors.push(`${at}: year が不正 "${l.year}"（1900-2100の整数年）`);
    }
    if (l.sourceUrl != null && !/^https:\/\//.test(l.sourceUrl)) {
      errors.push(`${at}: sourceUrl は https である必要があります "${l.sourceUrl}"`);
    }
    for (const field of ['announcedAt', 'verifiedAt']) if (l[field] != null) {
      const parsed = new Date(l[field]);
      if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== l[field]) errors.push(`${at}: ${field} が不正`);
    }
    if (l.verifiedAt && !l.sourceUrl) errors.push(`${at}: 確認済みの関係には出典が必要です`);
  });
}

function reportIsolation(data) {
  const degree = new Map(data.nodes.map((n) => [n.id, 0]));
  data.links.forEach((l) => {
    if (degree.has(l.source)) degree.set(l.source, degree.get(l.source) + 1);
    if (degree.has(l.target)) degree.set(l.target, degree.get(l.target) + 1);
  });

  const isolated = data.nodes.filter((n) => degree.get(n.id) === 0);
  const byRegion = {};
  data.nodes.forEach((n) => {
    if (!byRegion[n.region]) byRegion[n.region] = { isolated: 0, total: 0 };
    byRegion[n.region].total += 1;
    if (degree.get(n.id) === 0) byRegion[n.region].isolated += 1;
  });

  const rate = ((isolated.length / data.nodes.length) * 100).toFixed(1);
  console.log(`\nノード ${data.nodes.length} / 関係線 ${data.links.length}`);
  console.log(`孤立ノード ${isolated.length}（${rate}%）`);
  Object.entries(byRegion)
    .sort((a, b) => b[1].isolated - a[1].isolated)
    .forEach(([region, s]) => {
      console.log(`  ${region.padEnd(7)} ${String(s.isolated).padStart(3)} / ${s.total}`);
    });

  const withSource = data.links.filter((l) => l.sourceUrl).length;
  const withLabelEn = data.links.filter((l) => l.labelEn).length;
  console.log(`出典URLあり ${withSource} / ${data.links.length}`);
  console.log(`labelEn あり ${withLabelEn} / ${data.links.length}`);
}

function main() {
  const data = loadData();
  const nodeIds = checkNodes(data.nodes);
  checkLinks(data.links, nodeIds);

  reportIsolation(data);

  if (warnings.length) {
    console.log(`\n警告 ${warnings.length}件（先頭20件）:`);
    warnings.slice(0, 20).forEach((w) => console.log(`  ! ${w}`));
    if (warnings.length > 20) console.log(`  ...ほか ${warnings.length - 20}件`);
  }

  if (errors.length) {
    console.error(`\nエラー ${errors.length}件:`);
    errors.forEach((e) => console.error(`  x ${e}`));
    process.exit(1);
  }

  console.log('\nOK: エラーなし');
}

main();
