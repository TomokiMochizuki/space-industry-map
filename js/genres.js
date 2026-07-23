/* ==========================================================================
   ジャンル別まとめページ — 描画
   window.GENRE_DATA（js/genres-data.js）と window.GRAPH_DATA（js/data.js）を
   読み、ジャンル目次・解説文・該当組織カードを描画する。
   カードの内容はノード定義から引くため二重管理しない。
   存在しない nodeId は描画をスキップする（落とさない）。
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

  const container = document.getElementById('genre-content');
  const genreData = window.GENRE_DATA;
  const graphData = window.GRAPH_DATA;

  if (!container) return;
  if (!genreData || !Array.isArray(genreData.genres) ||
      !graphData || !Array.isArray(graphData.nodes)) {
    container.innerHTML =
      '<p style="padding:24px;color:var(--ink-2)">データ（js/genres-data.js / js/data.js）が読み込めませんでした。</p>';
    return;
  }

  const nodeById = new Map(graphData.nodes.map((n) => [n.id, n]));

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  function genreName(g) {
    return EN ? (g.nameEn || g.name) : g.name;
  }

  function cardHtml(n) {
    const sectorDef = n.kind === 'startup' ? SECTORS[n.sector] : null;
    const accent = sectorDef ? `var(${sectorDef.cssVar})` : 'var(--kind-neutral)';
    const kindDef = KINDS[n.kind];
    const regionDef = REGIONS[n.region] || REGIONS.other;

    const mainName = EN ? (n.nameEn || n.name) : n.name;
    const subName = EN ? n.name : (n.nameEn || '');
    const desc = EN ? (n.descriptionEn || n.description) : n.description;

    const siteLink = n.url
      ? `<a class="dir-map-link" href="${escapeHtml(n.url)}" target="_blank" rel="noopener noreferrer">${T('d.site')}</a>`
      : '';

    return `<article class="company-card" style="--card-accent:${accent}">
      <div class="card-badges">
        ${kindDef ? `<span class="detail-badge outline">${lbl(kindDef)}</span>` : ''}
        <span class="detail-badge outline">${lbl(regionDef)}</span>
      </div>
      <h3 class="card-name">${escapeHtml(mainName)}</h3>
      <div class="card-name-en">${escapeHtml(subName)}</div>
      <p class="card-desc">${escapeHtml(desc || '')}</p>
      <div class="card-links">
        ${siteLink}
        <a class="dir-map-link" href="index.html#${encodeURIComponent(n.id)}">${T('d.map')} →</a>
      </div>
    </article>`;
  }

  function sectionHtml(g) {
    const nodes = g.nodeIds.map((id) => nodeById.get(id)).filter(Boolean);
    const desc = EN ? (g.descriptionEn || g.description) : g.description;
    return `<section class="fund-section genre-section" id="${escapeHtml(g.id)}">
      <h2>${escapeHtml(genreName(g))}<span class="fund-theme-count">${nodes.length} ${T('dir.orgs')}</span></h2>
      <p>${escapeHtml(desc)}</p>
      <div class="dir-grid genre-grid">${nodes.map(cardHtml).join('')}</div>
    </section>`;
  }

  const tocHtml = `<nav class="genre-toc" aria-label="ジャンル">${genreData.genres
    .map((g) => `<a class="dir-chip" href="#${escapeHtml(g.id)}">${escapeHtml(genreName(g))}</a>`)
    .join('')}</nav>`;

  container.innerHTML = tocHtml + genreData.genres.map(sectionHtml).join('');
})();
