/* ==========================================================================
   宇宙スタートアップ相関図 — 言語切替（日本語/英語）
   localStorage の "simap-lang" に言語を保持し、data-i18n / data-i18n-html /
   data-i18n-ph 属性の付いた静的要素を辞書で置換する。
   動的な描画（app.js / directory.js / fund.js）は window.I18N.lang と
   window.I18N.t() を参照する。英語説明文（descriptionEn）がないノードは
   日本語へフォールバックする。
   ========================================================================== */

window.I18N = (function () {
  'use strict';

  const lang = localStorage.getItem('simap-lang') === 'en' ? 'en' : 'ja';

  const dict = {
    ja: {
      'nav.all': '全体', 'nav.jp': '日本', 'nav.us': 'アメリカ', 'nav.eu': 'ヨーロッパ',
      'nav.cn': '中国', 'nav.af': 'アフリカ', 'nav.dir': '企業一覧', 'nav.fund': '宇宙戦略基金',
      'nav.genres': 'ジャンル別', 'nav.tools': '調べる・比較',
      'title.index': '宇宙スタートアップ相関図',
      'sub.index': '宇宙産業エコシステム全体マップ — スタートアップ・大手企業・宇宙機関・大学・投資家のつながり',
      'title.japan': '日本の宇宙開発',
      'sub.japan': '日本のスタートアップを中心に、JAXA・省庁・大企業・大学・投資家、および直接関係する海外組織を表示',
      'title.usa': 'アメリカの宇宙開発',
      'sub.usa': '米国のスタートアップを中心に、NASA・宇宙軍・VC・大手企業、および直接関係する海外組織を表示',
      'title.europe': 'ヨーロッパの宇宙開発',
      'sub.europe': '欧州のスタートアップを中心に、ESA・EU・各国宇宙機関・大手企業、および直接関係する海外組織を表示',
      'title.china': '中国の宇宙開発',
      'sub.china': '中国の商業宇宙スタートアップを中心に、国有大手・政府系ファンド、および直接関係する海外組織を表示',
      'title.africa': 'アフリカの宇宙開発',
      'sub.africa': 'アフリカのスタートアップ・宇宙機関を中心に、直接関係する域外の組織を表示',
      'title.companies': '企業一覧',
      'sub.companies': '掲載している各組織がどんな事業をしているのかを一覧で紹介',
      'title.fund': '宇宙戦略基金',
      'sub.fund': 'JAXAに造成された総額1兆円規模の基金の現在地 — テーマ・採択企業・直近の動き（2026年10月19日に一部更新）',
      'title.genres': 'ジャンル別まとめ',
      'sub.genres': 'LEO-PNT・SAR衛星・月探査など、注目ジャンルごとの解説と主要プレイヤー',
      'howto.summary': 'この図の見方',
      'howto.body': '丸いノードがスタートアップで、色は<strong>事業分野（大分類）</strong>を表します。■大手企業・★宇宙機関・✚政府・▲大学・◆投資家は形で区別しています。線は組織間の関係（出資・提携・契約など）で、ノードをクリックすると詳細が見られます。',
      'sb.region': '地域', 'sb.sector': '事業分野（大分類）', 'sb.kind': '組織の種類',
      'sb.link': '関係の種類', 'sb.stats': '統計',
      'search.ph': '企業名で検索…', 'search.ph.dir': '企業名・事業内容で検索…',
      'reset': 'リセット',
      'hint': 'ドラッグで移動・スクロールで拡大縮小・ノードをクリックで詳細表示',
      'footer.map': '2026年10月19日に一部更新。確認日・出典・変更内容は各組織の詳細と更新履歴を参照。出資・提携情報は変動するため、正確な情報は各社の公式発表をご確認ください。',
      'footer.fund': '公開情報をもとに作成し、2026年10月19日に一部更新。最新の公募・採択状況はページ末尾の根拠資料（JAXA宇宙戦略基金公式サイト等）をご確認ください。',
      'd.founded': '設立', 'd.hq': '本拠地', 'd.origin': '出自', 'd.funding': '累計調達',
      'd.listed': '上場', 'd.site': '公式サイト ↗', 'd.rel': '関係', 'd.map': '相関図で見る',
      'd.src': '出典 ↗',
      'dir.all.region': 'すべての地域', 'dir.all.kind': 'すべての種類', 'dir.all.sector': 'すべての分野',
      'dir.orgs': '組織',
      'dir.empty': '該当する組織が見つかりませんでした。フィルタや検索語を変えてみてください。',
      'f.overview': '概要', 'f.history': '経緯', 'f.scheme': '実施体制',
      'f.recent': '直近の動き', 'f.sources': '根拠資料', 'f.field': '分野', 'f.themes': 'テーマ',
      'f.noAdoption': '採択情報は未収録。最新の公募・審査状況は出典を確認してください。', 'f.source': '出典 ↗',
      'f.jaNote': '',
    },
    en: {
      'nav.all': 'Overview', 'nav.jp': 'Japan', 'nav.us': 'USA', 'nav.eu': 'Europe',
      'nav.cn': 'China', 'nav.af': 'Africa', 'nav.dir': 'Companies', 'nav.fund': 'Space Strategy Fund',
      'nav.genres': 'Genres', 'nav.tools': 'Research tools',
      'title.index': 'Space Startup Relationship Map',
      'sub.index': 'A map of the global space industry ecosystem — connections between startups, primes, agencies, universities and investors',
      'title.japan': 'Space Development in Japan',
      'sub.japan': 'Japanese startups together with JAXA, ministries, corporates, universities, investors, and directly connected foreign organizations',
      'title.usa': 'Space Development in the USA',
      'sub.usa': 'US startups together with NASA, the Space Force, VCs, primes, and directly connected foreign organizations',
      'title.europe': 'Space Development in Europe',
      'sub.europe': 'European startups together with ESA, the EU, national agencies, primes, and directly connected foreign organizations',
      'title.china': 'Space Development in China',
      'sub.china': 'Chinese commercial space startups together with state-owned primes, government funds, and directly connected foreign organizations',
      'title.africa': 'Space Development in Africa',
      'sub.africa': 'African startups and space agencies together with directly connected organizations from other regions',
      'title.companies': 'Company Directory',
      'sub.companies': 'What each organization on the map actually does, at a glance',
      'title.fund': "Japan's Space Strategy Fund",
      'sub.fund': 'The current state of the ~¥1 trillion JAXA fund — themes, awardees and recent developments (selected updates checked October 19, 2026)',
      'title.genres': 'Space Industry by Genre',
      'sub.genres': 'Explainers and key players for LEO-PNT, SAR satellites, lunar exploration and other hot genres',
      'howto.summary': 'How to read this map',
      'howto.body': 'Circle nodes are startups, colored by <strong>business sector</strong>. Major companies (■), space agencies (★), governments (✚), universities (▲) and investors (◆) are distinguished by shape. Lines show relationships (investment, partnerships, contracts). Click a node for details.',
      'sb.region': 'Region', 'sb.sector': 'Business Sector', 'sb.kind': 'Organization Type',
      'sb.link': 'Relationship Type', 'sb.stats': 'Stats',
      'search.ph': 'Search by name…', 'search.ph.dir': 'Search by name or business…',
      'reset': 'Reset',
      'hint': 'Drag to pan · scroll to zoom · click a node for details',
      'footer.map': 'Selected entries updated October 19, 2026. See organization details and update history for verification dates and sources. Investment and partnership data changes over time — check official announcements for the latest information.',
      'footer.fund': 'Selected fund information updated October 19, 2026; other entries retain earlier research. For the latest calls and awards, see the source documents at the bottom of this page (JAXA Space Strategy Fund official site, etc.).',
      'd.founded': 'Founded', 'd.hq': 'HQ', 'd.origin': 'Origin', 'd.funding': 'Total funding',
      'd.listed': 'Listed', 'd.site': 'Official site ↗', 'd.rel': 'Relations', 'd.map': 'View on map',
      'd.src': 'Source ↗',
      'dir.all.region': 'All regions', 'dir.all.kind': 'All types', 'dir.all.sector': 'All sectors',
      'dir.orgs': 'organizations',
      'dir.empty': 'No organizations match. Try different filters or search terms.',
      'f.overview': 'Overview', 'f.history': 'Background', 'f.scheme': 'Governance',
      'f.recent': 'Recent Developments', 'f.sources': 'Sources', 'f.field': 'Field', 'f.themes': 'themes',
      'f.noAdoption': 'Award information not recorded. Check the source for current call and review status.', 'f.source': 'Source ↗',
      'f.jaNote': 'Note: the detailed content of this page (themes, awardees, timeline) is currently available in Japanese only.',
    },
  };

  function t(key) {
    return (dict[lang] && dict[lang][key]) || dict.ja[key] || key;
  }

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      el.placeholder = t(el.dataset.i18nPh);
    });
    const btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.textContent = lang === 'ja' ? 'EN' : '日本語';
      btn.addEventListener('click', () => {
        localStorage.setItem('simap-lang', lang === 'ja' ? 'en' : 'ja');
        location.reload();
      });
    }
  }

  // スクリプトはbody末尾で読み込まれるため、この時点でDOMは利用可能
  apply();

  return { lang, t };
})();
