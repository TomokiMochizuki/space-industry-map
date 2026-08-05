# 宇宙スタートアップ相関図 (Space Industry Map)

日本・アメリカ・ヨーロッパ・中国・アフリカの宇宙関連スタートアップと、大手企業・宇宙機関・政府・大学・投資家のつながりを可視化するインタラクティブなWebサイトです。ビルド不要の静的サイトで、GitHub Pagesでそのまま公開できます。

## ページ構成

| ページ | 内容 |
|---|---|
| `index.html` | 全体マップ（全地域の相関図） |
| `japan.html` | 日本の宇宙開発（日本のスタートアップ＋JAXA・省庁・大企業・大学・投資家＋直接関係する海外組織） |
| `usa.html` | アメリカの宇宙開発（NASA・宇宙軍・VC・大手企業を含む） |
| `europe.html` | ヨーロッパの宇宙開発（ESA・CNES・DLR・ASI等の機関を含む） |
| `china.html` | 中国の宇宙開発（商業宇宙スタートアップと国有大手・政府系ファンド） |
| `africa.html` | アフリカの宇宙開発（各国宇宙機関・アフリカ宇宙庁を含む） |
| `companies.html` | 企業一覧（各組織の事業内容を紹介する図鑑ページ。フィルタ・検索つき、各カードから相関図へジャンプ可能） |
| `fund.html` | 宇宙戦略基金の特設ページ（テーマ・採択企業・直近の動き。根拠資料リンクつき） |
| `genres.html` | ジャンル別まとめ（LEO-PNT・光学地球観測・SAR衛星など14ジャンルの解説と主要プレイヤー。各カードから相関図へジャンプ可能） |

## 大分類の設計

### 事業分野（スタートアップの色分け）

| 分野 | 例 |
|---|---|
| 打上げ・宇宙輸送 | SpaceX、インターステラテクノロジズ、スペースワン |
| 衛星開発・製造 | アクセルスペース、アークエッジ・スペース、Astranis |
| 地球観測・データ解析 | Synspective、QPS研究所、Planet Labs |
| 軌道上サービス・デブリ除去 | アストロスケール、Orbital Lasers、GITAI |
| 探査・有人・ステーション | ispace、Intuitive Machines、Axiom Space、Vast |
| 部品・コンポーネント製造 | Pale Blue、Ursa Major、CubeSpace |
| 通信・地上インフラ | ワープスペース |
| その他サービス | Space BD、Space in Africa |

### 組織の種類（ノードの形で区別）

● スタートアップ ／ ■ 大手企業 ／ ★ 宇宙機関 ／ ✚ 政府・公的機関 ／ ▲ 大学・研究機関 ／ ◆ 投資家・VC

### 関係の種類（線種で区別）

買収・子会社化（実線・太） ／ 出資 ／ 提携・共同開発 ／ 顧客・契約 ／ 打上げ契約 ／ 公的プログラム・助成 ／ スピンオフ・出自

## 使い方

- **ドラッグ / スクロール**: 図の移動・拡大縮小
- **ノードをクリック**: 企業の詳細（設立・調達額・出自・関係一覧）を表示。関係一覧から相手先へジャンプ可能
- **サイドバー**: 地域・事業分野・組織種類・関係種類でフィルタ
- **検索ボックス**: 企業名（日本語・英語）で検索して該当ノードへズーム

## 技術構成

- 純粋な HTML / CSS / JavaScript（ビルド不要）
- [D3.js v7](https://d3js.org/)（CDN）による force-directed グラフ
- データは `js/data.js` の `window.GRAPH_DATA` に集約

```
├── index.html          # 全体マップ
├── japan.html          # 日本ページ
├── usa.html            # アメリカページ
├── africa.html         # アフリカページ
├── css/style.css       # スタイル（ダークテーマ・スターチャート調）
└── js/
    ├── app.js          # 描画・フィルタ・検索・詳細パネル
    └── data.js         # ノード（組織）とリンク（関係）のデータ
```

## データの追加・修正

`js/data.js` を編集します。

```js
// ノード（組織）
{ id: 'example', name: '例社', nameEn: 'Example', kind: 'startup',
  sector: 'launch', region: 'japan', founded: 2020,
  hq: '東京都', hqEn: 'Tokyo, Japan',
  origin: null, funding: '約10億円', listed: null,
  description: '…', descriptionEn: '…' }

// リンク（関係）: source / target には node の id を指定
// labelEn は英語モードの表示、sourceUrl は詳細パネルの「出典 ↗」リンクになる
{ source: 'example', target: 'jaxa', type: 'grant',
  label: 'J-SPARC共創', labelEn: 'J-SPARC co-creation', year: 2024,
  sourceUrl: 'https://example.com/press-release' }
```

- `kind`: `startup` | `corporation` | `agency` | `government` | `university` | `vc`
- `sector`（startupのみ）: `launch` | `satellite` | `earth-observation` | `debris` | `exploration` | `manufacturing` | `ground` | `services`
- `region`: `japan` | `usa` | `europe` | `china` | `africa` | `other`
- `type`: `acquisition`（source=親会社） | `investment` | `partnership` | `customer` | `launch-contract` | `grant` | `spinoff`

編集後は整合性チェックを実行してからコミットしてください:

```sh
node scripts/validate-data.js   # dangling参照・重複・未知の分類値を検出し、孤立ノード数を表示
```

## ローカルでの起動方法

ビルドは不要です。リポジトリ直下で簡易HTTPサーバーを立ち上げ、ブラウザで `http://localhost:8000` を開きます。

```bash
# Python がある場合
python -m http.server 8000

# Node.js がある場合
npx serve -l 8000
```

※ `index.html` をダブルクリック（`file://` で直接開く）でも動作しますが、ブラウザの制限を避けるため localhost 経由を推奨します。

## 公開方法（GitHub Pages）

リポジトリの Settings → Pages → Branch: `main` / root を選択すると
`https://<ユーザー名>.github.io/space-industry-map/` で公開されます。

## 免責

データは2026年時点の公開情報をもとに調査・作成したものです。出資・提携・調達額などは変動するため、正確な情報は各社・各機関の公式発表をご確認ください。
