/* ==========================================================================
   宇宙戦略基金 特設ページ — データ
   既存調査を2026年10月19日に一部更新。JAXA宇宙戦略基金公式サイト（fund.jaxa.jp）の
   テーマ一覧・採択結果ページ・採択結果PDF、内閣府・各省庁の公表資料で確認済み。
   個別の契約金額はJAXA公式では非公表のため、原則テーマの支援規模（上限）を記載。
   adoptions[].nodeId は相関図（js/data.js）の該当ノードid（なければnull）。
   ========================================================================== */

window.FUND_DATA = {
  overview: {
    total: '累計8,000億円を措置済み（第1期: 令和5年度補正予算3,000億円、第2期: 令和6年度補正予算3,000億円、第3期: 令和7年度補正予算2,000億円）。政府は今後の積み増しにより総額1兆円規模の支援を目指す。',
    period: '10年間（2024年度〜。支援期間はテーマごとに最長10年程度の複数年度支援が可能）',
    purpose: '民間企業・大学・国研等が実施する宇宙分野の技術開発を大規模・長期に支援し、「宇宙関連市場の拡大」「宇宙を活用した地球規模・社会課題解決への貢献」「宇宙フロンティアの開拓」という3つの出口目標の実現を目指す。',
    history: '2023年度（令和5年度）補正予算で3,000億円を計上し、JAXA法改正を経てJAXAに基金を造成。2024年4月に政府が基本方針を決定し、同年7月から第1期公募を開始（22テーマ・52件採択）。その後、令和6年度補正予算で3,000億円（第2期・24テーマ）、令和7年度補正予算で2,000億円（第3期・19テーマ、2026年2月決定）を積み増し、累計8,000億円となった。',
    scheme: '内閣府（宇宙開発戦略推進事務局）が全体調整と基本方針の策定を担い、総務省・文部科学省・経済産業省の3省が予算を計上して所管分野の実施方針・技術開発テーマを策定する。JAXAは宇宙戦略基金事業部を設け、外部有識者によるPD・PO体制とステアリングボードの下で、公募・審査・採択、委託契約・補助金交付、技術開発マネジメントを実施する。支援対象は「輸送」「衛星等」「探査等」の3分野で、スタートアップから大企業、大学・国立研究開発法人まで幅広い機関に資金が配分される。',
    stats: [
      { value: '8,000億円', label: '措置済み額（目標1兆円規模）' },
      { value: '10年間', label: '支援期間（2024年度〜）' },
      { value: '65テーマ', label: '第1〜3期の設定数（本データ収録56テーマ）' },
      { value: '52件／112機関', label: '第1期採択件数／第2期実施機関数' },
    ],
  },
  fields: [
    {
      name: '輸送',
      description: '高頻度・低コストな宇宙輸送の実現に向け、ロケットの製造プロセス刷新、部品・コンポーネント開発、射場・地上系基盤、有人輸送の安全確保技術などを支援する分野（第1期配分は約360億円程度）。',
      themes: [
        { title: '宇宙輸送機の革新的な軽量・高性能化及びコスト低減技術', phase: '第1期', ministry: '文部科学省', budget: '1件あたり上限 A:40億円／B-1:50億円／B-2:30億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme44/', adoptions: [
          { org: '三菱重工業', nodeId: 'mitsubishi-heavy', year: 2025, note: 'WAAMを用いた軽量・低コストな大型極低温推進薬タンクの製造技術研究' },
          { org: 'ニコン', nodeId: null, year: 2024, note: '将来ロケット搭載可能な大型精密部品への金属3D積層技術・装置開発' },
          { org: '清水建設', nodeId: 'shimizu-corp', year: 2024, note: '金属3D積層によるロケット用大型液体推進薬タンクの製造技術開発' },
          { org: '丸八', nodeId: null, year: 2024, note: '熱可塑CFRP製大型極低温推進薬タンクの設計・製造技術（DX活用）' },
        ] },
        { title: '将来輸送に向けた地上系基盤技術', phase: '第1期', ministry: '文部科学省', budget: '1件あたり上限 A:50億円程度／B:105億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme55/', adoptions: [
          { org: 'SPACE COTAN（北海道スペースポート）', nodeId: 'space-cotan', year: 2025, note: '複数種ロケットの高頻度打上げを実現する射場（HOSPO）の地上系基盤技術開発（上限105億円程度）' },
          { org: '日本郵船', nodeId: null, year: 2025, note: '再使用型ロケット利用に向けた洋上回収船の要素技術構築（海運会社初採択）' },
        ] },
        { title: '宇宙輸送システムの統合航法装置の開発', phase: '第1期', ministry: '経済産業省', budget: 'テーマ総額35億円以下', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme56/', adoptions: [
          { org: '三菱プレシジョン', nodeId: null, year: 2024, note: '複数の民間ロケットに対応する小型・低コスト・高性能な統合航法装置の開発' },
        ] },
        { title: '固体モータ主要材料量産化のための技術開発', phase: '第1期', ministry: '経済産業省', budget: 'テーマ総額48億円以下', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme57/', adoptions: [
          { org: 'IHIエアロスペース', nodeId: 'ihi-aerospace', year: 2025, note: '固体モータ需要倍増を見据えた主要材料（推進薬等）の量産化技術確立と機能検証' },
        ] },
        { title: '高頻度打上げに資するロケット部品・コンポーネント等の開発', phase: '第2期', ministry: '経済産業省', budget: '支援総額最大195億円程度（1件あたり上限40億円程度）', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme155/', adoptions: [
          { org: 'Space BD', nodeId: 'space-bd', year: 2025, note: 'ロケット間互換性を持つ複数衛星搭載システム「TOHRO（灯籠）」の開発' },
          { org: 'シンフォニアテクノロジー', nodeId: null, year: 2025, note: '機電一体型の小型・低コストTVC（推力方向制御）機器の開発' },
          { org: 'エア・ウォーター', nodeId: null, year: 2025, note: 'ロケット燃料向け高効率型液化バイオメタン製造技術の開発' },
          { org: 'イーグル工業', nodeId: null, year: 2025, note: 'ロケットターボポンプ用シール量産化技術の開発' },
          { org: 'NECスペーステクノロジー', nodeId: null, year: 2025, note: 'ロケット及びLEOコンステ衛星搭載ソフトウェア無線機の高機能化' },
          { org: 'SUIHO SPACE INNOVATIONS', nodeId: null, year: 2025, note: '再使用型高性能推進システムに向けた電動弁と予燃焼噴射器の開発' },
          { org: 'MJOLNIR SPACEWORKS', nodeId: null, year: 2025, note: '超軽量気蓄器のシステム設計技術の構築および製造プロセスの開発' },
        ] },
        { title: '高頻度打上げに資するロケット製造プロセスの刷新', phase: '第2期', ministry: '経済産業省', budget: '支援総額最大245億円程度（1件あたり上限60億円程度）', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme159/', adoptions: [
          { org: 'スペースワン', nodeId: 'space-one', year: 2025, note: 'ロボティクス技術を活用した固体燃料モータ（カイロス等）の製造プロセス刷新' },
          { org: 'IHI', nodeId: 'ihi', year: 2025, note: '燃焼器一体設計/製造によるロケットエンジン製造プロセスの革新' },
          { org: 'UACJ', nodeId: null, year: 2025, note: 'ロケット構造体用大型アルミニウム鍛造品の製造プロセス刷新' },
          { org: '東レ・カーボンマジック', nodeId: null, year: 2025, note: '大径円筒成形体・大型3次元形状成形体の自動積層技術' },
          { org: '赤星工業', nodeId: null, year: 2025, note: 'ロケット用推進剤タンクのシリンダ部品製造プロセス開発' },
          { org: '徳田工業', nodeId: null, year: 2025, note: '薄肉高精度大物部品の生産拡大に向けた製造プロセス開発' },
          { org: '光製作所', nodeId: null, year: 2025, note: '自動化及び制約解除による宇宙輸送機部品の機械加工技術強化' },
          { org: '富士精工', nodeId: null, year: 2025, note: 'ロケット用ベローズ製品製造工程と真空熱処理炉の近接効果とその実証' },
          { org: '北斗', nodeId: null, year: 2025, note: 'ロケット構造組立のフレキシブル組立システムの開発' },
        ] },
        { title: '射場における高頻度打上げに資する汎用設備のあり方（FS）', phase: '第2期', ministry: '経済産業省', budget: '支援総額最大5億円', sourceUrl: 'https://fund.jaxa.jp/techlist/theme2_21/', adoptions: [
          { org: 'IHIエアロスペース', nodeId: 'ihi-aerospace', year: 2025, note: '射場における汎用設備のあるべき姿の概念設計と事業成立性の検討' },
        ] },
        { title: '有人宇宙輸送システムにおける安全確保の基盤技術', phase: '第2期', ministry: '文部科学省', budget: '支援総額100億円程度（A:与圧キャビン上限60億円／B:異常検知・緊急離脱上限40億円）', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme170/', adoptions: [
          { org: '岩谷技研', nodeId: 'iwaya-giken', year: 2026, note: 'A) 有人宇宙船汎用与圧キャビンシステム（キャビン構造・クルーシステム・ECLSS）' },
          { org: '宇宙システム開発', nodeId: null, year: 2026, note: 'A) 与圧キャビンECLSS（環境制御・生命維持）技術の確立' },
          { org: '将来宇宙輸送システム', nodeId: 'innovative-space-carrier', year: 2026, note: 'B) 有人宇宙輸送の安全性を支える可視化・検知・退避の基盤技術開発' },
          { org: '三菱重工業', nodeId: 'mitsubishi-heavy', year: 2026, note: 'B) 有人宇宙輸送の異常検知・緊急退避に係る技術実証' },
        ] },
        { title: 'スマート射場の実現に向けた基盤システム技術', phase: '第2期', ministry: '文部科学省', budget: '支援総額85億円程度', sourceUrl: 'https://fund.jaxa.jp/techlist/theme2_6/', adoptions: [
          { org: '（採択者なし）', nodeId: null, year: 2026, note: '2026年3月公表の審査結果では採択に至らず' },
        ] },
        { title: '民間ロケット打上げ実証加速化（STAND）', phase: '第3期', ministry: '経済産業省', budget: '支援総額最大240億円（1件あたり上限120億円・2件程度）', sourceUrl: 'https://fund.jaxa.jp/techlist/theme3_15/', adoptions: [] },
        { title: '打上げシステムへの洋上活用技術', phase: '第3期', ministry: '文部科学省', budget: '支援総額90億円（1件程度）', sourceUrl: 'https://fund.jaxa.jp/techlist/theme3_6/', adoptions: [] },
        { title: '宇宙輸送機の大気圏再突入における熱防護技術', phase: '第3期', ministry: '文部科学省', budget: '支援総額95億円（1件あたり上限35億円・4件程度）', sourceUrl: 'https://fund.jaxa.jp/techlist/theme3_7/', adoptions: [] },
      ],
    },
    {
      name: '衛星等',
      description: '衛星コンステレーション構築、衛星サプライチェーン強化、光通信・量子暗号、地球観測・衛星データ利用、軌道上サービス（デブリ対応・軌道間輸送）などを支援する最大の分野（第1期配分は約1,650億円程度）。',
      themes: [
        { title: '商業衛星コンステレーション構築加速化', phase: '第1期', ministry: '経済産業省', budget: 'テーマ総額950億円以下（1件あたり支援額50億〜400億円）', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme26/', adoptions: [
          { org: 'QPS研究所', nodeId: 'qps-institute', year: 2024, note: '小型SAR衛星の量産加速化と機能強化（支援予定上限約212億円、2027年3月までの交付決定84億円）' },
          { org: 'Synspective', nodeId: 'synspective', year: 2024, note: '小型SAR衛星の量産・打上げと段階的性能向上（支援予定上限約237.9億円）' },
          { org: 'アークエッジ・スペース', nodeId: 'arkedge-space', year: 2024, note: 'RF/AIS/IoT等のセンサを搭載した多目的衛星コンステレーション群の構築' },
          { org: '日本電気（NEC）', nodeId: 'nec', year: 2024, note: '光通信衛星コンステレーション構築およびシステム実証に係る技術開発' },
        ] },
        { title: '衛星サプライチェーン構築のための衛星部品・コンポーネントの開発・実証', phase: '第1期', ministry: '経済産業省', budget: 'テーマ総額180億円以下（1件あたり支援額0.6億〜30億円）', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme49/', adoptions: [
          { org: '三菱電機', nodeId: 'mitsubishi-electric', year: 2025, note: '国産太陽電池セル・カバーガラスおよび搭載アレイの開発（補助・委託の2件採択）' },
          { org: 'ジーエス・ユアサ テクノロジー', nodeId: null, year: 2025, note: '第5世代宇宙用リチウムイオン電池の開発・実用化体制構築' },
          { org: 'シャープエネルギーソリューション', nodeId: null, year: 2025, note: '宇宙用化合物薄膜太陽電池シートの製造技術開発' },
          { org: 'ウェルリサーチ', nodeId: null, year: 2025, note: '宇宙用国産ループヒートパイプ（LHP）の開発' },
          { org: 'NECスペーステクノロジー', nodeId: null, year: 2025, note: '国産COTS品の宇宙転用による高性能・低コストバッテリ開発' },
          { org: 'NU-Rei', nodeId: null, year: 2025, note: '衛星用軽量低コスト高性能新型リチウムイオンバッテリーの開発' },
          { org: 'コンポジットテーラーズ', nodeId: null, year: 2025, note: 'CFRP主鏡を有する超軽量CFRP望遠鏡の開発' },
          { org: 'INDUSTRIAL-X', nodeId: null, year: 2025, note: '衛星アーキテクチャ共有・開発プロセス標準化のFS' },
          { org: '出光興産', nodeId: null, year: 2026, note: '（追加公募）宇宙用CIGS太陽電池セルの高効率化・量産技術開発' },
          { org: '太陽金網', nodeId: null, year: 2026, note: '（追加公募）大型展開アンテナ用低コスト金属メッシュの開発' },
          { org: 'ナノブリッジ・セミコンダクター', nodeId: null, year: 2026, note: '（追加公募）宇宙用国産低消費電力FPGAの製品化開発' },
        ] },
        { title: '高精度衛星編隊飛行技術', phase: '第1期', ministry: '文部科学省', budget: '1件あたり上限15億円程度・最大3件', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme30/', adoptions: [
          { org: '東京大学', nodeId: 'university-of-tokyo', year: 2024, note: 'SEIRIOSによる超高精度編隊飛行衛星制御技術の獲得' },
          { org: '名古屋大学', nodeId: 'nagoya-university', year: 2024, note: '半永久的Software Defined編隊飛行と宇宙MIMO通信への展開' },
          { org: 'インターステラテクノロジズ', nodeId: 'interstellar-technologies', year: 2024, note: '超多数機の精密制御が可能な編隊飛行技術の構築' },
        ] },
        { title: '高分解能・高頻度な光学衛星観測システム', phase: '第1期', ministry: '文部科学省', budget: '1件あたり上限280億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme27/', adoptions: [
          { org: 'Marble Visions', nodeId: 'marble-visions', year: 2024, note: '40cm級分解能の小型光学衛星システム構築と世界最高水準の3次元空間情報生成' },
        ] },
        { title: '高出力レーザの宇宙適用による革新的衛星ライダー技術', phase: '第1期', ministry: '文部科学省', budget: '1件あたり上限25億円程度', sourceUrl: 'https://fund.jaxa.jp/techlist/theme9/', adoptions: [
          { org: '京都大学', nodeId: 'kyoto-university', year: 2024, note: 'フォトニック結晶レーザと固体結晶融合による革新的衛星ライダー技術の開発' },
        ] },
        { title: '衛星量子暗号通信技術の開発・実証', phase: '第1期', ministry: '総務省', budget: '1件あたり上限145億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme29/', adoptions: [
          { org: '情報通信研究機構（NICT）', nodeId: null, year: 2024, note: '情報理論的安全な鍵共有を可能とする小型・低軌道衛星の研究開発' },
        ] },
        { title: '衛星コンステレーション構築に必要な通信技術（光ルータ）の実装支援', phase: '第1期', ministry: '総務省', budget: '1件あたり上限19億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme22/', adoptions: [
          { org: '日本電気（NEC）', nodeId: 'nec', year: 2024, note: '宇宙光通信ネットワーク実現に必要な光ルータ基盤技術開発' },
        ] },
        { title: '衛星データ利用システム海外実証（FS）', phase: '第1期', ministry: '経済産業省', budget: 'テーマ総額10億円以下', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme36/', adoptions: [
          { org: 'Solafune', nodeId: 'solafune', year: 2025, note: '鉱山モニタリングAIとユーザビリティ改善に向けたLLM技術開発' },
          { org: 'ウミトロン', nodeId: null, year: 2025, note: '養殖産業向け海洋空間計画・モニタリングプラットフォーム実証' },
          { org: 'オーシャンソリューションテクノロジー', nodeId: null, year: 2025, note: 'IUU漁業対策の不審船識別システム「Smart Tasking 2.0」開発' },
          { org: 'オーシャンアイズ', nodeId: null, year: 2025, note: 'インドネシアでの衛星データを活用した海洋水産業支援システムの開発・実証' },
          { org: 'Space Tech Accelerator', nodeId: null, year: 2025, note: 'サステナブル調達に寄与するパームヤシ農家支援アプリ開発' },
          { org: 'パシフィックコンサルタンツ', nodeId: null, year: 2025, note: '全球洪水被害の即時3次元解析情報提供サービスの実証' },
          { org: '日本宇宙フォーラム', nodeId: null, year: 2025, note: '海外における衛星データ利用システムの開発・実証基盤の整備（委託）' },
        ] },
        { title: '衛星光通信を活用したデータ中継サービスの実現に向けた研究開発・実証', phase: '第2期', ministry: '総務省', budget: '支援規模235億円', sourceUrl: 'https://fund.jaxa.jp/techlist/theme2_1/', adoptions: [
          { org: 'Space Compass', nodeId: 'space-compass', year: 2025, note: '静止軌道光データ中継衛星による次世代データ中継サービス商用化に向けたマルチオービット時空間ネットワーク制御・監視技術' },
        ] },
        { title: '衛星光通信の導入・活用拡大に向けた端末間相互接続技術等の開発', phase: '第2期', ministry: '総務省', budget: '支援規模30億円', sourceUrl: 'https://fund.jaxa.jp/techlist/theme2_2/', adoptions: [
          { org: 'ワープスペース', nodeId: 'warpspace', year: 2025, note: '衛星光通信における端末間相互接続技術・光通信挙動シミュレーション技術の開発' },
        ] },
        { title: '衛星光通信の実装を見据えた衛星バス・光通信端末の開発・製造FS', phase: '第2期', ministry: '総務省', budget: '支援規模4億円', sourceUrl: 'https://fund.jaxa.jp/techlist/theme2_3/', adoptions: [
          { org: '情報通信研究機構（NICT）', nodeId: null, year: 2025, note: '長波長系光通信端末の開発・製造に関わるFS' },
          { org: '日本電気（NEC）', nodeId: 'nec', year: 2025, note: '光通信端末事業の商材国産化と世界シェア獲得に向けた調査分析' },
          { org: '三菱電機', nodeId: 'mitsubishi-electric', year: 2025, note: '静止軌道を衛星光通信中継ノードにしたネットワークと衛星バスの競争力向上検討' },
        ] },
        { title: '国際競争力ある通信ペイロードに関する技術の開発・実証', phase: '第2期', ministry: '総務省', budget: '支援規模58億円', sourceUrl: 'https://fund.jaxa.jp/techlist/theme2_4/', adoptions: [
          { org: '三菱電機', nodeId: 'mitsubishi-electric', year: 2025, note: '国際競争力のあるフルデジタル通信ペイロードの開発' },
        ] },
        { title: '衛星通信と地上ネットワークの統合運用に向けた周波数共用技術等の開発・実証', phase: '第2期', ministry: '総務省', budget: '支援規模110億円', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme149/', adoptions: [
          { org: '楽天モバイル', nodeId: 'rakuten-mobile', year: 2026, note: 'ダイナミック周波数共用の開発・実証' },
        ] },
        { title: '次世代地球観測衛星に向けた観測機能高度化技術', phase: '第2期', ministry: '文部科学省', budget: '支援規模100億円程度（A:上限30億円程度／B:上限50億円程度）', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme147/', adoptions: [
          { org: 'Synspective', nodeId: 'synspective', year: 2026, note: 'B) 周波数スキャンSARによる高分解能・広域小型SAR衛星の軌道上実証。2026年12月2日公表の交付決定額は12億9,939万7,000円（支援上限37億6,831万8,000円）' },
          { org: 'アクセルスペース', nodeId: 'axelspace', year: 2026, note: 'A) 衛星編隊・旅客機観測によるCO2発生源別排出量・吸収モニタ' },
        ] },
        { title: '地球環境衛星データ利用の加速に向けた先端技術', phase: '第2期', ministry: '文部科学省', budget: '支援規模40億円程度（1件あたり上限20億円程度・3件）', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme114/', adoptions: [
          { org: 'Preferred Networks', nodeId: null, year: 2025, note: '衛星データとAI融合による次世代気象予測基盤の構築' },
          { org: 'Tellus', nodeId: null, year: 2025, note: 'AI駆動型衛星データ利活用基盤による宇宙情報産業エコシステム創出' },
          { org: 'スペースデータ', nodeId: 'spacedata', year: 2025, note: 'フェーズフリー防災対応AI衛星観測指揮とマルチモーダル3Dデジタルツイン基盤開発' },
        ] },
        { title: '空間自在利用の実現に向けた技術（デブリ把握・軌道上製造等）', phase: '第2期', ministry: '文部科学省', budget: '支援規模165億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme121/', adoptions: [
          { org: 'パワーレーザー', nodeId: null, year: 2025, note: '追尾型地上レーザーによるデブリ超解像監視技術および適応型予測制御デブリ除去技術（2課題採択）' },
          { org: 'Star Signal Solutions', nodeId: null, year: 2025, note: '革新的超小型デブリ把握技術とデータ利用実証' },
          { org: 'IHI', nodeId: 'ihi', year: 2025, note: '遠距離から高分解能画像を取得する逆合成開口レーザレーダ（ISAL）技術' },
          { org: '三菱電機', nodeId: 'mitsubishi-electric', year: 2025, note: '軌道上製造に係る要素技術の開発' },
          { org: '東レ', nodeId: null, year: 2025, note: '宇宙空間向け高機能樹脂材料、軌道上3D積層造形技術の創出' },
        ] },
        { title: '空間自在移動の実現に向けた技術（軌道間輸送・燃料補給）', phase: '第2期', ministry: '文部科学省', budget: '支援規模300億円程度（A:250億円程度／B:30億円程度／C:2億円程度）', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme144/', adoptions: [
          { org: 'アストロスケール', nodeId: 'astroscale', year: 2026, note: 'B) 静止軌道上サービスを見据えた電気推進薬の燃料補給技術の開発' },
          { org: '三菱電機', nodeId: 'mitsubishi-electric', year: 2026, note: 'A) 自律的RPOD技術を活用した汎用軌道間輸送機の開発' },
          { org: 'Pale Blue', nodeId: 'pale-blue', year: 2026, note: 'A) シスルナ以遠の枝線輸送を担う超小型軌道間輸送機の開発' },
          { org: '日本電気（NEC）', nodeId: 'nec', year: 2026, note: 'A) 多様な軌道で衛星・軌道上サービスを早期実現する軌道間輸送機の開発' },
          { org: '横浜国立大学', nodeId: null, year: 2026, note: 'C) 宇宙ロジスティクスにおける意思決定支援のための学際的解析手法の開発' },
        ] },
        { title: '衛星データ利用システム実装加速化事業', phase: '第2期', ministry: '経済産業省', budget: '支援規模176億円', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme139/', adoptions: [
          { org: 'Archeda', nodeId: null, year: 2026, note: '自然由来カーボンクレジットのアジア向けプラットフォーム高度化' },
          { org: 'ウエスコ', nodeId: null, year: 2026, note: 'マルチモーダルAIによる違法・不正盛土検知と土砂崩落リスク評価' },
          { org: '沖電気工業', nodeId: null, year: 2026, note: '衛星と地上センサーの密結合による次世代インフラモニタリングとグローバル展開' },
          { org: 'Green Carbon', nodeId: null, year: 2026, note: 'ベトナムの国家排出管理システム構築（カーボンクレジット×衛星）' },
          { org: '国際航業', nodeId: null, year: 2026, note: 'Agentic AIによるInSAR変動マップの変動要因解釈基盤構築' },
          { org: 'Space Tech Accelerator', nodeId: null, year: 2026, note: 'アジア発サステナブル調達基盤構築' },
          { org: '住友林業', nodeId: null, year: 2026, note: '衛星観測と現地計測を相互補完する持続的泥炭地管理システム' },
          { org: '東京海上レジリエンス', nodeId: null, year: 2026, note: '保険と衛星ソリューションの一体提供による防災基盤強化' },
          { org: 'Location Mind', nodeId: 'locationmind', year: 2026, note: 'GNSSとイベント情報テキスト解析による臨時輸送需要予測' },
          { org: 'リモート・センシング技術センター', nodeId: null, year: 2026, note: '高空間分解能地理空間基盤モデルの開発ほか（2件採択）' },
          { org: 'クロスユー', nodeId: null, year: 2026, note: '日本発の衛星データ利用共通基盤によるアフリカ社会課題解決手法の確立' },
          { org: 'デロイトトーマツスペースアンドセキュリティ', nodeId: null, year: 2026, note: '日豪・太平洋島嶼国における衛星事業プラットフォームの構築・推進' },
          { org: '日本宇宙フォーラム', nodeId: null, year: 2026, note: 'ASEANでの衛星データ利用システム等の開発・実証・社会実装基盤整備' },
          { org: '野村総合研究所', nodeId: null, year: 2026, note: '日本の衛星データ利用事業者のインド市場参入・連携支援' },
          { org: '三菱総合研究所', nodeId: null, year: 2026, note: '宇宙・衛星を軸とした中東（UAE等）における政策・ビジネス連携基盤構築' },
          { org: '衛星システム技術推進機構', nodeId: null, year: 2026, note: '欧米における日本の宇宙機器等の紹介活動・ニーズ調査分析' },
        ] },
        { title: '革新的衛星ミッション技術実証支援', phase: '第2期', ministry: '経済産業省', budget: '支援規模120億円（1件あたり上限70億円）', sourceUrl: 'https://fund.jaxa.jp/techlist/theme2_23/', adoptions: [
          { org: 'Sarmony', nodeId: null, year: 2026, note: '低コスト・高分解能・広観測幅を実現する超低高度X帯SAR DiskSat' },
        ] },
        { title: '衛星通信利活用を拡大するための汎用地上アンテナ及びユースケースの開発・実証', phase: '第3期', ministry: '総務省', budget: '支援総額70億円', sourceUrl: 'https://fund.jaxa.jp/techlist/theme3_1/', adoptions: [] },
        { title: '次世代衛星通信を実現する革新的衛星搭載アンテナの開発・実証', phase: '第3期', ministry: '総務省', budget: '支援総額63億円（打上げ・軌道上実証費用を含む）', sourceUrl: 'https://fund.jaxa.jp/techlist/theme3_5/', adoptions: [] },
        { title: '衛星応用に向けた光・量子センシング技術', phase: '第3期', ministry: '文部科学省', budget: '支援総額150億円（打上げ・軌道上実証費用を含む）', sourceUrl: 'https://fund.jaxa.jp/techlist/theme3_8/', adoptions: [] },
        { title: '宇宙交通管理を見据えた自律性確保に資する事業化加速', phase: '第3期', ministry: '経済産業省', budget: '支援総額150億円', sourceUrl: 'https://fund.jaxa.jp/techlist/theme3_17/', adoptions: [] },
        { title: 'デジタル技術を前提とした衛星開発・製造プロセスの刷新及び機能高度化', phase: '第3期', ministry: '経済産業省', budget: '支援総額230億円（打上げ・軌道上実証費用を含む）', sourceUrl: 'https://fund.jaxa.jp/techlist/theme3_18/', adoptions: [] },
        { title: '衛星を活用した軌道上実証の低コスト・高頻度化技術の開発実証', phase: '第3期', ministry: '経済産業省', budget: '支援総額48億円（打上げ・軌道上実証費用を含む）', sourceUrl: 'https://fund.jaxa.jp/techlist/theme3_19/', adoptions: [] },
      ],
    },
    {
      name: '探査等',
      description: '月測位・月面インフラ・月資源探査などの月面産業関連技術と、地球低軌道（LEO）の商業ステーション・物資補給・回収などポストISS時代の技術を支援する分野（第1期配分は約740億円程度）。',
      themes: [
        { title: '月測位システム技術（LNSS）', phase: '第1期', ministry: '文部科学省', budget: '50億円程度（最長4年）', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme16/', adoptions: [
          { org: 'アークエッジ・スペース', nodeId: 'arkedge-space', year: 2024, note: '月測位システム（LNSS）実証衛星と主要サブシステムの開発。国際枠組「LunaNet」対応、2028〜2029年頃の打上げを目指す' },
        ] },
        { title: '月面の水資源探査技術（センシング技術）の開発・実証', phase: '第1期', ministry: '総務省', budget: '64億円', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme21/', adoptions: [
          { org: '東京科学大学', nodeId: 'science-tokyo', year: 2025, note: 'テラヘルツ波リモートセンシング衛星による月地下浅部の水氷・資源探査（初回公募は採択者なし、再公募を経て採択）' },
        ] },
        { title: '月-地球間通信システム開発・実証（FS）', phase: '第1期', ministry: '総務省', budget: '5億円', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme12/', adoptions: [
          { org: 'KDDI', nodeId: 'kddi', year: 2024, note: '月-地球間および月面での大容量通信実現に向けた実現可能性検討' },
          { org: '福井工業大学', nodeId: null, year: 2024, note: '13.5m地上局を活用した月・深宇宙対応地球局システム設計' },
        ] },
        { title: '低軌道汎用実験システム技術', phase: '第1期', ministry: '文部科学省', budget: '20億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme14/', adoptions: [
          { org: 'Space BD', nodeId: 'space-bd', year: 2024, note: '宇宙利用を加速する低軌道自動細胞・結晶実験システムの開発' },
        ] },
        { title: '低軌道自律飛行型モジュールシステム技術', phase: '第1期', ministry: '文部科学省', budget: '100億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme15/', adoptions: [
          { org: '日本低軌道社中', nodeId: 'nihon-leo-shachu', year: 2024, note: 'ポストISSを見据えた自律飛行機能等を有する低軌道モジュール（商業宇宙ステーション）の基本システム設計' },
        ] },
        { title: '国際競争力と自立・自在性を有する物資補給システムに係る技術', phase: '第1期', ministry: '文部科学省', budget: '155億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme17/', adoptions: [
          { org: '日本低軌道社中', nodeId: 'nihon-leo-shachu', year: 2024, note: '米国商業宇宙ステーションへの物資補給システム・次世代近傍通信システム技術開発（三菱電機が連携機関）' },
          { org: 'IHIエアロスペース', nodeId: 'ihi-aerospace', year: 2024, note: '自動ドッキング機構のアクティブ機構検証システムの開発' },
        ] },
        { title: '再生型燃料電池システム', phase: '第1期', ministry: '文部科学省', budget: '230億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme11/', adoptions: [
          { org: 'トヨタ自動車', nodeId: 'toyota', year: 2024, note: '月面夜間電力等に向けた高圧水電解システムと水素・酸素の昇圧・貯蔵技術の開発' },
        ] },
        { title: '半永久電源システムに係る要素技術', phase: '第1期', ministry: '文部科学省', budget: '15億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme20/', adoptions: [
          { org: '日本原子力研究開発機構', nodeId: null, year: 2025, note: 'Am-241発熱体と熱電変換デバイスによる半永久電源システムの開発' },
        ] },
        { title: '大気突入・空力減速に係る低コスト要素技術', phase: '第1期', ministry: '文部科学省', budget: '100億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme19/', adoptions: [
          { org: '次世代宇宙システム技術研究組合', nodeId: null, year: 2025, note: '展開型エアロシェル技術の地球大気圏突入実証と超小型（20kg級）低コスト火星着陸機への適用' },
        ] },
        { title: '月面インフラ構築に資する要素技術', phase: '第2期', ministry: '文部科学省', budget: '80億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme104/', adoptions: [
          { org: '立命館', nodeId: null, year: 2025, note: '月面拠点建設のための測量・地盤調査技術の確立（東レ・カーボンマジック等が参画）' },
          { org: '東北大学', nodeId: 'tohoku-university', year: 2025, note: '電子ビームレゴリス凝固技術と月面移動作業ロボットシステムの開発' },
          { org: '東京大学', nodeId: 'university-of-tokyo', year: 2025, note: '水・金属元素探査装置のフライトモデル開発と月面資源量の実測（協力機関にispace・大林組等）' },
        ] },
        { title: '月極域における高精度着陸技術', phase: '第2期', ministry: '文部科学省', budget: '200億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme108/', adoptions: [
          { org: 'ispace', nodeId: 'ispace', year: 2026, note: '月南極近傍への高精度着陸と通信中継衛星を用いた極域でのペイロード活動支援' },
        ] },
        { title: '高頻度物資回収システム技術', phase: '第2期', ministry: '文部科学省', budget: '25億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme105/', adoptions: [
          { org: 'ElevationSpace', nodeId: 'elevationspace', year: 2025, note: '地球低軌道拠点からの高頻度物資回収サービス（ELS-RS）実現に向けたシステム開発' },
        ] },
        { title: '軌道上データセンター構築技術', phase: '第2期', ministry: '文部科学省', budget: '135億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme107/', adoptions: [
          { org: 'SpaceBlast', nodeId: null, year: 2026, note: '高信頼性エッジコンピューティングによる軌道上データセンターの構築（民生部品の宇宙利用）' },
        ] },
        { title: '船外利用効率化技術', phase: '第2期', ministry: '文部科学省', budget: '65億円程度', sourceUrl: 'https://fund.jaxa.jp/selectedcompany/theme106/', adoptions: [
          { org: '日本低軌道社中', nodeId: 'nihon-leo-shachu', year: 2025, note: '標準インタフェースを具備した船外利用プラットフォーム開発と軌道上実証' },
        ] },
        { title: '月・小惑星等の宇宙資源活用に向けた技術', phase: '第3期', ministry: '文部科学省', budget: '支援総額95億円程度', sourceUrl: 'https://fund.jaxa.jp/techlist/theme3_12/', adoptions: [] },
        { title: 'LEO利用促進技術', phase: '第3期', ministry: '文部科学省', budget: '支援総額112億円程度', sourceUrl: 'https://fund.jaxa.jp/techlist/theme3_10/', adoptions: [] },
        {"title":"LEO拠点リブースト技術","phase":"第3期・採択結果公表","ministry":"文部科学省","budget":"支援総額60億円程度（個社への契約額ではない）","sourceUrl":"https://fund.jaxa.jp/content/uploads/kekka3_11.pdf","verifiedAt":"2026-10-19","adoptions":[{"org":"日本低軌道社中","nodeId":"nihon-leo-shachu","year":2026,"note":"2026年10月16日公表。LEO拠点ニーズに基づく協調運用型リブースト技術開発。契約締結・交付決定後に課題概要を公表予定。"}]},
        { title: '月・地球間通信インフラの実現に必要な地球局の開発・実証', phase: '第3期', ministry: '総務省', budget: '支援総額50億円', sourceUrl: 'https://fund.jaxa.jp/techlist/theme3_2/', adoptions: [] },
      ],
    },
    {
      name: '分野共通',
      description: '特定の技術開発テーマに紐づかない横断的な支援。既存採択事業の研究開発環境（試験設備・実証基盤等）を「共通環境整備費」で追加支援するRFP（提案募集）などが含まれる（総支援規模50億円程度）。',
      themes: [
        { title: '「共通環境整備費」を活用した研究開発環境の整備（RFPによる追加支援）', phase: '第1期', ministry: '文部科学省', budget: '総支援規模50億円程度（共通環境整備費）', sourceUrl: 'https://fund.jaxa.jp/content/uploads/kekka_rfp.pdf', adoptions: [
          { org: 'ニコン', nodeId: null, year: 2026, note: '金属3D積層による大型部品の造形プロセス開発の加速（既存テーマ: 宇宙輸送機の軽量・高性能化）' },
          { org: '東京大学', nodeId: 'university-of-tokyo', year: 2026, note: '低重力環境・共有実証基盤の整備（SX研究開発拠点: 月面開発のための宇宙資源開発拠点、研究代表: 宮本英昭）' },
          { org: '名古屋大学', nodeId: 'nagoya-university', year: 2026, note: 'デトネーションエンジン・宇宙推進工学革新研究のための共通環境整備（SX研究開発拠点、研究代表: 笠原次郎）' },
          { org: '京都大学', nodeId: 'kyoto-university', year: 2026, note: '超小型・高出力レーザによる衛星ライダー技術開発の加速のための共通環境整備（研究代表: 野田進）' },
          { org: '東京大学', nodeId: 'university-of-tokyo', year: 2026, note: '次世代宇宙用太陽電池パネルの信頼性評価基盤（SX研究開発拠点、研究代表: 杉山正和）' },
        ] },
      ],
    },
  ],
  recent: [
    {"date":"2026-12-21","text":"キオクシアが自己再生SSDの補助金交付決定と研究開発開始を発表。アクセルスペースとSpace BDが用途・仕様・地上試験に関して助言する。","textEn":"Kioxia announced grant approval and the start of R&D on a self-recovering SSD. Axelspace and Space BD advise on use cases, specifications and ground testing.","sourceUrl":"https://www.kioxia.com/ja-jp/about/news/2026/20261221-1.html","verifiedAt":"2026-12-26"},
    { date: '2026-12-02', text: '第2期の小型SAR衛星の軌道上実証について、SynspectiveがJAXAから補助金交付決定通知書を受領。交付決定額は12億9,939万7,000円（2029年3月末までの補助事業期間、間接経費含む）。' },
    { date: '2026-10-16', text: '第3期「LEO拠点リブースト技術」の採択結果を公表。代表機関は日本低軌道社中。採択と契約締結・交付決定を区別して記載。' },
    { date: '2026-09', text: '第2期の追加公募が開始。ロケット部品・コンポーネント等は11月19日正午、衛星データ利用システム実装加速化事業は11月26日正午が締切（2026年10月19日確認）。' },
    { date: '2025-04', text: '第1期の全22テーマの採択結果公表が完了（52件採択・120機関参画、28都道府県。支援上限額の総計は約2,701億円）。' },
    { date: '2025-05', text: '第2期（令和6年度補正3,000億円・24テーマ）の公募を5月16日から順次開始。国際連携の評価、技術流出対策、事業化計画の充実などを公募要領に反映。' },
    { date: '2025-10', text: '第2期の採択結果を順次公表開始。その後、全24テーマについて契約・補助金交付決定が完了し、112実施機関を選定（「スマート射場」テーマは採択者なし）。' },
    { date: '2026-01', text: 'ステアリングボードの提言を受けた運営改善が進む一方、第1期では1者応募のテーマが約6割を占めるなど競争環境の確保が課題として指摘されている。' },
    { date: '2026-02', text: '基本方針を改定し、第3期（令和7年度補正2,000億円・19テーマ: 総務省310億円・文部科学省950億円・経済産業省740億円）の実施方針・技術開発テーマを決定。基金への措置額は累計8,000億円に。' },
    { date: '2026-04', text: '第3期の公募を順次開始。7月時点で「民間ロケット打上げ実証加速化（STAND）」「衛星応用に向けた光・量子センシング技術」「月・小惑星等の宇宙資源活用」など10テーマが公募中（締切2026年7月〜9月）。' },
    { date: '2026-07', text: '第1期採択のアークエッジ・スペースが月測位（LNSS）実証衛星の製造拠点「新木場ラボ」を新設し、衛星製造フェーズへ移行（初号機は2028〜2029年頃打上げ目標）。' },
    { date: '2026-07', text: '「共通環境整備費」を活用した研究開発環境整備のRFP（提案募集）による追加支援5件を決定（7月10日公表）。ニコンの金属3D積層プロセスや東大・名大・京大のSX研究開発拠点の試験・実証基盤を増強。' },
  ],
  sources: [
    { title: 'Synspective 宇宙戦略基金第2期の補助金交付決定（2026年12月2日適時開示）', url: 'https://www2.jpx.co.jp/disc/290A0/140120261202590793.pdf' },
    { title: 'LEO拠点リブースト技術・2026年10月16日採択結果', url: 'https://fund.jaxa.jp/content/uploads/kekka3_11.pdf' },
    { title: 'JAXA宇宙戦略基金 公式サイト', url: 'https://fund.jaxa.jp/' },
    { title: 'JAXA宇宙戦略基金 採択結果・事業一覧', url: 'https://fund.jaxa.jp/jigyou/' },
    { title: 'JAXA宇宙戦略基金 公募関連情報', url: 'https://fund.jaxa.jp/kobo/' },
    { title: 'JAXA宇宙戦略基金 技術開発テーマ一覧（輸送分野）', url: 'https://fund.jaxa.jp/techfield/space-transportation/' },
    { title: 'JAXA宇宙戦略基金 技術開発テーマ一覧（衛星等分野）', url: 'https://fund.jaxa.jp/techfield/satellite/' },
    { title: '内閣府 宇宙政策「宇宙戦略基金」', url: 'https://www8.cao.go.jp/space/kikin/kikin.html' },
    { title: '内閣府 宇宙戦略基金第3期について（全体概要・令和8年2月）', url: 'https://www8.cao.go.jp/space/kikin/phase3_gaiyou.pdf' },
    { title: '宇宙戦略基金第三期技術開発テーマ（令和7年度補正予算分）', url: 'https://www8.cao.go.jp/space/kikin/phase3_r7hoseiyosan.pdf' },
    { title: 'JAXA 宇宙戦略基金事業 経過報告（宇宙政策委員会 第118回・2025年5月）', url: 'https://www8.cao.go.jp/space/comittee/dai118/siryou2.pdf' },
    { title: '文部科学省 宇宙戦略基金事業', url: 'https://www.mext.go.jp/a_menu/kaihatu/space/mext_02724.html' },
    { title: '経済産業省 「宇宙戦略基金基本方針」改定・第三期技術開発テーマ策定（2026年2月25日）', url: 'https://www.meti.go.jp/press/2025/02/20260225003/20260225003.html' },
    { title: '総務省 「宇宙戦略基金 実施方針（総務省計上分）第三期技術開発テーマ」の策定', url: 'https://www.soumu.go.jp/menu_news/s-news/01tsushin05_02000057.html' },
    { title: 'アークエッジ・スペース 宇宙戦略基金「月測位システム技術」実施機関採択リリース', url: 'https://prtimes.jp/main/html/rd/p/000000034.000073065.html' },
    { title: 'QPS研究所 宇宙戦略基金の採択及び補助金交付決定に関して', url: 'https://i-qps.net/news/2618/' },
    { title: 'Synspective 宇宙戦略基金採択に関する発表', url: 'https://synspective.com/information/2024/spacestrategyfund/' },
    { title: 'Space Compass 宇宙戦略基金採択に関する発表', url: 'https://space-compass.com/news/000089.html' },
    { title: '日本経済新聞「政府の宇宙戦略基金、第3期は19分野に2000億円 実証を加速」', url: 'https://www.nikkei.com/article/DGXZQOSG256940V20C26A2000000/' },
    { title: 'JAXA宇宙戦略基金 共通環境整備費RFPによる追加支援の決定結果（2026年7月10日）', url: 'https://fund.jaxa.jp/content/uploads/kekka_rfp.pdf' },
    { title: 'JAXA宇宙戦略基金 共通環境整備費 提案募集（RFP）ページ', url: 'https://fund.jaxa.jp/techlist/rfp/' },
  ],
};
