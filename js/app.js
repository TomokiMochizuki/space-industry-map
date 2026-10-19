/* ==========================================================================
   宇宙スタートアップ相関図 — アプリ本体
   window.GRAPH_DATA（js/data.js）と <body data-region> を読み、
   D3 force simulation でインタラクティブなネットワーク図を描画する。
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

  function displayName(n) {
    return EN ? (n.nameEn || n.name) : n.name;
  }

  function displayDesc(n) {
    return EN ? (n.descriptionEn || n.description) : n.description;
  }

  function displayHq(n) {
    return EN ? (n.hqEn || n.hq) : n.hq;
  }

  // ---------- 大分類の定義 ----------

  const SECTORS = {
    'launch':            { label: '打上げ・宇宙輸送', labelEn: 'Launch & Transportation', color: 'var(--sector-launch)' },
    'satellite':         { label: '衛星開発・製造', labelEn: 'Satellite Development', color: 'var(--sector-satellite)' },
    'earth-observation': { label: '地球観測・データ解析', labelEn: 'Earth Observation & Data', color: 'var(--sector-earth-observation)' },
    'debris':            { label: '軌道上サービス・デブリ除去', labelEn: 'On-orbit Services & Debris', color: 'var(--sector-debris)' },
    'exploration':       { label: '探査・有人・ステーション', labelEn: 'Exploration, Human & Stations', color: 'var(--sector-exploration)' },
    'manufacturing':     { label: '部品・コンポーネント製造', labelEn: 'Components & Manufacturing', color: 'var(--sector-manufacturing)' },
    'ground':            { label: '通信・地上インフラ', labelEn: 'Comms & Ground Infrastructure', color: 'var(--sector-ground)' },
    'services':          { label: 'その他サービス', labelEn: 'Other Services', color: 'var(--sector-services)' },
  };

  const KINDS = {
    'startup':     { label: 'スタートアップ', labelEn: 'Startup', shape: 'circle' },
    'corporation': { label: '大手企業', labelEn: 'Major Company', shape: 'square' },
    'agency':      { label: '宇宙機関', labelEn: 'Space Agency', shape: 'star' },
    'government':  { label: '政府・公的機関', labelEn: 'Government', shape: 'cross' },
    'university':  { label: '大学・研究機関', labelEn: 'University & Research', shape: 'triangle' },
    'vc':          { label: '投資家・VC', labelEn: 'Investor / VC', shape: 'diamond' },
  };

  const LINK_TYPES = {
    'acquisition':     { label: '買収・子会社化', labelEn: 'Acquisition & Subsidiary', dash: null, strong: true },
    'investment':      { label: '出資', labelEn: 'Investment', dash: null },
    'partnership':     { label: '提携・共同開発', labelEn: 'Partnership', dash: '6 4' },
    'customer':        { label: '顧客・契約', labelEn: 'Customer & Contracts', dash: '2 3' },
    'launch-contract': { label: '打上げ契約', labelEn: 'Launch Contract', dash: '10 4' },
    'grant':           { label: '公的プログラム・助成', labelEn: 'Public Program & Grant', dash: '6 3 2 3' },
    'spinoff':         { label: 'スピンオフ・出自', labelEn: 'Spin-off & Origin', dash: '1 4' },
  };

  const REGIONS = {
    'japan':  { label: '日本', labelEn: 'Japan' },
    'usa':    { label: 'アメリカ', labelEn: 'USA' },
    'europe': { label: 'ヨーロッパ', labelEn: 'Europe' },
    'china':  { label: '中国', labelEn: 'China' },
    'africa': { label: 'アフリカ', labelEn: 'Africa' },
    'other':  { label: 'その他', labelEn: 'Other' },
  };

  const SHAPE_SYMBOLS = {
    circle:   d3.symbolCircle,
    square:   d3.symbolSquare,
    star:     d3.symbolStar,
    cross:    d3.symbolCross,
    triangle: d3.symbolTriangle,
    diamond:  d3.symbolDiamond,
  };

  const MAJOR_LABEL_DEGREE = 5;

  // ---------- データ読み込み・整形 ----------

  const rawData = window.GRAPH_DATA;
  if (!rawData || !Array.isArray(rawData.nodes) || !Array.isArray(rawData.links)) {
    document.querySelector('.graph-area').insertAdjacentHTML(
      'afterbegin',
      '<p style="padding:24px;color:var(--ink-2)">データ（js/data.js）が読み込めませんでした。</p>'
    );
    return;
  }

  const pageRegion = document.body.dataset.region || 'all';

  function buildPageData() {
    const nodeById = new Map(rawData.nodes.map((n) => [n.id, n]));
    const validLinks = rawData.links.filter(
      (l) => nodeById.has(l.source) && nodeById.has(l.target)
    );

    if (pageRegion === 'all') {
      return { nodes: rawData.nodes.slice(), links: validLinks.slice() };
    }

    // 地域ページ: その地域のノード + それらと直接つながる域外ノード
    const inRegion = new Set(
      rawData.nodes.filter((n) => n.region === pageRegion).map((n) => n.id)
    );
    const keep = new Set(inRegion);
    validLinks.forEach((l) => {
      if (inRegion.has(l.source)) keep.add(l.target);
      if (inRegion.has(l.target)) keep.add(l.source);
    });
    const nodes = rawData.nodes.filter((n) => keep.has(n.id));
    const links = validLinks.filter(
      (l) => inRegion.has(l.source) || inRegion.has(l.target)
    );
    return { nodes, links };
  }

  const pageData = buildPageData();

  // 次数（接続数）を数えてノードサイズ・ラベル強調に使う
  const degree = new Map();
  pageData.links.forEach((l) => {
    degree.set(l.source, (degree.get(l.source) || 0) + 1);
    degree.set(l.target, (degree.get(l.target) || 0) + 1);
  });

  // ---------- フィルタ状態（イミュータブルに更新） ----------

  let filterState = createDefaultFilterState();

  function createDefaultFilterState() {
    return {
      regions: new Set(Object.keys(REGIONS)),
      sectors: new Set(Object.keys(SECTORS)),
      kinds: new Set(Object.keys(KINDS)),
      linkTypes: new Set(Object.keys(LINK_TYPES)),
    };
  }

  function updateFilter(group, key, isOn) {
    const next = new Set(filterState[group]);
    if (isOn) next.add(key); else next.delete(key);
    filterState = { ...filterState, [group]: next };
    applyFilters();
  }

  function regionKey(n) {
    return REGIONS[n.region] ? n.region : 'other';
  }

  function nodeVisible(n) {
    if (!filterState.regions.has(regionKey(n))) return false;
    if (!filterState.kinds.has(n.kind)) return false;
    if (n.kind === 'startup' && n.sector && !filterState.sectors.has(n.sector)) return false;
    return true;
  }

  // ---------- フィルタUIの生成 ----------

  function countNodesBy(fn) {
    const counts = {};
    pageData.nodes.forEach((n) => {
      const k = fn(n);
      if (k) counts[k] = (counts[k] || 0) + 1;
    });
    return counts;
  }

  function renderFilterGroup(containerId, defs, group, counts, swatchHtmlFn) {
    const container = document.getElementById(containerId);
    if (!container) return;
    Object.entries(defs).forEach(([key, def]) => {
      if (!counts[key]) return; // このページに存在しない分類は表示しない
      const label = document.createElement('label');
      label.className = 'filter-item';
      label.innerHTML =
        `<input type="checkbox" checked data-group="${group}" data-key="${key}">` +
        (swatchHtmlFn ? swatchHtmlFn(key, def) : '') +
        `<span>${lbl(def)}</span><span class="count">${counts[key]}</span>`;
      container.appendChild(label);
    });
    container.addEventListener('change', (e) => {
      const input = e.target;
      if (input.dataset && input.dataset.group === group) {
        updateFilter(group, input.dataset.key, input.checked);
      }
    });
  }

  const sectorCounts = countNodesBy((n) => (n.kind === 'startup' ? n.sector : null));
  const kindCounts = countNodesBy((n) => n.kind);
  const regionCounts = countNodesBy(regionKey);
  const linkTypeCounts = {};
  pageData.links.forEach((l) => {
    linkTypeCounts[l.type] = (linkTypeCounts[l.type] || 0) + 1;
  });

  renderFilterGroup('region-filters', REGIONS, 'regions', regionCounts, null);
  renderFilterGroup('sector-filters', SECTORS, 'sectors', sectorCounts,
    (key, def) => `<span class="swatch" style="background:${def.color};color:${def.color}"></span>`);
  renderFilterGroup('kind-filters', KINDS, 'kinds', kindCounts,
    (key, def) => `<span class="swatch shape-${def.shape}" style="background:var(--kind-neutral)"></span>`);
  renderFilterGroup('link-filters', LINK_TYPES, 'linkTypes', linkTypeCounts,
    (key, def) => `<span class="link-sample${def.dash ? ' dashed' : ''}"></span>`);

  // ---------- 統計 ----------

  (function renderStats() {
    const el = document.getElementById('stats');
    if (!el) return;
    const startups = pageData.nodes.filter((n) => n.kind === 'startup').length;
    el.innerHTML = EN
      ? `Startups <strong>${startups}</strong><br>` +
        `Organizations <strong>${pageData.nodes.length}</strong><br>` +
        `Relationships <strong>${pageData.links.length}</strong>`
      : `スタートアップ <strong>${startups}</strong> 社<br>` +
        `掲載組織 <strong>${pageData.nodes.length}</strong><br>` +
        `関係（線） <strong>${pageData.links.length}</strong> 本`;
  })();

  // ---------- SVG・シミュレーション ----------

  const svg = d3.select('#graph');
  const graphArea = document.querySelector('.graph-area');
  const width = graphArea.clientWidth;
  const height = graphArea.clientHeight;
  svg.attr('viewBox', [0, 0, width, height]);

  const rootGroup = svg.append('g');

  // 800ノード規模だと全ラベルの常時表示は重なって読めない。
  // 引きでは主要ノードだけ、寄るほど周辺ノードの名前が現れるようにする。
  // 閾値は全体表示時の実倍率（全体図で約0.27、地域ページで0.4〜0.6）に合わせている
  const LABEL_ZOOM_STEPS = [
    { scale: 0.45, minDegree: MAJOR_LABEL_DEGREE },
    { scale: 0.9, minDegree: 2 },
    { scale: 1.6, minDegree: 1 },
    { scale: Infinity, minDegree: 0 },
  ];
  let labelMinDegree = LABEL_ZOOM_STEPS[0].minDegree;

  function minDegreeForScale(scale) {
    return LABEL_ZOOM_STEPS.find((s) => scale < s.scale).minDegree;
  }

  const zoom = d3.zoom()
    .scaleExtent([0.2, 5])
    .on('zoom', (event) => {
      rootGroup.attr('transform', event.transform);
      const next = minDegreeForScale(event.transform.k);
      if (next !== labelMinDegree) {
        labelMinDegree = next;
        updateLabelVisibility();
      }
    });
  svg.call(zoom);

  // d3.forceLink は source/target をオブジェクト参照へ置換するため複製を渡す
  const simNodes = pageData.nodes.map((n) => ({ ...n }));
  const simLinks = pageData.links.map((l) => ({ ...l }));

  function nodeRadius(n) {
    const d = degree.get(n.id) || 0;
    return 6 + Math.min(10, Math.sqrt(d) * 2.2);
  }

  function nodeColor(n) {
    if (n.kind === 'startup' && SECTORS[n.sector]) return SECTORS[n.sector].color;
    if (n.kind === 'agency' || n.kind === 'government') return 'var(--kind-agency)';
    return 'var(--kind-neutral)';
  }

  // CSS変数をSVGの drop-shadow で使うために実値へ解決する
  function resolveColor(cssValue) {
    if (!cssValue.startsWith('var(')) return cssValue;
    const name = cssValue.slice(4, -1).trim();
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function nodeSymbolPath(n) {
    const shape = (KINDS[n.kind] || KINDS.startup).shape;
    const r = nodeRadius(n);
    return d3.symbol().type(SHAPE_SYMBOLS[shape]).size(r * r * Math.PI)();
  }

  // 800ノード規模では画面上で収束させると十数秒かかるため、描画前にまとめて
  // 計算しておく。200ティックで alpha は0.01まで下がる（それ以上は見た目が変わらない）
  const WARMUP_TICKS = 200;

  const simulation = d3.forceSimulation(simNodes)
    .stop()
    .force('link', d3.forceLink(simLinks).id((d) => d.id).distance(90).strength(0.35))
    .force('charge', d3.forceManyBody().strength(-280))
    .force('center', d3.forceCenter(width / 2, height / 2))
    .force('x', d3.forceX(width / 2).strength(0.05))
    .force('y', d3.forceY(height / 2).strength(0.07))
    .force('collide', d3.forceCollide().radius((d) => nodeRadius(d) + 16));

  const linkSel = rootGroup.append('g')
    .selectAll('line')
    .data(simLinks)
    .join('line')
    .attr('class', (d) =>
      (LINK_TYPES[d.type] || {}).strong ? 'link-line link-line--strong' : 'link-line')
    .attr('stroke-dasharray', (d) => (LINK_TYPES[d.type] || {}).dash || null);

  const nodeSel = rootGroup.append('g')
    .selectAll('path')
    .data(simNodes)
    .join('path')
    .attr('class', 'node-shape')
    .attr('d', nodeSymbolPath)
    .attr('fill', nodeColor)
    .style('filter', (d) =>
      d.kind === 'startup' ? `drop-shadow(0 0 6px ${resolveColor(nodeColor(d))})` : null)
    .call(d3.drag()
      .on('start', onDragStart)
      .on('drag', onDrag)
      .on('end', onDragEnd));

  const labelSel = rootGroup.append('g')
    .selectAll('text')
    .data(simNodes)
    .join('text')
    .attr('class', (d) =>
      'node-label' + ((degree.get(d.id) || 0) >= MAJOR_LABEL_DEGREE ? ' major' : ''))
    .attr('text-anchor', 'middle')
    .text((d) => displayName(d));

  updateLabelVisibility(); // 初期倍率（等倍）に応じた絞り込みを最初から効かせる

  /**
   * 表示中のノードの主要部分が画面に収まる倍率・位置へ移動する。
   * 関係線を持たないノードは斥力で外周へ大きく散るため、全域に合わせると
   * 中心のつながりが読めないほど縮む。分位点で外れ値を落として範囲を決める。
   */
  const FIT_QUANTILE = 0.06; // 上下それぞれ6%を外れ値として無視する
  const FIT_SCALE_RANGE = [0.5, 2];

  function quantileRange(values) {
    const sorted = [...values].sort((a, b) => a - b);
    const lo = sorted[Math.floor(sorted.length * FIT_QUANTILE)];
    const hi = sorted[Math.ceil(sorted.length * (1 - FIT_QUANTILE)) - 1];
    return [lo, hi];
  }

  function fitToBounds(duration = 600) {
    const visible = simNodes.filter((n) => nodeVisible(n) && Number.isFinite(n.x));
    if (!visible.length) return;

    const [x0, x1] = quantileRange(visible.map((n) => n.x));
    const [y0, y1] = quantileRange(visible.map((n) => n.y));
    const pad = 50;
    const w = Math.max(1, x1 - x0) + pad * 2;
    const h = Math.max(1, y1 - y0) + pad * 2;

    const raw = Math.min(width / w, height / h);
    const k = Math.min(FIT_SCALE_RANGE[1], Math.max(FIT_SCALE_RANGE[0], raw));
    const t = d3.zoomIdentity
      .translate(width / 2 - ((x0 + x1) / 2) * k, height / 2 - ((y0 + y1) / 2) * k)
      .scale(k);
    svg.transition().duration(duration).call(zoom.transform, t);
  }

  function renderPositions() {
    linkSel
      .attr('x1', (d) => d.source.x)
      .attr('y1', (d) => d.source.y)
      .attr('x2', (d) => d.target.x)
      .attr('y2', (d) => d.target.y);
    nodeSel.attr('transform', (d) => `translate(${d.x},${d.y})`);
    labelSel
      .attr('x', (d) => d.x)
      .attr('y', (d) => d.y + nodeRadius(d) + 12);
  }

  // 画面上でアニメーションさせず、あらかじめ配置を確定させてから一度で描く
  for (let i = 0; i < WARMUP_TICKS; i += 1) simulation.tick();
  renderPositions();
  fitToBounds(0);

  simulation.on('tick', renderPositions);

  function onDragStart(event, d) {
    if (!event.active) simulation.alphaTarget(0.25).restart();
    d.fx = d.x;
    d.fy = d.y;
  }

  function onDrag(event, d) {
    d.fx = event.x;
    d.fy = event.y;
  }

  function onDragEnd(event, d) {
    if (!event.active) simulation.alphaTarget(0);
    d.fx = null;
    d.fy = null;
  }

  // ---------- フィルタ適用 ----------

  function linkVisible(l) {
    if (!filterState.linkTypes.has(l.type)) return false;
    return nodeVisible(l.source) && nodeVisible(l.target);
  }

  /** ラベルはフィルタとズーム倍率の両方を満たすものだけ出す */
  function updateLabelVisibility() {
    labelSel.attr('display', (d) =>
      (nodeVisible(d) && (degree.get(d.id) || 0) >= labelMinDegree ? null : 'none'));
  }

  function applyFilters() {
    nodeSel.attr('display', (d) => (nodeVisible(d) ? null : 'none'));
    updateLabelVisibility();
    linkSel.attr('display', (d) => (linkVisible(d) ? null : 'none'));
  }

  // ---------- ハイライト（ホバー・選択） ----------

  const neighborIds = new Map();
  pageData.links.forEach((l) => {
    if (!neighborIds.has(l.source)) neighborIds.set(l.source, new Set());
    if (!neighborIds.has(l.target)) neighborIds.set(l.target, new Set());
    neighborIds.get(l.source).add(l.target);
    neighborIds.get(l.target).add(l.source);
  });

  let selectedId = null;

  function focusNode(id) {
    const neighbors = neighborIds.get(id) || new Set();
    nodeSel.classed('dimmed', (d) => d.id !== id && !neighbors.has(d.id));
    labelSel.classed('dimmed', (d) => d.id !== id && !neighbors.has(d.id));
    linkSel
      .classed('dimmed', (d) => d.source.id !== id && d.target.id !== id)
      .classed('highlighted', (d) => d.source.id === id || d.target.id === id);
    nodeSel.classed('selected', (d) => d.id === id);
  }

  function clearFocus() {
    nodeSel.classed('dimmed', false).classed('selected', false);
    labelSel.classed('dimmed', false);
    linkSel.classed('dimmed', false).classed('highlighted', false);
  }

  // ---------- ツールチップ ----------

  const tooltip = document.getElementById('tooltip');

  function showTooltip(event, d) {
    const sector = d.kind === 'startup' && SECTORS[d.sector]
      ? lbl(SECTORS[d.sector])
      : lbl(KINDS[d.kind] || {}) || '';
    const region = lbl(REGIONS[regionKey(d)] || {}) || '';
    tooltip.innerHTML =
      `<div class="tt-name">${escapeHtml(displayName(d))}</div>` +
      `<div class="tt-sub">${[sector, region, displayHq(d)].filter(Boolean).map(escapeHtml).join(' / ')}</div>`;
    tooltip.hidden = false;
    const rect = graphArea.getBoundingClientRect();
    const x = Math.min(event.clientX - rect.left + 14, rect.width - 290);
    const y = Math.min(event.clientY - rect.top + 10, rect.height - 80);
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
  }

  function hideTooltip() { tooltip.hidden = true; }

  nodeSel
    .on('mouseenter', (event, d) => {
      showTooltip(event, d);
      if (!selectedId) focusNode(d.id);
    })
    .on('mousemove', (event, d) => showTooltip(event, d))
    .on('mouseleave', () => {
      hideTooltip();
      if (!selectedId) clearFocus();
      else focusNode(selectedId);
    })
    .on('click', (event, d) => {
      event.stopPropagation();
      selectNode(d.id);
    });

  svg.on('click', () => deselect());

  // ---------- 詳細パネル ----------

  const detailPanel = document.getElementById('detail-panel');
  const detailContent = document.getElementById('detail-content');
  document.getElementById('detail-close').addEventListener('click', deselect);

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  function nodeRelations(id) {
    return pageData.links.filter((l) => l.source === id || l.target === id);
  }

  function selectNode(id) {
    const n = pageData.nodes.find((x) => x.id === id);
    if (!n) return;
    selectedId = id;
    focusNode(id);

    const sectorDef = n.kind === 'startup' ? SECTORS[n.sector] : null;
    const badges =
      (sectorDef
        ? `<span class="detail-badge" style="background:${sectorDef.color}">${lbl(sectorDef)}</span>`
        : `<span class="detail-badge outline">${escapeHtml(lbl(KINDS[n.kind] || {}) || n.kind)}</span>`) +
      `<span class="detail-badge outline">${lbl(REGIONS[regionKey(n)] || {})}</span>`;

    const metaRows = [
      [T('d.founded'), n.founded],
      [T('d.hq'), displayHq(n)],
      [T('d.origin'), n.origin],
      [T('d.funding'), n.funding],
      [T('d.listed'), n.listed],
    ].filter(([, v]) => v != null && v !== '');

    const meta = metaRows.length
      ? `<dl class="detail-meta">${metaRows.map(([k, v]) =>
          `<dt>${k}</dt><dd>${escapeHtml(v)}</dd>`).join('')}</dl>`
      : '';

    const relations = nodeRelations(id)
      .map((l) => {
        const partnerId = l.source === id ? l.target : l.source;
        const partner = pageData.nodes.find((x) => x.id === partnerId);
        if (!partner) return '';
        const typeLabel = lbl(LINK_TYPES[l.type] || {}) || l.type;
        const year = l.year ? (EN ? ` (${l.year})` : `（${l.year}年）`) : '';
        const src = l.sourceUrl
          ? `<a class="rel-source" href="${escapeHtml(l.sourceUrl)}" target="_blank" rel="noopener noreferrer">${T('d.src')}</a>`
          : '';
        return `<div class="relation-item" data-node="${partner.id}">` +
          `<div class="rel-partner">${escapeHtml(displayName(partner))}</div>` +
          `<div class="rel-label">${escapeHtml(lbl(l) || '')}${year}</div>` +
          `<div class="rel-type">${escapeHtml(typeLabel)}${src}</div>` +
          (l.verifiedAt ? `<div class="rel-type">${EN ? 'Update checked' : '更新確認'}: ${escapeHtml(l.verifiedAt)}</div>` : '') + '</div>';
      })
      .join('');

    const siteLink = n.url
      ? `<a class="detail-site-link" href="${escapeHtml(n.url)}" target="_blank" rel="noopener noreferrer">${T('d.site')}</a>`
      : '';

    const subName = EN ? n.name : n.nameEn;
    const desc = displayDesc(n);

    detailContent.innerHTML =
      badges +
      `<h3>${escapeHtml(displayName(n))}</h3>` +
      (subName ? `<div class="detail-name-en">${escapeHtml(subName)}</div>` : '') +
      siteLink +
      (desc ? `<p class="detail-desc">${escapeHtml(desc)}</p>` : '') +
      (n.verifiedAt ? `<p class="detail-verified">${EN ? 'Update checked' : '更新確認'}: ${escapeHtml(n.verifiedAt)} ` +
        (n.sourceUrls || []).map((url, i) => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${T('d.src')} ${i + 1}</a>`).join(' · ') + '</p>' : `<p class="detail-verified">${EN ? 'Check date not recorded' : '確認日未記録'}</p>`) +
      `<p><a href="tools.html?view=compare&ids=${encodeURIComponent(n.id)}">${EN ? 'Compare this organization' : 'この組織を比較する'}</a> · <a href="tools.html?view=path&from=${encodeURIComponent(n.id)}">${EN ? 'Find connections' : 'つながりを探す'}</a></p>` +
      meta +
      (relations
        ? `<div class="detail-links"><h4>${T('d.rel')} (${nodeRelations(id).length})</h4>${relations}</div>`
        : '');

    detailPanel.hidden = false;

    detailContent.querySelectorAll('.relation-item').forEach((el) => {
      el.addEventListener('click', (ev) => {
        if (ev.target.closest('a')) return; // 出典リンクはノード選択を発火させない
        selectNode(el.dataset.node);
        centerOnNode(el.dataset.node);
      });
    });
  }

  function deselect() {
    selectedId = null;
    detailPanel.hidden = true;
    clearFocus();
  }

  // ---------- 検索 ----------

  // スペース・中黒・ハイフン等の有無を無視して比較する
  function normalizeForSearch(s) {
    return String(s).toLowerCase().replace(/[\s　・\-–—〈〉（）()]/g, '');
  }

  const searchBox = document.getElementById('search-box');
  searchBox.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const q = normalizeForSearch(searchBox.value.trim());
    if (!q) return;
    const hit = pageData.nodes.find((n) =>
      normalizeForSearch(n.name).includes(q) ||
      normalizeForSearch(n.nameEn || '').includes(q) ||
      (n.aliases || []).some((a) => normalizeForSearch(a).includes(q)));
    if (hit) {
      selectNode(hit.id);
      centerOnNode(hit.id);
    }
  });

  function centerOnNode(id) {
    const n = simNodes.find((x) => x.id === id);
    if (!n) return;
    const scale = 1.2;
    const t = d3.zoomIdentity
      .translate(width / 2 - n.x * scale, height / 2 - n.y * scale)
      .scale(scale);
    svg.transition().duration(500).call(zoom.transform, t);
  }

  // ---------- URLハッシュによるノード指定（企業一覧ページからのリンク） ----------

  (function selectFromHash() {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id || !pageData.nodes.some((n) => n.id === id)) return;
    selectNode(id);
    // 力学レイアウトの位置が落ち着いてからズームする
    setTimeout(() => centerOnNode(id), 900);
  })();

  // ---------- リセット ----------

  document.getElementById('reset-view').addEventListener('click', () => {
    deselect();
    searchBox.value = '';
    document.querySelectorAll('.filter-item input').forEach((el) => { el.checked = true; });
    filterState = createDefaultFilterState();
    applyFilters();
    fitToBounds(400);
  });
})();
