/* ==========================================================================
   宇宙スタートアップ相関図 — 企業一覧（図鑑）ページ
   window.GRAPH_DATA（js/data.js）を読み、フィルタ・検索付きの
   カード一覧を描画する。各カードから相関図（index.html#id）へ飛べる。
   ========================================================================== */

(function () {
  'use strict';

  // ---------- 言語 ----------

  const LANG = (window.I18N && window.I18N.lang) || 'ja';
  const T = window.I18N ? window.I18N.t : (k) => k;
  const EN = LANG === 'en';

  function lbl(def) {
    return EN && def.labelEn ? def.labelEn : def.label;
  }

  function displayHq(n) {
    return EN ? (n.hqEn || n.hq) : n.hq;
  }

  const SECTORS = {
    'launch':            { label: '打上げ・宇宙輸送', labelEn: 'Launch & Transportation', cssVar: '--sector-launch' },
    'satellite':         { label: '衛星開発・製造', labelEn: 'Satellite Development', cssVar: '--sector-satellite' },
    'earth-observation': { label: '地球観測・データ解析', labelEn: 'Earth Observation & Data', cssVar: '--sector-earth-observation' },
    'debris':            { label: '軌道上サービス・デブリ除去', labelEn: 'On-orbit Services & Debris', cssVar: '--sector-debris' },
    'exploration':       { label: '探査・有人・ステーション', labelEn: 'Exploration, Human & Stations', cssVar: '--sector-exploration' },
    'manufacturing':     { label: '部品・コンポーネント製造', labelEn: 'Components & Manufacturing', cssVar: '--sector-manufacturing' },
    'ground':            { label: '通信・地上インフラ', labelEn: 'Comms & Ground Infrastructure', cssVar: '--sector-ground' },
    'services':          { label: 'その他サービス', labelEn: 'Other Services', cssVar: '--sector-services' },
  };

  const KINDS = {
    'startup':     { label: 'スタートアップ', labelEn: 'Startup' },
    'corporation': { label: '大手企業', labelEn: 'Major Company' },
    'agency':      { label: '宇宙機関', labelEn: 'Space Agency' },
    'government':  { label: '政府・公的機関', labelEn: 'Government' },
    'university':  { label: '大学・研究機関', labelEn: 'University & Research' },
    'vc':          { label: '投資家・VC', labelEn: 'Investor / VC' },
  };

  const REGIONS = {
    'japan':  { label: '日本', labelEn: 'Japan' },
    'usa':    { label: 'アメリカ', labelEn: 'USA' },
    'europe': { label: 'ヨーロッパ', labelEn: 'Europe' },
    'china':  { label: '中国', labelEn: 'China' },
    'africa': { label: 'アフリカ', labelEn: 'Africa' },
    'other':  { label: 'その他', labelEn: 'Other' },
  };

  const rawData = window.GRAPH_DATA;
  if (!rawData || !Array.isArray(rawData.nodes)) {
    document.getElementById('dir-grid').innerHTML =
      '<p style="color:var(--ink-2)">データ（js/data.js）が読み込めませんでした。</p>';
    return;
  }

  // 関係数（相関図での接続数）を「関係 n件」表示に使う
  const degree = new Map();
  (rawData.links || []).forEach((l) => {
    degree.set(l.source, (degree.get(l.source) || 0) + 1);
    degree.set(l.target, (degree.get(l.target) || 0) + 1);
  });

  function regionKey(n) {
    return REGIONS[n.region] ? n.region : 'other';
  }

  // 表示順: スタートアップ（分野順）→ 機関 → 大手 → VC → 政府 → 大学
  const KIND_ORDER = ['startup', 'agency', 'corporation', 'vc', 'government', 'university'];
  const SECTOR_ORDER = Object.keys(SECTORS);

  const sortedNodes = rawData.nodes.slice().sort((a, b) => {
    const ka = KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind);
    if (ka !== 0) return ka;
    if (a.kind === 'startup') {
      const sa = SECTOR_ORDER.indexOf(a.sector) - SECTOR_ORDER.indexOf(b.sector);
      if (sa !== 0) return sa;
    }
    return (degree.get(b.id) || 0) - (degree.get(a.id) || 0);
  });

  // ---------- フィルタ状態 ----------

  let filterState = {
    region: 'all',
    kind: 'all',
    sector: 'all',
    query: '',
  };

  function setFilter(patch) {
    filterState = { ...filterState, ...patch };
    render();
  }

  // ---------- フィルタUI（単一選択チップ） ----------

  function renderChips(containerId, defs, stateKey, allLabel) {
    const container = document.getElementById(containerId);
    const entries = [['all', { label: allLabel }], ...Object.entries(defs)];
    container.innerHTML = entries.map(([key, def]) =>
      `<button type="button" class="dir-chip${filterState[stateKey] === key ? ' active' : ''}"
        data-key="${key}">${lbl(def)}</button>`).join('');
    container.querySelectorAll('.dir-chip').forEach((btn) => {
      btn.addEventListener('click', () => setFilter({ [stateKey]: btn.dataset.key }));
    });
  }

  // ---------- カード描画 ----------

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  // スペース・中黒・ハイフン等の有無を無視して比較する
  function normalizeForSearch(s) {
    return String(s).toLowerCase().replace(/[\s　・\-–—〈〉（）()]/g, '');
  }

  function matches(n) {
    const freshness = document.getElementById('dir-freshness').value;
    if (freshness !== 'all' && window.GraphQueries.freshness(n.verifiedAt) !== freshness) return false;
    if (filterState.region !== 'all' && regionKey(n) !== filterState.region) return false;
    if (filterState.kind !== 'all' && n.kind !== filterState.kind) return false;
    if (filterState.sector !== 'all' &&
        !(n.kind === 'startup' && n.sector === filterState.sector)) return false;
    if (filterState.query) {
      const q = normalizeForSearch(filterState.query);
      const haystack = normalizeForSearch(
        [n.name, n.nameEn, ...(n.aliases || []), n.description, n.descriptionEn, n.hq, n.origin]
          .filter(Boolean).join(' '));
      if (!haystack.includes(q)) return false;
    }
    return true;
  }

  function cardHtml(n) {
    const sectorDef = n.kind === 'startup' ? SECTORS[n.sector] : null;
    const accent = sectorDef ? `var(${sectorDef.cssVar})` : 'var(--kind-neutral)';
    const badge = sectorDef
      ? `<span class="detail-badge" style="background:${accent}">${lbl(sectorDef)}</span>`
      : `<span class="detail-badge outline">${lbl(KINDS[n.kind])}</span>`;
    const regionBadge = `<span class="detail-badge outline">${lbl(REGIONS[regionKey(n)])}</span>`;

    const facts = [
      n.founded ? (EN ? `Founded ${n.founded}` : `${n.founded}年設立`) : null,
      displayHq(n) || null,
      n.funding ? (EN ? `Funding: ${n.funding}` : `調達 ${n.funding}`) : null,
      n.listed ? (EN ? `Listed: ${n.listed}` : `上場: ${n.listed}`) : null,
    ].filter(Boolean).map(escapeHtml).join('　·　');

    const relCount = degree.get(n.id) || 0;
    const mapLink = relCount > 0
      ? `<a class="dir-map-link" href="index.html#${encodeURIComponent(n.id)}">${T('d.map')}（${relCount}）→</a>`
      : '';
    const siteLink = n.url
      ? `<a class="dir-map-link" href="${escapeHtml(n.url)}" target="_blank" rel="noopener noreferrer">${T('d.site')}</a>`
      : '';

    const mainName = EN ? (n.nameEn || n.name) : n.name;
    const subName = EN ? n.name : (n.nameEn || '');
    const desc = EN ? (n.descriptionEn || n.description) : n.description;

    return `<article class="company-card" style="--card-accent:${accent}">
      <div class="card-badges">${badge}${regionBadge}</div>
      <h2 class="card-name">${escapeHtml(mainName)}</h2>
      <div class="card-name-en">${escapeHtml(subName)}</div>
      ${facts ? `<div class="card-facts">${facts}</div>` : ''}
      ${n.origin ? `<div class="card-origin">${T('d.origin')}: ${escapeHtml(n.origin)}</div>` : ''}
      <p class="card-desc">${escapeHtml(desc || '')}</p>
      ${n.verifiedAt ? `<p class="card-facts">${EN ? 'Update checked' : '更新確認'}: ${escapeHtml(n.verifiedAt)} ` + (n.sourceUrls || []).map((url, i) => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${T('d.src')} ${i + 1}</a>`).join(' · ') + '</p>' : `<p class="card-facts">${EN ? 'Check date not recorded' : '確認日未記録'}</p>`}
      <div class="card-links">${siteLink}${mapLink}<a class="dir-map-link" href="tools.html?view=compare&ids=${encodeURIComponent(n.id)}">${EN ? 'Compare' : '比較する'}</a></div>
    </article>`;
  }

  function render() {
    renderChips('dir-region-filters', REGIONS, 'region', T('dir.all.region'));
    renderChips('dir-kind-filters', KINDS, 'kind', T('dir.all.kind'));
    renderChips('dir-sector-filters', SECTORS, 'sector', T('dir.all.sector'));

    const visible = sortedNodes.filter(matches);
    document.getElementById('dir-grid').innerHTML = visible.map(cardHtml).join('');
    document.getElementById('dir-count').textContent = `${visible.length} / ${sortedNodes.length} ${T('dir.orgs')}`;
    document.getElementById('dir-empty').hidden = visible.length > 0;
  }

  document.getElementById('dir-search').addEventListener('input', (e) => {
    setFilter({ query: e.target.value.trim() });
  });

  const freshnessSelect = document.getElementById('dir-freshness');
  document.getElementById('dir-freshness-label').textContent = EN ? 'Update verification' : '更新確認';
  freshnessSelect.innerHTML = [
    ['all', EN ? 'All verification states' : '確認状況: すべて'],
    ['recent', EN ? 'Checked within 90 days' : '90日以内に更新確認'],
    ['stale', EN ? 'Review due (over 90 days)' : '要再確認（90日超）'],
    ['unknown', EN ? 'Check date not recorded' : '確認日未記録']
  ].map(([value, label]) => `<option value="${value}">${label}</option>`).join('');
  freshnessSelect.addEventListener('change', render);
  render();
})();
