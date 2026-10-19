#!/usr/bin/env node
/**
 * 調査エージェントが出力した JSON を js/data.js へ反映する。
 *
 *   node scripts/apply-research.js <research.json> [<research2.json> ...]
 *   node scripts/apply-research.js --dry-run <research.json>
 *
 * 反映するのは検証を通ったものだけ。以下は採用せず理由つきで報告する。
 *   - source / target が既存ノードにも newNodes にも無い関係線
 *   - sourceUrl が無い、または https でない関係線・ノード
 *   - 未知の type / kind / sector / region
 *   - 既存の関係と完全に重複する関係線
 *
 * data.js は 614KB あるため全体を再生成せず、配列末尾へのテキスト挿入で更新する。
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

const NODE_FIELDS = ['id', 'name', 'nameEn', 'kind', 'sector', 'region', 'founded', 'hq',
  'origin', 'funding', 'listed', 'url', 'description', 'descriptionEn', 'verifiedAt', 'sourceUrls'];
const LINK_FIELDS = ['source', 'target', 'type', 'label', 'labelEn', 'year', 'sourceUrl', 'announcedAt', 'verifiedAt'];

const rejected = [];

function reject(what, reason) {
  rejected.push({ what, reason });
}

// ---------- data.js の読み込み ----------

function loadGraph(src) {
  const win = {};
  new Function('window', src)(win);
  return win.GRAPH_DATA;
}

// ---------- JS リテラル整形 ----------

function q(s) {
  return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, ' ') + "'";
}

function val(v) {
  if (v === null || v === undefined || v === '') return 'null';
  if (typeof v === 'number') return String(v);
  if (Array.isArray(v)) return JSON.stringify(v);
  return q(v);
}

function formatNode(n) {
  n = { ...n, sourceUrls: n.sourceUrls || [n.sourceUrl] };
  const parts = NODE_FIELDS.map((f) => `${f}: ${val(n[f])}`);
  return '    { ' + parts.join(', ') + ' },';
}

function formatLink(l) {
  const parts = LINK_FIELDS
    .filter((f) => l[f] !== null && l[f] !== undefined && l[f] !== '')
    .map((f) => `${f}: ${val(l[f])}`);
  return '    { ' + parts.join(', ') + ' },';
}

// ---------- 検証 ----------

function validateNode(n, source) {
  const at = `${source} newNodes[${n.id || '<id未設定>'}]`;
  if (!n.id || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(n.id)) {
    reject(at, 'id が無い、または kebab-case でない');
    return false;
  }
  if (!n.name || !n.nameEn) { reject(at, 'name / nameEn が無い'); return false; }
  if (!KINDS.includes(n.kind)) { reject(at, `未知の kind "${n.kind}"`); return false; }
  if (n.sector != null && !SECTORS.includes(n.sector)) {
    reject(at, `未知の sector "${n.sector}"`); return false;
  }
  if (!REGIONS.includes(n.region)) { reject(at, `未知の region "${n.region}"`); return false; }
  if (!n.description || !n.descriptionEn) { reject(at, '説明文が日英どちらか欠けている'); return false; }
  if (!n.sourceUrl || !/^https:\/\//.test(n.sourceUrl)) {
    reject(at, '出典URL（https）が無い'); return false;
  }
  if (n.founded != null && !(Number.isInteger(n.founded) && n.founded >= 1000 && n.founded <= 2100)) {
    reject(at, `founded が不正 "${n.founded}"`); return false;
  }
  return true;
}

function validateLink(l, knownIds, existingKeys, source) {
  const at = `${source} newLinks[${l.source} -> ${l.target}]`;
  if (!knownIds.has(l.source)) { reject(at, `source "${l.source}" が存在しない`); return false; }
  if (!knownIds.has(l.target)) { reject(at, `target "${l.target}" が存在しない`); return false; }
  if (l.source === l.target) { reject(at, 'source と target が同一'); return false; }
  if (!LINK_TYPES.includes(l.type)) { reject(at, `未知の type "${l.type}"`); return false; }
  if (!l.label) { reject(at, 'label が無い'); return false; }
  if (!l.sourceUrl || !/^https:\/\//.test(l.sourceUrl)) {
    reject(at, '出典URL（https）が無い'); return false;
  }
  if (l.year != null && !(Number.isInteger(l.year) && l.year >= 1900 && l.year <= 2100)) {
    reject(at, `year が不正 "${l.year}"`); return false;
  }
  const key = [l.source, l.target].sort().join('|') + '|' + l.type + '|' + l.label;
  if (existingKeys.has(key)) { reject(at, '既存の関係と完全に重複'); return false; }
  existingKeys.add(key);
  return true;
}

// ---------- テキスト挿入 ----------

/** data.js は環境により CRLF になるため、実際の改行コードに合わせる */
function detectEol(src) {
  return src.includes('\r\n') ? '\r\n' : '\n';
}

