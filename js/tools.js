(function () {
  'use strict';
  const EN = window.I18N.lang === 'en';
  const tr = (ja, en) => EN ? en : ja;
  const data = window.GRAPH_DATA;
  const history = window.UPDATE_HISTORY || [];
  const Q = window.GraphQueries;
  const byId = new Map(data.nodes.map(n => [n.id, n]));
  const params = new URLSearchParams(location.search);
  const view = ['path', 'compare', 'history'].includes(params.get('view')) ? params.get('view') : 'path';
  const name = n => EN ? (n.nameEn || n.name) : n.name;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const mapLink = id => `<a href="index.html#${encodeURIComponent(id)}">${esc(name(byId.get(id)))}</a>`;
  const source = url => /^https:\/\//.test(url || '') ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${tr('出典 ↗','Source ↗')}</a>` : '';
  const typeLabels = {
    acquisition: tr('買収・子会社化','Acquisition'), investment: tr('出資','Investment'),
    partnership: tr('提携・共同開発','Partnership'), customer: tr('顧客・契約','Customer / contract'),
    'launch-contract': tr('打上げ契約','Launch contract'), grant: tr('公的助成','Public program'), spinoff: tr('出自','Spin-off')
  };
  const regionLabels = {japan: tr('日本','Japan'), usa: tr('アメリカ','USA'), europe: tr('ヨーロッパ','Europe'), china: tr('中国','China'), africa: tr('アフリカ','Africa'), other: tr('その他','Other')};
  const sectorLabels = {launch: tr('打上げ・輸送','Launch'), satellite: tr('衛星開発','Satellites'), 'earth-observation': tr('地球観測','Earth observation'), debris: tr('軌道上サービス','On-orbit services'), exploration: tr('探査・有人','Exploration'), manufacturing: tr('部品製造','Manufacturing'), ground: tr('通信・地上系','Ground / communications'), services: tr('サービス','Services')};
  const missing = tr('未収録','Not recorded');
  const content = document.getElementById('tool-content');
  document.getElementById('tools-title').textContent = tr('調べる・比較・更新履歴','Explore, compare and track updates');
  document.getElementById('tools-subtitle').textContent = tr('公開情報のつながりと確認状況を調べる','Explore published relationships and their verification status');
  document.getElementById('tool-tabs').innerHTML = [
    ['path', tr('つながりを探す','Find connections')], ['compare', tr('企業を比較','Compare organizations')], ['history', tr('更新履歴','Update history')]
  ].map(([key, label]) => `<a class="dir-chip${view === key ? ' active' : ''}" href="tools.html?view=${key}"${view === key ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  document.getElementById('organization-options').innerHTML = data.nodes.map(n => `<option value="${esc(name(n))} [${esc(n.id)}]">${esc(EN ? n.name : n.nameEn)}</option>`).join('');
  function resolve(value) {
    const text = value.trim();
    const id = /\[([^\]]+)\]$/.exec(text)?.[1];
    if (byId.has(id)) return id;
    if (byId.has(text)) return text;
    const matches = data.nodes.filter(n => [n.name, n.nameEn, ...(n.aliases || [])].some(v => String(v).toLowerCase() === text.toLowerCase()));
    return matches.length === 1 ? matches[0].id : null;
  }
  function sync(values) {
    for (const [key, value] of Object.entries(values)) {
      if (value) params.set(key, value); else params.delete(key);
    }
    params.set('view', view);
    window.history.replaceState(null, '', `tools.html?${params}`);
  }
  function orgInput(id, label, initial = '') {
    return `<label for="${id}">${label}</label><input id="${id}" list="organization-options" autocomplete="off" value="${esc(initial)}" placeholder="${tr('組織名またはID','Organization name or ID')}">`;
  }
  function verification(n) {
    const state = Q.freshness(n.verifiedAt);
    const label = {recent: tr('90日以内に更新確認','Update checked within 90 days'), stale: tr('要再確認（90日超）','Review due (over 90 days)'), unknown: tr('確認日未記録','Check date not recorded')}[state];
    return `<span class="freshness ${state}">${label}</span>${n.verifiedAt ? ` ${esc(n.verifiedAt)}` : ''}<div>${(n.sourceUrls || []).map(source).join(' · ')}</div>`;
  }
  if (view === 'path') {
    content.innerHTML = `<form id="path-form" class="tool-form">` +
      `<div>${orgInput('path-from',tr('出発組織','From'),params.get('from') || '')}</div>` +
      `<div>${orgInput('path-to',tr('相手組織','To'),params.get('to') || '')}</div>` +
      `<div><label for="path-type">${tr('関係の種類','Relationship type')}</label><select id="path-type"><option value="all">${tr('すべて','All')}</option>${Object.entries(typeLabels).map(([k,v]) => `<option value="${k}">${v}</option>`).join('')}</select></div>` +
      `<button class="dir-chip active" type="submit">${tr('つながりを探す','Find connection')}</button></form>` +
      `<p class="tool-note">${tr('全地域の掲載データから最短のつながりを1経路表示します。関係の向きは区別せず、過去の契約も含みます。資本の支配関係や現在の取引継続を示すものではありません。','Shows one shortest path across all regions, treating links as undirected and including historical contracts. A path does not establish ownership control or an ongoing business relationship.')}</p><div id="path-result" aria-live="polite"></div>`;
    if (params.has('type') && (params.get('type') === 'all' || typeLabels[params.get('type')])) document.getElementById('path-type').value = params.get('type');
    function run(event) {
      event?.preventDefault();
      const from = resolve(document.getElementById('path-from').value), to = resolve(document.getElementById('path-to').value);
      const type = document.getElementById('path-type').value;
      const result = document.getElementById('path-result');
      if (!from || !to) { result.textContent = tr('候補一覧から出発・相手の組織を選んでください。','Choose valid organizations for both ends.'); return; }
      sync({from, to, type});
      const path = Q.shortestPath(data.nodes, data.links, from, to, type);
      if (!path) { result.textContent = tr('この条件で掲載されたつながりは見つかりません。関係が存在しないと断定するものではありません。','No recorded path matches these filters. This does not establish that no relationship exists.'); return; }
      result.innerHTML = `<h2>${path.links.length} ${tr('段階のつながり','connections')}</h2><ol class="connection-path">` + path.nodes.map((id,i) => {
        const l = path.links[i];
        return `<li><h3>${mapLink(id)}</h3>${l ? `<div class="connection-edge"><span>${esc(typeLabels[l.type])} · ${esc(l.announcedAt || l.year || missing)}</span><p>${esc(EN ? (l.labelEn || l.label) : l.label)}</p>${source(l.sourceUrl)}<p class="tool-note">${tr('記録上の方向','Recorded direction')}: ${esc(name(byId.get(typeof l.source === 'object' ? l.source.id : l.source)))} → ${esc(name(byId.get(typeof l.target === 'object' ? l.target.id : l.target)))}</p></div>` : ''}</li>`;
      }).join('') + '</ol>';
    }
    document.getElementById('path-form').addEventListener('submit',run);
    if (params.get('from') && params.get('to')) run();
  }
  if (view === 'compare') {
    let ids = Q.comparisonIds((params.get('ids') || '').split(','), byId);
    content.innerHTML = `<form id="compare-form" class="tool-form"><div>${orgInput('compare-add',tr('比較する組織（最大4件）','Organization to compare (up to 4)'))}</div><button class="dir-chip active" type="submit">${tr('比較に追加','Add to comparison')}</button><button class="dir-chip" id="compare-clear" type="button">${tr('すべて解除','Clear all')}</button></form><p class="tool-note">${tr('確認日は今回更新した項目の確認日です。未確認の既存データを含みます。調達額は通貨・基準日・集計範囲が異なるため単純比較できません。','Check dates cover the updated fields; other existing data may be unverified. Funding figures differ in currency, date and scope.')}</p><p id="compare-status" aria-live="polite"></p><div id="comparison"></div>`;
    const fields = [
      [tr('本拠地','HQ'),n => EN ? (n.hqEn || n.hq) : n.hq],
      [tr('地域','Region'),n => regionLabels[n.region]],
      [tr('事業分野','Sector'),n => sectorLabels[n.sector]],
      [tr('設立','Founded'),n => n.founded], [tr('資金調達','Funding'),n => n.funding],
      [tr('上場','Listing'),n => n.listed], [tr('出自','Origin'),n => n.origin],
      [tr('事業内容','Business'),n => EN ? (n.descriptionEn || n.description) : n.description]
    ];
    function render() {
      sync({ids:ids.join(',')});
      const nodes = ids.map(id => byId.get(id));
      const target = document.getElementById('comparison');
      if (!nodes.length) { target.textContent = tr('企業や機関を追加すると比較表が表示されます。','Add organizations to display a comparison.'); return; }
      target.innerHTML = `<div class="comparison-scroll" tabindex="0" role="region" aria-label="${tr('企業比較表','Organization comparison')}"><table class="comparison-table"><caption>${tr('掲載情報の比較','Comparison of recorded information')}</caption><thead><tr><th scope="col">${tr('項目','Field')}</th>${nodes.map(n => `<th scope="col">${mapLink(n.id)} <button type="button" class="remove-compare" data-id="${esc(n.id)}" aria-label="${esc(tr('比較から削除: ','Remove from comparison: ') + name(n))}">×</button></th>`).join('')}</tr></thead><tbody>` +
        fields.map(([label, get]) => `<tr><th scope="row">${label}</th>${nodes.map(n => `<td>${esc(get(n) || missing)}</td>`).join('')}</tr>`).join('') +
        `<tr><th scope="row">${tr('更新確認・出典','Update verification / sources')}</th>${nodes.map(n => `<td>${verification(n)}</td>`).join('')}</tr>` +
        `<tr><th scope="row">${tr('記録された関係','Recorded relationships')}</th>${nodes.map(n => `<td>${data.links.filter(l => l.source === n.id || l.target === n.id).length}</td>`).join('')}</tr></tbody></table></div>`;
      target.querySelectorAll('[data-id]').forEach(button => button.addEventListener('click', () => {ids = ids.filter(id => id !== button.dataset.id);render();}));
    }
    document.getElementById('compare-form').addEventListener('submit',event => {
      event.preventDefault();
      const id = resolve(document.getElementById('compare-add').value);
      const status = document.getElementById('compare-status');
      if (!id) {status.textContent=tr('候補から組織を選択してください。','Choose an organization from the suggestions.');return;}
      if (ids.includes(id)) {status.textContent=tr('すでに比較中です。','Already selected.');return;}
      if (ids.length === 4) {status.textContent=tr('最大4件です。先に1件を削除してください。','Maximum four. Remove an organization first.');return;}
      ids.push(id);status.textContent='';document.getElementById('compare-add').value='';render();
    });
    document.getElementById('compare-clear').addEventListener('click',()=> {ids=[];render();});
    render();
  }
  if (view === 'history') {
    content.innerHTML = `<p class="tool-note">${tr('履歴は今回から記録しています。確認日がない組織・関係は、未確認の既存情報を含みます。','History is recorded starting with this update. Entries without check dates include unverified existing information.')}</p><form class="tool-form" id="history-form"><div><label for="history-query">${tr('企業名・内容で検索','Search organizations or content')}</label><input type="search" id="history-query" value="${esc(params.get('q') || '')}"></div><div><label for="history-kind">${tr('変更種別','Change type')}</label><select id="history-kind"><option value="all">${tr('すべて','All')}</option><option value="node-update">${tr('組織情報の更新','Organization updated')}</option><option value="new-node">${tr('組織の追加','Organization added')}</option><option value="new-link">${tr('関係の追加','Relationship added')}</option></select></div><div><label for="history-region">${tr('地域','Region')}</label><select id="history-region"><option value="all">${tr('すべて','All')}</option>${Object.entries(regionLabels).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></div></form><div id="history-results" aria-live="polite"></div>`;
    if (['node-update','new-node','new-link'].includes(params.get('kind'))) document.getElementById('history-kind').value=params.get('kind');
    if (regionLabels[params.get('region')]) document.getElementById('history-region').value=params.get('region');
    function render() {
      const q=document.getElementById('history-query').value.toLowerCase().trim();
      const kind=document.getElementById('history-kind').value,region=document.getElementById('history-region').value;
      sync({q,kind,region});
      const rows=history.filter(r=> {
        const ids=[r.id,r.source,r.target].filter(Boolean);
        const text=ids.flatMap(id=>[id,byId.get(id)?.name,byId.get(id)?.nameEn]).concat([r.label,r.labelEn,r.after?.description,r.after?.descriptionEn]).join(' ').toLowerCase();
        return (kind==='all'||r.kind===kind)&&(region==='all'||ids.some(id=>byId.get(id)?.region===region))&&(!q||text.includes(q));
      }).sort((a,b)=>b.verifiedAt.localeCompare(a.verifiedAt));
      document.getElementById('history-results').innerHTML=`<p>${rows.length} ${tr('件','changes')}</p><ol class="update-list">`+rows.map(r=>{
        const title=r.id?mapLink(r.id):`${mapLink(r.source)} ↔ ${mapLink(r.target)}`;
        const labels={'node-update':tr('情報更新','Updated'),'new-node':tr('組織追加','Added organization'),'new-link':tr('関係追加','Added relationship')};
        const desc=r.label?(EN?(r.labelEn||r.label):r.label):'';
        const changes = r.after ? Object.keys(r.after).filter(field => EN ? field !== 'description' : field !== 'descriptionEn').map(field => {
          const fieldLabel = {funding:tr('資金調達','Funding'),description:tr('事業内容','Business'),descriptionEn:'Business'}[field] || field;
          return `<h3>${esc(fieldLabel)}</h3><p><strong>${tr('変更前','Before')}</strong>: ${esc(r.before?.[field] || missing)}</p><p><strong>${tr('変更後','After')}</strong>: ${esc(r.after[field] || missing)}</p>`;
        }).join('') : '';
        return `<li class="company-card"><div class="card-facts">${esc(r.verifiedAt)} · ${labels[r.kind]}</div><h2>${title}</h2><p>${esc(desc)}</p>${r.announcedAt?`<p class="card-facts">${tr('発表日','Announced')}: ${esc(r.announcedAt)}</p>`:''}${changes?`<details><summary>${tr('変更前・変更後','Before and after')}</summary>${changes}</details>`:''}<div>${(r.sourceUrls||[r.sourceUrl]).filter(Boolean).map(source).join(' · ')}</div></li>`;
      }).join('')+'</ol>';
    }
    document.getElementById('history-form').addEventListener('submit',e=>e.preventDefault());
    document.getElementById('history-query').addEventListener('input',render);
    document.getElementById('history-kind').addEventListener('change',render);
    document.getElementById('history-region').addEventListener('change',render);
    render();
  }
})();
