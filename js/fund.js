/* ==========================================================================
   宇宙戦略基金 特設ページ — 描画
   window.FUND_DATA（js/fund-data.js）を読み、概要・3分野のテーマ一覧・
   直近の動き・根拠資料を描画する。採択企業は相関図ノードへリンクする。
   ========================================================================== */

(function () {
  'use strict';

  // ---------- 言語 ----------

  const LANG = (window.I18N && window.I18N.lang) || 'ja';
  const T = window.I18N ? window.I18N.t : (k) => k;
  const EN = LANG === 'en';

  const data = window.FUND_DATA;
  const container = document.getElementById('fund-content');
  if (!data || !container) return;

  const graphNodeIds = new Set(
    ((window.GRAPH_DATA || {}).nodes || []).map((n) => n.id)
  );

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  function orgHtml(a) {
    const name = escapeHtml(a.org);
    if (a.nodeId && graphNodeIds.has(a.nodeId)) {
      return `<a class="fund-org-link" href="index.html#${encodeURIComponent(a.nodeId)}" title="相関図で見る">${name}</a>`;
    }
    return name;
  }

  function themeHtml(t) {
    const phaseClass = t.phase.includes('公募中') ? 'open' : '';
    const meta = [t.ministry, t.budget].filter(Boolean).map(escapeHtml).join('　·　');
    const source = t.sourceUrl
      ? `<a class="fund-source-link" href="${escapeHtml(t.sourceUrl)}" target="_blank" rel="noopener noreferrer">${T('f.source')}</a>`
      : '';
    const adoptions = t.adoptions.length
      ? `<ul class="fund-adoptions">${t.adoptions.map((a) =>
          `<li><span class="fund-org">${orgHtml(a)}</span>` +
          `<span class="fund-year">${a.year ? (EN ? ` (awarded ${a.year})` : `（${a.year}年採択）`) : ''}</span>` +
          `<span class="fund-note">${escapeHtml(a.note)}</span></li>`).join('')}</ul>`
      : `<p class="fund-no-adoption">${T('f.noAdoption')}</p>`;
    return `<article class="fund-theme">
      <div class="fund-theme-head">
        <span class="fund-phase ${phaseClass}">${escapeHtml(t.phase)}</span>
        <h4>${escapeHtml(t.title)}</h4>
        ${source}
      </div>
      <div class="fund-theme-meta">${meta}</div>
      ${adoptions}
    </article>`;
  }

  const statsHtml = `<div class="fund-stats">${data.overview.stats.map((s) =>
    `<div class="fund-stat"><div class="fund-stat-value">${escapeHtml(s.value)}</div>` +
    `<div class="fund-stat-label">${escapeHtml(s.label)}</div></div>`).join('')}</div>`;

  const enNote = EN
    ? `<p class="fund-en-note">${escapeHtml(T('f.jaNote'))}</p>`
    : '';

  const overviewHtml = `<section class="fund-section">
    <h2>${T('f.overview')}</h2>
    ${enNote}
    ${statsHtml}
    <p>${escapeHtml(data.overview.purpose)}</p>
    <p>${escapeHtml(data.overview.total)}</p>
    <h3>${T('f.history')}</h3>
    <p>${escapeHtml(data.overview.history)}</p>
    <h3>${T('f.scheme')}</h3>
    <p>${escapeHtml(data.overview.scheme)}</p>
    <div class="fund-scheme-flow">
      <span>内閣府<small>基本方針・全体調整</small></span><span class="arrow">→</span>
      <span>総務省・文科省・経産省<small>実施方針・テーマ策定</small></span><span class="arrow">→</span>
      <span>JAXA<small>公募・審査・資金配分</small></span><span class="arrow">→</span>
      <span>企業・大学・国研<small>技術開発の実施</small></span>
    </div>
  </section>`;

  const fieldsHtml = data.fields.map((f) => `<section class="fund-section">
    <h2>${T('f.field')}: ${escapeHtml(f.name)}<span class="fund-theme-count">${f.themes.length}${T('f.themes')}</span></h2>
    <p>${escapeHtml(f.description)}</p>
    <div class="fund-themes">${f.themes.map(themeHtml).join('')}</div>
  </section>`).join('');

  const recentHtml = `<section class="fund-section">
    <h2>${T('f.recent')}</h2>
    <ol class="fund-timeline">${data.recent.map((r) =>
      `<li><span class="fund-date">${escapeHtml(r.date)}</span><span>${escapeHtml(r.text)}</span></li>`).join('')}</ol>
  </section>`;

  const sourcesHtml = `<section class="fund-section">
    <h2>${T('f.sources')}</h2>
    <ul class="fund-sources">${data.sources.map((s) =>
      `<li><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.title)} ↗</a></li>`).join('')}</ul>
  </section>`;

  container.innerHTML = overviewHtml + fieldsHtml + recentHtml + sourcesHtml;
})();