/** `  links: [` より前の最後の `  ],` の直前に挿入する */
function insertNodes(src, lines) {
  if (!lines.length) return src;
  const eol = detectEol(src);
  const at = src.indexOf(eol + '  links: [');
  if (at < 0) throw new Error('data.js に "links: [" が見つかりません');
  const head = src.slice(0, at);
  const closeAt = head.lastIndexOf(eol + '  ],');
  if (closeAt < 0) throw new Error('nodes 配列の閉じ括弧が見つかりません');
  return head.slice(0, closeAt) + eol + lines.join(eol) + head.slice(closeAt) + src.slice(at);
}

/** `};` の直前にある `  ],` の直前に挿入する */
function insertLinks(src, lines) {
  if (!lines.length) return src;
  const eol = detectEol(src);
  const at = src.indexOf(`${eol}  ],${eol}};`);
  if (at < 0) throw new Error('data.js に links 配列の閉じ括弧が見つかりません');
  return src.slice(0, at) + eol + lines.join(eol) + src.slice(at);
}

// ---------- main ----------

function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const files = args.filter((a) => !a.startsWith('--'));

  if (!files.length) {
    console.error('使い方: node scripts/apply-research.js [--dry-run] <research.json> ...');
    process.exit(2);
  }

  let src = fs.readFileSync(DATA_PATH, 'utf8');
  const graph = loadGraph(src);

  const knownIds = new Set(graph.nodes.map((n) => n.id));
  const existingKeys = new Set(graph.links.map(
    (l) => [l.source, l.target].sort().join('|') + '|' + l.type + '|' + l.label));

  const acceptedNodes = [];
  const acceptedLinks = [];
  const pendingLinks = [];
  const updates = [];

  // 1周目: ノードを先に確定させ、newNodes を参照する関係線を通せるようにする
  for (const file of files) {
    const label = path.basename(file);
    let payload;
    try {
      payload = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (e) {
      reject(label, `JSON として読めない: ${e.message}`);
      continue;
    }

    for (const n of payload.newNodes || []) {
      if (knownIds.has(n.id)) { reject(`${label} newNodes[${n.id}]`, '既に存在するノード'); continue; }
      if (!validateNode(n, label)) continue;
      knownIds.add(n.id);
      acceptedNodes.push(n);
    }

    for (const l of payload.newLinks || []) pendingLinks.push({ l, label });
    for (const u of payload.nodeUpdates || []) updates.push({ u, label });
  }

  // 2周目: 関係線
  for (const { l, label } of pendingLinks) {
    if (validateLink(l, knownIds, existingKeys, label)) acceptedLinks.push(l);
  }

  // nodeUpdates は既存行の書き換えになるため、ここでは適用せずレポートのみ出す
  const updateReport = [];
  for (const { u, label } of updates) {
    if (!knownIds.has(u.id)) { reject(`${label} nodeUpdates[${u.id}]`, 'ノードが存在しない'); continue; }
    if (!NODE_FIELDS.includes(u.field)) {
      reject(`${label} nodeUpdates[${u.id}]`, `未知の field "${u.field}"`); continue;
    }
    if (!u.sourceUrl || !/^https:\/\//.test(u.sourceUrl)) {
      reject(`${label} nodeUpdates[${u.id}]`, '出典URL（https）が無い'); continue;
    }
    updateReport.push(u);
  }

  const stamp = new Date().toISOString().slice(0, 10);

  if (acceptedNodes.length) {
    const lines = [`    // ---- ${stamp} 調査で追加 ----`, ...acceptedNodes.map(formatNode)];
    src = insertNodes(src, lines);
  }
  if (acceptedLinks.length) {
    const lines = [`    // ---- ${stamp} 調査で追加 ----`, ...acceptedLinks.map(formatLink)];
    src = insertLinks(src, lines);
  }

  if (!dryRun && (acceptedNodes.length || acceptedLinks.length)) {
    fs.writeFileSync(DATA_PATH, src);
  }

  console.log(`${dryRun ? '[dry-run] ' : ''}採用: ノード ${acceptedNodes.length} / 関係線 ${acceptedLinks.length}`);
  if (updateReport.length) {
    console.log(`\nnodeUpdates ${updateReport.length}件（未適用・手動で確認して反映すること）:`);
    updateReport.forEach((u) => console.log(`  ${u.id}.${u.field} = ${JSON.stringify(u.value)}  <- ${u.sourceUrl}`));
  }
  if (rejected.length) {
    console.log(`\n不採用 ${rejected.length}件:`);
    rejected.forEach((r) => console.log(`  x ${r.what}: ${r.reason}`));
  }
}

main();
